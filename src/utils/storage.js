/** Persistencia del estado del usuario en localStorage. */

export const STORAGE_KEY = 'fitness-tracker:v1';

/** Lee el estado guardado. Si no existe o está dañado, devuelve el valor inicial. */
export function loadState(fallback) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

/** Guarda el estado. Si el almacenamiento falla (cuota, modo privado), se ignora. */
export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Sin almacenamiento disponible: la app sigue funcionando en memoria.
  }
}
