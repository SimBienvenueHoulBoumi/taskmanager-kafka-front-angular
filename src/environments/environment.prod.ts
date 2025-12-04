/**
 * Configuration de l'environnement de production.
 * Les valeurs peuvent être surchargées par window.__ENV__ au runtime (Docker).
 */
export const environment = {
  production: true,
  apiUrl: (typeof window !== 'undefined' && (window as any).__ENV__?.API_URL)
    ? `${(window as any).__ENV__.API_URL}/api`
    : 'http://localhost:8080/api'
};

