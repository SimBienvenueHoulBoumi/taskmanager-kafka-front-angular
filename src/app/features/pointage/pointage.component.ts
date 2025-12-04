import { Component, OnInit, OnDestroy, ViewEncapsulation, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../core/models/task.model';
import { Subject } from 'rxjs';
import { SidebarComponent } from '../../shared/components/SB_sidebar/sidebar.component';
import { DateFormatPipe } from '../../shared/pipes/date-format.pipe';
import { TaskDialogComponent } from '../dashboard/task-dialog/task-dialog.component';
import { ConfirmDialogComponent } from '../../shared/components/SB_confirm-dialog/confirm-dialog.component';
import { TaskDetailsComponent } from '../../shared/components/SB_task-details/task-details.component';
import { DashboardViewModel } from '../dashboard/viewmodels/dashboard.viewmodel';
import { SB_PageHeaderComponent } from '../../shared/components/SB_page-header/SB_page-header.component';
import { SB_EmptyStateComponent } from '../../shared/components/SB_empty-state/SB_empty-state.component';
import { SB_SectionHeaderComponent } from '../../shared/components/SB_section-header/SB_section-header.component';
import { SB_ModalWrapperComponent } from '../../shared/components/SB_modal-wrapper/SB_modal-wrapper.component';
import { SB_TableStatusBadgeComponent } from '../../shared/components/SB_table-status-badge/SB_table-status-badge.component';
import { SB_TableActionButtonsComponent } from '../../shared/components/SB_table-action-buttons/SB_table-action-buttons.component';

@Component({
  selector: 'app-pointage',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    DateFormatPipe,
    TaskDialogComponent,
    ConfirmDialogComponent,
    TaskDetailsComponent,
    SB_PageHeaderComponent,
    SB_EmptyStateComponent,
    SB_SectionHeaderComponent,
    SB_ModalWrapperComponent,
    SB_TableStatusBadgeComponent,
    SB_TableActionButtonsComponent
  ],
  providers: [DashboardViewModel],
  templateUrl: './pointage.component.html',
  styleUrls: ['./pointage.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PointageComponent implements OnInit, OnDestroy {
  public readonly viewModel: DashboardViewModel = inject(DashboardViewModel);
  private readonly destroy$ = new Subject<void>();
  private readonly cdr = inject(ChangeDetectorRef);

  // Exposer les observables pour l'async pipe dans le template
  public readonly tasks$ = this.viewModel.tasksObservable$;
  public showTaskModal = false;
  public selectedTask: Task | null = null;
  public showDeleteModal = false;
  public taskToDelete: Task | null = null;
  public showCreateModal = false;
  public showDetailsModal = false;
  public taskToView: Task | null = null;

  // Les colonnes ne sont plus nécessaires car on utilise directement les composants dans les tableaux HTML

  ngOnInit(): void {
    // Les tâches sont chargées automatiquement par le ViewModel
    // Forcer la détection de changement pour s'assurer que la sidebar est rendue
    setTimeout(() => {
      this.cdr.markForCheck();
    }, 0);
  }

  /**
   * Fonction trackBy pour optimiser les performances des listes.
   */
  public trackByTaskId(_index: number, task: Task): number {
    return task.id;
  }

  public openCreateModal(): void {
    this.selectedTask = null;
    this.showCreateModal = true;
    this.cdr.markForCheck();
  }

  public closeCreateModal(result?: boolean): void {
    this.showCreateModal = false;
    this.selectedTask = null;
    if (result === true) {
      this.viewModel.loadTasks();
    }
    this.cdr.markForCheck();
  }

  public openTaskDialog(task?: Task): void {
    this.selectedTask = task || null;
    this.showTaskModal = true;
    this.cdr.markForCheck();
  }

  public closeTaskModal(result?: boolean): void {
    this.showTaskModal = false;
    this.selectedTask = null;
    if (result === true) {
      this.viewModel.loadTasks();
    }
    this.cdr.markForCheck();
  }

  public editTask(task: Task): void {
    this.openTaskDialog(task);
  }

  public confirmDeleteTask(task: Task): void {
    this.taskToDelete = task;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  public closeDeleteModal(confirmed: boolean = false): void {
    if (confirmed && this.taskToDelete) {
      this.viewModel.deleteTask(this.taskToDelete);
    }
    this.showDeleteModal = false;
    this.taskToDelete = null;
    this.cdr.markForCheck();
  }

  /**
   * Ouvre la modale de détails pour une tâche.
   */
  public viewTaskDetails(task: Task): void {
    this.taskToView = task;
    this.showDetailsModal = true;
    this.cdr.markForCheck();
  }

  /**
   * Ferme la modale de détails.
   */
  public closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.taskToView = null;
    this.cdr.markForCheck();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
