import { Component, Input, Output, EventEmitter, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant de modale de confirmation réutilisable.
 * Utilisé pour demander une confirmation à l'utilisateur avant d'effectuer une action irréversible.
 */
@Component({
  selector: 'SB-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmDialogComponent {
  /**
   * Titre de la modale de confirmation.
   */
  @Input() title: string = 'Confirmer l\'action';

  /**
   * Message de confirmation à afficher.
   */
  @Input() message: string = 'Êtes-vous sûr de vouloir continuer ?';

  /**
   * Nom de l'élément à supprimer/modifier (affiché en gras dans le message).
   */
  @Input() itemName?: string;

  /**
   * Texte du bouton de confirmation (par défaut "Confirmer").
   */
  @Input() confirmButtonText: string = 'Confirmer';

  /**
   * Texte du bouton d'annulation (par défaut "Annuler").
   */
  @Input() cancelButtonText: string = 'Annuler';

  /**
   * Style du bouton de confirmation ('error', 'warning', 'primary', etc.).
   */
  @Input() confirmButtonStyle: 'error' | 'warning' | 'primary' = 'error';

  /**
   * Indique si l'action est irréversible (affiche un message d'avertissement).
   */
  @Input() isIrreversible: boolean = false;

  /**
   * Événement émis lorsque l'utilisateur confirme l'action.
   */
  @Output() confirm = new EventEmitter<void>();

  /**
   * Événement émis lorsque l'utilisateur annule l'action.
   */
  @Output() cancel = new EventEmitter<void>();

  /**
   * Gère la confirmation de l'action.
   */
  public onConfirm(): void {
    this.confirm.emit();
  }

  /**
   * Gère l'annulation de l'action.
   */
  public onCancel(): void {
    this.cancel.emit();
  }

  /**
   * Gère le clic sur le backdrop pour fermer la modale.
   */
  public onBackdropClick(): void {
    this.onCancel();
  }
}

