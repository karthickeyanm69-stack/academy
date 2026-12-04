import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTakshila } from '../context/TakshilaContext';
import { api, SearchResultItem } from '../lib/api';
import { PageRoute } from '../router';
import type { CohortId } from '../types/takshila';
import { SMOOTH_EASE } from './MotionPrimitives';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login') => void;
  onSelectCohort: (cohort: CohortId) => void;
  onSelectKpi: (idx: number) => void;
  onSelectModule: (moduleId: string) => void;
}

interface SearchItem {
  id: string;
  label: string;
  category: string;
  action: () => void;
}

interface DropdownOption {
  route: PageRoute;
  label: string;
  description: string;
  icon: string;
  cohortId?: CohortId;
}

const COURSES_ITEMS: DropdownOption[] = [
  {
    route: '/courses',
    label: 'Explore All Programmes',
    description: 'Overview of JEE, NEET, crash courses & academic tuitions',
    icon: 'grid_view',
  },
  {
    route: '/courses/jee',
    label: 'JEE Coaching',
    description: 'JEE Main & Advanced preparation in Physics, Chemistry & Maths',
    icon: 'calculate',
    cohortId: 'jee-main',
  },
  {
    route: '/courses/neet',
    label: 'NEET Coaching',
    description: 'Medical entrance coaching in Physics, Chemistry & Biology',
    icon: 'biotech',
    cohortId: 'neet',
  },
  {
    route: '/crash-courses',
    label: 'Crash Courses',
    description: 'Intensive revision, PYQ practice & mock exams for JEE & NEET',
    icon: 'bolt',
  },
  {
    route: '/tuitions',
    label: 'Academic Tuitions',
    description: 'School, higher secondary & board exam fundamentals',
    icon: 'menu_book',
  },
];

const RESULTS_ITEMS: DropdownOption[] = [
  {
    route: '/results',
    label: 'Results & Achievements',
    description: 'JEE, NEET, Board examination results & college admissions',
    icon: 'emoji_events',
  },
  {
    route: '/testimonials',
    label: 'Testimonials',
    description: 'Student and parent learning experiences at Vel Academy',
    icon: 'format_quote',
  },
];

