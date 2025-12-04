import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Subject } from 'rxjs';
import { takeUntil, tap } from 'rxjs/operators';

/**
 * Composant de sidebar de navigation.
 * Affiche le menu de navigation principal avec les différentes sections.
 */
@Component({
  selector: 'SB-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidebarComponent implements OnInit, OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  public readonly currentEmail$ = this.authService.currentUserEmailObservable$;
  public readonly isAdmin$ = this.authService.isAdminObservable$;

  public ngOnInit(): void {
    // S'abonner aux changements d'état admin pour forcer la détection de changement
    this.authService.isAdminObservable$
      .pipe(
        takeUntil(this.destroy$),
        tap(() => this.cdr.markForCheck())
      )
      .subscribe();

    // S'abonner aux changements d'email pour forcer la détection de changement
    this.authService.currentUserEmailObservable$
      .pipe(
        takeUntil(this.destroy$),
        tap(() => this.cdr.markForCheck())
      )
      .subscribe();

    // Forcer une première détection
    this.cdr.markForCheck();
  }

  /**
   * Déconnecte l'utilisateur et redirige vers la page de connexion.
   */
  public logout(): void {
    // Déconnecter d'abord
    this.authService.logout();
    
    // Forcer la détection de changement
    this.cdr.markForCheck();
    
    // Rediriger immédiatement vers la page de connexion
    // Utiliser navigateByUrl avec replaceUrl pour remplacer l'historique
    this.router.navigateByUrl('/login', { replaceUrl: true }).catch(() => {
      // Fallback : utiliser navigate si navigateByUrl échoue
      this.router.navigate(['/login']);
    });
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

