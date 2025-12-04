import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, EMPTY } from 'rxjs';
import { catchError, takeUntil, tap } from 'rxjs/operators';
import { TaskService } from '../../../core/services/task.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Task, TaskStatus, TaskStatusLabels } from '../../../core/models/task.model';
import { getUserFriendlyErrorMessage } from '../../../core/utils/error-message.util';
import { BaseViewModel } from '../../../core/base/base-viewmodel';

@Injectable()
export class DashboardViewModel extends BaseViewModel {
  private readonly tasks$ = new BehaviorSubject<Task[]>([]);
  private readonly loading$ = new BehaviorSubject<boolean>(false);
  private readonly currentEmail$ = new BehaviorSubject<string | null>(null);

  // Exposés en readonly pour l'accès depuis le template
  public readonly tasksObservable$: Observable<Task[]> = this.tasks$.asObservable();
  public readonly loadingObservable$: Observable<boolean> = this.loading$.asObservable();
  public readonly currentEmailObservable$: Observable<string | null> = this.currentEmail$.asObservable();

  public readonly isAdmin = false;

  constructor(
    private readonly taskService: TaskService,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly notificationService: NotificationService
  ) {
    super();
    
    // S'abonner aux changements d'email depuis AuthService avec takeUntil
    this.authService.currentUserEmailObservable$
      .pipe(takeUntil(this.destroy$))
      .subscribe(email => {
        this.currentEmail$.next(email);
      });
    
    // Initialiser l'email actuel
    this.currentEmail$.next(this.authService.getCurrentUserEmail());
    
    // Charger les tâches au démarrage
    this.loadTasks();
  }

  /**
   * Charge toutes les tâches de l'utilisateur.
   */
  public loadTasks(): void {
    this.loading$.next(true);
    this.taskService.getAllTasks()
      .pipe(
        takeUntil(this.destroy$),
        tap((tasks: Task[]): void => {
          const sortedTasks = tasks.sort((a: Task, b: Task): number => 
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
          this.tasks$.next(sortedTasks);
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
   * Obtient les tâches filtrées par statut.
   */
  public getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks$.value.filter((t: Task): boolean => t.status === status);
  }

  /**
   * Retourne le label traduit pour un statut.
   */
  public getStatusLabel(status: TaskStatus): string {
    return TaskStatusLabels[status] ?? status;
  }

  /**
   * Retourne la couleur associée à un statut.
   */
  public getStatusColor(status: TaskStatus): string {
    const colors: Record<TaskStatus, string> = {
      PENDING: '#9e9e9e',
      IN_PROGRESS: '#2196f3',
      COMPLETED: '#4caf50',
      CANCELLED: '#f44336'
    };
    return colors[status] ?? '#9e9e9e';
  }

  /**
   * Démarre une tâche (change le statut à IN_PROGRESS).
   */
  public startTask(task: Task): void {
    this.taskService.startTask(task.id)
      .pipe(
        takeUntil(this.destroy$),
        tap((): void => {
          this.notificationService.success('Pointage démarré');
          this.loadTasks();
        }),
        catchError((error: unknown) => {
          const errorMessage = getUserFriendlyErrorMessage(error);
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  /**
   * Termine une tâche (change le statut à COMPLETED).
   */
  public completeTask(task: Task): void {
    this.taskService.completeTask(task.id)
      .pipe(
        takeUntil(this.destroy$),
        tap((): void => {
          this.notificationService.success('Pointage terminé');
          this.loadTasks();
        }),
        catchError((error: unknown) => {
          const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la finalisation';
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  /**
   * Supprime une tâche.
   */
  public deleteTask(task: Task): void {
    this.taskService.deleteTask(task.id)
      .pipe(
        takeUntil(this.destroy$),
        tap((): void => {
          this.notificationService.success('Pointage supprimé');
          this.loadTasks();
        }),
        catchError((error: unknown) => {
          const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la suppression';
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }

  /**
   * Déconnecte l'utilisateur et redirige vers la page de connexion.
   */
  public logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

