# LaborAr Backend - Microservicios

Arquitectura de microservicios para el sistema de RRHH.

## Servicios

- **api-gateway** (puerto 3000) - Entry point y routing
- **auth-service** (puerto 3001) - Autenticación y JWT
- **users-service** (puerto 3002) - Gestión de empleados
- **attendance-service** (puerto 3003) - Asistencia y horarios
- **tasks-service** (puerto 3004) - Tareas y flujos
- **notifications-service** (puerto 3005) - Notificaciones y emails
- **ai-service** (puerto 3006) - Chat IA
- **analytics-service** (puerto 3007) - Reportes

## Requerimientos

- Node.js 18+
- Docker y Docker Compose

## Setup

### 1. Instalar dependencias
```bash
npm install
```

### 2. Levantar base de datos
```bash
docker-compose up -d
```

### 3. Setup de base de datos
```bash
npm run setup:db
```

### 4. Dev mode (todos los servicios)
```bash
npm run dev
```

### 5. Build
```bash
npm run build
```

## Variables de entorno

Ver `.env.example` en cada servicio.

## Estructura de directorios

```
packages/
├── shared/           # Tipos, utilidades, middleware compartido
├── auth-service/     # Autenticación
├── users-service/    # Empleados y usuarios
├── attendance-service/ # Asistencia
├── tasks-service/    # Tareas
├── notifications-service/ # Notificaciones
├── ai-service/       # Chat IA
├── analytics-service/ # Analytics
└── api-gateway/      # Gateway
```

## Desarrollo

Cada servicio es independiente y tiene su propio:
- `package.json`
- `.env.example`
- Base de datos (schema en Prisma)
- Routes, Controllers, Services

Usa `npm run dev --workspace=auth-service` para desarrollar un servicio específico.
