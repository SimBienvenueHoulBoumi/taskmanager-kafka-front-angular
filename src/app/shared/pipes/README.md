# Pipes partagés

## 📋 Objectif

Ce dossier contient les pipes Angular réutilisables dans toute l'application. Les pipes sont des transformateurs de données utilisés dans les templates pour formater ou transformer les valeurs avant affichage.

## 🎯 Utilité

Les pipes permettent de :
- **Formatter les données** : Dates, nombres, chaînes de caractères
- **Transformer les valeurs** : Capitalisation, troncature, etc.
- **Centraliser la logique** : Évite la duplication de code de formatage
- **Améliorer la lisibilité** : Code de template plus clair et concis

## 📦 Pipes disponibles

### DateFormatPipe

Pipe pour formater les dates au format français (DD/MM/YYYY HH:MM:SS).

**Fichier** : [date-format.pipe.ts](./date-format.pipe.ts)

**Utilisation** :
```html
{{ task.createdAt | dateFormat }}
<!-- Exemple de sortie : "02/12/2025 14:30:45" -->
```

**Détails** :
- Gère les valeurs `null` et `undefined` en retournant une chaîne vide
- Format : Jour/Mois/Année Heure:Minute:Seconde
- Utilise la locale française pour le formatage

## 🚀 Ajouter un nouveau pipe

1. Créer un nouveau fichier dans ce dossier : `nom-pipe.pipe.ts`
2. Implémenter la classe avec le décorateur `@Pipe`
3. Implémenter la méthode `transform`
4. Exporter la classe et l'ajouter aux imports des composants qui l'utilisent

### Exemple de structure

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nomPipe',
  standalone: true
})
export class NomPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): string {
    // Logique de transformation
    return transformedValue;
  }
}
```

## 📝 Bonnes pratiques

- **Pipes purs** : Les pipes doivent être purs (pas d'effets de bord) par défaut
- **Performance** : Les pipes sont appelés à chaque cycle de détection de changement, éviter les calculs lourds
- **Gestion des valeurs null** : Toujours gérer les cas `null` et `undefined`
- **Types** : Utiliser des types explicites pour les paramètres et valeurs de retour

## 🔗 Liens connexes

- [Angular Pipes Documentation](https://angular.dev/guide/pipes)
- [DateFormatPipe](./date-format.pipe.ts) : Documentation détaillée du pipe de formatage de dates

