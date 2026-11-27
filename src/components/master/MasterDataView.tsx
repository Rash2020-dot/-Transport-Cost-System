import { Plus, RotateCcw, Search, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  DriversMap,
  MasterTabId,
  RoutePricesMap,
} from '../../types/transport';

interface MasterDataViewProps {
  drivers: DriversMap;
  locations: string[];
  routePrices: RoutePricesMap;
  materialCodes: string[];
  glAccounts: string[];
  costCenters: string[];
  categories: string[];
  onAddDriver: (vendorNo: string, name: string, vehicle: string) => boolean;
  onRequestDeleteDriver: (vendorNo: string, driverName: string) => void;
  onAddLocation: (locationName: string, basePrice: number) => boolean;
  onRequestDeleteLocation: (locationName: string) => void;
  onAddMaterialCode: (value: string) => boolean;
  onRequestDeleteMaterialCode: (value: string) => void;
  onAddGlAccount: (value: string) => boolean;
  onRequestDeleteGlAccount: (value: string) => void;
  onAddCostCenter: (value: string) => boolean;
  onRequestDeleteCostCenter: (value: string) => void;
  onAddCategory: (value: string) => boolean;
  onRequestDeleteCategory: (value: string) => void;
  onRequestRestoreDefaults: () => void;
}

const MASTER_TABS: { id: MasterTabId; label: string }[] = [
  { id: 'drivers', label: 'Drivers' },
  { id: 'locations', label: 'Locations' },
  { id: 'materials', label: 'Material Codes' },
  { id: 'glAccounts', label: 'G/L Accounts' },
  { id: 'costCenters', label: 'Cost Centers' },
  { id: 'categories', label: 'Category' },
];

