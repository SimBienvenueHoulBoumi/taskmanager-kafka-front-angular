import { Component, OnInit, OnDestroy, inject, ViewEncapsulation, ChangeDetectorRef, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'taskmanager-angular';
  isLoaded = false;
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Initialiser l'état d'authentification au démarrage de l'application
    // Cela restaure la session depuis localStorage
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isAuthenticated => {
        if (!isAuthenticated) {
          // Si l'utilisateur n'est plus authentifié et qu'on n'est pas sur login/register
          // Le guard redirigera automatiquement vers /login
        }
      });

    // Afficher le loader pendant 3 secondes avant de charger la page
    // Vérifier si on est côté client (navigateur) pour éviter les problèmes SSR
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.isLoaded = true;
        this.cdr.markForCheck(); // Marquer pour détection de changement avec OnPush
      }, 3000);
    } else {
      // Côté serveur, afficher directement le contenu
      this.isLoaded = true;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
