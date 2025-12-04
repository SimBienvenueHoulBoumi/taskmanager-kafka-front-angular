# Stage 1: Build Angular Application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build Tailwind CSS
RUN npm run build:tailwind

# Build Angular application for production
RUN npm run build

# Debug: Verify build output structure
RUN ls -la /app/dist/taskmanager-angular/ && \
    ls -la /app/dist/taskmanager-angular/browser/ || echo "Browser directory not found"

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Install wget for healthcheck
RUN apk add --no-cache wget

# Copy built application from builder stage (browser directory contains the static files)
COPY --from=builder /app/dist/taskmanager-angular/browser /usr/share/nginx/html

# Angular avec SSR génère index.csr.html, on le copie vers index.html pour nginx
RUN if [ -f /usr/share/nginx/html/index.csr.html ]; then \
      cp /usr/share/nginx/html/index.csr.html /usr/share/nginx/html/index.html; \
    fi

# Remove default nginx configuration
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Verify files are copied correctly
RUN ls -la /usr/share/nginx/html/ && \
    test -f /usr/share/nginx/html/index.html || (echo "ERROR: index.html not found!" && exit 1)

# Copy docker entrypoint script
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Expose port 80
EXPOSE 80

# Start nginx with entrypoint script
ENTRYPOINT ["/docker-entrypoint.sh"]

