// "Continue with Google" via Google Identity Services (popup, no redirect).
// Set VITE_GOOGLE_CLIENT_ID to the same OAuth client ID as the backend's GOOGLE_CLIENT_ID.
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

let scriptPromise;
const loadScript = () => {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  scriptPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = resolve;
    s.onerror = () => { scriptPromise = null; reject(new Error('Could not reach Google. Check your connection and try again.')); };
    document.head.appendChild(s);
  });
  return scriptPromise;
};

/** Warm the script up (call on hover/mount so the popup opens instantly). */
export const preloadGoogle = () => { if (GOOGLE_CLIENT_ID) loadScript().catch(() => {}); };

/** Opens the Google account picker and resolves with an OAuth access token. */
export const getGoogleAccessToken = async () => {
  if (!GOOGLE_CLIENT_ID) throw new Error('Google sign-in is not available yet. Please use your email and password.');
  await loadScript();
  return new Promise((resolve, reject) => {
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      prompt: 'select_account',
      callback: (res) => (res.error ? reject(new Error('Google sign-in was cancelled.')) : resolve(res.access_token)),
      error_callback: (err) => reject(new Error(err?.type === 'popup_closed' ? 'Google sign-in was cancelled.' : 'Google sign-in could not open. Allow pop-ups and try again.')),
    });
    client.requestAccessToken();
  });
};
