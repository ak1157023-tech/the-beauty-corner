// Only non-secret values live here: everything in the frontend is visible to visitors.
const apiUrl = (import.meta.env.VITE_API_URL || 'https://the-beauty-corner-api.onrender.com').trim().replace(/\/$/, '');

export const API_URL = apiUrl;

// The public storefront reads live catalog data from the deployed API.
export const IS_PREVIEW = apiUrl === '';
