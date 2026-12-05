import React from 'react';
import type { PageRoute } from '../router';

interface TopAnnouncementBarProps {
  onNavigate: (route: PageRoute) => void;
}

export const TopAnnouncementBar: React.FC<TopAnnouncementBarProps> = ({ onNavigate }) => {
  return (
    <div className="bg-ink-primary text-surface-white border-b border-surface-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 text-[11.5px] sm:text-[12.5px]">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-badge text-[#78350F] font-bold uppercase tracking-[0.5px] text-[10px] sm:text-[11px] shrink-0">
            Admissions Open
          </span>
          <span className="hidden sm:inline font-semibold text-surface-white truncate">
            Vel Academy · 25+ Years of Excellence in Teaching
          </span>
          <span className="hidden md:inline text-surface-white/75 truncate">
            · JEE • NEET • Crash Courses • Academic Tuitions
          </span>
        </div>

        <a
          href="/admissions"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/admissions');
          }}
          className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] font-bold text-amber-badge hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <span>Enquire for Upcoming Batches</span>
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            arrow_forward
          </span>
        </a>
      </div>
    </div>
  );
};
