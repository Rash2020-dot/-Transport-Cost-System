import { Banknote, History, MapPin, Route, Users } from 'lucide-react';
import type { DriversMap, TripRecord } from '../../types/transport';

interface DashboardViewProps {
  trips: TripRecord[];
  drivers: DriversMap;
  locationsCount: number;
}

export function DashboardView({
  trips,
  drivers,
  locationsCount,
}: DashboardViewProps) {
  const totalSpent = trips.reduce((acc, trip) => acc + trip.cost, 0);
  const recentTrips = [...trips].reverse().slice(0, 5);

  const stats = [
    {
      label: 'Total Trips Logged',
      value: String(trips.length),
      icon: Route,
      iconStyle: 'bg-sky-100 text-sky-600',
    },
    {
      label: 'Total Spend (Current Month)',
      value: `Rs. ${totalSpent.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: Banknote,
      iconStyle: 'bg-emerald-100 text-emerald-600',
    },
    {
      label: 'Active Vendors/Drivers',
      value: String(Object.keys(drivers).length),
      icon: Users,
      iconStyle: 'bg-amber-100 text-amber-600',
    },
    {
      label: 'Registered Routes',
      value: String(locationsCount),
      icon: MapPin,
      iconStyle: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${stat.iconStyle}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {stat.value}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-2.5 text-base font-semibold text-slate-900">
          <History className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2>Recent Submissions</h2>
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
                  Vendor/Driver
                </th>
                <th className="border-r border-slate-200 px-3.5 py-3">
                  Destination
                </th>
                <th className="border-r border-slate-200 px-3.5 py-3">
                  Category
                </th>
                <th className="px-3.5 py-3">Cost (Rs)</th>
              </tr>
            </thead>
            <tbody>
              {recentTrips.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-sm text-slate-500"
                  >
                    No trip records submitted yet.
                  </td>
                </tr>
              ) : (
                recentTrips.map((trip) => {
                  const driverName =
                    drivers[trip.vendorNo]?.name ?? trip.vendorNo;
                  return (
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
                        {driverName}
                      </td>
                      <td className="border-r border-slate-200 px-3.5 py-2.5">
                        {trip.destination}
                      </td>
                      <td className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs font-semibold text-slate-700">
                        {trip.category}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono font-bold text-blue-600 tabular-nums">
                        Rs.{' '}
                        {trip.cost.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