export function MasterDataView({
  drivers,
  locations,
  routePrices,
  materialCodes,
  glAccounts,
  costCenters,
  categories,
  onAddDriver,
  onRequestDeleteDriver,
  onAddLocation,
  onRequestDeleteLocation,
  onAddMaterialCode,
  onRequestDeleteMaterialCode,
  onAddGlAccount,
  onRequestDeleteGlAccount,
  onAddCostCenter,
  onRequestDeleteCostCenter,
  onAddCategory,
  onRequestDeleteCategory,
  onRequestRestoreDefaults,
}: MasterDataViewProps) {
  const [activeTab, setActiveTab] = useState<MasterTabId>('drivers');
  const [searchQuery, setSearchQuery] = useState('');

  const [newVendorNo, setNewVendorNo] = useState('');
  const [newDriverName, setNewDriverName] = useState('');
  const [newVehicleNo, setNewVehicleNo] = useState('');

  const [newLocName, setNewLocName] = useState('');
  const [newLocPrice, setNewLocPrice] = useState('');

  const [newMatCode, setNewMatCode] = useState('');
  const [newGlAcc, setNewGlAcc] = useState('');
  const [newCostCenter, setNewCostCenter] = useState('');
  const [newCategory, setNewCategory] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDrivers = useMemo(() => {
    const entries = Object.entries(drivers);
    if (!normalizedQuery) return entries;
    return entries.filter(
      ([vendorNo, driver]) =>
        vendorNo.toLowerCase().includes(normalizedQuery) ||
        driver.name.toLowerCase().includes(normalizedQuery) ||
        driver.vehicle.toLowerCase().includes(normalizedQuery)
    );
  }, [drivers, normalizedQuery]);

  const filteredLocations = useMemo(() => {
    if (!normalizedQuery) return locations;
    return locations.filter((loc) =>
      loc.toLowerCase().includes(normalizedQuery)
    );
  }, [locations, normalizedQuery]);

  const filteredMaterials = useMemo(() => {
    if (!normalizedQuery) return materialCodes;
    return materialCodes.filter((item) =>
      item.toLowerCase().includes(normalizedQuery)
    );
  }, [materialCodes, normalizedQuery]);

  const filteredGlAccounts = useMemo(() => {
    if (!normalizedQuery) return glAccounts;
    return glAccounts.filter((item) =>
      item.toLowerCase().includes(normalizedQuery)
    );
  }, [glAccounts, normalizedQuery]);

  const filteredCostCenters = useMemo(() => {
    if (!normalizedQuery) return costCenters;
    return costCenters.filter((item) =>
      item.toLowerCase().includes(normalizedQuery)
    );
  }, [costCenters, normalizedQuery]);

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return categories;
    return categories.filter((item) =>
      item.toLowerCase().includes(normalizedQuery)
    );
  }, [categories, normalizedQuery]);

  const handleTabChange = (tabId: MasterTabId) => {
    setActiveTab(tabId);
    setSearchQuery('');
  };

  const handleSubmitDriver = (event: React.FormEvent) => {
    event.preventDefault();
    if (onAddDriver(newVendorNo, newDriverName, newVehicleNo)) {
      setNewVendorNo('');
      setNewDriverName('');
      setNewVehicleNo('');
    }
  };

  const handleSubmitLocation = (event: React.FormEvent) => {
    event.preventDefault();
    if (onAddLocation(newLocName, parseFloat(newLocPrice) || 0)) {
      setNewLocName('');
      setNewLocPrice('');
    }
  };

  const handleSubmitSimple = (
    event: React.FormEvent,
    value: string,
    addFn: (v: string) => boolean,
    clearFn: () => void
  ) => {
    event.preventDefault();
    if (addFn(value)) {
      clearFn();
    }
  };

  const getLocationDirectPrice = (locationName: string): number | null => {
    if (locationName === 'Omega') return null;
    const price =
      routePrices[`Omega-${locationName}`] ??
      routePrices[`${locationName}-Omega`];
    return typeof price === 'number' && price > 0 ? price : null;
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
          <SlidersHorizontal
            className="h-4 w-4 text-blue-600"
            aria-hidden="true"
          />
          <h2>Master Data Management</h2>
        </div>

        <button
          type="button"
          onClick={onRequestRestoreDefaults}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Restore Defaults</span>
        </button>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-2.5">
        <div className="flex flex-wrap gap-2" role="tablist">
          {MASTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                className={`rounded-md px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-transparent text-slate-500 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search list..."
            aria-label="Search master data list"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-800 outline-none focus:border-blue-600 focus:bg-white"
          />
        </div>
      </div>

      {/* 1. DRIVERS TAB */}
      {activeTab === 'drivers' && (
        <div>
          <form onSubmit={handleSubmitDriver}>
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label htmlFor="newVendorNo" className={labelClass}>
                  Vendor No
                </label>
                <input
                  id="newVendorNo"
                  type="text"
                  value={newVendorNo}
                  onChange={(e) => setNewVendorNo(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="newDriverName" className={labelClass}>
                  Driver Name
                </label>
                <input
                  id="newDriverName"
                  type="text"
                  value={newDriverName}
                  onChange={(e) => setNewDriverName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="newVehicleNo" className={labelClass}>
                  Vehicle No
                </label>
                <input
                  id="newVehicleNo"
                  type="text"
                  value={newVehicleNo}
                  onChange={(e) => setNewVehicleNo(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Driver</span>
            </button>
          </form>

          <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 font-semibold text-slate-900">
                  <th className="border-r border-slate-200 px-3.5 py-3">
                    Vendor No
                  </th>
                  <th className="border-r border-slate-200 px-3.5 py-3">Name</th>
                  <th className="border-r border-slate-200 px-3.5 py-3">
                    Vehicle No
                  </th>
                  <th className="w-20 px-3.5 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      No drivers found.
                    </td>
                  </tr>
                ) : (
                  filteredDrivers.map(([vendorNo, driver]) => (
                    <tr
                      key={vendorNo}
                      className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50"
                    >
                      <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                        {vendorNo}
                      </td>
                      <td className="border-r border-slate-200 px-3.5 py-2.5">
                        {driver.name}
                      </td>
                      <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                        {driver.vehicle}
                      </td>
                      <td className="px-3.5 py-2 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            onRequestDeleteDriver(vendorNo, driver.name)
                          }
                          aria-label={`Delete driver ${driver.name}`}
                          title="Delete driver"
                          className="inline-flex items-center justify-center rounded-md bg-red-500 px-2 py-1.5 text-white transition-colors hover:bg-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. LOCATIONS TAB */}
      {activeTab === 'locations' && (
        <div>
          <form onSubmit={handleSubmitLocation}>
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="newLocName" className={labelClass}>
                  Location Name
                </label>
                <input
                  id="newLocName"
                  type="text"
                  value={newLocName}
                  onChange={(e) => setNewLocName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="newLocPrice" className={labelClass}>
                  Base Price from Omega (Rs)
                </label>
                <input
                  id="newLocPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={newLocPrice}
                  onChange={(e) => setNewLocPrice(e.target.value)}
                  placeholder="0.00"
                  className={`${inputClass} font-mono tabular-nums`}
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Location Route</span>
            </button>
          </form>

          <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 font-semibold text-slate-900">
                  <th className="border-r border-slate-200 px-3.5 py-3">
                    Location
                  </th>
                  <th className="border-r border-slate-200 px-3.5 py-3">
                    Direct Route Price (Rs)
                  </th>
                  <th className="w-20 px-3.5 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredLocations.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      No locations found.
                    </td>
                  </tr>
                ) : (
                  filteredLocations.map((locationName) => {
                    const price = getLocationDirectPrice(locationName);
                    return (
                      <tr
                        key={locationName}
                        className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50"
                      >
                        <td className="border-r border-slate-200 px-3.5 py-2.5">
                          {locationName}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs tabular-nums">
                          {price !== null
                            ? `Rs. ${price}`
                            : 'Rs. Custom/Calculated'}
                        </td>
                        <td className="px-3.5 py-2 text-center">
                          <button
                            type="button"
                            onClick={() => onRequestDeleteLocation(locationName)}
                            aria-label={`Delete location ${locationName}`}
                            title="Delete location"
                            className="inline-flex items-center justify-center rounded-md bg-red-500 px-2 py-1.5 text-white transition-colors hover:bg-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. MATERIAL CODES TAB */}
      {activeTab === 'materials' && (
        <SimpleMasterPanel
          id="newMatCode"
          label="Material Code"
          buttonLabel="Add Material Code"
          value={newMatCode}
          onChange={setNewMatCode}
          onSubmit={(e) =>
            handleSubmitSimple(e, newMatCode, onAddMaterialCode, () =>
              setNewMatCode('')
            )
          }
          items={filteredMaterials}
          columnHeader="Material Code"
          onDelete={onRequestDeleteMaterialCode}
        />
      )}

      {/* 4. G/L ACCOUNTS TAB */}
      {activeTab === 'glAccounts' && (
        <SimpleMasterPanel
          id="newGLAcc"
          label="G/L Account"
          buttonLabel="Add GL Account"
          value={newGlAcc}
          onChange={setNewGlAcc}
          onSubmit={(e) =>
            handleSubmitSimple(e, newGlAcc, onAddGlAccount, () =>
              setNewGlAcc('')
            )
          }
          items={filteredGlAccounts}
          columnHeader="G/L Account"
          onDelete={onRequestDeleteGlAccount}
        />
      )}

      {/* 5. COST CENTERS TAB */}
      {activeTab === 'costCenters' && (
        <SimpleMasterPanel
          id="newCostCenter"
          label="Cost Center"
          buttonLabel="Add Cost Center"
          value={newCostCenter}
          onChange={setNewCostCenter}
          onSubmit={(e) =>
            handleSubmitSimple(e, newCostCenter, onAddCostCenter, () =>
              setNewCostCenter('')
            )
          }
          items={filteredCostCenters}
          columnHeader="Cost Center"
          onDelete={onRequestDeleteCostCenter}
        />
      )}

      {/* 6. CATEGORY TAB */}
      {activeTab === 'categories' && (
        <SimpleMasterPanel
          id="newCategory"
          label="Category Name"
          placeholder="e.g. SUB, OMEGA"
          buttonLabel="Add Category"
          value={newCategory}
          onChange={setNewCategory}
          onSubmit={(e) =>
            handleSubmitSimple(e, newCategory, onAddCategory, () =>
              setNewCategory('')
            )
          }
          items={filteredCategories}
          columnHeader="Category"
          onDelete={onRequestDeleteCategory}
        />
      )}
    </section>
  );
}

interface SimpleMasterPanelProps {
  id: string;
  label: string;
  placeholder?: string;
  buttonLabel: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  items: string[];
  columnHeader: string;
  onDelete: (item: string) => void;
}

function SimpleMasterPanel({
  id,
  label,
  placeholder,
  buttonLabel,
  value,
  onChange,
  onSubmit,
  items,
  columnHeader,
  onDelete,
}: SimpleMasterPanelProps) {
  return (
    <div>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label
            htmlFor={id}
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            {label}
          </label>
          <input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>
      </form>

      <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100 font-semibold text-slate-900">
              <th className="border-r border-slate-200 px-3.5 py-3">
                {columnHeader}
              </th>
              <th className="w-20 px-3.5 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={2}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  No records found.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item}
                  className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50"
                >
                  <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                    {item}
                  </td>
                  <td className="px-3.5 py-2 text-center">
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      aria-label={`Delete ${item}`}
                      title={`Delete ${item}`}
                      className="inline-flex items-center justify-center rounded-md bg-red-500 px-2 py-1.5 text-white transition-colors hover:bg-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
