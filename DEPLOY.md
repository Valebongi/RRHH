# LaborAR — Guía de Despliegue en Railway

## Arquitectura en Railway

```
┌─────────────────────────────────────────────────────────┐
│  RAILWAY PROJECT: laborar-erp                           │
│                                                         │
│  SERVICIOS                          PUERTOS             │
│  ─────────────────────────────────  ──────              │
│  frontend          (nginx)          80 → público        │
│  api-gateway       (proxy)          3000 → público      │
│  auth-service                       3001 → interno      │
│  users-service                      3002 → interno      │
│  attendance-service                 3003 → interno      │
│  tasks-service                      3004 → interno      │
│  notifications-service  (socket.io) 3005 → público*     │
│  analytics-service                  3007 → interno      │
│                                                         │
│  BASE DE DATOS                                          │
│  PostgreSQL (addon Railway) — compartida por todos      │
└─────────────────────────────────────────────────────────┘

* notifications-service necesita URL pública para WebSocket desde el browser
```

---

## 1. Requisitos Previos

```bash
npm install -g @railway/cli
railway login          # abre el browser para autenticar
```

---

## 2. Crear el Proyecto

```bash
cd c:\Codigo\IMB\RRHH

# Crear nuevo proyecto en Railway
railway init --name laborar-erp

# Agregar PostgreSQL (addon compartido por todos los servicios)
railway add --plugin postgresql
```

Railway te dará una `DATABASE_URL` en el formato:
```
postgresql://postgres:PASSWORD@HOST:PORT/railway
```

Copiá esa URL — la vas a usar en todos los servicios.

---

## 3. Crear y Configurar Cada Servicio

Para cada servicio ejecutás este patrón:

```bash
railway service create --name [nombre-servicio]
```

### 3.1 api-gateway

```bash
railway service create --name api-gateway
railway service link api-gateway

# Variables de entorno
railway variables set \
  PORT=3000 \
  NODE_ENV=production \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app \
  AUTH_SERVICE_URL=http://auth-service.railway.internal:3001 \
  USERS_SERVICE_URL=http://users-service.railway.internal:3002 \
  ATTENDANCE_SERVICE_URL=http://attendance-service.railway.internal:3003 \
  TASKS_SERVICE_URL=http://tasks-service.railway.internal:3004 \
  NOTIFICATIONS_SERVICE_URL=http://notifications-service.railway.internal:3005 \
  AI_SERVICE_URL=http://ai-service.railway.internal:3006 \
  ANALYTICS_SERVICE_URL=http://analytics-service.railway.internal:3007

# Build variable (selecciona qué servicio construir)
# Configurar en Railway Dashboard > api-gateway > Settings > Build > Build Variables:
#   SERVICE_NAME = api-gateway

# Exponer con dominio público
railway domain add --service api-gateway
```

### 3.2 auth-service

```bash
railway service create --name auth-service
railway service link auth-service

railway variables set \
  PORT=3001 \
  NODE_ENV=production \
  DATABASE_URL="postgresql://postgres:PASSWORD@HOST:PORT/railway" \
  JWT_SECRET="CAMBIAR_POR_STRING_ALEATORIO_64_CHARS" \
  JWT_REFRESH_SECRET="CAMBIAR_POR_STRING_ALEATORIO_64_CHARS_DIFERENTE" \
  JWT_EXPIRES_IN=15m \
  JWT_REFRESH_EXPIRES_IN=7d \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app

# Build Variable: SERVICE_NAME = auth-service
```

### 3.3 users-service

```bash
railway service create --name users-service
railway service link users-service

railway variables set \
  PORT=3002 \
  NODE_ENV=production \
  DATABASE_URL="postgresql://postgres:PASSWORD@HOST:PORT/railway" \
  JWT_SECRET="MISMO_JWT_SECRET_QUE_AUTH" \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app

# Build Variable: SERVICE_NAME = users-service
```

### 3.4 attendance-service

```bash
railway service create --name attendance-service
railway service link attendance-service

railway variables set \
  PORT=3003 \
  NODE_ENV=production \
  DATABASE_URL="postgresql://postgres:PASSWORD@HOST:PORT/railway" \
  JWT_SECRET="MISMO_JWT_SECRET_QUE_AUTH" \
  NOTIFICATIONS_SERVICE_URL=http://notifications-service.railway.internal:3005 \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app

# Build Variable: SERVICE_NAME = attendance-service
```

### 3.5 tasks-service

```bash
railway service create --name tasks-service
railway service link tasks-service

railway variables set \
  PORT=3004 \
  NODE_ENV=production \
  DATABASE_URL="postgresql://postgres:PASSWORD@HOST:PORT/railway" \
  JWT_SECRET="MISMO_JWT_SECRET_QUE_AUTH" \
  NOTIFICATIONS_SERVICE_URL=http://notifications-service.railway.internal:3005 \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app

# Build Variable: SERVICE_NAME = tasks-service
```

