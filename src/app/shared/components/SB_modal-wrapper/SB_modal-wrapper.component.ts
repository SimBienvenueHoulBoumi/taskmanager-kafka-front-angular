import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant wrapper de modal réutilisable.
 * Gère la structure de base d'une modal avec backdrop et fermeture.
 */
@Component({
  selector: 'SB-modal-wrapper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_modal-wrapper.component.html',
  styleUrls: ['./SB_modal-wrapper.component.css']
})
export class SB_ModalWrapperComponent {
  /**
   * Affiche ou masque la modal.
   */
  @Input() show: boolean = false;

  /**
   * Taille de la modal.
   */
  @Input() size: 'small' | 'medium' | 'large' | 'full' = 'medium';

  /**
   * Empêche la fermeture au clic sur le backdrop.
   */
  @Input() closeOnBackdrop: boolean = true;

  /**
   * Événement émis lors de la fermeture de la modal.
   */
  @Output() close = new EventEmitter<void>();

  /**
   * Gère le clic sur le backdrop.
   */
  onBackdropClick(): void {
    if (this.closeOnBackdrop) {
      this.close.emit();
    }
  }

  /**
   * Gère le clic sur le bouton de fermeture.
   */
  onClose(): void {
    this.close.emit();
  }

  /**
   * Retourne la classe CSS pour la taille de la modal.
   */
  getSizeClass(): string {
    return `modal-size-${this.size}`;
  }
}

