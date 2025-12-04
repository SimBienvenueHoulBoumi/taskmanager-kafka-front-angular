# 📊 Feature Dashboard

## 📋 Vue d'ensemble

La feature `dashboard` est le cœur de l'application. Elle permet aux utilisateurs de gérer leurs tâches (pointages de temps de travail) : créer, modifier, démarrer, terminer et supprimer des tâches.

## 🎯 Objectifs

- Afficher toutes les tâches de l'utilisateur connecté
- Permettre la création de nouvelles tâches
- Permettre la modification de tâches existantes
- Permettre de démarrer une tâche (statut `IN_PROGRESS`)
- Permettre de terminer une tâche (statut `COMPLETED`)
- Permettre la suppression de tâches avec confirmation
- Afficher des statistiques (total, en cours, terminées)

## 📁 Structure

```
dashboard/
├── dashboard.component.ts          # Composant principal du dashboard
├── dashboard.component.html        # Template du dashboard
├── dashboard.component.css         # Styles du dashboard
├── task-dialog/                    # Modale pour créer/modifier une tâche
│   ├── task-dialog.component.ts
│   ├── task-dialog.component.html
│   └── task-dialog.component.css
└── viewmodels/
    └── dashboard.viewmodel.ts      # Logique métier du dashboard
```

## 🧩 Composants

### DashboardComponent

**Objectif** : Composant principal affichant la liste des tâches et les statistiques.

**Responsabilités** :
- Afficher les statistiques (total, en cours, terminées)
- Afficher la liste des tâches dans un tableau
- Gérer l'ouverture/fermeture de la modale de création/édition
- Gérer l'ouverture/fermeture de la modale de confirmation de suppression
- Coordonner les actions utilisateur (création, édition, suppression)

**Propriétés publiques** :
- `tasks$` : Observable des tâches
- `loading$` : Observable de l'état de chargement
- `currentEmail$` : Observable de l'email de l'utilisateur connecté
- `showTaskModal` : État d'affichage de la modale de tâche
- `selectedTask` : Tâche sélectionnée pour édition (null si création)
- `showDeleteModal` : État d'affichage de la modale de suppression
- `taskToDelete` : Tâche à supprimer

**Méthodes principales** :
- `getTotalTasks(tasks)` : Calcule le nombre total de tâches
- `getInProgressTasks(tasks)` : Calcule le nombre de tâches en cours
- `getCompletedTasks(tasks)` : Calcule le nombre de tâches terminées
- `trackByTaskId(index, task)` : Fonction trackBy pour optimiser les performances
- `openTaskDialog(task?)` : Ouvre la modale de création/édition
- `closeTaskModal(result?)` : Ferme la modale de tâche
- `editTask(task)` : Ouvre la modale en mode édition
- `confirmDeleteTask(task)` : Ouvre la modale de confirmation de suppression
- `closeDeleteModal(confirmed)` : Ferme la modale de suppression et supprime si confirmé

**Utilisation** :
```typescript
// Route : /dashboard
// Accès : Authentifié requis (authGuard)
```

**Dépendances** :
- `DashboardViewModel` : Logique métier
- `TaskDialogComponent` : Modale de création/édition
- `ConfirmDialogComponent` : Modale de confirmation
- `StatusBadgeComponent` : Badge de statut
- `DateFormatPipe` : Formatage des dates

---

### TaskDialogComponent

**Objectif** : Modale pour créer ou modifier une tâche.

**Responsabilités** :
- Afficher le formulaire de tâche (titre, description, statut)
- Valider les données saisies
- Envoyer les données au backend pour création/modification
- Émettre un événement de fermeture avec le résultat

**Inputs** :
- `data: Task | null` : Tâche à modifier (null pour création)

**Outputs** :
- `close: EventEmitter<boolean>` : Émis lors de la fermeture (true si sauvegarde réussie)

**Propriétés** :
- `taskForm` : Formulaire réactif Angular

