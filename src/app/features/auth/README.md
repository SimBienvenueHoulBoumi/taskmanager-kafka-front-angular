# 🔐 Feature Authentication

## 📋 Vue d'ensemble

La feature `auth` gère l'authentification des utilisateurs dans l'application. Elle permet aux utilisateurs de se connecter (login) et de s'inscrire (register).

## 🎯 Objectifs

- Permettre aux utilisateurs de créer un compte
- Permettre aux utilisateurs de se connecter avec leurs identifiants
- Gérer la session utilisateur (token JWT)
- Rediriger automatiquement les utilisateurs non authentifiés

## 📁 Structure

```
auth/
├── login/              # Composant de connexion
│   ├── login.component.ts
│   ├── login.component.html
│   ├── login.component.css
│   └── viewmodels/
│       └── login.viewmodel.ts    # Logique métier pour la connexion
└── register/           # Composant d'inscription
    ├── register.component.ts
    ├── register.component.html
    ├── register.component.css
    └── viewmodels/
        └── register.viewmodel.ts  # Logique métier pour l'inscription
```

## 🧩 Composants

### LoginComponent

**Objectif** : Interface utilisateur pour la connexion.

**Responsabilités** :
- Afficher le formulaire de connexion (email, mot de passe)
- Valider les données saisies
- Appeler le `LoginViewModel` pour traiter la connexion
- Gérer les états de chargement et d'erreur

**Utilisation** :
```typescript
// Route : /login
// Accès : Public (non authentifié requis)
```

**Dépendances** :
- `LoginViewModel` : Gère la logique de connexion
- `AuthService` : Service d'authentification
- `Router` : Navigation après connexion réussie

---

### RegisterComponent

**Objectif** : Interface utilisateur pour l'inscription.

**Responsabilités** :
- Afficher le formulaire d'inscription (email, prénom, nom, mot de passe)
- Valider les données saisies
- Appeler le `RegisterViewModel` pour traiter l'inscription
- Rediriger vers la page de connexion après inscription réussie

**Utilisation** :
```typescript
// Route : /register
// Accès : Public (non authentifié requis)
```

**Dépendances** :
- `RegisterViewModel` : Gère la logique d'inscription
- `AuthService` : Service d'authentification
- `Router` : Navigation après inscription réussie

## 🔄 ViewModels

### LoginViewModel

**Objectif** : Contient la logique métier pour la connexion.

**Méthodes principales** :
- `login()` : Traite la connexion avec les identifiants fournis
- `isFormValid` (getter) : Vérifie si le formulaire est valide et prêt à être soumis

**Données** :
- `loginForm` : Formulaire réactif Angular
- `emailFormControl` : Contrôle du champ email
- `passwordFormControl` : Contrôle du champ mot de passe
- `loading` : État de chargement de la requête

---

### RegisterViewModel

**Objectif** : Contient la logique métier pour l'inscription.

**Méthodes principales** :
- `register()` : Traite l'inscription avec les données fournies
- `isFormValid` (getter) : Vérifie si le formulaire est valide et prêt à être soumis

**Données** :
- `registerForm` : Formulaire réactif Angular
- `emailFormControl` : Contrôle du champ email
- `firstNameFormControl` : Contrôle du champ prénom
- `lastNameFormControl` : Contrôle du champ nom
- `passwordFormControl` : Contrôle du champ mot de passe
- `loading` : État de chargement de la requête

## 🔒 Sécurité

- Les mots de passe sont validés côté client (minimum 6 caractères pour l'inscription)
- Le token JWT est stocké dans `localStorage` après connexion réussie
- Les routes protégées nécessitent une authentification (géré par `authGuard`)
- Le formulaire est désactivé pendant les requêtes pour éviter les doubles soumissions

## 🚀 Flux d'authentification

1. **Inscription** :
   ```
   Utilisateur → RegisterComponent → RegisterViewModel → AuthService → API
   ```
   - L'utilisateur remplit le formulaire d'inscription
   - Le `RegisterViewModel` valide et envoie les données
   - Redirection vers `/login` après succès

2. **Connexion** :
   ```
   Utilisateur → LoginComponent → LoginViewModel → AuthService → API
   ```
   - L'utilisateur saisit email/mot de passe
   - Le `LoginViewModel` valide et envoie les identifiants
   - Le token JWT est stocké dans `localStorage`
   - Redirection vers `/dashboard` après succès

## 📝 Exemple d'utilisation

```typescript
// Dans le template login.component.html
<form [formGroup]="viewModel.loginForm" (ngSubmit)="onLogin()">
  <input formControlName="email" type="email" />
  <input formControlName="password" type="password" />
  <button [disabled]="!viewModel.isFormValid">Se connecter</button>
</form>
```

## 🎨 Style

- Utilise `ViewEncapsulation.None` pour un style global
- `ChangeDetectionStrategy.OnPush` pour optimiser les performances
- Styles personnalisés dans les fichiers `.css` respectifs

## 🔗 Liens connexes

- `AuthService` : Service central d'authentification
- `authGuard` : Guard pour protéger les routes
- Routes : Définies dans `app.routes.ts`

