import type { MonthlyReportGroup } from '../types/transport';

interface ExportMonthlyCsvOptions {
  vendorNo: string;
  rows: MonthlyReportGroup[];
  remarksByKey: Record<string, string>;
}

function escapeCell(value: string | number): string {
  const str = String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

export function exportMonthlyReportToCsv({
  vendorNo,
  rows,
  remarksByKey,
}: ExportMonthlyCsvOptions): void {
  const lines: string[][] = [
    [
      'Material Code',
      'G/L Account',
      'Cost Center',
      'Sub Contract',
      'Sirio',
      'Alpha',
      'Benji',
      'Vavuniya',
      'Omega',
      'Total',
      'Remarks',
    ],
  ];

  for (const row of rows) {
    lines.push([
      row.matCode,
      row.glAccount,
      row.costCenter,
      row.sub ? row.sub.toFixed(2) : '-',
      row.sirio ? row.sirio.toFixed(2) : '-',
      row.alpha ? row.alpha.toFixed(2) : '-',
      row.benji ? row.benji.toFixed(2) : '-',
      row.vavuniya ? row.vavuniya.toFixed(2) : '-',
      row.omega ? row.omega.toFixed(2) : '-',
      row.total.toFixed(2),
      remarksByKey[row.key] ?? '',
    ]);
  }

  const csvContent = lines
    .map((cols) => cols.map(escapeCell).join(','))
    .join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Monthly_Transport_Report_${vendorNo}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
