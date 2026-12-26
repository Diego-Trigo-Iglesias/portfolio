const KEY = "portfolio-locale";

// Browsers can block storage (private mode, site settings) and throw on access.
export const readStoredLocale = (): string | null => {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const storeLocale = (locale: string) => {
  try {
    window.localStorage.setItem(KEY, locale);
  } catch {
    // The choice just lasts for this visit.
  }
};
