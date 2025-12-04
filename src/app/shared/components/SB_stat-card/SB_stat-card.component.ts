import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant de carte de statistique réutilisable.
 * Affiche une statistique avec une icône, une valeur et un label.
 */
@Component({
  selector: 'SB-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_stat-card.component.html',
  styleUrls: ['./SB_stat-card.component.css']
})
export class SB_StatCardComponent {
  /**
   * Valeur à afficher.
   */
  @Input() value!: string | number;

  /**
   * Label de la statistique.
   */
  @Input() label!: string;

  /**
   * Type de carte (détermine la couleur).
   */
  @Input() type: 'primary' | 'warning' | 'success' | 'danger' = 'primary';

  /**
   * Icône SVG (optionnel).
   */
  @Input() icon?: string;

  /**
   * Retourne la classe CSS pour le type de carte.
   */
  getIconClass(): string {
    return `stat-icon stat-icon-${this.type}`;
  }
}

