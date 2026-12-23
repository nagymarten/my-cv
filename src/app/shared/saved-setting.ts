/** Reads a saved setting; null when there is none or the browser blocks site data. */
export function readSetting(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Saves a setting; does nothing when the browser blocks site data. */
export function saveSetting(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The setting then lasts until the page is closed.
  }
}
