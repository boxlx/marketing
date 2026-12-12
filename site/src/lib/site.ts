// Facts the page repeats. Change them here, not in the components.
export const INSTALL_URL = 'https://raw.githubusercontent.com/boxlx/box/main/install.sh';
export const INSTALL_CMD = `curl -fsSL ${INSTALL_URL} | sudo bash`;
export const REPO = 'https://github.com/boxlx/box';
export const repo = (path = '') => (path ? `${REPO}/blob/main/${path}` : REPO);
export const tree = (path: string) => `${REPO}/tree/main/${path}`;
export const VERSION = 'v0.1';
