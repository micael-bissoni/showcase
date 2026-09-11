# --- Build stage ---
FROM node:22-alpine AS builder

WORKDIR /app

COPY . .
RUN npm ci
RUN npx nx build case-1 --prod

# --- Nginx stage ---
FROM nginx:stable-alpine

# Copy Nginx config
COPY ./nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY ./nginx/certificates /etc/nginx/certs

# Copy built Nx app
COPY --from=builder /app/dist/apps/case-1 /usr/share/nginx/html

EXPOSE 80
EXPOSE 443

CMD ["nginx", "-g", "daemon off;"]
