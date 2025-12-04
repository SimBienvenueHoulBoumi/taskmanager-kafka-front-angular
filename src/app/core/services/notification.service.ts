import { Injectable } from '@angular/core';

/**
 * Service centralisé pour gérer les notifications toast dans l'application.
 * Affiche les messages à l'utilisateur avec des styles CSS personnalisés.
 */
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly defaultDuration = 3000;

  /**
   * Affiche un message de succès.
   */
  success(message: string, duration?: number): void {
    this.show(message, 'success', duration);
  }

  /**
   * Affiche un message d'erreur.
   */
  error(message: string, duration?: number): void {
    this.show(message, 'error', duration || 5000);
  }

  /**
   * Affiche un message d'information.
   */
  info(message: string, duration?: number): void {
    this.show(message, 'info', duration);
  }

  /**
   * Affiche un message d'avertissement.
   */
  warning(message: string, duration?: number): void {
    this.show(message, 'warning', duration);
  }

  /**
   * Affiche un toast avec un message personnalisé.
   */
  private show(
    message: string,
    alertType: 'success' | 'error' | 'info' | 'warning',
    duration?: number
  ): void {
    if (typeof document === 'undefined') {
      return; // SSR safe
    }

    // Créer le conteneur de toasts s'il n'existe pas
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.className = 'toast toast-top toast-end';
      document.body.appendChild(toastContainer);
    }

    // Créer le toast
    const toast = document.createElement('div');
    toast.className = `alert alert-${alertType}`;
    
    // Icône selon le type
    const icon = this.getIcon(alertType);
    
    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        ${icon}
        <span style="flex: 1;">${message}</span>
      </div>
    `;

    toastContainer.appendChild(toast);

    // Supprimer le toast après la durée spécifiée
    const toastDuration = duration ?? this.defaultDuration;
    setTimeout(() => {
      toast.classList.add('opacity-0', 'transition-opacity', 'duration-300');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, toastDuration);
  }

  /**
   * Retourne l'icône SVG appropriée selon le type de message.
   */
  private getIcon(type: 'success' | 'error' | 'info' | 'warning'): string {
    const icons = {
      success: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 1.5rem; height: 1.5rem; flex-shrink: 0;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
      error: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 1.5rem; height: 1.5rem; flex-shrink: 0;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
      info: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 1.5rem; height: 1.5rem; flex-shrink: 0;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
      warning: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 1.5rem; height: 1.5rem; flex-shrink: 0;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>'
    };
    return icons[type];
  }
}