**Méthodes principales** :
- `onSave()` : Sauvegarde la tâche (création ou modification)
- `onCancel()` : Ferme la modale sans sauvegarder

**Utilisation** :
```html
<app-task-dialog 
  [data]="selectedTask" 
  (close)="closeTaskModal($event)">
</app-task-dialog>
```

## 🔄 ViewModel

### DashboardViewModel

**Objectif** : Contient toute la logique métier pour la gestion des tâches.

**Héritage** : Étend `BaseViewModel` pour la gestion automatique des subscriptions.

**Méthodes principales** :
- `loadTasks()` : Charge toutes les tâches de l'utilisateur
- `getTasksByStatus(status)` : Filtre les tâches par statut
- `startTask(task)` : Démarre une tâche (statut → `IN_PROGRESS`)
- `completeTask(task)` : Termine une tâche (statut → `COMPLETED`)
- `deleteTask(task)` : Supprime une tâche
- `getStatusLabel(status)` : Retourne le label traduit d'un statut
- `getStatusColor(status)` : Retourne la couleur d'un statut
- `logout()` : Déconnecte l'utilisateur

**Observables** :
- `tasksObservable$` : Observable des tâches (triées par date de mise à jour)
- `loadingObservable$` : Observable de l'état de chargement
- `currentEmailObservable$` : Observable de l'email de l'utilisateur connecté

**Données** :
- `isAdmin` : Indique si l'utilisateur est administrateur

**Dépendances** :
- `TaskService` : Service pour les opérations CRUD sur les tâches
- `AuthService` : Service d'authentification
- `NotificationService` : Service de notifications
- `Router` : Navigation

## 📊 Statuts des tâches

- **PENDING** : En attente (gris)
- **IN_PROGRESS** : En cours (bleu)
- **COMPLETED** : Terminée (vert)
- **CANCELLED** : Annulée (rouge)

## 🎨 Fonctionnalités

1. **Affichage des statistiques** :
   - Total de tâches
   - Tâches en cours
   - Tâches terminées

2. **Liste des tâches** :
   - Triées par date de mise à jour (plus récentes en premier)
   - Affichage du titre, description, statut, dates de création/modification
   - Badge coloré pour le statut
   - Dates formatées en français

3. **Actions disponibles** :
   - **Créer** : Bouton "+ Nouveau pointage"
   - **Modifier** : Bouton "Modifier" sur chaque tâche
   - **Démarrer** : Bouton "Démarrer" pour les tâches `PENDING`
   - **Terminer** : Bouton "Terminer" pour les tâches `IN_PROGRESS`
   - **Supprimer** : Bouton "Supprimer" avec confirmation

4. **Optimisations** :
   - `ChangeDetectionStrategy.OnPush` pour les performances
   - `trackByTaskId` pour optimiser le rendu des listes
   - Nettoyage automatique des subscriptions via `BaseViewModel`

## 🔄 Flux de données

```
DashboardComponent (View)
    ↓
DashboardViewModel (ViewModel)
    ↓
TaskService (Service)
    ↓
API Backend (via ApiService)
```

## 📝 Exemple d'utilisation

```typescript
// Dans dashboard.component.html
@if (tasks$ | async; as tasks) {
  <div class="stats-grid">
    <div>{{ getTotalTasks(tasks) }}</div>
    <div>{{ getInProgressTasks(tasks) }}</div>
    <div>{{ getCompletedTasks(tasks) }}</div>
  </div>
  
  @for (task of tasks; track trackByTaskId($index, task)) {
    <tr>
      <td>{{ task.title }}</td>
      <td><app-status-badge [status]="task.status"></app-status-badge></td>
      <td>{{ task.createdAt | dateFormat }}</td>
    </tr>
  }
}
```

## 🔗 Liens connexes

- `TaskService` : Service pour les opérations sur les tâches
- `ConfirmDialogComponent` : Modale de confirmation réutilisable
- `StatusBadgeComponent` : Badge de statut réutilisable
- `DateFormatPipe` : Pipe de formatage de dates

