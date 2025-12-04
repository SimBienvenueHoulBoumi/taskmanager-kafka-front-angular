import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatusLabels } from '../../../core/models/task.model';
import { StatusBadgeComponent } from '../SB_status-badge/status-badge.component';
import { DateFormatPipe } from '../../pipes/date-format.pipe';

/**
 * Composant pour afficher les détails d'un pointage.
 * Affiche toutes les informations d'une tâche dans une modale.
 */
@Component({
  selector: 'SB-task-details',
  standalone: true,
  imports: [
    CommonModule,
    StatusBadgeComponent,
    DateFormatPipe
  ],
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskDetailsComponent {
  /**
   * Tâche dont les détails doivent être affichés.
   */
  @Input() task: Task | null = null;

  /**
   * Événement émis lorsque l'utilisateur souhaite fermer la modale.
   */
  @Output() close = new EventEmitter<void>();

  /**
   * Labels des statuts des tâches pour l'affichage.
   */
  public readonly statusLabels = TaskStatusLabels;

  /**
   * Ferme la modale de détails.
   */
  public onClose(): void {
    this.close.emit();
  }

  /**
   * Empêche la propagation de l'événement click sur la modale.
   */
  public stopPropagation(event: Event): void {
    event.stopPropagation();
  }
}

