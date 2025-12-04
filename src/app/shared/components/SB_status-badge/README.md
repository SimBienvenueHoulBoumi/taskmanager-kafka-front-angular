# StatusBadgeComponent

## 📋 Objectif

Le composant `StatusBadgeComponent` est un composant réutilisable pour afficher le statut d'une tâche sous forme de badge coloré. Il garantit une représentation visuelle cohérente et standardisée des statuts dans toute l'application.

## 🎯 Utilité

- **Réutilisable** : Peut être utilisé partout où un statut de tâche doit être affiché
- **Visuel** : Fournit un feedback visuel immédiat grâce aux couleurs distinctes
- **Cohérent** : Assure une représentation uniforme des statuts dans toute l'application
- **Maintenable** : Centralise la logique de mapping statut → couleur → label
- **Accessible** : Utilise des couleurs avec un bon contraste pour la lisibilité

## 🏗️ Architecture

- **Standalone Component** : Composant autonome avec ses propres dépendances
- **OnPush Change Detection** : Optimisé pour les performances
- **Stateless** : Ne gère pas d'état interne, se base uniquement sur l'input

## 📦 Propriétés

### Inputs

- `status: TaskStatus` (requis) : Le statut de la tâche à afficher
  - Valeurs possibles : `PENDING`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`

### Outputs

Aucun. Le composant est purement présentationnel.

## 🚀 Utilisation

### Utilisation basique

```html
<app-status-badge [status]="task.status"></app-status-badge>
```

### Dans un tableau de tâches

```html
<table>
  <thead>
    <tr>
      <th>Titre</th>
      <th>Statut</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    @for (task of tasks; track task.id) {
      <tr>
        <td>{{ task.title }}</td>
        <td>
          <app-status-badge [status]="task.status"></app-status-badge>
        </td>
        <td>{{ task.description }}</td>
      </tr>
    }
  </tbody>
</table>
```

### Dans une liste de tâches

```html
<div class="task-list">
  @for (task of tasks; track task.id) {
    <div class="task-item">
      <h3>{{ task.title }}</h3>
      <app-status-badge [status]="task.status"></app-status-badge>
    </div>
  }
</div>
```

## 🎨 Représentation visuelle

Le composant mappe chaque statut à une couleur et un label en français :

| Statut | Couleur | Label | Usage |
|--------|---------|-------|-------|
| `PENDING` | Gris (`#9e9e9e`) | "En attente" | Tâche créée mais non démarrée |
| `IN_PROGRESS` | Bleu (`#2196f3`) | "En cours" | Tâche actuellement en cours d'exécution |
| `COMPLETED` | Vert (`#4caf50`) | "Terminé" | Tâche terminée avec succès |
| `CANCELLED` | Rouge (`#f44336`) | "Annulé" | Tâche annulée/abandonnée |

## ⚙️ Fonctionnalités

1. **Mapping automatique** :
   - Le composant convertit automatiquement le statut en label français
   - Utilise `TaskStatusLabels` pour la traduction

2. **Couleurs cohérentes** :
   - Chaque statut a une couleur spécifique et fixe
   - Les couleurs sont choisies pour un bon contraste et une distinction claire

3. **Fallback** :
   - Si un statut inconnu est fourni, le composant affiche le statut brut et la couleur par défaut (gris)

4. **Performance** :
   - Utilise `OnPush` pour minimiser les re-rendus
   - Pas de calculs lourds, seulement des lookups simples

## 📝 Méthodes internes

### `getStatusLabel(): string`

Retourne le label traduit en français pour le statut actuel.

```typescript
public getStatusLabel(): string {
  return TaskStatusLabels[this.status] ?? this.status;
}
```

### `getStatusColor(): string`

Retourne la couleur de fond associée au statut actuel.

```typescript
public getStatusColor(): string {
  const colors: Record<TaskStatus, string> = {
    PENDING: '#9e9e9e',
    IN_PROGRESS: '#2196f3',
    COMPLETED: '#4caf50',
    CANCELLED: '#f44336'
  };
  return colors[this.status] ?? '#9e9e9e';
}
```

## 🎨 Styles

Le badge utilise les styles suivants :

- **Padding** : Espacement interne pour un rendu agréable
- **Border-radius** : Coins arrondis pour un aspect moderne
- **Couleur de texte** : Blanc pour un bon contraste sur les fonds colorés
- **Couleur de fond** : Déterminée dynamiquement selon le statut

## 🔄 Exemple de rendu

```html
<!-- Input -->
<app-status-badge [status]="'IN_PROGRESS'"></app-status-badge>

<!-- Rendu HTML -->
<span class="status-badge" style="background-color: #2196f3;">
  En cours
</span>
```

## 🔗 Utilisé par

- [DashboardComponent](../../../features/dashboard/dashboard.component.html) : Pour afficher le statut des tâches dans le tableau
- Tous les composants qui affichent des listes de tâches

## 📝 Notes

- Le composant est **purement présentationnel** : il ne modifie pas l'état
- Il est **stateless** : il se base uniquement sur l'input `status`
- Les couleurs et labels sont **codés en dur** dans le composant pour garantir la cohérence
- Pour ajouter de nouveaux statuts, modifier le composant et `TaskStatusLabels`

## 🔗 Liens connexes

- [Task Model](../../../core/models/task.model.ts) : Définition du type `TaskStatus`
- [DashboardComponent](../../../features/dashboard/README.md) : Exemple d'utilisation

