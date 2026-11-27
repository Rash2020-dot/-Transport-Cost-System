import { useState } from 'react';
import { ConfirmDialog } from './components/common/ConfirmDialog';
import { ToastContainer } from './components/common/ToastContainer';
import { DashboardView } from './components/dashboard/DashboardView';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { MasterDataView } from './components/master/MasterDataView';
import { SummaryView } from './components/summary/SummaryView';
import { NewTripView } from './components/trips/NewTripView';
import { useTransportStore } from './hooks/useTransportStore';
import type {
  ConfirmDialogState,
  SectionId,
  TripRecord,
} from './types/transport';

function getCurrentYearMonth(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

const INITIAL_CONFIRM_STATE: ConfirmDialogState = {
  isOpen: false,
  title: '',
  message: '',
  onConfirm: () => {},
};

export default function App() {
  const store = useTransportStore();
  const [activeSection, setActiveSection] = useState<SectionId>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [summaryMonth, setSummaryMonth] = useState<string>(() =>
    getCurrentYearMonth()
  );
  const [confirmDialog, setConfirmDialog] =
    useState<ConfirmDialogState>(INITIAL_CONFIRM_STATE);

  const openConfirm = (
    title: string,
    message: string,
    onConfirm: () => void,
    confirmLabel = 'Delete'
  ) => {
    setConfirmDialog({
      isOpen: true,
      title,
      message,
      confirmLabel,
      onConfirm,
    });
  };

  const closeConfirm = () => {
    setConfirmDialog(INITIAL_CONFIRM_STATE);
  };

  const handleSubmitTrip = (tripData: Omit<TripRecord, 'id'>) => {
    store.addTrip(tripData);
    if (tripData.date && tripData.date.length >= 7) {
      setSummaryMonth(tripData.date.slice(0, 7));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-[260px]">
        <main className="flex flex-1 flex-col justify-between p-5 sm:p-7">
          <div>
            <Header
              activeSection={activeSection}
              onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            />

            {activeSection === 'dashboard' && (
              <DashboardView
                trips={store.trips}
                drivers={store.drivers}
                locationsCount={store.locations.length}
              />
            )}

            {activeSection === 'newTrip' && (
              <NewTripView
                drivers={store.drivers}
                locations={store.locations}
                routePrices={store.routePrices}
                materialCodes={store.materialCodes}
                glAccounts={store.glAccounts}
                costCenters={store.costCenters}
                categories={store.categories}
                onSubmitTrip={handleSubmitTrip}
                onShowToast={store.showToast}
              />
            )}

            {activeSection === 'summary' && (
              <SummaryView
                drivers={store.drivers}
                trips={store.trips}
                selectedMonth={summaryMonth}
                onChangeMonth={setSummaryMonth}
                onShowToast={store.showToast}
                onRequestDeleteTrip={(trip) =>
                  openConfirm(
                    'Delete Trip Record',
                    `මෙම Trip Record එක ඉවත් කිරීමට ඔබට විශ්වාසද? (${trip.gatePass} - ${trip.date})`,
                    () => store.deleteTrip(trip.id)
                  )
                }
              />
            )}

            {activeSection === 'masterData' && (
              <MasterDataView
                drivers={store.drivers}
                locations={store.locations}
                routePrices={store.routePrices}
                materialCodes={store.materialCodes}
                glAccounts={store.glAccounts}
                costCenters={store.costCenters}
                categories={store.categories}
                onAddDriver={store.addDriver}
                onRequestDeleteDriver={(vendorNo, driverName) =>
                  openConfirm(
                    'Delete Driver',
                    `Remove vendor ${vendorNo} (${driverName}) from Master Data?`,
                    () => store.deleteDriver(vendorNo)
                  )
                }
                onAddLocation={store.addLocation}
                onRequestDeleteLocation={(locationName) =>
                  openConfirm(
                    'Delete Location',
                    `Remove location "${locationName}" from Master Data?`,
                    () => store.deleteLocation(locationName)
                  )
                }
                onAddMaterialCode={store.addMaterialCode}
                onRequestDeleteMaterialCode={(code) =>
                  openConfirm(
                    'Delete Material Code',
                    `Remove Material Code "${code}" from Master Data?`,
                    () => store.deleteMaterialCode(code)
                  )
                }
                onAddGlAccount={store.addGlAccount}
                onRequestDeleteGlAccount={(account) =>
                  openConfirm(
                    'Delete G/L Account',
                    `Remove G/L Account "${account}" from Master Data?`,
                    () => store.deleteGlAccount(account)
                  )
                }
                onAddCostCenter={store.addCostCenter}
                onRequestDeleteCostCenter={(costCenter) =>
                  openConfirm(
                    'Delete Cost Center',
                    `Remove Cost Center "${costCenter}" from Master Data?`,
                    () => store.deleteCostCenter(costCenter)
                  )
                }
                onAddCategory={store.addCategory}
                onRequestDeleteCategory={(category) =>
                  openConfirm(
                    'Delete Category',
                    `Remove Category "${category}" from Master Data?`,
                    () => store.deleteCategory(category)
                  )
                }
                onRequestRestoreDefaults={() =>
                  openConfirm(
                    'Restore Default Master Data',
                    'This will restore all default drivers, locations, route rates, material codes, G/L accounts, cost centers, and categories.',
                    store.restoreDefaultMasterData,
                    'Restore Defaults'
                  )
                }
              />
            )}
          </div>

          <footer className="no-print mt-8 border-t border-slate-200 pt-4 text-center text-[13px] text-slate-500">
            System Developed by <strong className="text-slate-700">Rashmi Peiris</strong>
          </footer>
        </main>
      </div>

      <ConfirmDialog dialog={confirmDialog} onClose={closeConfirm} />
      <ToastContainer toasts={store.toasts} onDismiss={store.dismissToast} />
    </div>
  );
}
