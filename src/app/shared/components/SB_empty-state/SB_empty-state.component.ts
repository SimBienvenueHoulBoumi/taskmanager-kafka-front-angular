import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant d'état vide réutilisable.
 * Affiche un état vide avec une icône, un titre, un message et un bouton d'action optionnel.
 */
@Component({
  selector: 'SB-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_empty-state.component.html',
  styleUrls: ['./SB_empty-state.component.css']
})
export class SB_EmptyStateComponent {
  /**
   * Titre de l'état vide.
   */
  @Input() title: string = 'Aucun élément';

  /**
   * Message descriptif.
   */
  @Input() message: string = 'Aucun élément à afficher';

  /**
   * Label du bouton d'action.
   */
  @Input() actionLabel?: string;

  /**
   * Icône SVG pour l'état vide (optionnel).
   */
  @Input() icon?: string;

  /**
   * Événement émis lors du clic sur le bouton d'action.
   */
  @Output() action = new EventEmitter<void>();

  /**
   * Gère le clic sur le bouton d'action.
   */
  onAction(): void {
    this.action.emit();
  }
}

