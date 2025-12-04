# 👥 Feature Users

## 📋 Vue d'ensemble

La feature `users` permet la gestion des utilisateurs. **Réservée aux administrateurs**, elle permet de visualiser, créer, modifier et supprimer des utilisateurs.

## 🎯 Objectifs

- Afficher la liste de tous les utilisateurs (admin uniquement)
- Permettre la création de nouveaux utilisateurs
- Permettre la modification d'utilisateurs existants
- Permettre la suppression d'utilisateurs avec confirmation
- Filtrer et rechercher des utilisateurs (si implémenté)

## 🔒 Accès

**ATTENTION** : Cette feature est **réservée aux administrateurs uniquement**.

- Seuls les utilisateurs avec le rôle `ROLE_ADMIN` peuvent accéder à cette feature
- Les utilisateurs normaux sont redirigés vers le dashboard
- La vérification se fait côté backend lors des appels API

## 📁 Structure

```
users/
├── users-list/                    # Liste des utilisateurs
│   ├── users-list.component.ts
│   ├── users-list.component.html
│   └── users-list.component.css
└── user-dialog/                   # Modale pour créer/modifier un utilisateur
    ├── user-dialog.component.ts
    ├── user-dialog.component.html
    └── user-dialog.component.css
```

## 🧩 Composants

### UsersListComponent

**Objectif** : Composant principal affichant la liste de tous les utilisateurs.

**Responsabilités** :
- Afficher la liste des utilisateurs dans un tableau
- Gérer l'ouverture/fermeture de la modale de création/édition
- Gérer l'ouverture/fermeture de la modale de confirmation de suppression
- Coordonner les actions administrateur (création, édition, suppression)

**Propriétés publiques** :
- `users: User[]` : Liste des utilisateurs
- `showUserModal` : État d'affichage de la modale utilisateur
- `selectedUser` : Utilisateur sélectionné pour édition (null si création)
- `showDeleteModal` : État d'affichage de la modale de suppression
- `userToDelete` : Utilisateur à supprimer

**Méthodes principales** :
- `loadUsers()` : Charge tous les utilisateurs depuis l'API
- `openUserDialog(user?)` : Ouvre la modale de création/édition
- `closeUserModal(result?)` : Ferme la modale utilisateur
- `editUser(user)` : Ouvre la modale en mode édition
- `confirmDeleteUser(user)` : Ouvre la modale de confirmation de suppression
- `closeDeleteModal(confirmed)` : Ferme la modale de suppression et supprime si confirmé
- `trackByUserId(index, user)` : Fonction trackBy pour optimiser les performances
- `goBack()` : Retourne au dashboard

**Utilisation** :
```typescript
// Route : /users
// Accès : Authentifié + ROLE_ADMIN requis
```

**Dépendances** :
- `UserService` : Service pour les opérations CRUD sur les utilisateurs
- `UserDialogComponent` : Modale de création/édition
- `ConfirmDialogComponent` : Modale de confirmation
- `NotificationService` : Service de notifications
- `Router` : Navigation

**Optimisations** :
- `ChangeDetectionStrategy.OnPush` pour les performances
- `trackByUserId` pour optimiser le rendu des listes
- Nettoyage automatique des subscriptions via `ngOnDestroy`

---

### UserDialogComponent

**Objectif** : Modale pour créer ou modifier un utilisateur.

**Responsabilités** :
- Afficher le formulaire utilisateur (email, prénom, nom, mot de passe)
- Valider les données saisies
- Gérer la logique différente entre création et modification (mot de passe requis/optionnel)
- Envoyer les données au backend pour création/modification
- Émettre un événement de fermeture avec le résultat

**Inputs** :
- `data: User | null` : Utilisateur à modifier (null pour création)

**Outputs** :
- `close: EventEmitter<boolean>` : Émis lors de la fermeture (true si sauvegarde réussie)

**Propriétés** :
- `userForm` : Formulaire réactif Angular

**Méthodes principales** :
- `onSave()` : Sauvegarde l'utilisateur (création ou modification)
- `onCancel()` : Ferme la modale sans sauvegarder

**Logique de validation** :
- **Création** : Le mot de passe est **requis** (minimum 6 caractères)
- **Modification** : Le mot de passe est **optionnel** (mis à jour seulement si rempli)

**Utilisation** :
```html
<app-user-dialog 
  [data]="selectedUser" 
  (close)="closeUserModal($event)">
</app-user-dialog>
```

**Optimisations** :
- `ChangeDetectionStrategy.OnPush` pour les performances
- Nettoyage automatique des subscriptions via `ngOnDestroy`

## 📊 Informations affichées

Le tableau des utilisateurs affiche :
- **ID** : Identifiant unique de l'utilisateur
- **Email** : Adresse email de l'utilisateur
- **Prénom** : Prénom de l'utilisateur
- **Nom** : Nom de l'utilisateur
- **Rôle** : Rôle de l'utilisateur (USER ou ADMIN)
- **Date de création** : Date de création du compte (formatée)
- **Date de mise à jour** : Dernière modification (formatée)
- **Actions** : Boutons Modifier et Supprimer

## 🔄 Flux de données

```
UsersListComponent (View)
    ↓
UserService (Service)
    ↓
API Backend (via ApiService)
    ↓
/api/users (endpoint admin uniquement)
```

## 🚀 Flux d'utilisation

1. **Création d'un utilisateur** :
   ```
   Admin → UsersListComponent → openUserDialog() → UserDialogComponent
   → UserService.createUser() → API → Notification de succès → Fermeture modale → Rechargement liste
   ```

2. **Modification d'un utilisateur** :
   ```
   Admin → UsersListComponent → editUser(user) → UserDialogComponent (avec data)
   → UserService.updateUser() → API → Notification de succès → Fermeture modale → Rechargement liste
   ```

3. **Suppression d'un utilisateur** :
   ```
   Admin → UsersListComponent → confirmDeleteUser(user) → ConfirmDialogComponent
   → closeDeleteModal(true) → UserService.deleteUser() → API → Notification de succès → Rechargement liste
   ```

## 📝 Exemple d'utilisation

```typescript
// Dans users-list.component.html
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
```

## 🔒 Sécurité

- **Backend** : Vérification du rôle `ROLE_ADMIN` sur toutes les routes `/api/users/*`
- **Frontend** : Protection par route guard (mais la vérification finale se fait côté backend)
- **Token JWT** : Inclusion du rôle dans le token pour l'authentification

## ⚠️ Notes importantes

1. **Mot de passe** :
   - Obligatoire lors de la création
   - Optionnel lors de la modification (seulement si l'admin souhaite le changer)

2. **Suppression** :
   - Nécessite une confirmation explicite via `ConfirmDialogComponent`
   - Action irréversible

3. **Permissions** :
   - Les utilisateurs normaux ne peuvent **pas** accéder à cette feature
   - Toute tentative d'accès non autorisé est bloquée par le backend

## 🔗 Liens connexes

- `UserService` : Service pour les opérations sur les utilisateurs
- `ConfirmDialogComponent` : Modale de confirmation réutilisable
- `DateFormatPipe` : Pipe de formatage de dates (pour les dates de création/modification)
- `AuthService` : Service d'authentification (pour vérifier le rôle)

