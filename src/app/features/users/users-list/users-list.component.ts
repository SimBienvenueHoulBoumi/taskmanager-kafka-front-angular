import { Component, OnInit, OnDestroy, ViewEncapsulation, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../core/services/user.service';
import { NotificationService } from '../../../core/services/notification.service';
import { User } from '../../../core/models/user.model';
import { UserDialogComponent } from '../user-dialog/user-dialog.component';
import { ConfirmDialogComponent } from '../../../shared/components/SB_confirm-dialog/confirm-dialog.component';
import { SidebarComponent } from '../../../shared/components/SB_sidebar/sidebar.component';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { SB_PageHeaderComponent } from '../../../shared/components/SB_page-header/SB_page-header.component';
import { SB_EmptyStateComponent } from '../../../shared/components/SB_empty-state/SB_empty-state.component';
import { SB_SectionHeaderComponent } from '../../../shared/components/SB_section-header/SB_section-header.component';
import { SB_ModalWrapperComponent } from '../../../shared/components/SB_modal-wrapper/SB_modal-wrapper.component';
import { SB_TableUserStatusComponent } from '../../../shared/components/SB_table-user-status/SB_table-user-status.component';
import { SB_TableActionButtonsComponent } from '../../../shared/components/SB_table-action-buttons/SB_table-action-buttons.component';
import { getUserFriendlyErrorMessage } from '../../../core/utils/error-message.util';
import { EMPTY } from 'rxjs';
import { catchError, takeUntil, tap } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [
    CommonModule,
    UserDialogComponent,
    ConfirmDialogComponent,
    SidebarComponent,
    DateFormatPipe,
    SB_PageHeaderComponent,
    SB_EmptyStateComponent,
    SB_SectionHeaderComponent,
    SB_ModalWrapperComponent,
    SB_TableUserStatusComponent,
    SB_TableActionButtonsComponent
  ],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent implements OnInit, OnDestroy {
  public users: User[] = [];
  public showUserModal = false;
  public selectedUser: User | null = null;
  public showDeleteModal = false;
  public userToDelete: User | null = null;
  private readonly destroy$ = new Subject<void>();

  // Les colonnes ne sont plus nécessaires car on utilise directement les composants dans les tableaux HTML

  constructor(
    private readonly userService: UserService,
    private readonly notificationService: NotificationService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  public ngOnInit(): void {
    this.loadUsers();
  }

  public loadUsers(): void {
    this.userService.getAllUsers()
      .pipe(
        takeUntil(this.destroy$),
        tap((users: User[]): void => {
          // Filtrer les utilisateurs pour exclure les admins
          this.users = users.filter((user: User): boolean => user.role !== 'ROLE_ADMIN');
          this.cdr.markForCheck();
        }),
        catchError((error: unknown) => {
          const errorMessage = getUserFriendlyErrorMessage(error);
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  public openUserDialog(user?: User): void {
    this.selectedUser = user || null;
    this.showUserModal = true;
  }

  public closeUserModal(result?: boolean): void {
    this.showUserModal = false;
    this.selectedUser = null;
    if (result === true) {
      this.loadUsers();
    }
  }

  public editUser(user: User): void {
    this.openUserDialog(user);
  }

  public confirmDeleteUser(user: User): void {
    this.userToDelete = user;
    this.showDeleteModal = true;
  }

  public closeDeleteModal(confirmed: boolean = false): void {
    if (confirmed && this.userToDelete) {
      this.userService.deleteUser(this.userToDelete.id)
        .pipe(
          takeUntil(this.destroy$),
          tap((): void => {
            this.notificationService.success('Utilisateur supprimé');
            this.loadUsers();
          }),
          catchError((error: unknown) => {
            const errorMessage = getUserFriendlyErrorMessage(error);
            this.notificationService.error(errorMessage);
            return EMPTY;
          })
        )
        .subscribe();
    }
    this.showDeleteModal = false;
    this.userToDelete = null;
    this.cdr.markForCheck();
  }

  /**
   * Fonction trackBy pour optimiser les performances des listes.
   */
  public trackByUserId(_index: number, user: User): number {
    return user.id;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
