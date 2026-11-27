import { Menu } from 'lucide-react';
import type { SectionId } from '../../types/transport';

interface HeaderProps {
  activeSection: SectionId;
  onOpenMobileMenu: () => void;
}

const SECTION_TITLES: Record<SectionId, string> = {
  dashboard: 'Dashboard Overview',
  newTrip: 'Enter New Trip Record',
  summary: 'SAP PR Summary & Billing Sheet',
  masterData: 'Master System Settings',
};

export function Header({ activeSection, onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="no-print mb-6 flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {SECTION_TITLES[activeSection]}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Transport Logistics & Accounting System
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
          OL
        </div>
        <span className="hidden whitespace-nowrap sm:inline">
          Transport Admin
        </span>
      </div>
    </header>
  );
}
