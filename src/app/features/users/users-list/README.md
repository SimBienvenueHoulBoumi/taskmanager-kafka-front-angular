# UsersListComponent

## 📋 Objectif

Le composant `UsersListComponent` affiche la liste de tous les utilisateurs de l'application. Il est réservé aux administrateurs et permet de visualiser, modifier et supprimer les comptes utilisateurs.

## 🎯 Utilité

- **Visualisation des utilisateurs** : Affiche tous les utilisateurs enregistrés dans l'application
- **Gestion des utilisateurs** : Permet la modification et la suppression d'utilisateurs
- **Interface tableau** : Présente les données dans un tableau structuré et lisible
- **Actions CRUD** : Fournit des boutons pour créer, modifier et supprimer des utilisateurs
- **Navigation** : Permet de retourner au dashboard

## 🏗️ Architecture

- **Standalone Component** : Composant autonome avec ses propres dépendances
- **OnPush Change Detection** : Optimisé pour les performances avec `ChangeDetectionStrategy.OnPush`
- **Reactive Programming** : Utilise RxJS pour la gestion asynchrone des données

## 📦 Fonctionnalités principales

1. **Affichage de la liste** :
   - Tableau avec colonnes : ID, Email, Prénom, Nom, Date de création, Date de mise à jour
   - Données chargées depuis l'API au démarrage

2. **Actions disponibles** :
   - **Créer** : Ouvre la modale `UserDialogComponent` en mode création
   - **Modifier** : Ouvre la modale `UserDialogComponent` en mode édition
   - **Supprimer** : Affiche une modale de confirmation avant suppression

3. **Modales** :
   - **UserDialogComponent** : Pour créer/modifier un utilisateur
   - **ConfirmDialogComponent** : Pour confirmer la suppression

## 🚀 Utilisation

### Accès au composant

Le composant est accessible via la route `/users` définie dans `app.routes.ts`. Cette route est protégée par le `RoleGuard` qui vérifie que l'utilisateur a le rôle `ROLE_ADMIN`.

### Dans le template

```html
<div class="users-container">
  <h1>Gestion des Utilisateurs</h1>
  
  <button (click)="openUserDialog()">Nouvel Utilisateur</button>
  
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Email</th>
        <th>Prénom</th>
        <th>Nom</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      @for (user of users; track trackByUserId($index, user)) {
        <tr>
          <td>{{ user.id }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.firstName }}</td>
          <td>{{ user.lastName }}</td>
          <td>
            <button (click)="editUser(user)">Modifier</button>
            <button (click)="confirmDeleteUser(user)">Supprimer</button>
          </td>
        </tr>
      }
    </tbody>
  </table>
</div>
```

## ⚙️ Méthodes principales

### `loadUsers()`

Charge la liste de tous les utilisateurs depuis l'API.

```typescript
public loadUsers(): void {
  this.userService.getAllUsers()
    .pipe(
      takeUntil(this.destroy$),
      tap((users: User[]): void => {
        this.users = users;
        this.cdr.markForCheck();
      }),
      catchError(() => {
        this.notificationService.error('Erreur lors du chargement des utilisateurs');
        return EMPTY;
      })
    )
    .subscribe();
}
```

### `openUserDialog(user?: User)`

Ouvre la modale pour créer ou modifier un utilisateur.

```typescript
public openUserDialog(user?: User): void {
  this.selectedUser = user || null;
  this.showUserModal = true;
}
```

### `confirmDeleteUser(user: User)`

Affiche la modale de confirmation avant de supprimer un utilisateur.

```typescript
public confirmDeleteUser(user: User): void {
  this.userToDelete = user;
  this.showDeleteModal = true;
}
```

### `closeDeleteModal(confirmed: boolean)`

Gère la fermeture de la modale de confirmation et effectue la suppression si confirmée.

```typescript
public closeDeleteModal(confirmed: boolean = false): void {
  if (confirmed && this.userToDelete) {
    this.userService.deleteUser(this.userToDelete.id)
      .pipe(
        takeUntil(this.destroy$),
        tap((): void => {
          this.notificationService.success('Utilisateur supprimé');
          this.loadUsers();
        }),
        catchError((error: unknown) => {
          const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la suppression';
          this.notificationService.error(errorMessage);
          return EMPTY;
        })
      )
      .subscribe();
  }
  this.showDeleteModal = false;
  this.userToDelete = null;
  this.cdr.markForCheck();
}
```

### `trackByUserId(index: number, user: User): number`

Fonction trackBy pour optimiser les performances du rendu des listes.

```typescript
public trackByUserId(_index: number, user: User): number {
  return user.id;
}
```

## 🔄 Flux d'exécution

1. **Chargement initial** :
   - Au démarrage du composant (`ngOnInit`), `loadUsers()` est appelé
   - Les utilisateurs sont chargés depuis l'API
   - La liste est affichée dans le tableau

2. **Création d'un utilisateur** :
   - Clic sur "Nouvel Utilisateur"
   - Ouverture de `UserDialogComponent` en mode création
   - Après sauvegarde réussie, la liste est rechargée

3. **Modification d'un utilisateur** :
   - Clic sur "Modifier" sur une ligne
   - Ouverture de `UserDialogComponent` en mode édition avec les données de l'utilisateur
   - Après sauvegarde réussie, la liste est rechargée

4. **Suppression d'un utilisateur** :
   - Clic sur "Supprimer" sur une ligne
   - Ouverture de `ConfirmDialogComponent` pour confirmation
   - Si confirmé, appel API `DELETE /api/users/{id}`
   - Après suppression réussie, la liste est rechargée

## 🔒 Sécurité et Permissions

- **Accès réservé aux administrateurs** : 
  - La route `/users` est protégée par `RoleGuard`
  - Seuls les utilisateurs avec le rôle `ROLE_ADMIN` peuvent accéder
  - L'API backend vérifie également les permissions

- **Gestion des erreurs** :
  - En cas d'erreur 401/403, l'utilisateur est redirigé vers `/login`
  - Les erreurs sont affichées via `NotificationService`

## 📊 Performance

- **OnPush Change Detection** : Réduit les cycles de détection de changement
- **trackBy** : Optimise le rendu des listes en évitant de recréer les éléments DOM
- **Nettoyage des subscriptions** : Utilise `takeUntil` pour éviter les memory leaks
- **Gestion d'erreurs avec EMPTY** : Utilise `catchError` + `EMPTY` pour une gestion d'erreur propre

## 🔗 Services utilisés

- `UserService` : Communication avec l'API des utilisateurs
  - `getAllUsers(): Observable<User[]>`
  - `deleteUser(id: number): Observable<void>`

- `NotificationService` : Affichage des messages de succès/erreur

- `Router` : Navigation vers le dashboard

## 🔗 Liens connexes

- [UserDialogComponent](../user-dialog/README.md) : Composant de création/modification d'utilisateurs
- [ConfirmDialogComponent](../../../shared/components/confirm-dialog/README.md) : Composant de confirmation de suppression
- [UserService](../../../core/services/user.service.ts) : Service de gestion des utilisateurs
- [User Model](../../../core/models/user.model.ts) : Modèle de données User
- [RoleGuard](../../../core/guards/auth.guard.ts) : Guard de protection des routes

