import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTakshila } from '../context/TakshilaContext';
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
    description: 'Overview of JEE, NEET, 2027 crash courses & academic tuitions',
    icon: 'grid_view',
  },
  {
    route: '/courses/jee-coaching',
    label: 'JEE Main & Advanced Coaching',
    description: 'Engineering entrance preparation in Physics, Chemistry & Maths',
    icon: 'calculate',
    cohortId: 'jee-main',
  },
  {
    route: '/courses/neet-coaching',
    label: 'NEET UG Coaching',
    description: 'Medical entrance coaching in Physics, Chemistry & Biology',
    icon: 'biotech',
    cohortId: 'neet',
  },
  {
    route: '/courses/jee-crash-course',
    label: 'JEE Crash Course 2027',
    description: 'Intensive PCM revision, past papers & mock examinations',
    icon: 'bolt',
  },
  {
    route: '/courses/neet-crash-course',
    label: 'NEET Crash Course 2027',
    description: 'Intensive NCERT Biology, Chemistry & Physics sprint',
    icon: 'flash_on',
  },
  {
    route: '/courses/academic-tuitions',
    label: 'Academic Tuitions',
    description: 'School, higher secondary & board exam fundamentals',
    icon: 'menu_book',
  },
];

const RESOURCES_ITEMS: DropdownOption[] = [
  {
    route: '/resources',
    label: 'Member Study Resources',
    description: 'Member guides, study templates & portal tools',
    icon: 'folder_shared',
  },
  {
    route: '/kpi-studio',
    label: 'Performance Studio',
    description: 'Interactive student forecasts & score breakdowns',
    icon: 'analytics',
  },
  {
    route: '/console',
    label: 'Director & Portal Console',
    description: 'Manage batches, OMR archives & admission enquiries',
    icon: 'admin_panel_settings',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenModal,
  onSelectCohort,
}) => {
  const { user, logout } = useTakshila();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'courses' | 'resources' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<'courses' | 'resources' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isAboutActive = currentRoute === '/about-us' || currentRoute === '/about';
  const isCoursesActive = currentRoute === '/courses' || currentRoute.startsWith('/courses/');
  const isBlogActive = currentRoute === '/blog' || currentRoute.startsWith('/blog/');
  const isAdmissionsActive =
    currentRoute === '/admissions' ||
    currentRoute === '/contact-us' ||
    currentRoute === '/contact';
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

  const pillLinkClass = (active: boolean) =>
    `px-3.5 py-1.5 rounded-full text-[13.5px] font-semibold tracking-normal transition-all duration-200 whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-vivid ${
      active
        ? 'bg-surface-white text-royal-primary shadow-[0_2px_10px_-3px_rgba(30,58,138,0.22)] ring-1 ring-[#DBEAFE]'
        : 'text-ink-secondary hover:text-royal-primary hover:bg-surface-white/75'
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full max-w-full bg-surface-white/92 backdrop-blur-[12px] border-b border-[#E2E8F0]/90 text-ink-primary shadow-[0_1px_18px_-12px_rgba(15,23,42,0.16)] transition-colors duration-300"
    >
      {/* Mobile Header (< lg) */}
      <div className="lg:hidden px-5 sm:px-6 py-3 flex items-center justify-between gap-2 max-w-7xl mx-auto">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="flex items-center gap-2.5 min-w-0"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-royal-primary to-royal-vivid flex items-center justify-center text-surface-white shadow-[0_6px_14px_-6px_rgba(29,78,216,0.45)] shrink-0">
            <span
              className="material-symbols-outlined material-symbols-filled text-[17px] w-[18px] h-[18px] inline-flex items-center justify-center overflow-hidden"
              aria-hidden="true"
            >
              school
            </span>
          </span>
          <span className="text-[17.5px] font-extrabold tracking-[-0.02em] leading-none truncate text-ink-primary">
            Vel Academy
          </span>
        </a>

        <div className="flex items-center gap-1 shrink-0">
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

      {/* Desktop Header (>= lg): Left Brand | Centered Navigation Pill | Right Actions */}
      <div
        className={`hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-4 max-w-7xl mx-auto px-6 transition-[height] duration-300 ${
          scrolled ? 'h-[60px]' : 'h-[68px]'
        }`}
      >
        {/* Left Zone: Clean Single-Line Brand Lockup */}
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            handleNavClick('/');
          }}
          className="justify-self-start flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-vivid rounded-xl"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-royal-primary to-royal-vivid flex items-center justify-center text-surface-white shadow-[0_6px_16px_-6px_rgba(29,78,216,0.48)] group-hover:scale-105 transition-transform">
            <span
              className="material-symbols-outlined material-symbols-filled text-[19px] w-[20px] h-[20px] inline-flex items-center justify-center overflow-hidden"
              aria-hidden="true"
            >
              school
            </span>
          </span>
          <span className="font-sans text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap leading-none text-ink-primary">
            Vel Academy
          </span>
        </a>

        {/* Middle Zone: Centered Executive Navigation Pill */}
        <nav
          aria-label="Primary"
          className="justify-self-center inline-flex items-center gap-0.5 p-1 rounded-full border bg-[#F4F7FC]/95 border-[#DBEAFE] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNavClick('/');
            }}
            aria-current={currentRoute === '/' ? 'page' : undefined}
            className={pillLinkClass(currentRoute === '/')}
          >
            Home
          </a>

          <a
            href="/about-us"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNavClick('/about-us');
            }}
            aria-current={isAboutActive ? 'page' : undefined}
            className={pillLinkClass(isAboutActive)}
          >
            About
          </a>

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
              className={pillLinkClass(isCoursesActive)}
            >
              <span>Courses</span>
              <span
                className={`material-symbols-outlined text-[16px] w-4 h-4 inline-flex items-center justify-center overflow-hidden transition-transform duration-200 ${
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
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-80 z-50"
                >
                  <div className="p-2 rounded-2xl bg-surface-white border border-[#DBEAFE] shadow-[0_20px_44px_-16px_rgba(15,23,42,0.18)] flex flex-col gap-0.5">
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
                          className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                            isItemActive
                              ? 'bg-royal-light text-royal-primary'
                              : 'hover:bg-surface-subtle text-ink-primary'
                          }`}
                        >
                          <span className="w-8 h-8 rounded-lg bg-royal-light/90 text-royal-vivid flex items-center justify-center shrink-0 mt-0.5">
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
            href="/blog"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNavClick('/blog');
            }}
            aria-current={isBlogActive ? 'page' : undefined}
            className={pillLinkClass(isBlogActive)}
          >
            Blog
          </a>

          <a
            href="/faq"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNavClick('/faq');
            }}
            aria-current={currentRoute === '/faq' ? 'page' : undefined}
            className={pillLinkClass(currentRoute === '/faq')}
          >
            FAQs
          </a>

          {/* Resources Dropdown (shown ONLY after sign-in) */}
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
                className={pillLinkClass(isResourcesActive)}
              >
                <span>Resources</span>
                <span
                  className={`material-symbols-outlined text-[16px] w-4 h-4 inline-flex items-center justify-center overflow-hidden transition-transform duration-200 ${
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
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-72 z-50"
                  >
                    <div className="p-2 rounded-2xl bg-surface-white border border-[#DBEAFE] shadow-[0_20px_44px_-16px_rgba(15,23,42,0.18)] flex flex-col gap-0.5">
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
                            className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                              isItemActive
                                ? 'bg-royal-light text-royal-primary'
                                : 'hover:bg-surface-subtle text-ink-primary'
                            }`}
                          >
                            <span className="w-8 h-8 rounded-lg bg-royal-light/90 text-royal-vivid flex items-center justify-center shrink-0 mt-0.5">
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
            aria-current={isAdmissionsActive ? 'page' : undefined}
            className={pillLinkClass(isAdmissionsActive)}
          >
            Admissions &amp; Contact
          </a>
        </nav>

        {/* Right Zone: Account + Primary CTA */}
        <div className="justify-self-end flex items-center gap-2.5 shrink-0">
          {user ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleNavClick('/console')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors whitespace-nowrap cursor-pointer"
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
              className="px-3 py-1.5 rounded-full text-[13.5px] font-semibold tracking-normal text-ink-primary hover:text-royal-primary hover:bg-[#F4F7FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-vivid"
            >
              Log in
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenModal('Vel Academy Admission Enquiry', 'demo')}
            className="px-4.5 py-2 rounded-full bg-royal-vivid text-surface-white text-[13.5px] font-semibold leading-[1.35] tracking-normal shadow-[0_10px_22px_-8px_rgba(29,78,216,0.48)] hover:bg-royal-primary hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-vivid focus-visible:ring-offset-2"
          >
            Enquire Now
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
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
                  currentRoute === '/'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('/about-us')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
                  isAboutActive
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                About Us
              </button>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === 'courses' ? null : 'courses'))
                  }
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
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
                onClick={() => handleNavClick('/blog')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
                  isBlogActive
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Learning Hub (Blog)
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('/faq')}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
                  currentRoute === '/faq'
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                FAQs
              </button>

              {user && (
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) => (prev === 'resources' ? null : 'resources'))
                    }
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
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
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-[14px] font-semibold cursor-pointer ${
                  isAdmissionsActive
                    ? 'bg-royal-light text-royal-primary'
                    : 'text-ink-secondary hover:bg-surface-subtle'
                }`}
              >
                Admissions &amp; Contact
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
