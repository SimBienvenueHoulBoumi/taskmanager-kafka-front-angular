import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { RegisterRequest } from '../../../../core/models/user.model';
import { getUserFriendlyErrorMessage } from '../../../../core/utils/error-message.util';

@Injectable()
export class RegisterViewModel {
  public readonly registerForm: FormGroup;
  public readonly emailFormControl: FormControl;
  public readonly firstNameFormControl: FormControl;
  public readonly lastNameFormControl: FormControl;
  public readonly passwordFormControl: FormControl;
  public loading: boolean = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly notificationService: NotificationService
  ) {
    this.emailFormControl = new FormControl('', [Validators.required, Validators.email]);
    this.firstNameFormControl = new FormControl('', [Validators.required]);
    this.lastNameFormControl = new FormControl('', [Validators.required]);
    this.passwordFormControl = new FormControl('', [Validators.required, Validators.minLength(6)]);
    
    this.registerForm = this.fb.group({
      email: this.emailFormControl,
      firstName: this.firstNameFormControl,
      lastName: this.lastNameFormControl,
      password: this.passwordFormControl
    });
  }

  /**
   * Enregistre un nouvel utilisateur.
   * Désactive le formulaire pendant la requête et gère les erreurs.
   * Garantit que le spinner s'arrête dans tous les cas, y compris les erreurs réseau.
   */
  public async register(): Promise<void> {
    if (this.registerForm.valid && !this.loading) {
      const registerData: RegisterRequest = this.registerForm.value;
      
      // Désactiver le formulaire immédiatement pour éviter les doubles soumissions
      this.registerForm.disable();
      this.loading = true;
      
      try {
        await firstValueFrom(this.authService.register(registerData));
        // Succès : arrêter le spinner et naviguer
        this.loading = false;
        this.notificationService.success('Inscription réussie ! Connectez-vous maintenant');
        this.router.navigate(['/login']);
      } catch (error: unknown) {
        // Erreur : arrêter le spinner et réactiver le formulaire dans tous les cas
        this.loading = false;
        this.registerForm.enable();
        
        // Log l'erreur complète pour débogage
        console.error('[Register Error] Full error object:', error);
        
        const errorMessage = getUserFriendlyErrorMessage(error);
        console.log('[Register Error] User-friendly message:', errorMessage);
        
        this.notificationService.error(errorMessage);
      }
    }
  }

  public get isFormValid(): boolean {
    return this.registerForm.valid && !this.loading;
  }
}

