import { Component, Input, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant de carte réutilisable.
 * Affiche une carte avec header, body et footer optionnels.
 */
@Component({
  selector: 'SB-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_card.component.html',
  styleUrls: ['./SB_card.component.css']
})
export class SB_CardComponent {
  /**
   * Titre de la carte (affiché dans le header).
   */
  @Input() title?: string;

  /**
   * Variante de style de la carte.
   */
  @Input() variant: 'default' | 'danger' = 'default';

  /**
   * Actions personnalisées dans le header (template optionnel).
   */
  @Input() headerActions?: TemplateRef<any>;

  /**
   * Retourne la classe CSS pour la variante.
   */
  getVariantClass(): string {
    return this.variant === 'danger' ? 'card-danger' : '';
  }
}

