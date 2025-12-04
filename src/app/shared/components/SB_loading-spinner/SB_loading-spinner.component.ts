import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant de spinner de chargement réutilisable.
 * Affiche un spinner avec un message optionnel.
 */
@Component({
  selector: 'SB-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_loading-spinner.component.html',
  styleUrls: ['./SB_loading-spinner.component.css']
})
export class SB_LoadingSpinnerComponent {
  /**
   * Message optionnel à afficher sous le spinner.
   */
  @Input() message?: string;
}

