import type { CohortId } from './types/takshila';

export type CanonicalStaticRoute =
  | '/'
  | '/about-us'
  | '/courses'
  | '/courses/jee-coaching'
  | '/courses/neet-coaching'
  | '/courses/jee-crash-course'
  | '/courses/neet-crash-course'
  | '/courses/academic-tuitions'
  | '/testimonials'
  | '/admissions'
  | '/blog'
  | '/faq'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/refund-policy'
  | '/resources'
  | '/modules'
  | '/kpi-studio'
  | '/pricing'
  | '/console'
  | '/404';

export type AliasRoute =
  | '/about'
  | '/courses/jee'
  | '/courses/neet'
  | '/courses/jee-main'
  | '/courses/jee-adv'
  | '/crash-courses'
  | '/tuitions'
  | '/contact'
  | '/contact-us';

export type BlogPostRoute = `/blog/${string}`;

export type PageRoute = CanonicalStaticRoute | AliasRoute | BlogPostRoute;

const ALIAS_TO_CANONICAL: Record<AliasRoute, CanonicalStaticRoute> = {
  '/about': '/about-us',
  '/courses/jee': '/courses/jee-coaching',
  '/courses/jee-main': '/courses/jee-coaching',
  '/courses/jee-adv': '/courses/jee-coaching',
  '/courses/neet': '/courses/neet-coaching',
  '/crash-courses': '/courses/jee-crash-course',
  '/tuitions': '/courses/academic-tuitions',
  '/contact': '/admissions',
  '/contact-us': '/admissions',
};

export const VALID_STATIC_ROUTES: CanonicalStaticRoute[] = [
  '/',
  '/about-us',
  '/courses',
  '/courses/jee-coaching',
  '/courses/neet-coaching',
  '/courses/jee-crash-course',
  '/courses/neet-crash-course',
  '/courses/academic-tuitions',
  '/testimonials',
  '/admissions',
  '/blog',
  '/faq',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
  '/resources',
  '/modules',
  '/kpi-studio',
  '/pricing',
  '/console',
  '/404',
];

function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0] || '/';
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  if (withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')) {
    return withLeadingSlash.slice(0, -1);
  }
  return withLeadingSlash;
}

export function toCanonicalRoute(route: string): CanonicalStaticRoute | BlogPostRoute {
  const normalized = normalizePath(route);
  if (normalized in ALIAS_TO_CANONICAL) {
    return ALIAS_TO_CANONICAL[normalized as AliasRoute];
  }
  if (normalized.startsWith('/blog/') && normalized.length > '/blog/'.length) {
    return normalized as BlogPostRoute;
  }
  if (VALID_STATIC_ROUTES.includes(normalized as CanonicalStaticRoute)) {
    return normalized as CanonicalStaticRoute;
  }
  return '/404';
}

export function parseRouteFromLocation(
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
): PageRoute {
  const normalizedPath = normalizePath(pathname);

  if (normalizedPath === '/' && hash.startsWith('#/')) {
    const hashRoute = toCanonicalRoute(hash.slice(1));
    return hashRoute;
  }

  return toCanonicalRoute(normalizedPath);
}

export function getCourseTrackFromRoute(route: PageRoute): CohortId | null {
  const canonical = toCanonicalRoute(route);
  switch (canonical) {
    case '/courses/neet-coaching':
    case '/courses/neet-crash-course':
      return 'neet';
    case '/courses/jee-coaching':
    case '/courses/jee-crash-course':
      return 'jee-main';
    default:
      return null;
  }
}

export function getBlogSlugFromRoute(route: PageRoute): string | null {
  const canonical = toCanonicalRoute(route);
  if (canonical.startsWith('/blog/') && canonical.length > '/blog/'.length) {
    return canonical.slice('/blog/'.length);
  }
  return null;
}
