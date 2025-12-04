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
 * Guard d'authentification qui vérifie si l'utilisateur est connecté.
 * Redirige vers /login si l'utilisateur n'est pas authentifié.
 * 
 * IMPORTANT : Ce guard vérifie uniquement côté client (navigateur).
 * Pendant le SSR, il autorise l'accès et laisse la vérification côté client.
 * Cela évite les problèmes de déconnexion lors du rafraîchissement de la page.
 */
export const authGuard: CanActivateFn = (_route, _state) => {
  // Si on est côté serveur (SSR), autoriser l'accès et laisser le client vérifier
  if (!isBrowser()) {
    return true;
  }

  const authService = inject(AuthService);
  const router = inject(Router);

  // Côté client : vérifier l'authentification
  // La méthode isAuthenticated() vérifie à la fois localStorage et le BehaviorSubject
  // pour garantir la cohérence lors du rafraîchissement de la page
  if (authService.isAuthenticated()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

