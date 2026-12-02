const STORAGE_KEY = "hero_io_installed_apps";

export const getInstalledAppIds = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const isAppInstalled = (id) => {
  const ids = getInstalledAppIds();
  return ids.includes(Number(id));
};

export const installAppToStorage = (id) => {
  const ids = getInstalledAppIds();
  const numId = Number(id);
  if (!ids.includes(numId)) {
    const updated = [...ids, numId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
};

export const uninstallAppFromStorage = (id) => {
  const ids = getInstalledAppIds();
  const updated = ids.filter((item) => item !== Number(id));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
