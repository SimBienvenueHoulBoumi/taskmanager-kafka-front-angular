import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { ApiService } from './api.service';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../models/user.model';
import { getStorageItem, setStorageItem, removeStorageItem } from '../utils/storage.util';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly authState$ = new BehaviorSubject<boolean>(false);
  private readonly currentUserEmail$ = new BehaviorSubject<string | null>(null);
  private readonly isAdmin$ = new BehaviorSubject<boolean>(false);

  public readonly isAuthenticated$ = this.authState$.asObservable();
  public readonly currentUserEmailObservable$ = this.currentUserEmail$.asObservable();
  public readonly isAdminObservable$ = this.isAdmin$.asObservable();

  constructor(private readonly api: ApiService) {
    // Initialiser l'état d'authentification au démarrage
    this.initializeAuthState();
  }

  /**
   * Initialise l'état d'authentification depuis localStorage au démarrage de l'application.
   */
  private initializeAuthState(): void {
    const token = getStorageItem('token');
    const email = getStorageItem('email');
    let role = getStorageItem('role');
    
    // Si le rôle n'est pas dans localStorage mais qu'on a un token, l'extraire du token
    if (token && !role) {
      role = this.extractRoleFromToken(token);
      if (role) {
        role = role.trim(); // Normaliser avant de stocker
        setStorageItem('role', role);
      }
    }
    
    // Normaliser le rôle s'il existe
    if (role) {
      role = role.trim();
    }
    
    if (token) {
      // Vérifier si le token est encore valide (optionnel : appel API)
      // Pour l'instant, on fait confiance au token stocké
      const isAdmin = role === 'ROLE_ADMIN';
      this.authState$.next(true);
      this.currentUserEmail$.next(email);
      this.isAdmin$.next(isAdmin);
    } else {
      this.authState$.next(false);
      this.currentUserEmail$.next(null);
      this.isAdmin$.next(false);
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('/auth/login', credentials).pipe(
      tap(response => {
        setStorageItem('token', response.token);
        setStorageItem('email', response.email);
        if (response.role) {
          setStorageItem('role', response.role.trim());
        }
        const isAdmin = response.role?.trim() === 'ROLE_ADMIN';
        this.authState$.next(true);
        this.currentUserEmail$.next(response.email);
        this.isAdmin$.next(isAdmin);
      })
    );
  }

  register(data: RegisterRequest): Observable<User> {
    return this.api.post<User>('/auth/register', data);
  }

  logout(): void {
    removeStorageItem('token');
    removeStorageItem('email');
    removeStorageItem('role');
    this.authState$.next(false);
    this.currentUserEmail$.next(null);
    this.isAdmin$.next(false);
  }

  /**
   * Vérifie si l'utilisateur est authentifié.
   * Vérifie à la fois le BehaviorSubject et localStorage pour garantir la cohérence,
   * notamment lors du rafraîchissement de la page.
   */
  isAuthenticated(): boolean {
    // Vérifier d'abord localStorage comme source de vérité
    const token = getStorageItem('token');
    if (token) {
      // Si un token existe mais que le BehaviorSubject n'est pas à jour, le mettre à jour
      if (!this.authState$.value) {
        const email = getStorageItem('email');
        const role = getStorageItem('role');
        this.authState$.next(true);
        this.currentUserEmail$.next(email);
        this.isAdmin$.next(role?.trim() === 'ROLE_ADMIN');
      }
      return true;
    }
    // Si pas de token et que le BehaviorSubject indique authentifié, le corriger
    if (this.authState$.value) {
      this.authState$.next(false);
      this.currentUserEmail$.next(null);
      this.isAdmin$.next(false);
    }
    return false;
  }

  getToken(): string | null {
    return getStorageItem('token');
  }

  getCurrentUserEmail(): string | null {
    return this.currentUserEmail$.value;
  }

  /**
   * Extrait le rôle depuis le token JWT.
   * Les tokens JWT sont encodés en base64 et contiennent des claims.
   */
  private extractRoleFromToken(token: string): string | null {
    try {
      // Un JWT a 3 parties séparées par des points : header.payload.signature
      const parts = token.split('.');
      if (parts.length !== 3 || !parts[1]) {
        console.error('Invalid token format - expected 3 parts separated by dots');
        return null;
      }

      // Décoder le payload (partie 2)
      const payload = parts[1];
      // Ajouter le padding si nécessaire pour le base64
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
      const paddedBase64 = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
      
      // Décoder en JSON
      const decodedPayload = JSON.parse(atob(paddedBase64)) as { role?: string; userId?: number; sub?: string };
      
      // Extraire le rôle et le normaliser
      const role = decodedPayload.role ? decodedPayload.role.trim() : null;
      return role;
    } catch (error) {
      // Erreur silencieuse : le rôle ne peut pas être extrait du token
      return null;
    }
  }

  /**
   * Retourne directement la valeur du statut admin.
   * Utile pour les vérifications synchrones.
   * Essaie d'abord localStorage, puis extrait du token JWT si nécessaire.
   */
  isAdmin(): boolean {
    let role = getStorageItem('role');
    
    // Normaliser le rôle s'il existe
    if (role) {
      role = role.trim();
    }
    
    // Si le rôle n'est pas dans localStorage, essayer de l'extraire du token
    if (!role) {
      const token = getStorageItem('token');
      if (token) {
        role = this.extractRoleFromToken(token);
        if (role) {
          // Stocker le rôle dans localStorage pour les prochaines fois
          setStorageItem('role', role);
        }
      }
    }
    
    // Comparaison normalisée
    const isAdmin = role?.trim() === 'ROLE_ADMIN';
    
    // Mettre à jour le BehaviorSubject si nécessaire
    if (this.isAdmin$.value !== isAdmin) {
      this.isAdmin$.next(isAdmin);
    }
    
    return isAdmin;
  }
}
