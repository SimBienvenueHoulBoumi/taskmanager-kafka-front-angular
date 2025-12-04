import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Type d'action disponible pour les tableaux.
 */
export type TableActionType = 'view' | 'edit' | 'delete' | 'start' | 'complete';

/**
 * Composant de boutons d'action pour les cellules de tableau.
 * Version simplifiée pour une utilisation dans les tableaux.
 */
@Component({
  selector: 'SB-table-action-buttons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_table-action-buttons.component.html',
  styleUrls: ['./SB_table-action-buttons.component.css']
})
export class SB_TableActionButtonsComponent {
  /**
   * ID de l'item (task, user, etc.).
   */
  @Input() itemId!: number;

  /**
   * Statut de l'item (pour déterminer quelles actions afficher).
   */
  @Input() status?: string;

  /**
   * Actions à afficher.
   */
  @Input() showView: boolean = false;
  @Input() showEdit: boolean = true;
  @Input() showDelete: boolean = true;
  @Input() showStart: boolean = false;
  @Input() showComplete: boolean = false;

  /**
   * Événements émis lors des clics.
   */
  @Output() view = new EventEmitter<number>();
  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() start = new EventEmitter<number>();
  @Output() complete = new EventEmitter<number>();

  /**
   * Gère les clics sur les boutons.
   */
  onView(): void {
    this.view.emit(this.itemId);
  }

  onEdit(): void {
    this.edit.emit(this.itemId);
  }

  onDelete(): void {
    this.delete.emit(this.itemId);
  }

  onStart(): void {
    this.start.emit(this.itemId);
  }

  onComplete(): void {
    this.complete.emit(this.itemId);
  }
}

