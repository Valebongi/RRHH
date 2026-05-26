# 🎯 LaborAr - QUICK START (Local SQLite)

## ✅ Ya Completado:
- ✨ Dependencias instaladas (frontend + backend)
- 📦 Base de datos SQLite creada y migrada
- 🗂️ Todos los archivos `.env` configurados
- 🎨 Interfaces React implementadas (Empleados, Asistencia, Horarios)
- 🔌 WebSockets integrados para notificaciones en tiempo real

## 🚀 INICIA AHORA (en 2 pasos):

### Terminal 1: Backend (todos los servicios en paralelo)
```bash
cd c:\Codigo\IMB\RRHH\laborar-backend

# Ejecuta TODOS los servicios a la vez:
npx concurrently \
  "cd packages/api-gateway && npm run dev" \
  "cd packages/auth-service && npm run dev" \
  "cd packages/users-service && npm run dev" \
  "cd packages/attendance-service && npm run dev" \
  "cd packages/tasks-service && npm run dev" \
  "cd packages/notifications-service && npm run dev" \
  "cd packages/ai-service && npm run dev" \
  "cd packages/analytics-service && npm run dev"
```

**Espera a ver que todos digan "corriendo en puerto X"**

### Terminal 2: Frontend
```bash
cd c:\Codigo\IMB\RRHH\laborar-frontend
npm run dev
```

---

## 📱 Accede a la App:

🌐 **http://localhost:5173**

### Test Credentials (Crea una nueva cuenta o usa):
- Email: `admin@laborar.com`
- Password: `admin123`

---

## ✨ Qué Puedes Hacer:

### 👥 **Empleados** (`/empleados`)
- ➕ Agregar empleados
- ✏️ Editar información
- 🗑️ Eliminar empleados
- 📄 Paginar lista

### ⏰ **Asistencia** (`/asistencia`)
- 🔴 Botón "Registrar Entrada" (clock in)
- 🟢 Botón "Registrar Salida" (clock out)
- 📊 Ver historial con duración
- 📅 Filtrar por fechas

### 📅 **Horarios** (`/horarios`)
- 🏢 Crear horarios por área
- 📆 Asignar a días de semana
- ⏱️ Configurar descansos
- 🔍 Filtrar por departamento

### 🔔 **Notificaciones Tiempo Real**
- 📬 Conéctate = recibe notificaciones automáticamente
- 🔊 Toast messages aparecen al instante
- 🔴 Badge en la campana muestra no leídas

---

## 🛑 Para Detener Todo:

**Terminal 1 & 2**: Presiona `Ctrl + C`

---

## 📊 Architecture:

```
┌──────────────────┐
│  React + Vite    │  http://localhost:5173
│  (Frontend)      │
└────────┬─────────┘
         │
         ▼
┌──────────────────────┐
│  API Gateway         │  http://localhost:3000/health
│  (Enrutador)         │
└┬──┬──┬──┬──┬────────┘
 │  │  │  │  │
 ▼  ▼  ▼  ▼  ▼
┌─────────────────────────────┐
│ 7 Microservicios SQLite     │
├─────────────────────────────┤
│ Auth (3001)     - Usuarios  │
│ Users (3002)    - Empleados │
│ Attendance (3003) - Asist   │
│ Tasks (3004)    - Tareas    │
│ Notifications (3005) - WS   │
│ AI (3006)       - Chat      │
│ Analytics (3007) - Reportes│
└─────────────────────────────┘
   │
   ▼
┌──────────────────┐
│  SQLite DB       │
│  (/dev.db)       │
└──────────────────┘
```

---

## 🎉 ¡Listo! 

**Ejecuta las 2 terminales y accede a http://localhost:5173**

¿Tienes preguntas? ¡Cuéntame! 🚀
