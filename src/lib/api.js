// Single source of truth for the backend location.
// Set VITE_API_URL (e.g. https://api.melchizedeckbeams.co.ke/api) when building for production.
export const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

// Origin of the API without the trailing /api — used to resolve uploaded image paths.
export const API_ORIGIN = API.replace(/\/api$/, '');

/** Turn a stored media path ("/uploads/x.jpg") into a usable URL. Absolute URLs pass through. */
export const mediaUrl = (src) => {
  if (!src) return '';
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:') || src.startsWith('blob:')) return src;
  if (src.startsWith('/uploads/')) return `${API_ORIGIN}${src}`;
  return src; // bundled asset in /public, e.g. /images/...
};

export const DONATIONS_ENABLED = import.meta.env.VITE_ENABLE_DONATIONS === 'true';
