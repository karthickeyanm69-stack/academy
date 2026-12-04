import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { isSupabaseConfigured } from './server/lib/supabase';
import { createApiRouter } from './server/routes/api';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function createServerApp(options?: { attachFrontend?: boolean }): Promise<express.Express> {
  const app = express();
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Mount REST API routes
  app.use('/api', createApiRouter());
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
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
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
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
        console.log(`\nTakshila IQ full-stack server running:`);
        console.log(`  Local:    http://localhost:${port}`);
        console.log(`  Network:  http://${host}:${port}`);
        console.log(
          `  Supabase: ${isSupabaseConfigured() ? 'Configured' : 'Pending (.env credentials required)'}\n`,
        );
      });
    })
    .catch((err) => {
      console.error('Failed to start Takshila IQ server:', err);
      process.exit(1);
    });
}
