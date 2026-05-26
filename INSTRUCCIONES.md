# 🚀 Cómo Integrar Frontend + Backend

## Paso 1: Levantar la Base de Datos

```bash
cd c:\Codigo\IMB\RRHH\laborar-backend

# Ejecutar Docker (PostgreSQL + Redis)
docker-compose up -d

# Verificar que está corriendo
docker-compose ps
```

**Credenciales BD:**
- Host: `localhost:5432`
- DB: `laborar`
- User: `laborar`
- Pass: `laborar_dev_password`

---

## Paso 2: Setup del Backend

```bash
# En c:\Codigo\IMB\RRHH\laborar-backend

# Windows
setup.bat

# o Mac/Linux
bash setup.sh
```

Esto va a:
1. ✅ Instalar dependencias
2. ✅ Copiar .env files
3. ✅ Esperar PostgreSQL
4. ✅ Ejecutar migraciones Prisma
5. ✅ Generar cliente Prisma

---

## Paso 3: Iniciar Servicios del Backend

```bash
# Terminal 1: Backend (todos los servicios)
cd c:\Codigo\IMB\RRHH\laborar-backend
npm run dev

# Debería ver:
# ✅ Auth Service corriendo en puerto 3001
# ✅ Users Service corriendo en puerto 3002
# ✅ Attendance Service corriendo en puerto 3003
# ... (otros servicios)
# ✅ API Gateway corriendo en puerto 3000
```

**Verificar que funciona:**
```bash
curl http://localhost:3000/health
# Debería responder: {"status":"ok","service":"api-gateway","uptime":...}
```

---

## Paso 4: Iniciar Frontend

```bash
# Terminal 2: Frontend
cd c:\Codigo\IMB\RRHH\laborar-frontend
npm run dev

# Debería ver:
# ✅ VITE v5.4.21 ready in XXX ms
# ➜  Local:   http://localhost:5173/
```

---

## Paso 5: Testear Integración

### Test 1: Health Check
```bash
# Desde terminal o browser
curl http://localhost:3000/health
```

### Test 2: Login en la App
1. Abre http://localhost:5173
2. Click en "Iniciar sesión"
3. Prueba con:
   - Email: `test@example.com`
   - Password: `Test123!`
   
   Ó registrate nuevo usuario primero

### Test 3: API directa
```bash
# Registrar usuario
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test123!",
    "company": "Test Company"
  }'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!"
  }'

# Debería responder con access_token y refresh_token
```

---

## URLs Disponibles

| Servicio | URL | Propósito |
|----------|-----|----------|
| Frontend | http://localhost:5173 | App React |
| API Gateway | http://localhost:3000 | Entry point |
| Auth Service | http://localhost:3001 | Autenticación |
| Users Service | http://localhost:3002 | Empleados |
| Attendance | http://localhost:3003 | Asistencia |
| Tasks | http://localhost:3004 | Tareas |
| Notifications | http://localhost:3005 | Notificaciones |
| AI Service | http://localhost:3006 | Chat IA |
| Analytics | http://localhost:3007 | Reportes |

---

## Troubleshooting

### "Connection refused" en port 3000
→ Backend no está corriendo. Ejecuta `npm run dev` en laborar-backend

### "Cannot POST /auth/login"
→ Auth Service no está corriendo. Verifica que `npm run dev` esté activo

### "ECONNREFUSED localhost:5432"
→ PostgreSQL no está corriendo. Ejecuta `docker-compose up -d`

### "Token inválido"
→ La contraseña es incorrecta o el usuario no existe. Registrate nuevamente

### Frontend no hace peticiones al backend
→ Verifica que `.env` tenga `VITE_API_URL=http://localhost:3000`

---

## Estructura de Carpetas

```
c:\Codigo\IMB\RRHH\
├── laborar-frontend/          ← React + Vite (puerto 5173)
│   ├── .env                   ← Apunta a API Gateway
│   └── vite.config.ts         ← Proxy configurado
│
└── laborar-backend/           ← Microservicios
    ├── packages/
    │   ├── api-gateway/       ← Puerto 3000 (entry point)
    │   ├── auth-service/      ← Puerto 3001
    │   ├── users-service/     ← Puerto 3002
    │   └── ...
    ├── docker-compose.yml     ← PostgreSQL + Redis
    └── setup.bat / setup.sh   ← Script de setup
```

---

## Flujo de una Request

1. **Frontend** hace request a `http://localhost:5173/auth/login`
2. **Vite proxy** redirige a `http://localhost:3000/auth/login`
3. **API Gateway** recibe y proxea a `http://localhost:3001/auth/login`
4. **Auth Service** procesa y devuelve JWT token
5. **Frontend** recibe token, lo guarda en Zustand store
6. **Requests posteriores** incluyen token en header `Authorization: Bearer {token}`

---

## Env Variables Importantes

**Frontend** (`.env`):
```
VITE_API_URL=http://localhost:3000
```

**Auth Service** (`.env`):
```
DATABASE_URL=postgresql://laborar:laborar_dev_password@localhost:5432/laborar
JWT_SECRET=dev_secret_CHANGE_IN_PRODUCTION
JWT_REFRESH_SECRET=dev_refresh_secret_CHANGE_IN_PRODUCTION
```

**API Gateway** (`.env`):
```
AUTH_SERVICE_URL=http://localhost:3001
USERS_SERVICE_URL=http://localhost:3002
... (todos los servicios)
```

---

## Próximos Pasos

✅ Ya tenés:
- Frontend React + Vite funcionando
- Backend con 8 microservicios
- Auth Service con JWT completo
- API Gateway con routing

🔥 Ahora podés:
1. **Login/Register** en la app
2. **Extender servicios** (Employees, Tasks, etc.)
3. **Agregar más endpoints** según necesidad
4. **Implementar tests**
5. **Deploy a producción**

¡Que disfrutes! 🚀
