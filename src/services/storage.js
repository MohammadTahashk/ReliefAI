// ─────────────────────────────────────────────
// Local storage service — persists data in localStorage (web)
// On native, swap AsyncStorage in here
// ─────────────────────────────────────────────
const isWeb = typeof window !== 'undefined' && window.localStorage;

export const storage = {
  set(key, value) {
    try {
      const json = JSON.stringify(value);
      if (isWeb) localStorage.setItem(key, json);
    } catch {}
  },
  get(key) {
    try {
      const raw = isWeb ? localStorage.getItem(key) : null;
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  remove(key) {
    try { if (isWeb) localStorage.removeItem(key); } catch {}
  },
  clear() {
    try { if (isWeb) localStorage.clear(); } catch {}
  },
};
