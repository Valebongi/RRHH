# ══════════════════════════════════════════════════════════════
# LaborAR Backend — Multi-service Dockerfile
#
# Build arg SERVICE_NAME controls which microservice is built.
# Railway sets this per-service via Build Variables.
#
# Usage:
#   docker build --build-arg SERVICE_NAME=auth-service .
# ══════════════════════════════════════════════════════════════

FROM node:20-slim

# Prisma requires OpenSSL
RUN apt-get update -y \
    && apt-get install -y openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# ── 1. Install dependencies (cached layer) ──────────────────
# Copy all workspace package.json files so npm ci can resolve the workspace
COPY package.json package-lock.json ./
COPY packages/shared/package.json                  ./packages/shared/
COPY packages/api-gateway/package.json             ./packages/api-gateway/
COPY packages/auth-service/package.json            ./packages/auth-service/
COPY packages/users-service/package.json           ./packages/users-service/
COPY packages/attendance-service/package.json      ./packages/attendance-service/
COPY packages/tasks-service/package.json           ./packages/tasks-service/
COPY packages/notifications-service/package.json   ./packages/notifications-service/
COPY packages/ai-service/package.json              ./packages/ai-service/
COPY packages/analytics-service/package.json       ./packages/analytics-service/

RUN npm ci

# ── 2. Copy source for the target service only ──────────────
ARG SERVICE_NAME=api-gateway

COPY packages/shared                ./packages/shared
COPY packages/${SERVICE_NAME}       ./packages/${SERVICE_NAME}

# ── 3. Generate platform-native Prisma client ───────────────
# This overwrites any Windows binary committed to git with the
# correct Linux binary for the Railway runtime.
RUN test -f packages/${SERVICE_NAME}/prisma/schema.prisma \
    && cd packages/${SERVICE_NAME} && npx prisma generate \
    || true

# ── 4. Runtime ──────────────────────────────────────────────
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENV NODE_ENV=production

WORKDIR /app/packages/${SERVICE_NAME}

ENTRYPOINT ["/entrypoint.sh"]
