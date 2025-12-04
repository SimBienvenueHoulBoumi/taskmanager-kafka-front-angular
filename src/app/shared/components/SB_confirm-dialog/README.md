# ConfirmDialogComponent

## 📋 Objectif

Le composant `ConfirmDialogComponent` est un composant réutilisable de modale de confirmation. Il permet de demander une confirmation à l'utilisateur avant d'effectuer une action irréversible, comme la suppression d'une ressource.

## 🎯 Utilité

- **Réutilisable** : Peut être utilisé dans tout le projet pour toute action nécessitant une confirmation
- **Personnalisable** : Titre, message, textes des boutons et styles sont configurables
- **Accessible** : Gère les clics sur le backdrop pour fermer la modale
- **Sécurisé** : Aide à prévenir les actions accidentelles en demandant une confirmation explicite
- **Cohérent** : Assure une expérience utilisateur cohérente dans toute l'application

## 🏗️ Architecture

- **Standalone Component** : Composant autonome avec ses propres dépendances
- **OnPush Change Detection** : Optimisé pour les performances
- **Event-Driven** : Communication avec le parent via des EventEmitters

## 📦 Propriétés

### Inputs

- `title: string` (défaut: `"Confirmer l'action"`) : Titre de la modale
- `message: string` (défaut: `"Êtes-vous sûr de vouloir continuer ?"`) : Message principal de confirmation
- `itemName?: string` : Nom de l'élément concerné (affiché en gras dans le message si fourni)
- `confirmButtonText: string` (défaut: `"Confirmer"`) : Texte du bouton de confirmation
- `cancelButtonText: string` (défaut: `"Annuler"`) : Texte du bouton d'annulation
- `confirmButtonStyle: 'error' | 'warning' | 'primary'` (défaut: `'error'`) : Style du bouton de confirmation
- `isIrreversible: boolean` (défaut: `false`) : Affiche un message d'avertissement si l'action est irréversible

### Outputs

- `confirm: EventEmitter<void>` : Émis lorsque l'utilisateur confirme l'action
- `cancel: EventEmitter<void>` : Émis lorsque l'utilisateur annule l'action

## 🚀 Utilisation

### Exemple basique

```html
@if (showDeleteModal) {
  <div class="modal modal-open">
    <div class="modal-backdrop" (click)="closeModal(false)"></div>
    <div class="modal-box">
      <app-confirm-dialog
        title="Confirmer la suppression"
        message="Êtes-vous sûr de vouloir supprimer"
        [itemName]="taskToDelete?.title"
        confirmButtonText="Supprimer"
        cancelButtonText="Annuler"
        confirmButtonStyle="error"
        [isIrreversible]="true"
        (confirm)="closeModal(true)"
        (cancel)="closeModal(false)">
      </app-confirm-dialog>
    </div>
  </div>
}
```

```typescript
public showDeleteModal = false;
public taskToDelete: Task | null = null;

public confirmDelete(task: Task): void {
  this.taskToDelete = task;
  this.showDeleteModal = true;
}

public closeModal(confirmed: boolean): void {
  if (confirmed && this.taskToDelete) {
    // Effectuer la suppression
    this.taskService.deleteTask(this.taskToDelete.id).subscribe();
  }
  this.showDeleteModal = false;
  this.taskToDelete = null;
}
```

### Exemple avec message personnalisé

```html
<app-confirm-dialog
  title="Quitter sans sauvegarder ?"
  message="Les modifications non sauvegardées seront perdues."
  confirmButtonText="Quitter"
  cancelButtonText="Annuler"
  confirmButtonStyle="warning"
  (confirm)="onConfirmLeave()"
  (cancel)="onCancelLeave()">
</app-confirm-dialog>
```

### Exemple avec nom d'élément

```html
<app-confirm-dialog
  title="Confirmer la suppression"
  message="Êtes-vous sûr de vouloir supprimer l'utilisateur"
  [itemName]="userToDelete?.email"
  confirmButtonText="Supprimer"
  cancelButtonText="Annuler"
  confirmButtonStyle="error"
  [isIrreversible]="true"
  (confirm)="handleDelete()"
  (cancel)="handleCancel()">
</app-confirm-dialog>
```

## ⚙️ Fonctionnalités

1. **Messages dynamiques** :
   - Le message peut inclure le nom de l'élément concerné
   - Si `itemName` est fourni, il est affiché en gras dans le message

2. **Style personnalisable** :
   - `error` : Style rouge pour les actions destructives (par défaut)
   - `warning` : Style orange pour les avertissements
   - `primary` : Style bleu pour les actions normales

3. **Action irréversible** :
   - Si `isIrreversible` est `true`, un message d'avertissement supplémentaire est affiché
   - Aide l'utilisateur à prendre conscience de la gravité de l'action

4. **Fermeture** :
   - Clic sur le bouton "Annuler" → Émet `cancel`
   - Clic sur le backdrop → Émet `cancel`
   - Clic sur le bouton "Confirmer" → Émet `confirm`

## 🎨 Styles

Le composant utilise les classes CSS suivantes pour le style :

- `.modal` : Conteneur principal de la modale
- `.modal-backdrop` : Fond sombre derrière la modale
- `.modal-box` : Boîte de dialogue
- `.btn-error`, `.btn-warning`, `.btn-primary` : Styles des boutons selon `confirmButtonStyle`

## 📝 Exemples d'utilisation dans le projet

### Suppression d'une tâche (DashboardComponent)

```typescript
public confirmDeleteTask(task: Task): void {
  this.taskToDelete = task;
  this.showDeleteModal = true;
}

public closeDeleteModal(confirmed: boolean = false): void {
  if (confirmed && this.taskToDelete) {
    this.viewModel.deleteTask(this.taskToDelete);
  }
  this.showDeleteModal = false;
  this.taskToDelete = null;
}
```

### Suppression d'un utilisateur (UsersListComponent)

```typescript
public confirmDeleteUser(user: User): void {
  this.userToDelete = user;
  this.showDeleteModal = true;
}

public closeDeleteModal(confirmed: boolean = false): void {
  if (confirmed && this.userToDelete) {
    this.userService.deleteUser(this.userToDelete.id).subscribe();
  }
  this.showDeleteModal = false;
  this.userToDelete = null;
}
```

## 🔄 Flux d'exécution

1. Le composant parent affiche la modale en définissant `showDeleteModal = true`
2. L'utilisateur voit le message de confirmation avec les détails de l'action
3. L'utilisateur peut :
   - **Confirmer** : Clic sur le bouton de confirmation → Émet `confirm` → Le parent effectue l'action
   - **Annuler** : Clic sur "Annuler" ou sur le backdrop → Émet `cancel` → La modale se ferme sans action
4. Le composant parent écoute les événements et ferme la modale

## 🔗 Utilisé par

- [DashboardComponent](../../../features/dashboard/dashboard.component.ts) : Pour confirmer la suppression de tâches
- [UsersListComponent](../../../features/users/users-list/users-list.component.ts) : Pour confirmer la suppression d'utilisateurs

## 📝 Notes

- Le composant ne gère pas la logique de suppression/action elle-même
- Il se contente de demander une confirmation et d'informer le parent
- Le parent est responsable de l'exécution de l'action et de la gestion des erreurs

