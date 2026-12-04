import type { CohortId } from './types/takshila';

export type PageRoute =
  | '/'
  | '/about'
  | '/courses'
  | '/courses/neet'
  | '/courses/jee-main'
  | '/courses/jee-adv'
  | '/modules'
  | '/results'
  | '/academies'
  | '/resources'
  | '/kpi-studio'
  | '/pricing'
  | '/contact'
  | '/console';

export const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/courses',
  '/courses/neet',
  '/courses/jee-main',
  '/courses/jee-adv',
  '/modules',
  '/results',
  '/academies',
  '/resources',
  '/kpi-studio',
  '/pricing',
  '/contact',
  '/console',
];

function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0] || '/';
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  if (withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')) {
    return withLeadingSlash.slice(0, -1);
  }
  return withLeadingSlash;
}

export function parseRouteFromLocation(
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
): PageRoute {
  const normalizedPath = normalizePath(pathname);
  if (VALID_ROUTES.includes(normalizedPath as PageRoute)) {
    if (normalizedPath === '/' && hash.startsWith('#/')) {
      const hashRoute = normalizePath(hash.slice(1));
      if (VALID_ROUTES.includes(hashRoute as PageRoute)) {
        return hashRoute as PageRoute;
      }
    }
    return normalizedPath as PageRoute;
  }
  return '/';
}

export function getCourseTrackFromRoute(route: PageRoute): CohortId | null {
  switch (route) {
    case '/courses/neet':
      return 'neet';
    case '/courses/jee-main':
      return 'jee-main';
    case '/courses/jee-adv':
      return 'jee-adv';
    default:
      return null;
  }
}

export function getRouteTitle(route: PageRoute): string {
  switch (route) {
    case '/about':
      return 'About Takshila IQ — NEET & JEE Academy AI Analytics';
    case '/courses':
      return 'Courses & Exam Tracks — Takshila IQ';
    case '/courses/neet':
      return 'NEET UG Analytics Track — Takshila IQ';
    case '/courses/jee-main':
      return 'JEE Main CBT Track — Takshila IQ';
    case '/courses/jee-adv':
      return 'JEE Advanced Synthesis Track — Takshila IQ';
    case '/modules':
      return 'Core Diagnostic Modules — Takshila IQ';
    case '/results':
    case '/academies':
      return 'Verified Academy Results & Case Studies — Takshila IQ';
    case '/resources':
      return 'Resources, OMR Templates & Playbooks — Takshila IQ';
    case '/kpi-studio':
      return 'Live KPI Studio — Takshila IQ';
    case '/pricing':
      return 'Academy Pricing — Takshila IQ';
    case '/contact':
      return 'Contact & Book Academy Demo — Takshila IQ';
    case '/console':
      return 'Director & HOD Console — Takshila IQ';
    default:
      return 'Takshila IQ — NEET & JEE Academy AI Analytics';
  }
}
