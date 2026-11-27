export const STORAGE_KEYS = {
  drivers: 'omega_drivers_v6',
  locations: 'omega_locations_v6',
  routePrices: 'omega_routePrices_v6',
  materialCodes: 'omega_materials_v6',
  glAccounts: 'omega_gl_v6',
  costCenters: 'omega_cost_v6',
  categories: 'omega_categories_v6',
  trips: 'omega_trips',
} as const;

const LEGACY_KEYS: Partial<Record<keyof typeof STORAGE_KEYS, string>> = {
  drivers: 'omega_drivers_v5',
  locations: 'omega_locations_v5',
  routePrices: 'omega_routePrices_v5',
  materialCodes: 'omega_materials',
  glAccounts: 'omega_gl',
  costCenters: 'omega_cost_v5',
  categories: 'omega_categories_v5',
};

export function loadStoredValue<T>(
  keyName: keyof typeof STORAGE_KEYS,
  fallback: T
): T {
  try {
    const primaryKey = STORAGE_KEYS[keyName];
    const primaryRaw = localStorage.getItem(primaryKey);
    if (primaryRaw !== null) {
      return JSON.parse(primaryRaw) as T;
    }

    const legacyKey = LEGACY_KEYS[keyName];
    if (legacyKey) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw !== null) {
        return JSON.parse(legacyRaw) as T;
      }
    }
  } catch {
    // Fall back to defaults if localStorage data is corrupted or unavailable.
  }

  return fallback;
}

export function saveStoredValue<T>(
  keyName: keyof typeof STORAGE_KEYS,
  value: T
): void {
  try {
    localStorage.setItem(STORAGE_KEYS[keyName], JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully.
  }
}
