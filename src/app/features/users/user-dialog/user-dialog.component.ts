import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { NotificationService } from '../../../core/services/notification.service';
import { User, UserRequest } from '../../../core/models/user.model';
import { getUserFriendlyErrorMessage } from '../../../core/utils/error-message.util';
import { EMPTY } from 'rxjs';
import { catchError, takeUntil, tap } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-user-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './user-dialog.component.html',
  styleUrls: ['./user-dialog.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserDialogComponent implements OnInit, OnDestroy {
  @Input() data: User | null = null;
  @Output() close = new EventEmitter<boolean>();
  
  public readonly userForm: FormGroup;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly userService: UserService,
    private readonly notificationService: NotificationService
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      password: [''],
      active: [true]
    });
  }

  ngOnInit(): void {
    if (this.data) {
      this.userForm.patchValue({
        email: this.data.email,
        firstName: this.data.firstName,
        lastName: this.data.lastName,
        password: '',
        active: this.data.active ?? true
      });
      // Désactiver l'email en mode édition (ne peut pas être modifié)
      this.userForm.get('email')?.disable();
      // Password non requis pour la modification
      this.userForm.get('password')?.clearValidators();
    } else {
      // Password requis pour la création
      this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.userForm.patchValue({
        active: true
      });
    }
    this.userForm.get('password')?.updateValueAndValidity();
  }

  public onSave(): void {
    // Si l'email est désactivé, on doit le réactiver pour la validation
    if (this.data && this.userForm.get('email')?.disabled) {
      this.userForm.get('email')?.enable();
    }

    if (this.userForm.valid) {
      const formValue = this.userForm.value;
      // Récupérer l'email depuis le formulaire ou les données existantes
      const email = this.data ? this.data.email : formValue.email as string;
      
      const userData: UserRequest = {
        email: email,
        firstName: formValue.firstName as string,
        lastName: formValue.lastName as string,
        active: formValue.active ?? true,
        ...(formValue.password && formValue.password.trim() !== '' && { password: formValue.password as string })
      };

      // Réactiver le champ email pour la validation si nécessaire
      if (this.data && !this.userForm.get('email')?.disabled) {
        this.userForm.get('email')?.disable();
      }

      if (this.data) {
        this.userService.updateUser(this.data.id, userData)
          .pipe(
            takeUntil(this.destroy$),
            tap((): void => {
              this.notificationService.success('Utilisateur modifié avec succès');
              this.close.emit(true);
            }),
            catchError((error: unknown) => {
              const errorMessage = getUserFriendlyErrorMessage(error);
              this.notificationService.error(errorMessage);
              return EMPTY;
            })
          )
          .subscribe();
      } else {
        this.userService.createUser(userData)
          .pipe(
            takeUntil(this.destroy$),
            tap((): void => {
              this.notificationService.success('Utilisateur créé avec succès');
              this.close.emit(true);
            }),
            catchError((error: unknown) => {
              const errorMessage = getUserFriendlyErrorMessage(error);
              this.notificationService.error(errorMessage);
              return EMPTY;
            })
          )
          .subscribe();
      }
    }
  }

  public onCancel(): void {
    this.close.emit(false);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
