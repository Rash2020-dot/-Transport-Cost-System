export type SectionId = 'dashboard' | 'newTrip' | 'summary' | 'masterData';

export type MasterTabId =
  | 'drivers'
  | 'locations'
  | 'materials'
  | 'glAccounts'
  | 'costCenters'
  | 'categories';

export interface Driver {
  name: string;
  vehicle: string;
}

export type DriversMap = Record<string, Driver>;

export type RoutePricesMap = Record<string, number>;

export interface ExtraStop {
  id: string;
  location: string;
  cost: string;
}

export interface TripRecord {
  id: number;
  date: string;
  gatePass: string;
  vendorNo: string;
  destination: string;
  cost: number;
  category: string;
  matCode: string;
  glAccount: string;
  costCenter: string;
}

export interface MonthlyReportGroup {
  key: string;
  matCode: string;
  glAccount: string;
  costCenter: string;
  sub: number;
  sirio: number;
  alpha: number;
  benji: number;
  vavuniya: number;
  omega: number;
  total: number;
}

export type ToastType = 'success' | 'danger' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

export interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
}
