import {
  CloudUpload,
  FilePenLine,
  MapPinned,
  Plus,
  Tags,
  Timer,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  DriversMap,
  ExtraStop,
  RoutePricesMap,
  ToastType,
  TripRecord,
} from '../../types/transport';
import {
  SearchableSelect,
  type SearchableOption,
} from '../common/SearchableSelect';

interface NewTripViewProps {
  drivers: DriversMap;
  locations: string[];
  routePrices: RoutePricesMap;
  materialCodes: string[];
  glAccounts: string[];
  costCenters: string[];
  categories: string[];
  onSubmitTrip: (trip: Omit<TripRecord, 'id'>) => void;
  onShowToast: (message: string, type?: ToastType) => void;
}

export function NewTripView({
  drivers,
  locations,
  routePrices,
  materialCodes,
  glAccounts,
  costCenters,
  categories,
  onSubmitTrip,
  onShowToast,
}: NewTripViewProps) {
  const [date, setDate] = useState('');
  const [gatePass, setGatePass] = useState('');
  const [vendorNo, setVendorNo] = useState('');
  const [matCode, setMatCode] = useState('');
  const [glAccount, setGlAccount] = useState('');
  const [costCenter, setCostCenter] = useState('');
  const [category, setCategory] = useState('');
  const [routeFrom, setRouteFrom] = useState('');
  const [routeTo, setRouteTo] = useState('');
  const [mainTripCost, setMainTripCost] = useState<string>('');
  const [extraStops, setExtraStops] = useState<ExtraStop[]>([]);

  const selectedDriver = vendorNo ? drivers[vendorNo] : undefined;

  const vendorOptions = useMemo<SearchableOption[]>(
    () =>
      Object.entries(drivers).map(([code, driver]) => ({
        value: code,
        label: `${code} - ${driver.name}`,
      })),
    [drivers]
  );

  const locationOptions = useMemo<SearchableOption[]>(
    () => locations.map((loc) => ({ value: loc, label: loc })),
    [locations]
  );

  const materialOptions = useMemo<SearchableOption[]>(
    () => materialCodes.map((code) => ({ value: code, label: code })),
    [materialCodes]
  );

  const glOptions = useMemo<SearchableOption[]>(
    () => glAccounts.map((acc) => ({ value: acc, label: acc })),
    [glAccounts]
  );

  const costCenterOptions = useMemo<SearchableOption[]>(
    () => costCenters.map((cc) => ({ value: cc, label: cc })),
    [costCenters]
  );

  const categoryOptions = useMemo<SearchableOption[]>(
    () => categories.map((cat) => ({ value: cat, label: cat })),
    [categories]
  );

  const lookupRoutePrice = (from: string, to: string): number => {
    if (!from || !to) return 0;
    const directKey = `${from}-${to}`;
    const reverseKey = `${to}-${from}`;
    return routePrices[directKey] ?? routePrices[reverseKey] ?? 0;
  };

  const handleRouteFromChange = (nextFrom: string) => {
    setRouteFrom(nextFrom);
    const price = lookupRoutePrice(nextFrom, routeTo);
    setMainTripCost(price > 0 ? String(price) : '');
  };

  const handleRouteToChange = (nextTo: string) => {
    setRouteTo(nextTo);
    const price = lookupRoutePrice(routeFrom, nextTo);
    setMainTripCost(price > 0 ? String(price) : '');
  };

  const handleAddExtraStop = () => {
    setExtraStops((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        location: locations[0] ?? '',
        cost: '',
      },
    ]);
  };

  const handleUpdateExtraStop = (
    id: string,
    field: 'location' | 'cost',
    value: string
  ) => {
    setExtraStops((prev) =>
      prev.map((stop) => (stop.id === id ? { ...stop, [field]: value } : stop))
    );
  };

  const handleRemoveExtraStop = (id: string) => {
    setExtraStops((prev) => prev.filter((stop) => stop.id !== id));
  };

  const totalCost = useMemo(() => {
    const base = parseFloat(mainTripCost) || 0;
    const extras = extraStops.reduce(
      (sum, stop) => sum + (parseFloat(stop.cost) || 0),
      0
    );
    return base + extras;
  }, [mainTripCost, extraStops]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!date || !vendorNo || totalCost <= 0) {
      onShowToast('Please fill all required fields correctly!', 'danger');
      return;
    }

    const destination =
      routeFrom && routeTo
        ? `${routeFrom} to ${routeTo}`
        : routeFrom || routeTo || 'N/A';

    onSubmitTrip({
      date,
      gatePass: gatePass.trim() || '-',
      vendorNo,
      destination,
      cost: totalCost,
      category: category || 'SUB',
      matCode: matCode || '-',
      glAccount: glAccount || '-',
      costCenter: costCenter || '-',
    });

    setDate('');
    setGatePass('');
    setVendorNo('');
    setMatCode('');
    setGlAccount('');
    setCostCenter('');
    setCategory('');
    setRouteFrom('');
    setRouteTo('');
    setMainTripCost('');
    setExtraStops([]);
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10';
  const readonlyInputClass =
    'w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 cursor-not-allowed';
  const labelClass =
    'block text-xs font-semibold text-slate-700 tracking-wide mb-1.5';

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      <div className="mb-5 flex items-center gap-2 border-b border-slate-200 pb-2.5 text-base font-semibold text-slate-900">
        <FilePenLine className="h-4 w-4 text-blue-600" aria-hidden="true" />
        <h2>Enter Trip Record Details</h2>
      </div>

      {/* Row 1: Date | Gate Pass Number | Vendor Number */}
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="tripDate" className={labelClass}>
            Date
          </label>
          <input
            id="tripDate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gatePass" className={labelClass}>
            Gate Pass Number
          </label>
          <input
            id="gatePass"
            type="text"
            value={gatePass}
            onChange={(e) => setGatePass(e.target.value)}
            placeholder="e.g. GP-99201"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="vendorNumber" className={labelClass}>
            Vendor Number
          </label>
          <SearchableSelect
            id="vendorNumber"
            options={vendorOptions}
            value={vendorNo}
            onChange={setVendorNo}
            placeholder="Select or search vendor..."
          />
        </div>
      </div>

      {/* Row 2: Driver Name | Vehicle Number */}
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="driverName" className={labelClass}>
            Driver Name
          </label>
          <input
            id="driverName"
            type="text"
            readOnly
            value={selectedDriver?.name ?? ''}
            placeholder="Auto-filled"
            className={readonlyInputClass}
          />
        </div>
        <div>
          <label htmlFor="vehicleNumber" className={labelClass}>
            Vehicle Number
          </label>
          <input
            id="vehicleNumber"
            type="text"
            readOnly
            value={selectedDriver?.vehicle ?? ''}
            placeholder="Auto-filled"
            className={`${readonlyInputClass} font-mono`}
          />
        </div>
      </div>

      {/* Accounting Details */}
      <div className="mt-5 mb-4 flex items-center gap-2 border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">
        <Tags className="h-4 w-4 text-blue-600" aria-hidden="true" />
        <h3>Accounting Details</h3>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="materialCode" className={labelClass}>
            Material Code
          </label>
          <SearchableSelect
            id="materialCode"
            options={materialOptions}
            value={matCode}
            onChange={setMatCode}
            placeholder="Select or search code..."
          />
        </div>
        <div>
          <label htmlFor="glAccount" className={labelClass}>
            G/L Account
          </label>
          <SearchableSelect
            id="glAccount"
            options={glOptions}
            value={glAccount}
            onChange={setGlAccount}
            placeholder="Select or search account..."
          />
        </div>
        <div>
          <label htmlFor="costCenter" className={labelClass}>
            Cost Center
          </label>
          <SearchableSelect
            id="costCenter"
            options={costCenterOptions}
            value={costCenter}
            onChange={setCostCenter}
            placeholder="Select or search cost center..."
          />
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="category" className={labelClass}>
          Category (Plant/Cost Section)
        </label>
        <SearchableSelect
          id="category"
          options={categoryOptions}
          value={category}
          onChange={setCategory}
          placeholder="Select or search category..."
        />
      </div>

      {/* Route Calculation */}
      <div className="mt-5 mb-4 flex items-center gap-2 border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">
        <MapPinned className="h-4 w-4 text-blue-600" aria-hidden="true" />
        <h3>Route Calculation</h3>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="routeFrom" className={labelClass}>
            From
          </label>
          <SearchableSelect
            id="routeFrom"
            options={locationOptions}
            value={routeFrom}
            onChange={handleRouteFromChange}
            placeholder="Select or search origin..."
          />
        </div>
        <div>
          <label htmlFor="routeTo" className={labelClass}>
            To
          </label>
          <SearchableSelect
            id="routeTo"
            options={locationOptions}
            value={routeTo}
            onChange={handleRouteToChange}
            placeholder="Select or search destination..."
          />
        </div>
        <div>
          <label htmlFor="mainTripCost" className={labelClass}>
            Main Trip Cost (Rs.)
          </label>
          <input
            id="mainTripCost"
            type="number"
            min="0"
            step="0.01"
            value={mainTripCost}
            onChange={(e) => setMainTripCost(e.target.value)}
            placeholder="0.00"
            className={`${inputClass} font-mono tabular-nums`}
          />
        </div>
      </div>

      {/* Extra Stops */}
      <div className="mt-5 mb-4 flex items-center gap-2 border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">
        <Timer className="h-4 w-4 text-blue-600" aria-hidden="true" />
        <h3>Extra Stops (මග තියෙන ගමන්)</h3>
      </div>

      {extraStops.length > 0 && (
        <div className="mb-3 space-y-2">
          {extraStops.map((stop) => (
            <div
              key={stop.id}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <SearchableSelect
                options={locationOptions}
                value={stop.location}
                onChange={(val) =>
                  handleUpdateExtraStop(stop.id, 'location', val)
                }
                placeholder="Select or search stop location..."
                ariaLabel="Extra stop location"
                className="sm:flex-2"
              />
              <input
                type="number"
                min="0"
                step="0.01"
                aria-label="Extra stop cost"
                placeholder="Cost (Rs)"
                value={stop.cost}
                onChange={(e) =>
                  handleUpdateExtraStop(stop.id, 'cost', e.target.value)
                }
                className={`${inputClass} font-mono tabular-nums sm:flex-1`}
              />
              <button
                type="button"
                onClick={() => handleRemoveExtraStop(stop.id)}
                aria-label="Remove extra stop"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-red-500 px-3 text-white transition-colors hover:bg-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={handleAddExtraStop}
        className="mb-5 inline-flex items-center gap-2 rounded-lg bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-300"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Add Extra Stop</span>
      </button>

      {/* Total Calculated Trip Cost */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-100 px-4 py-4">
        <span className="text-base font-semibold text-slate-900">
          Total Calculated Trip Cost:
        </span>
        <span className="font-mono text-2xl font-bold text-blue-600 tabular-nums">
          Rs. {totalCost.toFixed(2)}
        </span>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <CloudUpload className="h-4 w-4" aria-hidden="true" />
        <span>Save & Submit Trip Entry</span>
      </button>
    </form>
  );
}
