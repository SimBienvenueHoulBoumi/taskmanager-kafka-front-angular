import { Component, Input, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Définition d'une colonne de tableau.
 */
export interface ColumnDef {
  /**
   * Clé de la colonne (propriété de l'objet de données).
   */
  key: string;
  /**
   * Label de la colonne (en-tête).
   */
  label: string;
  /**
   * Si la colonne est triable.
   */
  sortable?: boolean;
  /**
   * Fonction de tri personnalisée (optionnel).
   */
  sortFn?: (a: any, b: any) => number;
  /**
   * Fonction de formatage personnalisée (optionnel).
   * Transforme la valeur de la cellule avant l'affichage.
   * @deprecated Utiliser cellComponent à la place pour des composants Angular.
   */
  formatter?: (value: any, row: any) => string;
  /**
   * Composant Angular à utiliser pour rendre la cellule (optionnel).
   * Remplace formatter si fourni.
   */
  cellComponent?: Type<any>;
  /**
   * Fonction pour initialiser les inputs du composant de cellule (optionnel).
   */
  cellComponentInputs?: (row: any, value: any) => Record<string, any>;
  /**
   * Largeur de la colonne (optionnel, ex: '100px', '20%').
   */
  width?: string;
}

/**
 * Composant de tableau de données générique et réutilisable.
 * Supporte les colonnes configurables, le tri et les templates personnalisés pour les cellules.
 */
@Component({
  selector: 'SB-data-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './SB_data-table.component.html',
  styleUrls: ['./SB_data-table.component.css']
})
export class SB_DataTableComponent {
  /**
   * Définitions des colonnes.
   */
  @Input() columns: ColumnDef[] = [];

  /**
   * Données à afficher.
   */
  @Input() data: any[] = [];

  /**
   * Fonction trackBy pour optimiser les performances.
   */
  @Input() trackByFn?: (index: number, item: any) => any;

  constructor(private sanitizer: DomSanitizer) {}

  /**
   * Colonne actuellement triée.
   */
  public sortedColumn: string | null = null;

  /**
   * Direction du tri (asc/desc).
   */
  public sortDirection: 'asc' | 'desc' = 'asc';

  /**
   * Données triées.
   */
  public get sortedData(): any[] {
    if (!this.sortedColumn) {
      return this.data;
    }

    const column = this.columns.find(col => col.key === this.sortedColumn);
    if (!column || !column.sortable) {
      return this.data;
    }

    const sorted = [...this.data].sort((a, b) => {
      if (column.sortFn) {
        return this.sortDirection === 'asc' 
          ? column.sortFn(a, b)
          : column.sortFn(b, a);
      }

      // Tri par défaut (comparaison de chaînes ou nombres)
      const aValue = this.getNestedValue(a, column.key);
      const bValue = this.getNestedValue(b, column.key);

      if (aValue === bValue) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      const comparison = aValue < bValue ? -1 : 1;
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }

  /**
   * Trie les données par colonne.
   */
  sortBy(columnKey: string): void {
    const column = this.columns.find(col => col.key === columnKey);
    if (!column || !column.sortable) {
      return;
    }

    if (this.sortedColumn === columnKey) {
      // Inverser la direction si la même colonne est cliquée
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Nouvelle colonne, tri ascendant par défaut
      this.sortedColumn = columnKey;
      this.sortDirection = 'asc';
    }
  }

  /**
   * Retourne la valeur d'une propriété imbriquée (ex: "user.name").
   */
  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }

  /**
   * Retourne la valeur formatée d'une cellule (peut contenir du HTML sécurisé).
   */
  getCellValue(row: any, column: ColumnDef): SafeHtml | string {
    const rawValue = this.getNestedValue(row, column.key);
    
    if (column.formatter) {
      const formattedValue = column.formatter(rawValue, row);
      // Permettre le HTML sécurisé via le formatter
      return this.sanitizer.bypassSecurityTrustHtml(formattedValue);
    } else {
      // Pour le texte simple, retourner une string normale
      return rawValue != null ? String(rawValue) : '-';
    }
  }

  /**
   * Retourne la classe CSS pour l'icône de tri.
   */
  getSortIconClass(columnKey: string): string {
    if (this.sortedColumn !== columnKey) {
      return 'sort-icon sort-icon-none';
    }
    return this.sortDirection === 'asc' 
      ? 'sort-icon sort-icon-asc' 
      : 'sort-icon sort-icon-desc';
  }

  /**
   * TrackBy par défaut si aucune fonction n'est fournie.
   */
  defaultTrackBy(index: number, item: any): any {
    return this.trackByFn ? this.trackByFn(index, item) : index;
  }
}

