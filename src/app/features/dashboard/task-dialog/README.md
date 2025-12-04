# TaskDialogComponent

## 📋 Objectif

Le composant `TaskDialogComponent` est une modale réutilisable permettant de créer ou modifier une tâche (pointage de temps). Il encapsule la logique de formulaire pour les opérations CRUD sur les tâches.

## 🎯 Utilité

- **Création de tâches** : Permet aux utilisateurs de créer de nouvelles tâches
- **Modification de tâches** : Permet de modifier les détails d'une tâche existante
- **Interface utilisateur modale** : Présente une interface claire et centrée pour la saisie
- **Validation des données** : Valide les champs requis avant soumission
- **Communication avec le parent** : Émet des événements pour notifier le composant parent

## 🏗️ Architecture

- **Standalone Component** : Composant autonome avec ses propres dépendances
- **OnPush Change Detection** : Optimisé pour les performances
- **Reactive Forms** : Utilise Angular Reactive Forms pour la gestion du formulaire

## 📦 Propriétés

### Inputs

- `data: Task | null` : Tâche existante à modifier. Si `null`, le composant est en mode création.

### Outputs

- `close: EventEmitter<boolean>` : Émet `true` si la tâche a été sauvegardée, `false` si l'utilisateur a annulé.

## 🚀 Utilisation

### Dans le template parent (DashboardComponent)

```typescript
public showTaskModal = false;
public selectedTask: Task | null = null;

public openTaskDialog(task?: Task): void {
  this.selectedTask = task || null;
  this.showTaskModal = true;
}

public closeTaskModal(result?: boolean): void {
  this.showTaskModal = false;
  this.selectedTask = null;
  if (result === true) {
    this.viewModel.loadTasks(); // Recharger la liste
  }
}
```

```html
@if (showTaskModal) {
  <div class="modal modal-open">
    <div class="modal-backdrop" (click)="closeTaskModal(false)"></div>
    <div class="modal-box">
      <app-task-dialog
        [data]="selectedTask"
        (close)="closeTaskModal($event)">
      </app-task-dialog>
    </div>
  </div>
}
```

## ⚙️ Fonctionnalités

1. **Mode Création** :
   - Formulaire vide initialisé avec les valeurs par défaut
   - Statut par défaut : `PENDING`
   - Tous les champs sont éditables

2. **Mode Édition** :
   - Formulaire pré-rempli avec les données de la tâche existante
   - Permet de modifier le titre, la description et le statut

3. **Validation** :
   - **Titre** : Requis, minimum 3 caractères
   - **Description** : Optionnelle
   - **Statut** : Sélection parmi `PENDING`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`

4. **Gestion d'erreurs** :
   - Capture les erreurs lors de la création/modification
   - Affiche les erreurs dans la console (peut être étendu pour afficher à l'utilisateur)

5. **Nettoyage des ressources** :
   - Implémente `OnDestroy` pour nettoyer les subscriptions
   - Utilise `takeUntil` pour éviter les memory leaks

## 📝 Formulaire

### Champs

- **title** (string) : Titre de la tâche (requis, min 3 caractères)
- **description** (string) : Description détaillée de la tâche (optionnel)
- **status** (TaskStatus) : Statut de la tâche (défaut: `PENDING`)

### Exemple de données

```typescript
{
  title: "Développer la fonctionnalité X",
  description: "Implémenter l'API et le frontend",
  status: "IN_PROGRESS"
}
```

## 🔄 Flux d'exécution

### Création

1. L'utilisateur clique sur "Nouvelle tâche"
2. Le composant parent ouvre la modale avec `data = null`
3. L'utilisateur remplit le formulaire
4. Clic sur "Sauvegarder"
5. Appel API `POST /api/tasks`
6. En cas de succès : `close.emit(true)`
7. Le composant parent recharge la liste

### Modification

1. L'utilisateur clique sur "Modifier" sur une tâche
2. Le composant parent ouvre la modale avec `data = task`
3. Le formulaire est pré-rempli
4. L'utilisateur modifie les champs
5. Clic sur "Sauvegarder"
6. Appel API `PUT /api/tasks/{id}`
7. En cas de succès : `close.emit(true)`
8. Le composant parent recharge la liste

### Annulation

1. L'utilisateur clique sur "Annuler" ou sur le backdrop
2. `close.emit(false)`
3. La modale se ferme sans sauvegarder

## 🔗 Services utilisés

- `TaskService` : Communication avec l'API des tâches
  - `createTask(taskData: TaskRequest): Observable<Task>`
  - `updateTask(id: number, taskData: TaskRequest): Observable<Task>`

## 🔗 Liens connexes

- [DashboardComponent](../dashboard.component.ts) : Composant parent utilisant ce dialog
- [TaskService](../../../core/services/task.service.ts) : Service de gestion des tâches
- [Task Model](../../../core/models/task.model.ts) : Modèle de données Task

