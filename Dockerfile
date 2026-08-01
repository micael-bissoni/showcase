# --- Build stage ---
FROM node:22-alpine AS builder

WORKDIR /app

COPY . .

RUN npm ci
RUN npx nx build case-1 --prod

# --- Nginx stage ---
FROM nginx:stable-alpine

COPY ./nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY ./nginx/certificates /etc/nginx/certs

# Copy built React app
COPY --from=builder /app/apps/case-1/dist /usr/share/nginx/html

EXPOSE 443
