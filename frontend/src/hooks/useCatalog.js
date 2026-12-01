import { useQuery } from '@tanstack/react-query';
import { DEFAULT_SETTINGS } from '../config/defaults.js';
import { fetchCategories, fetchHomeCatalog, fetchPublicSettings } from '../services/catalogService.js';

const FIVE_MINUTES = 5 * 60 * 1000;

// Each settings group is merged over its defaults, so a missing value never breaks the layout.
function mergeSettings(fromApi) {
  const merged = {};
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    merged[key] = { ...DEFAULT_SETTINGS[key], ...(fromApi?.[key] ?? {}) };
  }
  return merged;
}

export function useStoreSettings() {
  const query = useQuery({ queryKey: ['settings'], queryFn: fetchPublicSettings, staleTime: FIVE_MINUTES });
  return { ...query, settings: mergeSettings(query.data) };
}

export function useCategories() {
  const query = useQuery({ queryKey: ['categories'], queryFn: fetchCategories, staleTime: FIVE_MINUTES });
  return { ...query, categories: query.data ?? [] };
}

export function useHomeCatalog() {
  return useQuery({ queryKey: ['home-catalog'], queryFn: fetchHomeCatalog, staleTime: 60 * 1000 });
}
