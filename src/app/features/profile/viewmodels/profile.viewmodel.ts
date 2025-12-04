import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, EMPTY } from 'rxjs';
import { catchError, takeUntil, tap } from 'rxjs/operators';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { User, UserRequest } from '../../../core/models/user.model';
import { getUserFriendlyErrorMessage } from '../../../core/utils/error-message.util';
import { BaseViewModel } from '../../../core/base/base-viewmodel';

@Injectable()
export class ProfileViewModel extends BaseViewModel {
  private readonly user$ = new BehaviorSubject<User | null>(null);
  private readonly loading$ = new BehaviorSubject<boolean>(false);
  private readonly deleting$ = new BehaviorSubject<boolean>(false);

  public readonly userObservable$: Observable<User | null> = this.user$.asObservable();
  public readonly loadingObservable$: Observable<boolean> = this.loading$.asObservable();
  public readonly deletingObservable$: Observable<boolean> = this.deleting$.asObservable();

  public readonly profileForm: FormGroup;
  public readonly emailFormControl: FormControl;
  public readonly firstNameFormControl: FormControl;
  public readonly lastNameFormControl: FormControl;
  public readonly passwordFormControl: FormControl;
  public readonly confirmPasswordFormControl: FormControl;

  constructor(
    private readonly fb: FormBuilder,
    private readonly userService: UserService,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly notificationService: NotificationService
  ) {
    super();

    // Initialiser les FormControls
    this.emailFormControl = new FormControl('', [Validators.required, Validators.email]);
    this.firstNameFormControl = new FormControl('', [Validators.required]);
    this.lastNameFormControl = new FormControl('', [Validators.required]);
    this.passwordFormControl = new FormControl('', [Validators.minLength(6)]);
    this.confirmPasswordFormControl = new FormControl('', []);

    // Créer le formulaire
    this.profileForm = this.fb.group({
      email: this.emailFormControl,
      firstName: this.firstNameFormControl,
      lastName: this.lastNameFormControl,
      password: this.passwordFormControl,
      confirmPassword: this.confirmPasswordFormControl
    }, {
      validators: this.passwordMatchValidator
    });

    // Charger le profil au démarrage
    this.loadProfile();
  }

  /**
   * Validateur personnalisé pour vérifier que les mots de passe correspondent.
   */
  private passwordMatchValidator(formGroup: FormGroup): { [key: string]: boolean } | null {
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('confirmPassword')?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  /**
   * Charge le profil de l'utilisateur actuel.
   */
  public loadProfile(): void {
    this.loading$.next(true);
    this.userService.getCurrentUser()
      .pipe(
        takeUntil(this.destroy$),
        tap((user: User) => {
          this.user$.next(user);
          // Pré-remplir le formulaire avec les données actuelles
          this.profileForm.patchValue({
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            password: '',
            confirmPassword: ''
          });
          this.loading$.next(false);
        }),
        catchError((error: unknown) => {
          this.loading$.next(false);
          const errorMessage = getUserFriendlyErrorMessage(error);
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  /**
   * Met à jour le profil de l'utilisateur.
   */
  public updateProfile(): void {
    if (this.profileForm.invalid) {
      this.notificationService.warning('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    const currentUser = this.user$.value;
    if (!currentUser) {
      this.notificationService.error('Impossible de récupérer les informations utilisateur');
      return;
    }

    const formValue = this.profileForm.value;
    const userData: UserRequest = {
      // Informations non modifiables - utiliser les valeurs actuelles de l'utilisateur
      email: currentUser.email,
      firstName: currentUser.firstName,
      lastName: currentUser.lastName
    };

    // Ajouter le mot de passe uniquement s'il est fourni et non vide
    if (formValue.password && formValue.password.trim().length > 0) {
      if (formValue.password !== formValue.confirmPassword) {
        this.notificationService.error('Les mots de passe ne correspondent pas');
        return;
      }
      userData.password = formValue.password;
    }

    this.loading$.next(true);
    this.userService.updateCurrentUser(userData)
      .pipe(
        takeUntil(this.destroy$),
        tap((updatedUser: User) => {
          this.user$.next(updatedUser);
          this.loading$.next(false);
          this.notificationService.success('Profil mis à jour avec succès');
          // Réinitialiser les champs de mot de passe
          this.passwordFormControl.setValue('');
          this.confirmPasswordFormControl.setValue('');
        }),
        catchError((error: unknown) => {
          this.loading$.next(false);
          const errorMessage = getUserFriendlyErrorMessage(error);
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  /**
   * Supprime le compte de l'utilisateur actuel.
   */
  public deleteAccount(): void {
    this.deleting$.next(true);
    this.userService.deleteCurrentUser()
      .pipe(
        takeUntil(this.destroy$),
        tap(() => {
          this.deleting$.next(false);
          this.notificationService.success('Votre compte a été supprimé');
          // Déconnecter l'utilisateur et rediriger vers la page de login
          this.authService.logout();
          this.router.navigate(['/login']);
        }),
        catchError((error: unknown) => {
          this.deleting$.next(false);
          const errorMessage = getUserFriendlyErrorMessage(error);
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  /**
   * Annule les modifications et recharge les données depuis le serveur.
   */
  public cancelEdit(): void {
    const currentUser = this.user$.value;
    if (currentUser) {
      this.profileForm.patchValue({
        email: currentUser.email,
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        password: '',
        confirmPassword: ''
      });
      this.profileForm.markAsPristine();
    }
  }
}

