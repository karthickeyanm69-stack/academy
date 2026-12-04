import React, { useMemo, useState } from 'react';
import { COHORT_DATA, CohortId, CORE_MODULES } from '../data/takshilaData';
import { PageRoute } from '../router';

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

const NAV_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: '/modules', label: 'Modules' },
  { route: '/kpi-studio', label: 'KPI Studio' },
  { route: '/academies', label: 'Academies' },
  { route: '/pricing', label: 'Pricing' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenModal,
  onSelectCohort,
  onSelectKpi,
  onSelectModule,
}) => {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchItems: SearchItem[] = useMemo(() => {
    const items: SearchItem[] = [];

    (['neet', 'jee-main', 'jee-adv'] as CohortId[]).forEach((cohortId) => {
      const cohort = COHORT_DATA[cohortId];
      items.push({
        id: `cohort-${cohortId}`,
        label: `${cohort.tag} — ${cohort.batchName}`,
        category: 'KPI Studio',
        action: () => {
          onSelectCohort(cohortId);
          onNavigate('/kpi-studio');
        },
      });
    });

    CORE_MODULES.forEach((mod) => {
      items.push({
        id: `mod-${mod.id}`,
        label: mod.title,
        category: 'Module',
        action: () => {
          onSelectModule(mod.id);
          onSelectKpi(mod.linkedKpiIndex);
          onNavigate('/modules');
        },
      });
    });

    items.push(
      {
        id: 'nav-academies',
        label: 'Partner Academies & Kota Case Studies',
        category: 'Academies',
        action: () => onNavigate('/academies'),
      },
      {
        id: 'nav-pricing',
        label: 'Institute Plans & ROI Calculator',
        category: 'Pricing',
        action: () => onNavigate('/pricing'),
      },
    );

    return items;
  }, [onNavigate, onSelectCohort, onSelectKpi, onSelectModule]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query, searchItems]);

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

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-white/95 backdrop-blur-sm border-b border-border-soft">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <a
            href="#/"
            onClick={(e) => {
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
            <span className="text-lg font-extrabold tracking-tight text-royal-primary whitespace-nowrap">
              Takshila IQ
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={`#${link.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'font-bold text-royal-primary border-royal-vivid'
                      : 'font-medium text-ink-secondary hover:text-royal-primary border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-subtle border border-border-soft w-64 focus-within:border-royal-vivid focus-within:bg-surface-white transition-colors">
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
                aria-label="Search NEET or JEE analytics"
                placeholder="Search NEET, JEE, or OMR KPIs..."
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
                    No matching KPI or exam track found.
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('Director Login', 'login')}
            className="hidden sm:inline-flex px-3 py-2 text-sm font-semibold text-ink-primary hover:text-royal-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Log in
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('Book Academy Demo', 'demo')}
            className="px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-sm font-semibold hover:bg-royal-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Demo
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
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border-soft bg-surface-white px-6 py-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className={`w-full text-left px-3 py-2 rounded-DEFAULT text-sm cursor-pointer ${
              currentRoute === '/'
                ? 'bg-royal-light text-royal-primary font-bold'
                : 'text-ink-secondary hover:bg-surface-subtle font-medium'
            }`}
          >
            Home
          </button>
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleNavClick(link.route)}
                className={`w-full text-left px-3 py-2 rounded-DEFAULT text-sm cursor-pointer ${
                  isActive
                    ? 'bg-royal-light text-royal-primary font-bold'
                    : 'text-ink-secondary hover:bg-surface-subtle font-medium'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal('Director Login', 'login');
            }}
            className="sm:hidden w-full text-left px-3 py-2 rounded-DEFAULT text-sm font-semibold text-royal-primary hover:bg-surface-subtle cursor-pointer"
          >
            Director Log in
          </button>
        </div>
      )}
    </header>
  );
};
