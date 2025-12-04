# DateFormatPipe

## 📋 Objectif

Le pipe `DateFormatPipe` transforme une date (string ISO ou Date object) en une chaîne formatée selon le format français avec jour, mois, année, heure, minutes et secondes (DD/MM/YYYY HH:MM:SS).

## 🎯 Utilité

- **Formatage standardisé** : Assure un format de date cohérent dans toute l'application
- **Format français** : Utilise le format jour/mois/année familier aux utilisateurs français
- **Lisibilité** : Inclut l'heure complète pour un contexte temporel précis
- **Robustesse** : Gère les cas de valeurs null, undefined et dates invalides

## 🚀 Utilisation

### Utilisation basique

```html
{{ task.createdAt | dateFormat }}
<!-- Sortie : "02/12/2025 14:30:45" -->
```

### Dans un tableau

```html
<table>
  <thead>
    <tr>
      <th>Titre</th>
      <th>Date de création</th>
      <th>Date de mise à jour</th>
    </tr>
  </thead>
  <tbody>
    @for (task of tasks; track task.id) {
      <tr>
        <td>{{ task.title }}</td>
        <td>{{ task.createdAt | dateFormat }}</td>
        <td>{{ task.updatedAt | dateFormat }}</td>
      </tr>
    }
  </tbody>
</table>
```

### Avec des dates Date objects

```html
{{ new Date() | dateFormat }}
<!-- Sortie : Date et heure actuelles formatées -->
```

## ⚙️ Fonctionnalités

1. **Gestion des types** :
   - Accepte les strings ISO (ex: `"2025-12-02T14:30:45Z"`)
   - Accepte les objets Date JavaScript
   - Gère les valeurs `null` et `undefined` en retournant une chaîne vide

2. **Validation** :
   - Vérifie que la date est valide avec `isNaN(date.getTime())`
   - Retourne une chaîne vide si la date est invalide

3. **Format** :
   - **Date** : `DD/MM/YYYY` (ex: 02/12/2025)
   - **Heure** : `HH:MM:SS` (ex: 14:30:45)
   - **Complet** : `DD/MM/YYYY HH:MM:SS` (ex: 02/12/2025 14:30:45)

4. **Padding** :
   - Les jours, mois, heures, minutes et secondes sont complétés avec un zéro devant si nécessaire
   - Garantit un format à 2 chiffres (ex: "05" au lieu de "5")

## 📝 Exemples

### Exemples de sortie

```typescript
// Date ISO string
"2025-12-02T14:30:45Z" → "02/12/2025 14:30:45"

// Date avec heures/minutes à un chiffre
"2025-12-02T09:05:03Z" → "02/12/2025 09:05:03"

// Date object
new Date(2025, 11, 2, 14, 30, 45) → "02/12/2025 14:30:45"

// Valeur null
null → ""

// Valeur undefined
undefined → ""

// Date invalide
"invalid-date" → ""
```

## 🔄 Transformation

```typescript
transform(value: string | Date | null | undefined): string {
  // 1. Vérification null/undefined
  if (!value) {
    return '';
  }

  // 2. Conversion en Date object si nécessaire
  const date = typeof value === 'string' ? new Date(value) : value;

  // 3. Validation de la date
  if (isNaN(date.getTime())) {
    return '';
  }

  // 4. Formatage avec padding
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');

  // 5. Retour de la chaîne formatée
  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}
```

## 🔗 Utilisé par

- [DashboardComponent](../../../features/dashboard/dashboard.component.html) : Pour afficher les dates de création et mise à jour des tâches
- [UsersListComponent](../../../features/users/users-list/users-list.component.html) : Pour afficher les dates de création et mise à jour des utilisateurs
- Tous les composants qui affichent des dates dans l'application

## 📝 Notes

- **Pipe pur** : Ce pipe est pur, ce qui signifie qu'il ne maintient pas d'état et peut être mémorisé par Angular
- **Performance** : Le pipe est appelé à chaque cycle de détection de changement, mais les calculs sont simples et rapides
- **Localisation** : Actuellement formaté pour la locale française. Pour d'autres locales, modifier le format ou utiliser `DatePipe` d'Angular avec une locale spécifique
- **Timezone** : Le pipe utilise la timezone locale du navigateur. Pour une timezone spécifique, utiliser `DatePipe` d'Angular avec le paramètre `timezone`

## 🔗 Liens connexes

- [Angular Pipes Documentation](https://angular.dev/guide/pipes)
- [DatePipe Angular](https://angular.dev/api/common/DatePipe) : Alternative native d'Angular pour le formatage de dates

