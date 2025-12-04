# RegisterComponent

## 📋 Objectif

Le composant `RegisterComponent` gère l'inscription de nouveaux utilisateurs dans l'application. Il permet aux utilisateurs de créer un compte avec leurs informations personnelles.

## 🎯 Utilité

- **Création de compte** : Permet aux nouveaux utilisateurs de s'inscrire
- **Validation des données** : Vérifie que toutes les informations requises sont valides
- **Navigation automatique** : Redirige vers la page de connexion après inscription réussie
- **Gestion des erreurs** : Affiche des messages d'erreur clairs en cas d'échec
- **Sécurité** : Valide le format de l'email et impose un mot de passe minimum

## 🏗️ Architecture MVVM

Ce composant suit l'architecture **Model-View-ViewModel (MVVM)** :

- **View** : `RegisterComponent` (présentation et interactions)
- **ViewModel** : `RegisterViewModel` (logique métier et état)
- **Model** : `AuthService` (communication avec l'API)

## 📦 Composants et Services

- **ViewModel** : `RegisterViewModel`
  - Gère le formulaire réactif avec 4 champs : email, firstName, lastName, password
  - Valide les entrées utilisateur
  - Gère l'état de chargement
  - Appelle `AuthService.register()`

- **Services utilisés** :
  - `AuthService` : Communication avec l'API d'inscription
  - `NotificationService` : Affichage des messages de succès/erreur
  - `Router` : Navigation vers la page de connexion

## 🚀 Utilisation

### Dans le template HTML

```html
<form [formGroup]="viewModel.registerForm" (ngSubmit)="viewModel.register()">
  <input type="email" [formControl]="viewModel.emailFormControl" />
  <input type="text" [formControl]="viewModel.firstNameFormControl" />
  <input type="text" [formControl]="viewModel.lastNameFormControl" />
  <input type="password" [formControl]="viewModel.passwordFormControl" />
  <button type="submit" [disabled]="!viewModel.isFormValid">
    S'inscrire
  </button>
</form>
```

### Accès au composant

Le composant est accessible via la route `/register` définie dans `app.routes.ts`.

## ⚙️ Fonctionnalités

1. **Validation en temps réel** :
   - Email : format email valide requis
   - Prénom : champ requis
   - Nom : champ requis
   - Mot de passe : minimum 6 caractères requis

2. **État de chargement** :
   - Un indicateur de chargement peut être affiché pendant la requête
   - Le formulaire peut être désactivé pendant la requête

3. **Gestion des erreurs** :
   - Affiche un message d'erreur via `NotificationService`
   - Gère les erreurs réseau ou de validation serveur

4. **Redirection automatique** :
   - Succès → Redirection vers `/login` avec message de confirmation
   - Échec → Reste sur `/register` avec message d'erreur

## 🔒 Sécurité

- Validation côté client ET serveur
- Mot de passe avec minimum 6 caractères
- Email unique vérifié côté serveur
- Les mots de passe sont hashés côté serveur (jamais stockés en clair)

## 📝 Exemple de flux

1. L'utilisateur saisit ses informations (email, prénom, nom, mot de passe)
2. Clic sur "S'inscrire"
3. Validation côté client
4. Appel API `POST /api/auth/register`
5. En cas de succès :
   - Notification de succès
   - Message invitant à se connecter
   - Redirection vers `/login`
6. En cas d'échec :
   - Message d'erreur affiché
   - Utilisateur peut corriger et réessayer

## 🔗 Liens connexes

- [RegisterViewModel](./viewmodels/register.viewmodel.ts) : Logique métier du composant
- [AuthService](../../../core/services/auth.service.ts) : Service d'authentification
- [LoginComponent](../login/README.md) : Page de connexion

