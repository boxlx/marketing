// Facts the page repeats. Change them here, not in the components.
// box.ommishra.in/install.sh redirects to the latest release's install.sh (public/_redirects).
export const INSTALL_URL = 'https://box.ommishra.in/install.sh';
export const INSTALL_CMD = `curl -fsSL ${INSTALL_URL} | sh`;
export const REPO = 'https://github.com/boxlx/box';
export const repo = (path = '') => (path ? `${REPO}/blob/main/${path}` : REPO);
export const tree = (path: string) => `${REPO}/tree/main/${path}`;
export const VERSION = 'v0.1.0';

// Star count, read once at build time so the page needs no script for it.
// Set GITHUB_TOKEN to avoid the unauthenticated rate limit. Returns null if
// GitHub can't be reached, and the button then just says "Star".
let stars: Promise<number | null> | undefined;
export function getStars(): Promise<number | null> {
  stars ??= (async () => {
    try {
      const token = process.env.GITHUB_TOKEN;
      const res = await fetch('https://api.github.com/repos/boxlx/box', {
        headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) return null;
      const n = (await res.json()).stargazers_count;
      return typeof n === 'number' ? n : null;
    } catch {
      return null;
    }
  })();
  return stars;
}
export const formatStars = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));
