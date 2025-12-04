import { Component, OnInit, OnDestroy, inject, ViewEncapsulation, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ProfileViewModel } from './viewmodels/profile.viewmodel';
import { ConfirmDialogComponent } from '../../shared/components/SB_confirm-dialog/confirm-dialog.component';
import { SidebarComponent } from '../../shared/components/SB_sidebar/sidebar.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DatePipe,
    ConfirmDialogComponent,
    SidebarComponent
  ],
  providers: [ProfileViewModel],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent implements OnInit, OnDestroy {
  public readonly viewModel: ProfileViewModel = inject(ProfileViewModel);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  public readonly user$ = this.viewModel.userObservable$;
  public readonly loading$ = this.viewModel.loadingObservable$;
  public readonly deleting$ = this.viewModel.deletingObservable$;
  public readonly profileForm = this.viewModel.profileForm;
  public readonly emailFormControl = this.viewModel.emailFormControl;
  public readonly firstNameFormControl = this.viewModel.firstNameFormControl;
  public readonly lastNameFormControl = this.viewModel.lastNameFormControl;
  public readonly passwordFormControl = this.viewModel.passwordFormControl;
  public readonly confirmPasswordFormControl = this.viewModel.confirmPasswordFormControl;

  public showDeleteModal = false;

  public ngOnInit(): void {
    // S'abonner aux changements pour forcer la détection
    this.user$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.cdr.markForCheck());

    this.loading$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.cdr.markForCheck());

    this.deleting$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.cdr.markForCheck());
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public onUpdate(): void {
    this.viewModel.updateProfile();
    this.cdr.markForCheck();
  }

  public onCancel(): void {
    this.viewModel.cancelEdit();
    this.cdr.markForCheck();
  }

  public confirmDeleteAccount(): void {
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  public closeDeleteModal(confirmed: boolean = false): void {
    if (confirmed) {
      this.viewModel.deleteAccount();
    }
    this.showDeleteModal = false;
    this.cdr.markForCheck();
  }
}

