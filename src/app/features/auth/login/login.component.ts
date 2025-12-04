import { Component, inject, ViewEncapsulation, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoginViewModel } from './viewmodels/login.viewmodel';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  providers: [LoginViewModel],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  public readonly viewModel: LoginViewModel = inject(LoginViewModel);
  private readonly cdr = inject(ChangeDetectorRef);
  
  /**
   * Gère la soumission du formulaire de connexion.
   */
  onLogin(): void {
    this.viewModel.login().then(() => {
      // Forcer la détection de changement après async avec OnPush
      this.cdr.markForCheck();
    }).catch(() => {
      this.cdr.markForCheck();
    });
  }
}
