import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskStatus, TaskStatusLabels } from '../../../core/models/task.model';

/**
 * Composant de badge de statut réutilisable pour afficher le statut d'une tâche.
 * Gère automatiquement les couleurs et labels selon le statut.
 */
@Component({
  selector: 'SB-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusBadgeComponent {
  /**
   * Statut de la tâche à afficher.
   */
  @Input() status!: TaskStatus;

  /**
   * Retourne le label du statut traduit en français.
   */
  public getStatusLabel(): string {
    return TaskStatusLabels[this.status] ?? this.status;
  }

  /**
   * Retourne la couleur de fond du badge selon le statut.
   */
  public getStatusColor(): string {
    const colors: Record<TaskStatus, string> = {
      PENDING: '#9e9e9e',
      IN_PROGRESS: '#2196f3',
      COMPLETED: '#4caf50',
      CANCELLED: '#f44336'
    };
    return colors[this.status] ?? '#9e9e9e';
  }
}

