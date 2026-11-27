import {
  Database,
  FileSpreadsheet,
  PieChart,
  PlusCircle,
  Truck,
  X,
} from 'lucide-react';
import type { SectionId } from '../../types/transport';

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; icon: typeof PieChart }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: PieChart },
  { id: 'newTrip', label: 'Add New Trip', icon: PlusCircle },
  { id: 'summary', label: 'PR Summary', icon: FileSpreadsheet },
  { id: 'masterData', label: 'Master Data', icon: Database },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {isOpenMobile && (
        <div
          className="no-print fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col bg-slate-900 text-white transition-transform duration-200 lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-6">
          <div className="flex items-center gap-3">
            <Truck className="h-6 w-6 shrink-0 text-blue-500" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-wide whitespace-nowrap text-white">
              OMEGA LINE
            </h2>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 py-5" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3.5 px-5 py-3.5 text-left text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-slate-400 hover:bg-white/8 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-blue-400' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-5 py-4 text-xs text-slate-500">
          <p>Transport Mgmt v2.5</p>
          <p className="mt-0.5">© Omega Line Ltd.</p>
          <p className="mt-2 font-semibold text-blue-400">
            Developed by Rashmi Peiris
          </p>
        </div>
      </aside>
    </>
  );
}
