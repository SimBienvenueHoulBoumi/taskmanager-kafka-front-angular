import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusBadgeComponent } from '../SB_status-badge/status-badge.component';
import { TaskStatus } from '../../../core/models/task.model';

/**
 * Composant de badge de statut pour les tableaux.
 * Version simplifiée pour une utilisation dans les cellules de tableau.
 */
@Component({
  selector: 'SB-table-status-badge',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent],
  templateUrl: './SB_table-status-badge.component.html'
})
export class SB_TableStatusBadgeComponent {
  /**
   * Statut à afficher.
   */
  @Input() status!: TaskStatus;
}

