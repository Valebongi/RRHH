# ══════════════════════════════════════════════════════════════
# LaborAR Frontend
#
# VITE_API_URL and VITE_NOTIFICATIONS_URL must be passed as
# Railway Build Variables because Vite bakes them at build time.
# ══════════════════════════════════════════════════════════════

# ── Stage 1: Build ──────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Injected by Railway as Build Variables
ARG VITE_API_URL
ARG VITE_NOTIFICATIONS_URL
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_NOTIFICATIONS_URL=$VITE_NOTIFICATIONS_URL

RUN npm run build

# ── Stage 2: Serve with nginx ────────────────────────────────
FROM nginx:1.27-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
