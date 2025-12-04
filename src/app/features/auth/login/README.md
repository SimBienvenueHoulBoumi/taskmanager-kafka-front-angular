# LoginComponent

## 📋 Objectif

Le composant `LoginComponent` gère l'authentification des utilisateurs dans l'application. Il permet aux utilisateurs existants de se connecter avec leurs identifiants (email et mot de passe).

## 🎯 Utilité

- **Authentification sécurisée** : Vérifie les identifiants de l'utilisateur via l'API backend
- **Gestion de session** : Stocke le token JWT dans le localStorage après connexion réussie
- **Navigation automatique** : Redirige automatiquement vers le dashboard après connexion
- **Gestion des erreurs** : Affiche des messages d'erreur clairs en cas d'échec
- **Protection contre les doubles soumissions** : Désactive le formulaire pendant la requête

## 🏗️ Architecture MVVM

Ce composant suit l'architecture **Model-View-ViewModel (MVVM)** :

- **View** : `LoginComponent` (présentation et interactions)
- **ViewModel** : `LoginViewModel` (logique métier et état)
- **Model** : `AuthService` (communication avec l'API)

## 📦 Composants et Services

- **ViewModel** : `LoginViewModel`
  - Gère le formulaire réactif
  - Valide les entrées utilisateur
  - Gère l'état de chargement
  - Appelle `AuthService.login()`

- **Services utilisés** :
  - `AuthService` : Communication avec l'API d'authentification
  - `NotificationService` : Affichage des messages de succès/erreur
  - `Router` : Navigation après connexion

## 🚀 Utilisation

### Dans le template HTML

```html
<form [formGroup]="viewModel.loginForm" (ngSubmit)="onLogin()">
  <input type="email" [formControl]="viewModel.emailFormControl" />
  <input type="password" [formControl]="viewModel.passwordFormControl" />
  <button type="submit" [disabled]="!viewModel.isFormValid">
    Se connecter
  </button>
</form>
```

### Accès au composant

Le composant est accessible via la route `/login` définie dans `app.routes.ts`.

## ⚙️ Fonctionnalités

1. **Validation en temps réel** :
   - Email : format email valide requis
   - Mot de passe : champ requis

2. **État de chargement** :
   - Le formulaire est désactivé pendant la requête
   - Un indicateur de chargement peut être affiché

3. **Gestion des erreurs** :
   - Affiche un message d'erreur via `NotificationService`
   - Réactive le formulaire en cas d'erreur

4. **Redirection automatique** :
   - Succès → Redirection vers `/dashboard`
   - Échec → Reste sur `/login` avec message d'erreur

## 🔒 Sécurité

- Les mots de passe ne sont jamais stockés en clair
- Le token JWT est stocké de manière sécurisée dans le localStorage
- Validation côté client ET serveur

## 📝 Exemple de flux

1. L'utilisateur saisit son email et mot de passe
2. Clic sur "Se connecter"
3. Le formulaire est désactivé
4. Appel API `POST /api/auth/login`
5. En cas de succès :
   - Token JWT stocké dans localStorage
   - Notification de succès
   - Redirection vers `/dashboard`
6. En cas d'échec :
   - Message d'erreur affiché
   - Formulaire réactivé

## 🔗 Liens connexes

- [LoginViewModel](./viewmodels/login.viewmodel.ts) : Logique métier du composant
- [AuthService](../../../core/services/auth.service.ts) : Service d'authentification
- [AuthGuard](../../../core/guards/auth.guard.ts) : Protection des routes

