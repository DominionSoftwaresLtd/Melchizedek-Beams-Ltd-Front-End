// Single source of truth for the backend location.
// Set VITE_API_URL (e.g. https://api.melchizedeckbeams.co.ke/api) when building for production.
export const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

// Origin of the API without the trailing /api — used to resolve uploaded image paths.
export const API_ORIGIN = API.replace(/\/api$/, '');

// The original gallery photos were seeded as /uploads/gallery/<name>.jpg but ship
// with the site as optimised /images/community/<name>.webp.
const BUNDLED_GALLERY = new Set([
  'bible-study-workshop', 'church-planting-leadership', 'community-outreach-certificate',
  'discipleship-graduation-certificate', 'discipleship-study-tables', 'fellowship-church-community',
  'leadership-conference-delegates', 'leadership-training-delegates', 'marketplace-conference-session',
  'ministry-leaders-dialogue', 'ministry-leadership-group', 'outreach-mentorship-field',
  'pastoral-mentorship-counsel', 'prayer-anointing-commissioning', 'pulpit-teaching-session',
  'word-ministry-podium', 'word-study-fellowship-teaching', 'youth-nurture-outreach',
]);
export const BUNDLED_GALLERY_IMAGES = [...BUNDLED_GALLERY].map((n) => `/images/community/${n}.webp`);

/** Turn a stored media path ("/uploads/x.jpg") into a usable URL. Absolute URLs pass through. */
export const mediaUrl = (src) => {
  if (!src) return '';
  const bundled = src.match(/^\/uploads\/gallery\/([\w-]+)\.jpe?g$/i);
  if (bundled && BUNDLED_GALLERY.has(bundled[1])) return `/images/community/${bundled[1]}.webp`;
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:') || src.startsWith('blob:')) return src;
  if (src.startsWith('/uploads/')) return `${API_ORIGIN}${src}`;
  return src; // bundled asset in /public, e.g. /images/...
};

export const DONATIONS_ENABLED = import.meta.env.VITE_ENABLE_DONATIONS === 'true';
