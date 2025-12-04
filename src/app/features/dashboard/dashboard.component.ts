import { Component,OnInit, inject, ViewEncapsulation, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../core/models/task.model';
import { TaskDialogComponent } from './task-dialog/task-dialog.component';
import { DashboardViewModel } from './viewmodels/dashboard.viewmodel';
import { ConfirmDialogComponent } from '../../shared/components/SB_confirm-dialog/confirm-dialog.component';
import { DateFormatPipe } from '../../shared/pipes/date-format.pipe';
import { SidebarComponent } from '../../shared/components/SB_sidebar/sidebar.component';
import { SB_PageHeaderComponent } from '../../shared/components/SB_page-header/SB_page-header.component';
import { SB_LoadingSpinnerComponent } from '../../shared/components/SB_loading-spinner/SB_loading-spinner.component';
import { SB_EmptyStateComponent } from '../../shared/components/SB_empty-state/SB_empty-state.component';
import { SB_StatCardComponent } from '../../shared/components/SB_stat-card/SB_stat-card.component';
import { SB_SectionHeaderComponent } from '../../shared/components/SB_section-header/SB_section-header.component';
import { SB_ModalWrapperComponent } from '../../shared/components/SB_modal-wrapper/SB_modal-wrapper.component';
import { SB_TableActionButtonsComponent } from '../../shared/components/SB_table-action-buttons/SB_table-action-buttons.component';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    TaskDialogComponent,
    ConfirmDialogComponent,
    DateFormatPipe,
    SidebarComponent,
    SB_PageHeaderComponent,
    SB_LoadingSpinnerComponent,
    SB_EmptyStateComponent,
    SB_StatCardComponent,
    SB_SectionHeaderComponent,
    SB_ModalWrapperComponent,
    SB_TableActionButtonsComponent
  ],
  providers: [DashboardViewModel],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit, OnDestroy {
  public readonly viewModel: DashboardViewModel = inject(DashboardViewModel);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  // Exposer les observables pour l'async pipe dans le template
  public readonly tasks$ = this.viewModel.tasksObservable$;
  public readonly loading$ = this.viewModel.loadingObservable$;
  public readonly currentEmail$ = this.viewModel.currentEmailObservable$;
  public showTaskModal = false;
  public selectedTask: Task | null = null;
  public showDeleteModal = false;
  public taskToDelete: Task | null = null;

  // Les colonnes ne sont plus nécessaires car on utilise directement les composants dans les tableaux HTML

  public ngOnInit(): void {
    // Le ViewModel charge déjà les tâches dans son constructeur
  }

  /**
   * Calcule le nombre total de tâches.
   */
  public getTotalTasks(tasks: Task[] | null): number {
    return tasks?.length || 0;
  }

  /**
   * Calcule le nombre de tâches en cours.
   */
  public getInProgressTasks(tasks: Task[] | null): number {
    return tasks?.filter((t: Task) => t.status === 'IN_PROGRESS').length || 0;
  }

  /**
   * Calcule le nombre de tâches terminées.
   */
  public getCompletedTasks(tasks: Task[] | null): number {
    return tasks?.filter((t: Task) => t.status === 'COMPLETED').length || 0;
  }

  /**
   * Fonction trackBy pour optimiser les performances des listes.
   */
  public trackByTaskId(_index: number, task: Task): number {
    return task.id;
  }

  /**
   * Obtient les tâches filtrées par statut.
   */
  public getTasksByStatus(tasks: Task[], status: string): Task[] {
    return tasks.filter(task => task.status === status);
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
