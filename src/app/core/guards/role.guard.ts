import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Vérifie si on est dans le navigateur (pas côté serveur SSR).
 */
function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

/**
 * Guard de rôle qui vérifie si l'utilisateur a le rôle admin.
 * Redirige vers /dashboard si l'utilisateur n'est pas admin.
 * 
 * IMPORTANT : Ce guard vérifie uniquement côté client (navigateur).
 * Pendant le SSR, il autorise l'accès et laisse la vérification côté client.
 */
export const adminGuard: CanActivateFn = (_route, _state) => {
  // Si on est côté serveur (SSR), autoriser l'accès et laisser le client vérifier
  if (!isBrowser()) {
    return true;
  }

  const authService = inject(AuthService);
  const router = inject(Router);

  // Vérifier d'abord l'authentification
  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  // Vérifier le rôle admin en utilisant la méthode qui vérifie directement localStorage
  const isAdmin = authService.isAdmin();
  
  if (!isAdmin) {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};

