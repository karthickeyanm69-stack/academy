import type { CohortId } from './types/takshila';

export type PageRoute =
  | '/'
  | '/about'
  | '/courses'
  | '/courses/jee'
  | '/courses/neet'
  | '/courses/jee-main'
  | '/courses/jee-adv'
  | '/crash-courses'
  | '/tuitions'
  | '/faculty'
  | '/results'
  | '/academies'
  | '/testimonials'
  | '/admissions'
  | '/resources'
  | '/contact'
  | '/modules'
  | '/kpi-studio'
  | '/pricing'
  | '/console';

export const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/courses',
  '/courses/jee',
  '/courses/neet',
  '/courses/jee-main',
  '/courses/jee-adv',
  '/crash-courses',
  '/tuitions',
  '/faculty',
  '/results',
  '/academies',
  '/testimonials',
  '/admissions',
  '/resources',
  '/contact',
  '/modules',
  '/kpi-studio',
  '/pricing',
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
    case '/courses/jee':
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
      return 'About Us — 25+ Years of Teaching Excellence | Vel Academy';
    case '/courses':
      return 'Coaching Programmes — JEE, NEET, Crash Courses & Tuitions | Vel Academy';
    case '/courses/jee':
    case '/courses/jee-main':
    case '/courses/jee-adv':
      return 'JEE Main & Advanced Coaching | Vel Academy';
    case '/courses/neet':
      return 'NEET UG Coaching | Vel Academy';
    case '/crash-courses':
      return 'Intensive JEE & NEET Crash Courses | Vel Academy';
    case '/tuitions':
      return 'Academic Tuition Programmes | Vel Academy';
    case '/faculty':
      return 'Our Faculty — Physics, Chemistry, Maths & Biology | Vel Academy';
    case '/results':
    case '/academies':
      return 'Results & Achievements | Vel Academy';
    case '/testimonials':
      return 'Student & Parent Testimonials | Vel Academy';
    case '/admissions':
      return 'Admissions Open — Enquire Now | Vel Academy';
    case '/resources':
      return 'Blogs & Study Resources | Vel Academy';
    case '/contact':
      return 'Contact Us & Admission Guidance | Vel Academy';
    case '/modules':
      return 'Academic Diagnostic Modules | Vel Academy';
    case '/kpi-studio':
      return 'Performance Analytics Studio | Vel Academy';
    case '/pricing':
      return 'Batch Plans & Fee Enquiry | Vel Academy';
    case '/console':
      return 'Portal Console | Vel Academy';
    default:
      return 'Vel Academy — 25+ Years of Excellence in JEE, NEET & Academic Tuitions';
  }
}
