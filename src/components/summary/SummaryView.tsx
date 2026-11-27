import {
  BarChart3,
  FileSpreadsheet,
  Printer,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  DriversMap,
  MonthlyReportGroup,
  ToastType,
  TripRecord,
} from '../../types/transport';
import { exportMonthlyReportToCsv } from '../../utils/csvExport';

interface SummaryViewProps {
  drivers: DriversMap;
  trips: TripRecord[];
  selectedMonth: string;
  onChangeMonth: (month: string) => void;
  onRequestDeleteTrip: (trip: TripRecord) => void;
  onShowToast: (message: string, type?: ToastType) => void;
}

export function SummaryView({
  drivers,
  trips,
  selectedMonth,
  onChangeMonth,
  onRequestDeleteTrip,
  onShowToast,
}: SummaryViewProps) {
  const driverKeys = useMemo(() => Object.keys(drivers), [drivers]);
  const [selectedDriver, setSelectedDriver] = useState<string>(
    () => driverKeys[0] ?? ''
  );
  const [showReport, setShowReport] = useState(false);
  const [prNumber, setPrNumber] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [grNumber, setGrNumber] = useState('');
  const [remarksByKey, setRemarksByKey] = useState<Record<string, string>>({});
  const reportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (driverKeys.length === 0) {
      setSelectedDriver('');
      setShowReport(false);
    } else if (!selectedDriver || !drivers[selectedDriver]) {
      setSelectedDriver(driverKeys[0]);
    }
  }, [driverKeys, drivers, selectedDriver]);

  const filteredTrips = useMemo(() => {
    if (!selectedDriver) return [];
    return trips.filter(
      (trip) =>
        trip.vendorNo === selectedDriver && trip.date.startsWith(selectedMonth)
    );
  }, [trips, selectedDriver, selectedMonth]);

  const reportGroups = useMemo<MonthlyReportGroup[]>(() => {
    const map: Record<string, MonthlyReportGroup> = {};
    for (const trip of filteredTrips) {
      const key = `${trip.matCode}||${trip.glAccount}||${trip.costCenter}`;
      if (!map[key]) {
        map[key] = {
          key,
          matCode: trip.matCode,
          glAccount: trip.glAccount,
          costCenter: trip.costCenter,
          sub: 0,
          sirio: 0,
          alpha: 0,
          benji: 0,
          vavuniya: 0,
          omega: 0,
          total: 0,
        };
      }
      const cat = (trip.category || 'SUB').toLowerCase();
      if (cat === 'sub') map[key].sub += trip.cost;
      else if (cat === 'sirio') map[key].sirio += trip.cost;
      else if (cat === 'alpha') map[key].alpha += trip.cost;
      else if (cat === 'benji') map[key].benji += trip.cost;
      else if (cat === 'vavuniya') map[key].vavuniya += trip.cost;
      else if (cat === 'omega') map[key].omega += trip.cost;
      else map[key].sub += trip.cost;

      map[key].total += trip.cost;
    }
    return Object.values(map);
  }, [filteredTrips]);

  const formattedMonthYear = useMemo(() => {
    if (!selectedMonth) return '';
    const [yearStr, monthStr] = selectedMonth.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    if (!year || !month) return selectedMonth;
    const dateObj = new Date(year, month - 1, 1);
    return dateObj
      .toLocaleString('en-US', { month: 'long', year: 'numeric' })
      .toUpperCase();
  }, [selectedMonth]);

  const handleGenerateReport = () => {
    if (!selectedDriver || !drivers[selectedDriver]) {
      onShowToast('Select a driver first', 'danger');
      return;
    }
    setShowReport(true);
    window.setTimeout(() => {
      reportRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleExportCsv = () => {
    if (!selectedDriver || !drivers[selectedDriver]) return;
    exportMonthlyReportToCsv({
      vendorNo: selectedDriver,
      rows: reportGroups,
      remarksByKey,
    });
    onShowToast('Monthly report exported to CSV!');
  };

  return (
    <div className="space-y-6">
      <section className="no-print rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-5 flex items-center gap-2 border-b border-slate-200 pb-2.5 text-base font-semibold text-slate-900">
          <UserCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2>Filter Driver Summary</h2>
        </div>

        {driverKeys.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No drivers available. Add a driver in Master Data first.
          </p>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap gap-2 border-b-2 border-slate-200 pb-2.5">
              {driverKeys.map((vendorNo) => {
                const isActive = selectedDriver === vendorNo;
                return (
                  <button
                    key={vendorNo}
                    type="button"
                    onClick={() => setSelectedDriver(vendorNo)}
                    className={`rounded-md px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-transparent text-slate-500 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {vendorNo} ({drivers[vendorNo].name})
                  </button>
                );
              })}
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="summaryMonthFilter"
                  className="text-xs font-semibold text-slate-700"
                >
                  Filter Month:
                </label>
                <input
                  id="summaryMonthFilter"
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => onChangeMonth(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10"
                />
              </div>

              <button
                type="button"
                onClick={handleGenerateReport}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-emerald-600"
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                <span>Generate Monthly Report Sheet</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 font-semibold text-slate-900">
                    <th className="border-r border-slate-200 px-3.5 py-3">Date</th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Gate Pass
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Destination
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">SUB</th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      SIRIO
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      ALPHA
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      BENJI
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      VAVUNIYA
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      OMEGA
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Mat Code
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      G/L Acc
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Cost Center
                    </th>
                    <th className="w-14 px-3 py-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTrips.length === 0 ? (
                    <tr>
                      <td
                        colSpan={13}
                        className="px-4 py-6 text-center text-slate-500"
                      >
                        No records found for this driver in selected month.
                      </td>
                    </tr>
                  ) : (
                    filteredTrips.map((trip) => (
                      <tr
                        key={trip.id}
                        className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50"
                      >
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs tabular-nums">
                          {trip.date}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {trip.gatePass}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5">
                          {trip.destination}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {trip.category === 'SUB' ? trip.cost.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {trip.category === 'SIRIO' ? trip.cost.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {trip.category === 'ALPHA' ? trip.cost.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {trip.category === 'BENJI' ? trip.cost.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {trip.category === 'VAVUNIYA'
                            ? trip.cost.toFixed(2)
                            : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {trip.category === 'OMEGA' ? trip.cost.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {trip.matCode}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {trip.glAccount}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {trip.costCenter}
                        </td>
                        <td className="px-3 py-2 text-center">
                          <button
                            type="button"
                            onClick={() => onRequestDeleteTrip(trip)}
                            aria-label={`Delete trip ${trip.gatePass}`}
                            title="Delete trip record"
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
          </>
        )}
      </section>

      {showReport && selectedDriver && drivers[selectedDriver] && (
        <section
          ref={reportRef}
          id="monthly-report-printable"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900">
              Generated Monthly Summary Sheet
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-300"
              >
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                <span>Export Excel (CSV)</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-blue-700"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          <div className="rounded-lg border-2 border-slate-900 p-6">
            <div className="mb-4 grid grid-cols-1 gap-4 font-bold sm:grid-cols-3">
              <div className="text-lg uppercase text-slate-900">
                {drivers[selectedDriver].name}
              </div>
              <div className="text-left text-base text-slate-900 sm:text-center">
                VENDOR: {selectedDriver}
              </div>
              <div className="space-y-1 text-left text-[13px] font-normal sm:text-right">
                <div>
                  PR:{' '}
                  <input
                    type="text"
                    value={prNumber}
                    onChange={(e) => setPrNumber(e.target.value)}
                    className="w-24 rounded border border-slate-300 px-1.5 py-0.5 text-xs outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  PO:{' '}
                  <input
                    type="text"
                    value={poNumber}
                    onChange={(e) => setPoNumber(e.target.value)}
                    className="w-24 rounded border border-slate-300 px-1.5 py-0.5 text-xs outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  GR:{' '}
                  <input
                    type="text"
                    value={grNumber}
                    onChange={(e) => setGrNumber(e.target.value)}
                    className="w-24 rounded border border-slate-300 px-1.5 py-0.5 text-xs outline-none focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="mb-5 text-center text-lg font-bold text-slate-900">
              {formattedMonthYear}
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 font-semibold text-slate-900">
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Material Code
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      G/L Account
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Cost Center
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Sub Contract
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Sirio
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Alpha
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Benji
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Vavuniya
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Omega
                    </th>
                    <th className="border-r border-slate-200 px-3.5 py-3">
                      Total
                    </th>
                    <th className="px-3.5 py-3">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {reportGroups.length === 0 ? (
                    <tr>
                      <td
                        colSpan={11}
                        className="px-4 py-6 text-center text-slate-500"
                      >
                        No records available.
                      </td>
                    </tr>
                  ) : (
                    reportGroups.map((group) => (
                      <tr
                        key={group.key}
                        className="border-b border-slate-200 last:border-b-0"
                      >
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {group.matCode}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {group.glAccount}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs">
                          {group.costCenter}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {group.sub ? group.sub.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {group.sirio ? group.sirio.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {group.alpha ? group.alpha.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {group.benji ? group.benji.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {group.vavuniya ? group.vavuniya.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono tabular-nums">
                          {group.omega ? group.omega.toFixed(2) : '-'}
                        </td>
                        <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono font-bold tabular-nums">
                          {group.total.toFixed(2)}
                        </td>
                        <td className="px-3.5 py-2">
                          <input
                            type="text"
                            placeholder="Remark..."
                            value={remarksByKey[group.key] ?? ''}
                            onChange={(e) =>
                              setRemarksByKey((prev) => ({
                                ...prev,
                                [group.key]: e.target.value,
                              }))
                            }
                            className="w-full min-w-[100px] border-none bg-transparent text-xs text-slate-800 outline-none"
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
