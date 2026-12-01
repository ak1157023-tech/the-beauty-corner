import { IS_PREVIEW } from '../config/env.js';
import { apiGet } from './api.js';

let samplePromise;
function loadSample() {
  samplePromise ??= fetch(`${import.meta.env.BASE_URL}sample-catalog.json`).then((r) => {
    if (!r.ok) throw new Error('Preview data is missing.');
    return r.json();
  });
  return samplePromise;
}

export async function fetchPublicSettings() {
  if (IS_PREVIEW) return (await loadSample()).settings;
  return (await apiGet('/settings/public')).settings;
}

export async function fetchCategories() {
  if (IS_PREVIEW) return (await loadSample()).categories;
  return (await apiGet('/catalog/categories')).categories;
}

export async function fetchHomeCatalog() {
  if (IS_PREVIEW) return (await loadSample()).home;
  return apiGet('/catalog/home');
}
