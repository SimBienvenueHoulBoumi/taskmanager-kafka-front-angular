#!/bin/sh

# Récupérer les variables d'environnement (avec valeurs par défaut)
# API_URL: URL de l'API Gateway (accessible depuis le navigateur)
API_URL="${API_URL:-http://localhost:8080}"

# Créer le fichier de configuration runtime avec toutes les variables d'environnement
cat > /usr/share/nginx/html/env-config.js <<EOF
window.__ENV__ = window.__ENV__ || {};
window.__ENV__.API_URL = '${API_URL}';
EOF

echo "[Docker Entrypoint] Environment configuration:"
echo "  API_URL: ${API_URL}"
echo "[Docker Entrypoint] env-config.js created successfully"

# Démarrer nginx
exec nginx -g "daemon off;"

