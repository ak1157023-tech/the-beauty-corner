// Only non-secret values live here: everything in the frontend is visible to visitors.
const apiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '');

export const API_URL = apiUrl;

// With no API address configured, the site shows clearly labelled sample products
// so the design can be reviewed before the backend is connected.
export const IS_PREVIEW = apiUrl === '';
