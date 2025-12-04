import { Injectable, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';

/**
 * Classe de base pour tous les ViewModels.
 * Gère automatiquement le nettoyage des subscriptions pour éviter les memory leaks.
 * 
 * Tous les ViewModels doivent étendre cette classe et utiliser `takeUntil(this.destroy$)` 
 * pour toutes leurs subscriptions.
 * 
 * @example
 * ```typescript
 * export class MyViewModel extends BaseViewModel {
 *   constructor(private service: MyService) {
 *     super();
 *     
 *     this.service.data$.pipe(
 *       takeUntil(this.destroy$)
 *     ).subscribe(data => {
 *       // Gestion des données
 *     });
 *   }
 * }
 * ```
 */
@Injectable()
export abstract class BaseViewModel implements OnDestroy {
  /**
   * Subject utilisé pour nettoyer toutes les subscriptions lors de la destruction.
   */
  protected readonly destroy$ = new Subject<void>();

  /**
   * Nettoie toutes les subscriptions lors de la destruction du ViewModel.
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

