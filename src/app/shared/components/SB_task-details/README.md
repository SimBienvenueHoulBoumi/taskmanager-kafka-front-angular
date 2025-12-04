# TaskDetailsComponent

## 📋 Objectif

Le composant `TaskDetailsComponent` affiche les détails complets d'un pointage (tâche) dans une modale élégante et structurée. Il permet aux utilisateurs de consulter toutes les informations d'un pointage de manière claire et organisée.

## 🎯 Utilité

Ce composant est utilisé pour :
- **Consulter les détails** : Afficher toutes les informations d'un pointage sans quitter la liste
- **Améliorer l'UX** : Permettre une vue détaillée sans navigation supplémentaire
- **Centraliser l'information** : Présenter de manière structurée toutes les métadonnées d'une tâche

## 📦 Utilisation

### Import

```typescript
import { TaskDetailsComponent } from '../../shared/components/task-details/task-details.component';
```

### Intégration dans un composant

```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    TaskDetailsComponent,
    // ... autres imports
  ],
  // ...
})
export class ExampleComponent {
  public showDetailsModal = false;
  public taskToView: Task | null = null;

  public viewTaskDetails(task: Task): void {
    this.taskToView = task;
    this.showDetailsModal = true;
  }

  public closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.taskToView = null;
  }
}
```

### Template HTML

```html
@if (showDetailsModal && taskToView) {
  <app-task-details 
    [task]="taskToView" 
    (close)="closeDetailsModal()">
  </app-task-details>
}
```

## 🔌 Inputs/Outputs

### Inputs

- **`task: Task | null`** : La tâche dont les détails doivent être affichés. Si `null`, un message "Aucune information disponible" est affiché.

### Outputs

- **`close: EventEmitter<void>`** : Événement émis lorsque l'utilisateur souhaite fermer la modale (clic sur le bouton fermer, sur le backdrop, ou sur le bouton "Fermer").

## 📊 Informations affichées

Le composant affiche les informations suivantes pour chaque pointage :

1. **Titre** : Le titre de la tâche
2. **Description** : La description complète (ou "Aucune description" si absente)
3. **Statut** : Le statut actuel avec un badge coloré (utilise `StatusBadgeComponent`)
4. **Identifiant** : L'ID de la tâche (format `#123`)
5. **Date de création** : Date et heure de création (formatée avec `DateFormatPipe`)
6. **Dernière modification** : Date et heure de la dernière mise à jour (formatée avec `DateFormatPipe`)

## 🎨 Design

Le composant suit le design LinkedIn avec :
- **Police** : Source Sans 3
- **Modal** : Modale centrée avec backdrop semi-transparent
- **Sections** : Informations organisées en sections claires
- **Icônes** : Icônes SVG pour les dates et le bouton de fermeture
- **Responsive** : Adaptation automatique sur mobile (plein écran)

## 🔧 Caractéristiques techniques

- **Standalone Component** : Peut être utilisé indépendamment
- **ChangeDetectionStrategy.OnPush** : Optimisation des performances
- **Event Propagation** : Empêche la fermeture accidentelle lors du clic dans la modale
- **Accessibilité** : Boutons avec attributs `title` pour les tooltips

## 📝 Exemple complet

```typescript
// Dans pointage.component.ts
import { TaskDetailsComponent } from '../../shared/components/task-details/task-details.component';

@Component({
  // ...
  imports: [TaskDetailsComponent],
})
export class PointageComponent {
  public showDetailsModal = false;
  public taskToView: Task | null = null;

  public viewTaskDetails(task: Task): void {
    this.taskToView = task;
    this.showDetailsModal = true;
    this.cdr.markForCheck();
  }

  public closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.taskToView = null;
    this.cdr.markForCheck();
  }
}
```

```html
<!-- Dans pointage.component.html -->
<button class="action-btn action-btn-view" 
        (click)="viewTaskDetails(task)" 
        title="Voir détails">
  <!-- Icône œil -->
</button>

@if (showDetailsModal && taskToView) {
  <app-task-details 
    [task]="taskToView" 
    (close)="closeDetailsModal()">
  </app-task-details>
}
```

## 🔗 Dépendances

- `Task` model (interface)
- `StatusBadgeComponent` : Pour afficher le statut avec badge
- `DateFormatPipe` : Pour formater les dates
- `CommonModule` : Pour les directives Angular de base

## 🎯 Cas d'usage

Le composant est utilisé dans :
- **Page Pointage** : Pour voir les détails complets d'un pointage depuis la liste
- Potentiellement dans d'autres pages qui nécessitent l'affichage détaillé d'une tâche

