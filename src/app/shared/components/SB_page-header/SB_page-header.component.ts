import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant d'en-tête de page réutilisable.
 * Affiche un titre, un breadcrumb et un bouton d'action optionnel.
 */
@Component({
  selector: 'SB-page-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_page-header.component.html',
  styleUrls: ['./SB_page-header.component.css']
})
export class SB_PageHeaderComponent {
  /**
   * Titre de la page.
   */
  @Input() title!: string;

  /**
   * Items du breadcrumb.
   */
  @Input() breadcrumbItems: string[] = [];

  /**
   * Label du bouton d'action.
   */
  @Input() actionLabel?: string;

  /**
   * Icône SVG pour le bouton d'action (optionnel).
   */
  @Input() actionIcon?: string;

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

