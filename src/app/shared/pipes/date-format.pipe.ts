import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe pour formater les dates au format français (DD/MM/YYYY HH:MM:SS).
 * 
 * Ce pipe transforme une date (string ISO ou Date) en une chaîne formatée
 * selon le format français avec jour, mois, année, heure, minutes et secondes.
 * 
 * @example
 * ```html
 * {{ task.createdAt | dateFormat }}
 * <!-- Sortie : "02/12/2025 14:30:45" -->
 * ```
 * 
 * @example
 * ```html
 * {{ user.updatedAt | dateFormat }}
 * <!-- Sortie : "15/11/2025 09:15:30" -->
 * ```
 * 
 * @usageNotes
 * - Gère les valeurs null/undefined en retournant une chaîne vide
 * - Accepte les dates au format ISO string ou Date object
 * - Format de sortie : DD/MM/YYYY HH:MM:SS
 */
@Pipe({
  name: 'dateFormat',
  standalone: true
})
export class DateFormatPipe implements PipeTransform {
  /**
   * Transforme une date en chaîne formatée selon le format français.
   * 
   * @param value - La date à formater (string ISO ou Date object)
   * @returns La date formatée au format DD/MM/YYYY HH:MM:SS, ou chaîne vide si null/undefined
   */
  transform(value: string | Date | null | undefined): string {
    if (!value) {
      return '';
    }

    const date = typeof value === 'string' ? new Date(value) : value;

    if (isNaN(date.getTime())) {
      return '';
    }

    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  }
}
