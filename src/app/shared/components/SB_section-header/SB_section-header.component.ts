import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant d'en-tête de section réutilisable.
 * Affiche un titre avec un compteur dans un badge.
 */
@Component({
  selector: 'SB-section-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_section-header.component.html',
  styleUrls: ['./SB_section-header.component.css']
})
export class SB_SectionHeaderComponent {
  /**
   * Titre de la section.
   */
  @Input() title!: string;

  /**
   * Nombre d'éléments (affiché dans un badge).
   */
  @Input() count?: number;
}

