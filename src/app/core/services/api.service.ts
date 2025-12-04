import { Injectable, Injector } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { getStorageItem } from '../utils/storage.util';
import { AuthService } from './auth.service';
import { getUserFriendlyErrorMessage } from '../utils/error-message.util';
import { getAppConfig } from '../config/app.config';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly router: Router;
  private authService: AuthService | null = null;
  
  constructor(
    private http: HttpClient,
    private injector: Injector
  ) {
    // Injection lazy du Router pour éviter la dépendance circulaire
    this.router = this.injector.get(Router);
    
    // Log l'URL de l'API utilisée au démarrage
    console.log('[ApiService] Initialized, API URL will be resolved dynamically');
  }
  
  /**
   * Récupère l'URL de l'API de manière dynamique.
   * Cette méthode est appelée à chaque requête pour s'assurer que la configuration
   * est à jour, notamment après le chargement de env-config.js.
   */
  private getApiUrl(): string {
    const config = getAppConfig();
    console.log('[ApiService] Resolving API URL:', config.apiUrl);
    return config.apiUrl;
  }

  /**
   * Récupère AuthService de manière lazy pour éviter la dépendance circulaire.
   */
  private getAuthService(): AuthService {
    if (!this.authService) {
      this.authService = this.injector.get(AuthService);
    }
    return this.authService;
  }

  private getHeaders(): HttpHeaders {
    const token: string | null = getStorageItem('token');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (token !== null && token.trim() !== '') {
      headers['Authorization'] = `Bearer ${token.trim()}`;
    } else {
      // Log pour débogage si le token est manquant
      console.warn('[ApiService] Token manquant pour la requête. L\'utilisateur doit être authentifié.');
    }
    return new HttpHeaders(headers);
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    // Log complet de l'erreur pour débogage
    console.error('[ApiService] HTTP Error:', {
      status: error.status,
      statusText: error.statusText,
      url: error.url,
      error: error.error
    });
    
    const errorBody = error.error as { message?: string; detail?: string; error?: string; errorCode?: number } | null;
    
    // Si 401 Unauthorized ou 400 avec message d'authentification, déconnecter l'utilisateur
    const errorMessage = errorBody?.detail || errorBody?.message || errorBody?.error || error.message || '';
    const isAuthError = error.status === 401 || 
      (error.status === 400 && (
        errorMessage.toLowerCase().includes('authentification') ||
        errorMessage.toLowerCase().includes('token') ||
        errorMessage.toLowerCase().includes('unauthorized')
      ));
    
    if (isAuthError && !this.router.url.includes('/login')) {
      // Ne déconnecter que si on n'est pas déjà sur la page de login (pour éviter une boucle)
      const authService = this.getAuthService();
      authService.logout();
      
      // Utiliser navigateByUrl avec replaceUrl pour éviter les problèmes de redirection
      // et s'assurer qu'on reste sur le port du frontend (4200)
      console.log('[ApiService] Redirecting to login, current URL:', window.location.href);
      this.router.navigateByUrl('/login', { 
        replaceUrl: true,
        skipLocationChange: false 
      }).catch(err => {
        console.error('[ApiService] Navigation error:', err);
        // Fallback: forcer la navigation avec window.location si le router échoue
        if (typeof window !== 'undefined' && window.location.port !== '8080') {
          window.location.href = '/login';
        }
      });
    }
    
    // Extraire et formater le message d'erreur pour l'utilisateur
    const userFriendlyMessage = getUserFriendlyErrorMessage(error);
    
    // Log technique pour le débogage (caché de l'utilisateur)
    if (error.status) {
      console.error(`[Technical] HTTP Error ${error.status}:`, {
        message: errorBody?.message,
        detail: errorBody?.detail,
        error: errorBody?.error,
        errorCode: errorBody?.errorCode
      });
    }
    
    return throwError(() => new Error(userFriendlyMessage));
  }

  get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.getApiUrl()}${endpoint}`, { 
      headers: this.getHeaders(),
      withCredentials: true
    })
      .pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.getApiUrl()}${endpoint}`, body, { 
      headers: this.getHeaders(),
      withCredentials: true
    })
      .pipe(catchError(this.handleError));
  }

  put<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.put<T>(`${this.getApiUrl()}${endpoint}`, body, { 
      headers: this.getHeaders(),
      withCredentials: true
    })
      .pipe(catchError(this.handleError));
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.getApiUrl()}${endpoint}`, { 
      headers: this.getHeaders(),
      withCredentials: true
    })
      .pipe(catchError(this.handleError));
  }
}

