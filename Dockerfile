# --- Build stage ---
FROM node:20-alpine AS builder

WORKDIR /app

COPY . .

RUN npm install
RUN npx nx build case-1 --configuration=production

# --- Nginx stage ---
FROM nginx:stable-alpine

COPY ./nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Se usares certificados locais:
# COPY ./nginx/certificates /etc/nginx/certs

# Copy built Vite app (CAMINHO CORRETO)
COPY --from=builder /app/apps/case-1/dist /usr/share/nginx/html

EXPOSE 80
EXPOSE 443

CMD ["nginx", "-g", "daemon off;"]
