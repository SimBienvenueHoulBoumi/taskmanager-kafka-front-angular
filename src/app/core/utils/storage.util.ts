/**
 * Utilitaire pour gérer localStorage de manière SSR-safe.
 * Vérifie si on est dans le navigateur avant d'accéder à localStorage.
 */

/**
 * Vérifie si le code s'exécute dans le navigateur (pas côté serveur).
 */
function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

/**
 * Récupère une valeur de localStorage de manière SSR-safe.
 */
export function getStorageItem(key: string): string | null {
  if (!isBrowser()) {
    return null;
  }
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Définit une valeur dans localStorage de manière SSR-safe.
 */
export function setStorageItem(key: string, value: string): void {
  if (!isBrowser()) {
    return;
  }
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore errors (quota exceeded, etc.)
  }
}

/**
 * Supprime une valeur de localStorage de manière SSR-safe.
 */
export function removeStorageItem(key: string): void {
  if (!isBrowser()) {
    return;
  }
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore errors
  }
}

