import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant de statut utilisateur pour les tableaux.
 * Affiche un badge pour indiquer si l'utilisateur est actif ou inactif.
 */
@Component({
  selector: 'SB-table-user-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_table-user-status.component.html',
  styleUrls: ['./SB_table-user-status.component.css']
})
export class SB_TableUserStatusComponent {
  /**
   * Indique si l'utilisateur est actif.
   */
  @Input() active!: boolean;

  /**
   * Retourne la classe CSS selon le statut.
   */
  getStatusClass(): string {
    return this.active ? 'status-active' : 'status-inactive';
  }
}

