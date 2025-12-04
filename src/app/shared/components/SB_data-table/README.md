# SB_DataTableComponent

Composant de tableau de données générique et réutilisable.

## Objectif

Afficher des données tabulaires avec tri, colonnes configurables et formatage personnalisé.

## Utilisation

### Exemple basique

```typescript
import { SB_DataTableComponent, ColumnDef } from '../../shared/components/SB_data-table/SB_data-table.component';

export class MyComponent {
  columns: ColumnDef[] = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Nom', sortable: true },
    { key: 'email', label: 'Email' }
  ];

  data = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ];
}
```

```html
<SB-data-table 
  [columns]="columns" 
  [data]="data"
  [trackByFn]="trackById">
</SB-data-table>
```

### Exemple avec formatage personnalisé

```typescript
columns: ColumnDef[] = [
  { 
    key: 'createdAt', 
    label: 'Date de création',
    sortable: true,
    formatter: (value: string) => {
      return new Date(value).toLocaleDateString('fr-FR');
    }
  },
  {
    key: 'actions',
    label: 'Actions',
    formatter: (value: any, row: any) => {
      return `
        <button onclick="edit(${row.id})">Modifier</button>
        <button onclick="delete(${row.id})">Supprimer</button>
      `;
    }
  }
];
```

### Exemple avec tri personnalisé

```typescript
columns: ColumnDef[] = [
  {
    key: 'status',
    label: 'Statut',
    sortable: true,
    sortFn: (a: any, b: any) => {
      const order = { 'PENDING': 1, 'IN_PROGRESS': 2, 'COMPLETED': 3 };
      return order[a.status] - order[b.status];
    }
  }
];
```

## Props

- `columns: ColumnDef[]` - Définitions des colonnes
- `data: any[]` - Données à afficher
- `trackByFn?: (index: number, item: any) => any` - Fonction trackBy pour optimiser les performances

## ColumnDef

```typescript
interface ColumnDef {
  key: string;                    // Clé de la propriété (peut être imbriquée: "user.name")
  label: string;                  // Label de la colonne
  sortable?: boolean;             // Si la colonne est triable
  sortFn?: (a: any, b: any) => number;  // Fonction de tri personnalisée
  formatter?: (value: any, row: any) => string;  // Fonction de formatage (peut retourner du HTML)
  width?: string;                 // Largeur de la colonne (ex: '100px', '20%')
}
```

## Notes

- Le formatter peut retourner du HTML qui sera automatiquement sanitizé par Angular
- Les propriétés imbriquées sont supportées via la notation point (ex: `user.profile.name`)
- Le tri fonctionne automatiquement pour les chaînes et nombres
- Utilisez `trackByFn` pour améliorer les performances avec de grandes listes

