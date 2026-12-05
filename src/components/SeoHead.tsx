import React, { useEffect } from 'react';
import { buildStructuredDataJsonLd, resolveSeoInfo } from '../data/seoMetadata';
import { trackPageView } from '../lib/analytics';
import type { PageRoute } from '../router';

interface SeoHeadProps {
  currentRoute: PageRoute;
}

const GSC_VERIFICATION = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;

function upsertMeta(selector: string, attrs: Record<string, string>, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el?.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({ currentRoute }) => {
  useEffect(() => {
    const seo = resolveSeoInfo(currentRoute);
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

    document.title = seo.title;

    upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
    upsertMeta('meta[name="keywords"]', { name: 'keywords' }, seo.keywords);
    upsertMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      seo.noindex ? 'noindex, nofollow' : 'index, follow',
    );
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, seo.ogType);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      seo.description,
    );

    if (GSC_VERIFICATION) {
      upsertMeta(
        'meta[name="google-site-verification"]',
        { name: 'google-site-verification' },
        GSC_VERIFICATION,
      );
    }

    upsertLink('canonical', canonicalUrl);

    let jsonLdScript = document.head.querySelector<HTMLScriptElement>('#vel-seo-jsonld');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'vel-seo-jsonld';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = buildStructuredDataJsonLd(seo, origin);

    trackPageView(seo.canonicalPath, seo.title);
  }, [currentRoute]);

  return null;
};
