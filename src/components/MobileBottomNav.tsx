import React from 'react';
import { useTakshila } from '../context/TakshilaContext';
import type { PageRoute } from '../router';

interface MobileBottomNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenLogin: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentRoute,
  onNavigate,
  onOpenLogin,
}) => {
  const { user } = useTakshila();

  const isCourses = currentRoute === '/courses' || currentRoute.startsWith('/courses/') || currentRoute === '/modules';
  const isResults = currentRoute === '/results' || currentRoute === '/academies';
  const isProfile = currentRoute === '/console' || currentRoute === '/contact';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-white/95 backdrop-blur-md border-t border-border-soft shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 items-end">
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] cursor-pointer transition-colors ${
            currentRoute === '/'
              ? 'text-royal-primary font-bold'
              : 'text-ink-secondary hover:text-royal-primary font-medium'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[21px] ${
              currentRoute === '/' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            home
          </span>
          <span>Home</span>
        </button>

        {/* 2. Courses */}
        <button
          type="button"
          onClick={() => onNavigate('/courses')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] cursor-pointer transition-colors ${
            isCourses
              ? 'text-royal-primary font-bold'
              : 'text-ink-secondary hover:text-royal-primary font-medium'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[21px] ${
              isCourses ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            menu_book
          </span>
          <span>Courses</span>
        </button>

        {/* 3. Center Elevated Action: KPI Studio */}
        <div className="flex flex-col items-center justify-end -mt-5">
          <button
            type="button"
            onClick={() => onNavigate('/kpi-studio')}
            aria-label="Open Live KPI Studio"
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ring-4 ring-surface-white transition-transform active:scale-95 cursor-pointer ${
              currentRoute === '/kpi-studio'
                ? 'bg-royal-vivid text-surface-white'
                : 'bg-royal-primary text-surface-white hover:bg-royal-vivid'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              analytics
            </span>
          </button>
          <span
            className={`text-[10px] mt-1 ${
              currentRoute === '/kpi-studio'
                ? 'font-bold text-royal-primary'
                : 'font-semibold text-ink-secondary'
            }`}
          >
            Studio
          </span>
        </div>

        {/* 4. Results */}
        <button
          type="button"
          onClick={() => onNavigate('/results')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] cursor-pointer transition-colors ${
            isResults
              ? 'text-royal-primary font-bold'
              : 'text-ink-secondary hover:text-royal-primary font-medium'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[21px] ${
              isResults ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            emoji_events
          </span>
          <span>Results</span>
        </button>

        {/* 5. Profile / Console */}
        <button
          type="button"
          onClick={() => (user ? onNavigate('/console') : onOpenLogin())}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] cursor-pointer transition-colors ${
            isProfile
              ? 'text-royal-primary font-bold'
              : 'text-ink-secondary hover:text-royal-primary font-medium'
          }`}
        >
          <span className="relative">
            <span
              className={`material-symbols-outlined text-[21px] ${
                isProfile ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              person
            </span>
            {user && (
              <span
                className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-emerald-pos ring-2 ring-surface-white"
                aria-hidden="true"
              />
            )}
          </span>
          <span>{user ? 'Console' : 'Account'}</span>
        </button>
      </div>
    </nav>
  );
};

