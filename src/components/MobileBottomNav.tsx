import React from 'react';
import type { PageRoute } from '../router';

interface MobileBottomNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenLogin: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentRoute,
  onNavigate,
}) => {
  const isCourses = currentRoute === '/courses' || currentRoute.startsWith('/courses/');
  const isBlog = currentRoute === '/blog' || currentRoute.startsWith('/blog/');
  const isAdmissions =
    currentRoute === '/admissions' ||
    currentRoute === '/contact-us' ||
    currentRoute === '/contact';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-white/95 backdrop-blur-md border-t border-border-soft shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 items-end">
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

        <div className="flex flex-col items-center justify-end -mt-5">
          <button
            type="button"
            onClick={() => onNavigate('/admissions')}
            aria-label="Admissions & Contact"
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ring-4 ring-surface-white transition-transform active:scale-95 cursor-pointer ${
              isAdmissions
                ? 'bg-royal-vivid text-surface-white'
                : 'bg-royal-primary text-surface-white hover:bg-royal-vivid'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              edit_document
            </span>
          </button>
          <span
            className={`text-[10px] mt-1 ${
              isAdmissions ? 'font-bold text-royal-primary' : 'font-semibold text-ink-secondary'
            }`}
          >
            Admissions
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] cursor-pointer transition-colors ${
            isBlog
              ? 'text-royal-primary font-bold'
              : 'text-ink-secondary hover:text-royal-primary font-medium'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[21px] ${
              isBlog ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            article
          </span>
          <span>Blog</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/faq')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] cursor-pointer transition-colors ${
            currentRoute === '/faq'
              ? 'text-royal-primary font-bold'
              : 'text-ink-secondary hover:text-royal-primary font-medium'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[21px] ${
              currentRoute === '/faq' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            help
          </span>
          <span>FAQs</span>
        </button>
      </div>
    </nav>
  );
};
