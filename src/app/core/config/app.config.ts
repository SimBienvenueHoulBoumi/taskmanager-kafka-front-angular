/**
 * Configuration de l'application.
 * Charge les variables d'environnement depuis window.__ENV__ (Docker) ou depuis les fichiers environment.
 */
import { environment } from '../../../environments/environment';

export interface AppConfig {
  apiUrl: string;
  production: boolean;
}

/**
 * Récupère la configuration de l'application.
 * Priorise window.__ENV__ (injecté par Docker) puis les fichiers environment.
 */
export function getAppConfig(): AppConfig {
  // Si on est dans le navigateur
  if (typeof window !== 'undefined') {
    const env = (window as any).__ENV__;
    
    // Si __ENV__ existe et contient des valeurs, les utiliser
    if (env && env.API_URL) {
      // S'assurer que l'URL de l'API ne soit jamais utilisée pour la navigation
      // Elle doit seulement être utilisée pour les appels HTTP
      const apiUrl = `${env.API_URL}/api`;
      
      // Validation : s'assurer que c'est bien une URL HTTP/HTTPS (pas une URL relative)
      if (!apiUrl.startsWith('http://') && !apiUrl.startsWith('https://')) {
        console.warn('[AppConfig] Invalid API_URL format, must start with http:// or https://');
        return {
          apiUrl: environment.apiUrl,
          production: environment.production
        };
      }
      
      return {
        apiUrl,
        production: environment.production
      };
    }
  }
  
  // Sinon, utiliser la configuration des fichiers environment
  return {
    apiUrl: environment.apiUrl,
    production: environment.production
  };
}

/**
 * Configuration de l'application au moment de l'initialisation.
 * Note: Cette configuration peut être recalculée à tout moment avec getAppConfig()
 * pour prendre en compte les changements de window.__ENV__ après le chargement de env-config.js.
 */
export const appConfig: AppConfig = getAppConfig();

