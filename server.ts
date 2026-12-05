import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { isSupabaseConfigured } from './server/lib/supabase';
import { createApiRouter } from './server/routes/api';
import {
  buildStructuredDataJsonLd,
  generateRobotsTxt,
  generateSitemapXml,
  resolveSeoInfo,
} from './src/data/seoMetadata';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function getRequestOrigin(req: express.Request): string {
  const configured = process.env.PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim() || req.protocol;
  const host = req.get('host') || 'localhost:3000';
  return `${proto}://${host}`;
}

function injectRouteSeoIntoHtml(html: string, rawPath: string, origin: string): { html: string; status: number } {
  const seo = resolveSeoInfo(rawPath);
  const canonicalUrl = `${origin}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;
  const jsonLd = buildStructuredDataJsonLd(seo, origin);
  const gscVerification = process.env.VITE_GSC_VERIFICATION?.trim();

  let updated = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
  );

  const extraHeadTags = [
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    ...(gscVerification
      ? [`<meta name="google-site-verification" content="${escapeHtmlAttr(gscVerification)}" />`]
      : []),
    `<script id="vel-seo-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');

  updated = updated
    .replace(/<meta\s+name="description"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+property="og:(title|description|type|url)"[\s\S]*?\/>/gi, '')
    .replace('</head>', `    ${extraHeadTags}\n  </head>`);

  const status = seo.canonicalPath === '/404' ? 404 : 200;
  return { html: updated, status };
}

export async function createServerApp(options?: { attachFrontend?: boolean }): Promise<express.Express> {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Mount REST API routes
  app.use('/api', createApiRouter());
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  // Dynamic robots.txt and XML sitemap for search engines
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(generateRobotsTxt(getRequestOrigin(req)));
  });

  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml').send(generateSitemapXml(getRequestOrigin(req)));
  });

  // Error guard for malformed JSON payloads
  app.use(
    (
      err: Error & { status?: number },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      if (err instanceof SyntaxError && err.status === 400) {
        res.status(400).json({ error: 'Invalid JSON request body.' });
        return;
      }
      next(err);
    },
  );

  const attachFrontend = options?.attachFrontend ?? true;
  if (!attachFrontend) {
    return app;
  }

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        if (
          req.path.startsWith('/api') ||
          req.path.startsWith('/@') ||
          req.path.includes('.')
        ) {
          next();
          return;
        }
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const { html, status } = injectRouteSeoIntoHtml(
          transformed,
          req.path,
          getRequestOrigin(req),
        );
        res.status(status).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { index: false }));
      app.get('*', (req, res) => {
        const indexPath = path.join(distDir, 'index.html');
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const { html, status } = injectRouteSeoIntoHtml(
          rawHtml,
          req.path,
          getRequestOrigin(req),
        );
        res.status(status).set({ 'Content-Type': 'text/html' }).end(html);
      });
    }
  }

  return app;
}

const isMainEntry =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainEntry) {
  const port = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000;
  const host = process.env.HOST ?? '0.0.0.0';

  createServerApp()
    .then((app) => {
      app.listen(port, host, () => {
        console.log(`\nVel Academy full-stack server running:`);
        console.log(`  Local:    http://localhost:${port}`);
        console.log(`  Network:  http://${host}:${port}`);
        console.log(
          `  Supabase: ${isSupabaseConfigured() ? 'Configured' : 'Pending (.env credentials required)'}\n`,
        );
      });
    })
    .catch((err) => {
      console.error('Failed to start Vel Academy server:', err);
      process.exit(1);
    });
}
