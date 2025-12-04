# UserDialogComponent

## 📋 Objectif

Le composant `UserDialogComponent` est une modale réutilisable permettant de créer ou modifier un utilisateur. Il est réservé aux administrateurs et permet de gérer les comptes utilisateurs dans l'application.

## 🎯 Utilité

- **Création d'utilisateurs** : Permet aux administrateurs de créer de nouveaux comptes utilisateurs
- **Modification d'utilisateurs** : Permet de modifier les informations d'un utilisateur existant
- **Gestion des rôles** : Permet de gérer les informations des utilisateurs (email, nom, prénom)
- **Interface modale** : Présente une interface claire et centrée pour la saisie
- **Validation des données** : Valide les champs requis avant soumission

## 🏗️ Architecture

- **Standalone Component** : Composant autonome avec ses propres dépendances
- **OnPush Change Detection** : Optimisé pour les performances
- **Reactive Forms** : Utilise Angular Reactive Forms pour la gestion du formulaire

## 📦 Propriétés

### Inputs

- `data: User | null` : Utilisateur existant à modifier. Si `null`, le composant est en mode création.

### Outputs

- `close: EventEmitter<boolean>` : Émet `true` si l'utilisateur a été sauvegardé, `false` si l'utilisateur a annulé.

## 🚀 Utilisation

### Dans le template parent (UsersListComponent)

```typescript
public showUserModal = false;
public selectedUser: User | null = null;

public openUserDialog(user?: User): void {
  this.selectedUser = user || null;
  this.showUserModal = true;
}

public closeUserModal(result?: boolean): void {
  this.showUserModal = false;
  this.selectedUser = null;
  if (result === true) {
    this.loadUsers(); // Recharger la liste
  }
}
```

```html
@if (showUserModal) {
  <div class="modal modal-open">
    <div class="modal-backdrop" (click)="closeUserModal(false)"></div>
    <div class="modal-box">
      <app-user-dialog
        [data]="selectedUser"
        (close)="closeUserModal($event)">
      </app-user-dialog>
    </div>
  </div>
}
```

## ⚙️ Fonctionnalités

1. **Mode Création** :
   - Formulaire vide
   - Tous les champs sont requis, y compris le mot de passe (minimum 6 caractères)
   - Permet de créer un nouvel utilisateur avec email, prénom, nom et mot de passe

2. **Mode Édition** :
   - Formulaire pré-rempli avec les données de l'utilisateur existant
   - Le mot de passe est optionnel (si vide, le mot de passe existant est conservé)
   - Permet de modifier l'email, le prénom, le nom et éventuellement le mot de passe

3. **Validation** :
   - **Email** : Format email valide requis
   - **Prénom** : Champ requis
   - **Nom** : Champ requis
   - **Mot de passe** :
     - En mode création : Requis, minimum 6 caractères
     - En mode édition : Optionnel, mais s'il est renseigné, minimum 6 caractères

4. **Gestion d'erreurs** :
   - Capture les erreurs lors de la création/modification
   - Affiche les erreurs dans la console

5. **Nettoyage des ressources** :
   - Implémente `OnDestroy` pour nettoyer les subscriptions
   - Utilise `takeUntil` pour éviter les memory leaks

## 📝 Formulaire

### Champs

- **email** (string) : Adresse email de l'utilisateur (requis, format email)
- **firstName** (string) : Prénom de l'utilisateur (requis)
- **lastName** (string) : Nom de l'utilisateur (requis)
- **password** (string) : Mot de passe (requis en création, optionnel en édition, min 6 caractères)

### Exemple de données

```typescript
// Création
{
  email: "john.doe@example.com",
  firstName: "John",
  lastName: "Doe",
  password: "password123"
}

// Modification (sans changer le mot de passe)
{
  email: "john.doe@example.com",
  firstName: "John",
  lastName: "Doe Updated"
}
```

## 🔄 Flux d'exécution

### Création

1. L'administrateur clique sur "Nouvel utilisateur"
2. Le composant parent ouvre la modale avec `data = null`
3. L'administrateur remplit le formulaire (tous les champs requis)
4. Clic sur "Sauvegarder"
5. Appel API `POST /api/users` (réservé aux admins)
6. En cas de succès : `close.emit(true)`
7. Le composant parent recharge la liste

### Modification

1. L'administrateur clique sur "Modifier" sur un utilisateur
2. Le composant parent ouvre la modale avec `data = user`
3. Le formulaire est pré-rempli (mot de passe vide)
4. L'administrateur modifie les champs souhaités
5. Clic sur "Sauvegarder"
6. Appel API `PUT /api/users/{id}` (réservé aux admins)
7. En cas de succès : `close.emit(true)`
8. Le composant parent recharge la liste

### Annulation

1. L'administrateur clique sur "Annuler" ou sur le backdrop
2. `close.emit(false)`
3. La modale se ferme sans sauvegarder

## 🔒 Sécurité et Permissions

- **Accès réservé aux administrateurs** : Les routes et API sont protégées par le `RoleGuard`
- **Validation serveur** : Toutes les validations sont également vérifiées côté serveur
- **Mots de passe hashés** : Les mots de passe sont hashés côté serveur avant stockage
- **Email unique** : Le serveur vérifie l'unicité de l'email

## 🔗 Services utilisés

- `UserService` : Communication avec l'API des utilisateurs
  - `createUser(userData: UserRequest): Observable<User>`
  - `updateUser(id: number, userData: UserRequest): Observable<User>`

## 🔗 Liens connexes

- [UsersListComponent](../users-list/users-list.component.ts) : Composant parent utilisant ce dialog
- [UserService](../../../core/services/user.service.ts) : Service de gestion des utilisateurs
- [User Model](../../../core/models/user.model.ts) : Modèle de données User