### 3.6 notifications-service

```bash
railway service create --name notifications-service
railway service link notifications-service

railway variables set \
  PORT=3005 \
  NODE_ENV=production \
  DATABASE_URL="postgresql://postgres:PASSWORD@HOST:PORT/railway" \
  JWT_SECRET="MISMO_JWT_SECRET_QUE_AUTH" \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app

# IMPORTANTE: notifications necesita URL pública para WebSocket
railway domain add --service notifications-service

# Build Variable: SERVICE_NAME = notifications-service
```

### 3.7 analytics-service

```bash
railway service create --name analytics-service
railway service link analytics-service

railway variables set \
  PORT=3007 \
  NODE_ENV=production \
  DATABASE_URL="postgresql://postgres:PASSWORD@HOST:PORT/railway" \
  JWT_SECRET="MISMO_JWT_SECRET_QUE_AUTH" \
  USERS_SERVICE_URL=http://users-service.railway.internal:3002 \
  ATTENDANCE_SERVICE_URL=http://attendance-service.railway.internal:3003 \
  TASKS_SERVICE_URL=http://tasks-service.railway.internal:3004 \
  CORS_ORIGIN=https://FRONTEND_URL.railway.app

# Build Variable: SERVICE_NAME = analytics-service
```

### 3.8 frontend

```bash
railway service create --name frontend
railway service link frontend

# El frontend usa VITE_API_URL y VITE_NOTIFICATIONS_URL como BUILD variables
# (Vite las bake en el bundle en tiempo de build)
# Configurar en Railway Dashboard > frontend > Settings > Build > Build Variables:
#   VITE_API_URL = https://api-gateway-HASH.railway.app
#   VITE_NOTIFICATIONS_URL = https://notifications-service-HASH.railway.app

railway domain add --service frontend
```

---

## 4. Configurar Build Variables en Dashboard

Para cada servicio backend, ir a:
**Railway Dashboard → [servicio] → Settings → Build → Build Variables**

Agregar:
| Servicio | Variable | Valor |
|---|---|---|
| api-gateway | SERVICE_NAME | api-gateway |
| auth-service | SERVICE_NAME | auth-service |
| users-service | SERVICE_NAME | users-service |
| attendance-service | SERVICE_NAME | attendance-service |
| tasks-service | SERVICE_NAME | tasks-service |
| notifications-service | SERVICE_NAME | notifications-service |
| analytics-service | SERVICE_NAME | analytics-service |

Y para el frontend:
| Servicio | Variable | Valor |
|---|---|---|
| frontend | VITE_API_URL | https://api-gateway-[hash].railway.app |
| frontend | VITE_NOTIFICATIONS_URL | https://notifications-service-[hash].railway.app |

---

## 5. Configurar Auto-Deploy desde GitHub

En Railway Dashboard, para cada servicio:
1. **Settings → Source → Connect Repo**
2. Seleccionar `Valebongi/RRHH`
3. **Root Directory**:
   - Servicios backend: `laborar-backend`
   - Frontend: `laborar-frontend`
4. **Branch**: `master`
5. ✅ Auto-deploy on push

A partir de ahí, cada `git push origin master` dispara un redeploy automático.

---

## 6. Deploy Inicial

```bash
# Hacer deploy de todos los servicios
railway up --service api-gateway
railway up --service auth-service
railway up --service users-service
railway up --service attendance-service
railway up --service tasks-service
railway up --service notifications-service
railway up --service analytics-service
railway up --service frontend
```

O simplemente hacer push al repo después de configurar el auto-deploy:
```bash
git add .
git commit -m "deploy: railway configuration"
git push origin master
```

---

## 7. Verificar Despliegue

```bash
# Ver logs de un servicio
railway logs --service api-gateway

# Ver estado de todos los servicios
railway status

# Abrir en browser
railway open
```

URLs a verificar después del deploy:
- `https://api-gateway-HASH.railway.app/health` → `{"status":"ok","service":"api-gateway"}`
- `https://api-gateway-HASH.railway.app/services` → lista de servicios internos
- `https://frontend-HASH.railway.app` → app completa

---

## 8. Generar JWT_SECRET seguro

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Correr dos veces para tener `JWT_SECRET` y `JWT_REFRESH_SECRET` distintos.

---

## Notas Técnicas

- **PostgreSQL**: Compartida por todos los servicios. Las tablas no tienen conflictos de nombres entre servicios.
- **`prisma db push`**: Se ejecuta en cada startup del contenedor para sincronizar el schema. En producción con datos críticos, migrar a `prisma migrate deploy`.
- **Socket.io**: `notifications-service` necesita URL pública porque el browser se conecta directamente (no pasa por el gateway).
- **Build Variables vs Env Variables**: `SERVICE_NAME`, `VITE_API_URL` y `VITE_NOTIFICATIONS_URL` van en Build Variables (disponibles en tiempo de build, no runtime).
