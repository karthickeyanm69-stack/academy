export type PageRoute = '/' | '/modules' | '/kpi-studio' | '/academies' | '/pricing';

export const VALID_ROUTES: PageRoute[] = [
  '/',
  '/modules',
  '/kpi-studio',
  '/academies',
  '/pricing',
];

export function parseRouteFromHash(hash: string): PageRoute {
  const cleaned = hash.replace(/^#/, '').split('?')[0] || '/';
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (VALID_ROUTES.includes(normalized as PageRoute)) {
    return normalized as PageRoute;
  }
  return '/';
}

export function getRouteTitle(route: PageRoute): string {
  switch (route) {
    case '/modules':
      return 'Core Modules — Takshila IQ';
    case '/kpi-studio':
      return 'Live KPI Studio — Takshila IQ';
    case '/academies':
      return 'Partner Academies & Case Studies — Takshila IQ';
    case '/pricing':
      return 'Academy Pricing — Takshila IQ';
    default:
      return 'Takshila IQ — NEET & JEE Academy AI Analytics';
  }
}