const RESOURCES_ITEMS: DropdownOption[] = [
  {
    route: '/resources',
    label: 'Blogs & Resources',
    description: 'Educational guides, exam strategies & academic FAQs',
    icon: 'article',
  },
  {
    route: '/kpi-studio',
    label: 'Live KPI Studio',
    description: 'Interactive student forecasts, heatmaps & OMR scorer',
    icon: 'analytics',
  },
  {
    route: '/console',
    label: 'Director & HOD Console',
    description: 'Manage batches, OMR archives & admission enquiries',
    icon: 'admin_panel_settings',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenModal,
  onSelectCohort,
  onSelectKpi,
  onSelectModule,
}) => {
  const { user, logout } = useTakshila();
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'courses' | 'results' | 'resources' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<'courses' | 'results' | 'resources' | null>(null);
  const [remoteResults, setRemoteResults] = useState<SearchResultItem[] | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const isCoursesActive =
    currentRoute === '/courses' ||
    currentRoute.startsWith('/courses/') ||
    currentRoute === '/crash-courses' ||
    currentRoute === '/tuitions' ||
    currentRoute === '/modules';

  const isResultsActive =
    currentRoute === '/results' ||
    currentRoute === '/testimonials' ||
    currentRoute === '/academies';

  const isResourcesActive =
    currentRoute === '/resources' ||
    currentRoute === '/kpi-studio' ||
    currentRoute === '/pricing' ||
    currentRoute === '/console';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setRemoteResults(null);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await api.search(trimmed);
        if (!cancelled) {
          setRemoteResults(res.results);
        }
      } catch {
        if (!cancelled) {
          setRemoteResults(null);
        }
      }
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const localSearchItems: SearchItem[] = useMemo(() => {
    const items: SearchItem[] = [
      {
        id: 'nav-about',
        label: 'About Vel Academy (25+ Years Legacy)',
        category: 'About',
        action: () => onNavigate('/about'),
      },
      {
        id: 'nav-jee',
        label: 'JEE Main & Advanced Coaching',
        category: 'Courses',
        action: () => {
          onSelectCohort('jee-main');
          onNavigate('/courses/jee');
        },
      },
      {
        id: 'nav-neet',
        label: 'NEET UG Medical Coaching',
        category: 'Courses',
        action: () => {
          onSelectCohort('neet');
          onNavigate('/courses/neet');
        },
      },
      {
        id: 'nav-crash',
        label: 'Intensive JEE & NEET Crash Courses',
        category: 'Courses',
        action: () => onNavigate('/crash-courses'),
      },
      {
        id: 'nav-tuitions',
        label: 'Academic Tuition Programmes',
        category: 'Courses',
        action: () => onNavigate('/tuitions'),
      },
      {
        id: 'nav-faculty',
        label: 'Our Teaching Faculty & Philosophy',
        category: 'Faculty',
        action: () => onNavigate('/faculty'),
      },
      {
        id: 'nav-results',
        label: 'Student Results & Achievements',
        category: 'Results',
        action: () => onNavigate('/results'),
      },
      {
        id: 'nav-testimonials',
        label: 'Student & Parent Testimonials',
        category: 'Testimonials',
        action: () => onNavigate('/testimonials'),
      },
      {
        id: 'nav-admissions',
        label: 'Admissions & Enquiry Form',
        category: 'Admissions',
        action: () => onNavigate('/admissions'),
      },
      {
        id: 'nav-contact',
        label: 'Contact Vel Academy',
        category: 'Contact',
        action: () => onNavigate('/contact'),
      },
      ...(user
        ? [
            {
              id: 'nav-resources',
              label: 'Blogs & Study Resources',
              category: 'Resources',
              action: () => onNavigate('/resources'),
            },
          ]
        : []),
    ];

    return items;
  }, [user, onNavigate, onSelectCohort]);

  const filteredItems: SearchItem[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const localMatches = localSearchItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q),
    );

    if (localMatches.length > 0 || !remoteResults) {
      return localMatches.slice(0, 6);
    }

    return remoteResults
      .filter((item) => Boolean(user) || item.route !== '/resources')
      .map((item) => ({
        id: item.id,
        label: item.label,
        category: item.category,
        action: () => {
          if (item.cohortId) onSelectCohort(item.cohortId);
          if (item.moduleId) onSelectModule(item.moduleId);
          if (typeof item.linkedKpiIndex === 'number') onSelectKpi(item.linkedKpiIndex);
          onNavigate(item.route);
        },
      }))
      .slice(0, 6);
  }, [remoteResults, query, localSearchItems, user, onNavigate, onSelectCohort, onSelectKpi, onSelectModule]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && filteredItems.length > 0) {
      e.preventDefault();
      filteredItems[0].action();
      setQuery('');
      setSearchFocused(false);
    } else if (e.key === 'Escape') {
      setSearchFocused(false);
    }
  };

  const handleNavClick = (route: PageRoute, cohortId?: CohortId) => {
    if (cohortId) onSelectCohort(cohortId);
    onNavigate(route);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    if (currentRoute === '/console' || currentRoute === '/resources') {
      onNavigate('/');
    }
  };

  const linkClass = (active: boolean) =>
    `text-[14px] font-semibold tracking-normal transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 inline-flex items-center gap-0.5 cursor-pointer ${
      active
        ? 'text-royal-primary border-royal-vivid'
        : 'text-ink-secondary hover:text-royal-primary border-transparent'
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full max-w-full bg-surface-white/95 backdrop-blur-sm border-b border-border-soft"
    >
      {/* Mobile Editorial Header (< lg) */}
      <div className="lg:hidden px-5 py-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="flex flex-col min-w-0"
          >
            <span className="text-[18px] font-extrabold tracking-tight uppercase text-ink-primary leading-tight">
              Vel Academy
            </span>
            <span className="text-[10px] font-semibold tracking-[0.8px] text-royal-vivid uppercase">
              25+ YEARS OF EXCELLENCE
            </span>
          </a>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              aria-expanded={mobileSearchOpen}
              className="w-9 h-9 rounded-full flex items-center justify-center text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                search
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                user ? handleNavClick('/console') : onOpenModal('Vel Academy Portal Login', 'login')
              }
              aria-label={user ? 'Open Portal Console' : 'Portal Sign In'}
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {user ? 'admin_panel_settings' : 'person'}
              </span>
              {user && (
                <span
                  className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-pos"
                  aria-hidden="true"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full flex items-center justify-center text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Mobile Search Bar */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: SMOOTH_EASE }}
              className="overflow-visible relative"
            >
              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-subtle border border-border-soft focus-within:border-royal-vivid focus-within:bg-surface-white transition-colors">
                  <span
                    className="material-symbols-outlined text-base text-ink-secondary"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                    onKeyDown={handleKeyDown}
                    aria-label="Search JEE, NEET, crash courses, or admissions"
                    placeholder="Search JEE, NEET, crash courses..."
                    className="w-full bg-transparent border-0 p-0 text-xs text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:ring-0"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setQuery('')}
                      className="text-ink-secondary hover:text-ink-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        close
                      </span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleNavClick('/admissions')}
                  className="px-3.5 py-2 rounded-full bg-royal-vivid text-surface-white text-[11px] font-bold whitespace-nowrap cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>

              {searchFocused && query.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 rounded-xl bg-surface-white border border-border-soft soft-card-shadow py-1.5 z-50">
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          item.action();
                          setQuery('');
                          setSearchFocused(false);
                          setMobileSearchOpen(false);
                        }}
                        className="w-full px-3.5 py-2 text-left hover:bg-royal-light/60 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="text-xs font-semibold text-ink-primary truncate">
                          {item.label}
                        </span>
                        <span className="text-[11px] text-royal-vivid whitespace-nowrap shrink-0">
                          {item.category}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-3.5 py-2.5 text-xs text-ink-secondary">
                      No matching programme or page found.
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Header (>= lg) */}
      <div className="hidden lg:flex max-w-[1280px] mx-auto px-6 h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNavClick('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-8 h-8 rounded-DEFAULT bg-royal-primary flex items-center justify-center text-surface-white">
              <span
                className="material-symbols-outlined material-symbols-filled text-lg"
                aria-hidden="true"
              >
                school
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-[17px] font-extrabold tracking-tight text-ink-primary whitespace-nowrap leading-none">
                Vel Academy
              </span>
              <span className="text-[9px] font-bold tracking-[0.7px] text-royal-vivid uppercase whitespace-nowrap mt-0.5">
                25+ Years Excellence
              </span>
            </div>
          </a>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-5">
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                handleNavClick('/');
              }}
              aria-current={currentRoute === '/' ? 'page' : undefined}
              className={linkClass(currentRoute === '/')}
            >
              Home
            </a>

            <a
              href="/about"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                handleNavClick('/about');
              }}
              aria-current={currentRoute === '/about' ? 'page' : undefined}
              className={linkClass(currentRoute === '/about')}
            >
              About
            </a>

            {/* Courses ▾ Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('courses')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'courses' ? null : prev))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'courses'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'courses' ? null : 'courses'))
                }
                className={linkClass(isCoursesActive)}
              >
                <span>Courses</span>
                <span
                  className={`material-symbols-outlined text-base transition-transform ${
                    openDropdown === 'courses' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              <AnimatePresence>
                {openDropdown === 'courses' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-80 z-50"
                  >
                    <div className="p-2 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-0.5">
                      {COURSES_ITEMS.map((item) => {
                        const isItemActive = currentRoute === item.route;
                        return (
                          <a
                            key={item.route}
                            href={item.route}
                            role="menuitem"
                            onClick={(e) => {
                              if (
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey ||
                                e.button !== 0
                              ) {
                                return;
                              }
                              e.preventDefault();
                              handleNavClick(item.route, item.cohortId);
                            }}
                            className={`flex items-start gap-3 p-2.5 rounded-DEFAULT transition-colors ${
                              isItemActive
                                ? 'bg-royal-light text-royal-primary'
                                : 'hover:bg-surface-subtle text-ink-primary'
                            }`}
                          >
                            <span className="w-8 h-8 rounded-DEFAULT bg-royal-light/80 text-royal-vivid flex items-center justify-center shrink-0 mt-0.5">
                              <span className="material-symbols-outlined text-base" aria-hidden="true">
                                {item.icon}
                              </span>
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold">{item.label}</span>
                              <span className="text-[11px] text-ink-secondary leading-snug">
                                {item.description}
                              </span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="/faculty"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                handleNavClick('/faculty');
              }}
              aria-current={currentRoute === '/faculty' ? 'page' : undefined}
              className={linkClass(currentRoute === '/faculty')}
            >
              Faculty
            </a>

            {/* Results ▾ Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('results')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'results' ? null : prev))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'results'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'results' ? null : 'results'))
                }
                className={linkClass(isResultsActive)}
              >
                <span>Results</span>
                <span
                  className={`material-symbols-outlined text-base transition-transform ${
                    openDropdown === 'results' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              <AnimatePresence>
                {openDropdown === 'results' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="p-2 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-0.5">
                      {RESULTS_ITEMS.map((item) => {
                        const isItemActive = currentRoute === item.route;
                        return (
                          <a
                            key={item.route}
                            href={item.route}
                            role="menuitem"
                            onClick={(e) => {
                              if (
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey ||
                                e.button !== 0
                              ) {
                                return;
                              }
                              e.preventDefault();
                              handleNavClick(item.route);
                            }}
                            className={`flex items-start gap-3 p-2.5 rounded-DEFAULT transition-colors ${
                              isItemActive
                                ? 'bg-royal-light text-royal-primary'
                                : 'hover:bg-surface-subtle text-ink-primary'
                            }`}
                          >
                            <span className="w-8 h-8 rounded-DEFAULT bg-royal-light/80 text-royal-vivid flex items-center justify-center shrink-0 mt-0.5">
                              <span className="material-symbols-outlined text-base" aria-hidden="true">
                                {item.icon}
                              </span>
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold">{item.label}</span>
                              <span className="text-[11px] text-ink-secondary leading-snug">
                                {item.description}
                              </span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resources ▾ Dropdown (shown ONLY after sign-in) */}
            {user && (
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('resources')}
                onMouseLeave={() => setOpenDropdown((prev) => (prev === 'resources' ? null : prev))}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === 'resources'}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'resources' ? null : 'resources'))
                  }
                  className={linkClass(isResourcesActive)}
                >
                  <span>Resources</span>
                  <span
                    className={`material-symbols-outlined text-base transition-transform ${
                      openDropdown === 'resources' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                <AnimatePresence>
                  {openDropdown === 'resources' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                      role="menu"
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="p-2 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-0.5">
                        {RESOURCES_ITEMS.map((item) => {
                          const isItemActive = currentRoute === item.route;
                          return (
                            <a
                              key={item.route}
                              href={item.route}
                              role="menuitem"
                              onClick={(e) => {
                                if (
                                  e.metaKey ||
                                  e.ctrlKey ||
                                  e.shiftKey ||
                                  e.altKey ||
                                  e.button !== 0
                                ) {
                                  return;
                                }
                                e.preventDefault();
                                handleNavClick(item.route);
                              }}
                              className={`flex items-start gap-3 p-2.5 rounded-DEFAULT transition-colors ${
                                isItemActive
                                  ? 'bg-royal-light text-royal-primary'
                                  : 'hover:bg-surface-subtle text-ink-primary'
                              }`}
                            >
                              <span className="w-8 h-8 rounded-DEFAULT bg-royal-light/80 text-royal-vivid flex items-center justify-center shrink-0 mt-0.5">
                                <span className="material-symbols-outlined text-base" aria-hidden="true">
                                  {item.icon}
                                </span>
                              </span>
                              <div className="flex flex-col">
                                <span className="text-xs font-bold">{item.label}</span>
                                <span className="text-[11px] text-ink-secondary leading-snug">
                                  {item.description}
                                </span>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <a
              href="/admissions"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                handleNavClick('/admissions');
              }}
              aria-current={currentRoute === '/admissions' ? 'page' : undefined}
              className={linkClass(currentRoute === '/admissions')}
            >
              Admissions
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                handleNavClick('/contact');
              }}
              aria-current={currentRoute === '/contact' ? 'page' : undefined}
              className={linkClass(currentRoute === '/contact')}
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative hidden xl:block">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-subtle border border-border-soft w-44 focus-within:border-royal-vivid focus-within:bg-surface-white transition-colors">
              <span
                className="material-symbols-outlined text-base text-ink-secondary"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onKeyDown={handleKeyDown}
                aria-label="Search Vel Academy programmes"
                placeholder="Search programmes..."
                className="w-full bg-transparent border-0 p-0 text-xs text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:ring-0"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="text-ink-secondary hover:text-ink-primary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>

            {searchFocused && query.trim().length > 0 && (
              <div className="absolute right-0 mt-2 w-72 rounded-md bg-surface-white border border-border-soft soft-card-shadow py-1.5 z-50">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        item.action();
                        setQuery('');
                        setSearchFocused(false);
                      }}
                      className="w-full px-3.5 py-2 text-left hover:bg-royal-light/60 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-semibold text-ink-primary truncate">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-royal-vivid whitespace-nowrap shrink-0">
                        {item.category}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="px-3.5 py-2.5 text-xs text-ink-secondary">
                    No matching programme or page found.
                  </div>
                )}
              </div>
            )}
          </div>

          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('/console')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  admin_panel_settings
                </span>
                <span>Portal</span>
              </button>
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="px-2 py-1.5 text-xs font-semibold text-ink-secondary hover:text-rose-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal('Vel Academy Portal Login', 'login')}
              className="hidden sm:inline-flex px-2.5 py-2 text-[14px] font-semibold tracking-normal text-ink-primary hover:text-royal-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log in
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenModal('Vel Academy Admission Enquiry', 'demo')}
            className="px-4 xl:px-5 py-2 rounded-full bg-royal-vivid text-surface-white text-[13.5px] font-semibold leading-[1.4] tracking-normal shadow-[0_10px_22px_-8px_rgba(29,78,216,0.45)] hover:bg-royal-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-DEFAULT bg-surface-subtle border border-border-soft flex items-center justify-center text-ink-primary hover:text-royal-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            className="lg:hidden overflow-hidden border-t border-border-soft bg-surface-white"
          >
            <div className="px-6 py-4 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => handleNavClick('/')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                  currentRoute === '/'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('/about')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                  currentRoute === '/about'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                About Us
              </button>

              {/* Mobile Courses Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === 'courses' ? null : 'courses'))
                  }
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                    isCoursesActive
                      ? 'bg-royal-light text-royal-primary'
                      : 'text-ink-secondary hover:bg-surface-subtle'
                  }`}
                >
                  <span>Courses</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {mobileExpanded === 'courses' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {mobileExpanded === 'courses' && (
                  <div className="pl-4 py-1 flex flex-col gap-1">
                    {COURSES_ITEMS.map((item) => (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => handleNavClick(item.route, item.cohortId)}
                        className="w-full text-left px-3 py-1.5 rounded-DEFAULT text-[13px] font-semibold text-ink-secondary hover:text-royal-primary hover:bg-surface-subtle cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('/faculty')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                  currentRoute === '/faculty'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Our Faculty
              </button>

              {/* Mobile Results Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === 'results' ? null : 'results'))
                  }
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                    isResultsActive
                      ? 'bg-royal-light text-royal-primary'
                      : 'text-ink-secondary hover:bg-surface-subtle'
                  }`}
                >
                  <span>Results &amp; Testimonials</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {mobileExpanded === 'results' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {mobileExpanded === 'results' && (
                  <div className="pl-4 py-1 flex flex-col gap-1">
                    {RESULTS_ITEMS.map((item) => (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => handleNavClick(item.route)}
                        className="w-full text-left px-3 py-1.5 rounded-DEFAULT text-[13px] font-semibold text-ink-secondary hover:text-royal-primary hover:bg-surface-subtle cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Resources Accordion (shown ONLY after sign-in) */}
              {user && (
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) => (prev === 'resources' ? null : 'resources'))
                    }
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                      isResourcesActive
                        ? 'bg-royal-light text-royal-primary'
                        : 'text-ink-secondary hover:bg-surface-subtle'
                    }`}
                  >
                    <span>Resources</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      {mobileExpanded === 'resources' ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {mobileExpanded === 'resources' && (
                    <div className="pl-4 py-1 flex flex-col gap-1">
                      {RESOURCES_ITEMS.map((item) => (
                        <button
                          key={item.route}
                          type="button"
                          onClick={() => handleNavClick(item.route)}
                          className="w-full text-left px-3 py-1.5 rounded-DEFAULT text-[13px] font-semibold text-ink-secondary hover:text-royal-primary hover:bg-surface-subtle cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => handleNavClick('/admissions')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                  currentRoute === '/admissions'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Admissions
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('/contact')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold tracking-normal cursor-pointer ${
                  currentRoute === '/contact'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Contact Us
              </button>

              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    void handleLogout();
                  }}
                  className="sm:hidden w-full text-left px-3 py-2 rounded-DEFAULT text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  Sign out ({user.directorName})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal('Vel Academy Portal Login', 'login');
                  }}
                  className="sm:hidden w-full text-left px-3 py-2 rounded-DEFAULT text-sm font-semibold text-royal-primary hover:bg-surface-subtle cursor-pointer"
                >
                  Portal Log in
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
