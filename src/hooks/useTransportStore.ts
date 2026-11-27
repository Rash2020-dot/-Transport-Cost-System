import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_COST_CENTERS,
  DEFAULT_DRIVERS,
  DEFAULT_GL_ACCOUNTS,
  DEFAULT_LOCATIONS,
  DEFAULT_MATERIAL_CODES,
  buildDefaultRoutePrices,
} from '../data/defaultMasterData';
import type {
  DriversMap,
  RoutePricesMap,
  ToastMessage,
  ToastType,
  TripRecord,
} from '../types/transport';
import { loadStoredValue, saveStoredValue } from '../utils/storage';

export function useTransportStore() {
  const [drivers, setDrivers] = useState<DriversMap>(() =>
    loadStoredValue('drivers', DEFAULT_DRIVERS)
  );
  const [locations, setLocations] = useState<string[]>(() =>
    loadStoredValue('locations', DEFAULT_LOCATIONS)
  );
  const [routePrices, setRoutePrices] = useState<RoutePricesMap>(() =>
    loadStoredValue('routePrices', buildDefaultRoutePrices())
  );
  const [materialCodes, setMaterialCodes] = useState<string[]>(() =>
    loadStoredValue('materialCodes', DEFAULT_MATERIAL_CODES)
  );
  const [glAccounts, setGlAccounts] = useState<string[]>(() =>
    loadStoredValue('glAccounts', DEFAULT_GL_ACCOUNTS)
  );
  const [costCenters, setCostCenters] = useState<string[]>(() =>
    loadStoredValue('costCenters', DEFAULT_COST_CENTERS)
  );
  const [categories, setCategories] = useState<string[]>(() =>
    loadStoredValue('categories', DEFAULT_CATEGORIES)
  );
  const [trips, setTrips] = useState<TripRecord[]>(() =>
    loadStoredValue('trips', [])
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveStoredValue('drivers', drivers);
  }, [drivers]);

  useEffect(() => {
    saveStoredValue('locations', locations);
  }, [locations]);

  useEffect(() => {
    saveStoredValue('routePrices', routePrices);
  }, [routePrices]);

  useEffect(() => {
    saveStoredValue('materialCodes', materialCodes);
  }, [materialCodes]);

  useEffect(() => {
    saveStoredValue('glAccounts', glAccounts);
  }, [glAccounts]);

  useEffect(() => {
    saveStoredValue('costCenters', costCenters);
  }, [costCenters]);

  useEffect(() => {
    saveStoredValue('categories', categories);
  }, [categories]);

  useEffect(() => {
    saveStoredValue('trips', trips);
  }, [trips]);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addTrip = useCallback(
    (tripData: Omit<TripRecord, 'id'>) => {
      const newTrip: TripRecord = {
        ...tripData,
        id: Date.now(),
      };
      setTrips((prev) => [...prev, newTrip]);
      showToast('Trip record saved successfully.');
    },
    [showToast]
  );

  const deleteTrip = useCallback(
    (tripId: number) => {
      setTrips((prev) => prev.filter((trip) => trip.id !== tripId));
      showToast('Trip record removed successfully.');
    },
    [showToast]
  );

  const addDriver = useCallback(
    (vendorNo: string, name: string, vehicle: string): boolean => {
      const cleanVendor = vendorNo.trim();
      const cleanName = name.trim();
      const cleanVehicle = vehicle.trim();

      if (!cleanVendor || !cleanName || !cleanVehicle) {
        showToast('Please enter Vendor No, Driver Name, and Vehicle No.', 'danger');
        return false;
      }

      setDrivers((prev) => ({
        ...prev,
        [cleanVendor]: { name: cleanName, vehicle: cleanVehicle },
      }));
      showToast(`Driver ${cleanName} saved.`);
      return true;
    },
    [showToast]
  );

  const deleteDriver = useCallback(
    (vendorNo: string) => {
      setDrivers((prev) => {
        const updated = { ...prev };
        delete updated[vendorNo];
        return updated;
      });
      showToast(`Driver ${vendorNo} deleted.`);
    },
    [showToast]
  );

  const addLocation = useCallback(
    (locationName: string, basePrice: number): boolean => {
      const cleanName = locationName.trim();
      if (!cleanName) {
        showToast('Please enter a location name.', 'danger');
        return false;
      }
      if (locations.some((loc) => loc.toLowerCase() === cleanName.toLowerCase())) {
        showToast('This location already exists.', 'danger');
        return false;
      }

      setLocations((prev) => [...prev, cleanName]);
      const validPrice = Number.isFinite(basePrice) && basePrice > 0 ? basePrice : 0;
      if (validPrice > 0) {
        setRoutePrices((prev) => ({
          ...prev,
          [`Omega-${cleanName}`]: validPrice,
          [`${cleanName}-Omega`]: validPrice,
        }));
      }
      showToast(`Location "${cleanName}" added.`);
      return true;
    },
    [locations, showToast]
  );

  const deleteLocation = useCallback(
    (locationName: string) => {
      setLocations((prev) => prev.filter((loc) => loc !== locationName));
      setRoutePrices((prev) => {
        const next: RoutePricesMap = {};
        for (const [routeKey, price] of Object.entries(prev)) {
          if (
            routeKey !== `Omega-${locationName}` &&
            routeKey !== `${locationName}-Omega`
          ) {
            next[routeKey] = price;
          }
        }
        return next;
      });
      showToast(`Location "${locationName}" deleted.`);
    },
    [showToast]
  );

  const addMaterialCode = useCallback(
    (value: string): boolean => {
      const clean = value.trim();
      if (!clean) {
        showToast('Please enter a Material Code.', 'danger');
        return false;
      }
      if (materialCodes.includes(clean)) {
        showToast('Material Code already exists.', 'danger');
        return false;
      }
      setMaterialCodes((prev) => [...prev, clean]);
      showToast(`Material Code "${clean}" added.`);
      return true;
    },
    [materialCodes, showToast]
  );

  const deleteMaterialCode = useCallback(
    (value: string) => {
      setMaterialCodes((prev) => prev.filter((item) => item !== value));
      showToast(`Material Code "${value}" deleted.`);
    },
    [showToast]
  );

  const addGlAccount = useCallback(
    (value: string): boolean => {
      const clean = value.trim();
      if (!clean) {
        showToast('Please enter a G/L Account.', 'danger');
        return false;
      }
      if (glAccounts.includes(clean)) {
        showToast('G/L Account already exists.', 'danger');
        return false;
      }
      setGlAccounts((prev) => [...prev, clean]);
      showToast(`G/L Account "${clean}" added.`);
      return true;
    },
    [glAccounts, showToast]
  );

  const deleteGlAccount = useCallback(
    (value: string) => {
      setGlAccounts((prev) => prev.filter((item) => item !== value));
      showToast(`G/L Account "${value}" deleted.`);
    },
    [showToast]
  );

  const addCostCenter = useCallback(
    (value: string): boolean => {
      const clean = value.trim();
      if (!clean) {
        showToast('Please enter a Cost Center.', 'danger');
        return false;
      }
      if (costCenters.includes(clean)) {
        showToast('Cost Center already exists.', 'danger');
        return false;
      }
      setCostCenters((prev) => [...prev, clean]);
      showToast(`Cost Center "${clean}" added.`);
      return true;
    },
    [costCenters, showToast]
  );

  const deleteCostCenter = useCallback(
    (value: string) => {
      setCostCenters((prev) => prev.filter((item) => item !== value));
      showToast(`Cost Center "${value}" deleted.`);
    },
    [showToast]
  );

  const addCategory = useCallback(
    (value: string): boolean => {
      const clean = value.trim().toUpperCase();
      if (!clean) {
        showToast('Please enter a Category name.', 'danger');
        return false;
      }
      if (categories.includes(clean)) {
        showToast('Category already exists.', 'danger');
        return false;
      }
      setCategories((prev) => [...prev, clean]);
      showToast(`Category "${clean}" added.`);
      return true;
    },
    [categories, showToast]
  );

  const deleteCategory = useCallback(
    (value: string) => {
      setCategories((prev) => prev.filter((item) => item !== value));
      showToast(`Category "${value}" deleted.`);
    },
    [showToast]
  );

  const restoreDefaultMasterData = useCallback(() => {
    setDrivers(DEFAULT_DRIVERS);
    setLocations(DEFAULT_LOCATIONS);
    setRoutePrices(buildDefaultRoutePrices());
    setMaterialCodes(DEFAULT_MATERIAL_CODES);
    setGlAccounts(DEFAULT_GL_ACCOUNTS);
    setCostCenters(DEFAULT_COST_CENTERS);
    setCategories(DEFAULT_CATEGORIES);
    showToast('Default master data restored.');
  }, [showToast]);

  return {
    drivers,
    locations,
    routePrices,
    materialCodes,
    glAccounts,
    costCenters,
    categories,
    trips,
    toasts,
    showToast,
    dismissToast,
    addTrip,
    deleteTrip,
    addDriver,
    deleteDriver,
    addLocation,
    deleteLocation,
    addMaterialCode,
    deleteMaterialCode,
    addGlAccount,
    deleteGlAccount,
    addCostCenter,
    deleteCostCenter,
    addCategory,
    deleteCategory,
    restoreDefaultMasterData,
  };
}
