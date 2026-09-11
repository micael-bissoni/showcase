# --- Build stage ---
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar apenas ficheiros essenciais primeiro (cache)
COPY package.json package-lock.json ./
COPY nx.json workspace.json tsconfig.base.json ./

# Instalar dependências
RUN npm install

# Copiar o resto do monorepo
COPY . .

# Build Nx
RUN npx nx build case-1 --configuration=production

# --- Nginx stage ---
FROM nginx:stable-alpine

COPY ./nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Se usares certificados locais:
# COPY ./nginx/certificates /etc/nginx/certs

# Copiar build Nx
COPY --from=builder /app/dist/apps/case-1 /usr/share/nginx/html

EXPOSE 80
EXPOSE 443

CMD ["nginx", "-g", "daemon off;"]
