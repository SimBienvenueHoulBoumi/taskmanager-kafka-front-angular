import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant de barre d'actions de formulaire réutilisable.
 * Affiche un bouton Annuler et un bouton de soumission.
 */
@Component({
  selector: 'SB-form-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_form-actions.component.html',
  styleUrls: ['./SB_form-actions.component.css']
})
export class SB_FormActionsComponent {
  /**
   * Label du bouton Annuler.
   */
  @Input() cancelLabel: string = 'Annuler';

  /**
   * Label du bouton de soumission.
   */
  @Input() submitLabel: string = 'Enregistrer';

  /**
   * État de chargement (affiche un spinner dans le bouton de soumission).
   */
  @Input() loading: boolean = false;

  /**
   * État désactivé du formulaire.
   */
  @Input() disabled: boolean = false;

  /**
   * Événement émis lors du clic sur Annuler.
   */
  @Output() cancel = new EventEmitter<void>();

  /**
   * Événement émis lors du clic sur Soumettre.
   */
  @Output() submit = new EventEmitter<void>();

  /**
   * Gère le clic sur Annuler.
   */
  onCancel(): void {
    this.cancel.emit();
  }

  /**
   * Gère le clic sur Soumettre.
   */
  onSubmit(): void {
    this.submit.emit();
  }
}

