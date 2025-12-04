import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { LoginRequest } from '../../../../core/models/user.model';
import { getUserFriendlyErrorMessage } from '../../../../core/utils/error-message.util';

@Injectable()
export class LoginViewModel {
  public readonly loginForm: FormGroup;
  public readonly emailFormControl: FormControl;
  public readonly passwordFormControl: FormControl;
  public loading: boolean = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly notificationService: NotificationService
  ) {
    this.emailFormControl = new FormControl('', [Validators.required, Validators.email]);
    this.passwordFormControl = new FormControl('', [Validators.required]);
    
    this.loginForm = this.fb.group({
      email: this.emailFormControl,
      password: this.passwordFormControl
    });
  }

  /**
   * Tente de connecter l'utilisateur avec les identifiants fournis.
   * Désactive le formulaire pendant la requête et gère les erreurs.
   * Garantit que le spinner s'arrête dans tous les cas, y compris les erreurs réseau.
   */
  public async login(): Promise<void> {
    if (this.loginForm.valid && !this.loading) {
      const credentials: LoginRequest = this.loginForm.value;
      
      // Désactiver le formulaire immédiatement pour éviter les doubles soumissions
      this.loginForm.disable();
      this.loading = true;
      
      try {
        await firstValueFrom(this.authService.login(credentials));
        // Succès : arrêter le spinner et naviguer
        this.loading = false;
        this.notificationService.success('Connexion réussie');
        this.router.navigate(['/dashboard']);
      } catch (error: unknown) {
        // Erreur : arrêter le spinner et réactiver le formulaire dans tous les cas
        this.loading = false;
        this.loginForm.enable();
        
        // Log l'erreur complète pour débogage
        console.error('[Login Error] Full error object:', error);
        
        const errorMessage = getUserFriendlyErrorMessage(error);
        console.log('[Login Error] User-friendly message:', errorMessage);
        
        this.notificationService.error(errorMessage);
      }
    }
  }

  public get isFormValid(): boolean {
    return this.loginForm.valid && !this.loading;
  }
}

