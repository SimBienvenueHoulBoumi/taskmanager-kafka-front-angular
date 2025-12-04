/**
 * Utilitaire pour formater les messages d'erreur en messages utilisateur compréhensibles.
 * Convertit les messages techniques du backend en messages clairs pour l'utilisateur final.
 */

export interface BackendErrorResponse {
  message?: string;
  detail?: string;
  error?: string;
  errorCode?: number;
}

/**
 * Extrait et formate un message d'erreur à partir d'une réponse d'erreur du backend.
 * Priorise les messages explicites du backend.
 * 
 * @param error L'erreur à formater (peut être une Error, HttpErrorResponse, ou un objet)
 * @returns Un message d'erreur clair et compréhensible pour l'utilisateur
 */
export function getUserFriendlyErrorMessage(error: unknown): string {
  // Log pour débogage (à retirer en production si nécessaire)
  console.log('[Error Debug] Raw error:', error);
  
  // Si c'est déjà une chaîne de caractères, la retourner telle quelle
  if (typeof error === 'string') {
    const friendlyMessage = isUserFriendlyMessage(error) ? error : convertTechnicalMessage(error);
    console.log('[Error Debug] String error converted:', friendlyMessage);
    return friendlyMessage;
  }

  // Si c'est une Error, essayer d'extraire le message
  if (error instanceof Error) {
    const message = error.message;
    console.log('[Error Debug] Error instance message:', message);
    
    // Si le message est déjà clair (ne contient pas de jargon technique), le retourner
    if (isUserFriendlyMessage(message)) {
      return message;
    }
    
    // Sinon, essayer de convertir le message technique en message utilisateur
    return convertTechnicalMessage(message);
  }

  // Si c'est un objet avec une propriété error (HttpErrorResponse)
  if (error && typeof error === 'object') {
    const errorObj = error as { error?: unknown; status?: number; statusText?: string };
    console.log('[Error Debug] Error object:', {
      status: errorObj.status,
      statusText: errorObj.statusText,
      error: errorObj.error
    });
    
    // Vérifier si error.error est un objet avec les propriétés du backend
    if (errorObj.error && typeof errorObj.error === 'object') {
      const backendError = errorObj.error as BackendErrorResponse;
      console.log('[Error Debug] Backend error:', backendError);
      
      // Prioriser 'detail' qui est généralement plus explicite
      if (backendError.detail) {
        const message = isUserFriendlyMessage(backendError.detail) 
          ? backendError.detail 
          : convertTechnicalMessage(backendError.detail);
        console.log('[Error Debug] Using detail:', message);
        return message;
      }
      
      // Ensuite 'message'
      if (backendError.message) {
        const message = isUserFriendlyMessage(backendError.message)
          ? backendError.message
          : convertTechnicalMessage(backendError.message);
        console.log('[Error Debug] Using message:', message);
        return message;
      }
      
      // Enfin 'error'
      if (backendError.error) {
        const message = typeof backendError.error === 'string'
          ? convertTechnicalMessage(backendError.error)
          : 'Une erreur est survenue. Veuillez réessayer.';
        console.log('[Error Debug] Using error field:', message);
        return message;
      }
    }
    
    // Si l'erreur est une chaîne dans error.error
    if (errorObj.error && typeof errorObj.error === 'string') {
      const message = isUserFriendlyMessage(errorObj.error)
        ? errorObj.error
        : convertTechnicalMessage(errorObj.error);
      console.log('[Error Debug] Using string error:', message);
      return message;
    }
  }

  // Message par défaut si rien ne peut être extrait
  console.log('[Error Debug] Using default message');
  return 'Une erreur est survenue. Veuillez réessayer.';
}

/**
 * Vérifie si un message est déjà convivial pour l'utilisateur.
 */
function isUserFriendlyMessage(message: string): boolean {
  const technicalTerms = [
    'http',
    'error',
    'exception',
    'failed',
    'timeout',
    'network',
    'cors',
    'unauthorized',
    'forbidden',
    'not found',
    'internal server error',
    'bad request'
  ];

  const lowerMessage = message.toLowerCase();
  // Si le message contient des termes techniques en anglais, ce n'est probablement pas convivial
  const containsTechnicalTerm = technicalTerms.some(term => 
    lowerMessage.includes(term)
  );

  // Si le message est court et ne contient pas de termes techniques, il est probablement convivial
  return !containsTechnicalTerm && message.length < 200;
}

/**
 * Convertit un message technique en message utilisateur compréhensible.
 */
function convertTechnicalMessage(message: string): string {
  const lowerMessage = message.toLowerCase();

  // Mappings de messages techniques vers messages utilisateur
  const messageMappings: Array<{ pattern: RegExp; replacement: string }> = [
    {
      pattern: /bad credentials|invalid.*password|incorrect.*password|wrong.*password|mot de passe.*incorrect|identifiants.*invalides/i,
      replacement: 'Email ou mot de passe incorrect. Vérifiez vos identifiants.'
    },
    {
      pattern: /user.*not found|utilisateur.*introuvable|aucun.*compte|email.*introuvable/i,
      replacement: 'Aucun compte trouvé avec cet email. Vérifiez votre adresse email.'
    },
    {
      pattern: /email.*ou.*mot de passe.*incorrect|identifiant.*incorrect/i,
      replacement: 'Email ou mot de passe incorrect. Vérifiez vos identifiants.'
    },
    {
      pattern: /email.*already exists|email.*existe.*déjà|utilisateur.*existe/i,
      replacement: 'Cet email est déjà utilisé'
    },
    {
      pattern: /unauthorized|not.*authenticated|non.*authentifié/i,
      replacement: 'Session expirée. Veuillez vous reconnecter'
    },
    {
      pattern: /forbidden|accès.*refusé|non.*autorisé/i,
      replacement: 'Vous n\'avez pas l\'autorisation d\'effectuer cette action'
    },
    {
      pattern: /not found|introuvable/i,
      replacement: 'Ressource introuvable'
    },
    {
      pattern: /validation.*failed|données.*invalides/i,
      replacement: 'Les données fournies sont invalides. Vérifiez vos informations'
    },
    {
      pattern: /account.*locked|compte.*verrouillé/i,
      replacement: 'Votre compte est temporairement verrouillé. Réessayez plus tard'
    },
    {
      pattern: /account.*inactive|compte.*inactif/i,
      replacement: 'Votre compte est désactivé. Contactez un administrateur'
    },
    {
      pattern: /network.*error|erreur.*réseau|connection.*failed/i,
      replacement: 'Erreur de connexion. Vérifiez votre connexion internet'
    },
    {
      pattern: /timeout|délai.*dépassé/i,
      replacement: 'La requête a pris trop de temps. Veuillez réessayer'
    }
  ];

  // Chercher un mapping correspondant
  for (const mapping of messageMappings) {
    if (mapping.pattern.test(lowerMessage)) {
      return mapping.replacement;
    }
  }

  // Si aucun mapping trouvé, retourner le message original s'il est en français ou le convertir
  if (isFrenchMessage(message)) {
    return message;
  }

  // Message générique pour les messages techniques non mappés
  return 'Une erreur est survenue. Veuillez réessayer.';
}

/**
 * Vérifie si un message est en français.
 */
function isFrenchMessage(message: string): boolean {
  const frenchIndicators = [
    'mot de passe',
    'utilisateur',
    'email',
    'erreur',
    'réessayer',
    'contactez',
    'vérifiez',
    'données',
    'compte',
    'connexion',
    'authentification'
  ];

  const lowerMessage = message.toLowerCase();
  return frenchIndicators.some(indicator => lowerMessage.includes(indicator));
}

