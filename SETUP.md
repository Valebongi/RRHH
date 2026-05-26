# 🚀 LaborAr - Setup & Run Instructions

## ⚙️ Prerequisites
- Node.js 18+ installed
- Docker Desktop running
- PostgreSQL 16 & Redis (via Docker)

## 📋 Quick Start

### 1️⃣ Start Database Services (Docker)

```bash
cd laborar-backend
docker-compose up -d
```

Wait ~30 seconds for services to be ready:
```bash
docker ps
# You should see postgres and redis containers running
```

### 2️⃣ Run Database Migrations

```bash
# Auth Service
cd packages/auth-service && npx prisma migrate deploy && cd ../..

# Users Service  
cd packages/users-service && npx prisma migrate deploy && cd ../..

# Attendance Service
cd packages/attendance-service && npx prisma migrate deploy && cd ../..

# Notifications Service
cd packages/notifications-service && npx prisma migrate deploy && cd ../..
```

### 3️⃣ Start All Services (Terminal 1 - Backend)

```bash
cd laborar-backend
npm run dev
```

This starts:
- API Gateway (port 3000)
- Auth Service (port 3001)
- Users Service (port 3002)
- Attendance Service (port 3003)
- Tasks Service (port 3004)
- Notifications Service (port 3005)
- AI Service (port 3006)
- Analytics Service (port 3007)

### 4️⃣ Start Frontend (Terminal 2)

```bash
cd laborar-frontend
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 🧪 Test Accounts

Use these credentials to test:

| Email | Password | Role |
|-------|----------|------|
| admin@laborar.com | admin123 | admin |
| user@laborar.com | user123 | empleado |

*Note: Create your own accounts via the register page if these don't work*

---

## 🔗 Service URLs

| Service | URL | Health Check |
|---------|-----|---|
| Frontend | http://localhost:5173 | - |
| API Gateway | http://localhost:3000/health | ✅ |
| Auth | http://localhost:3001/health | ✅ |
| Users | http://localhost:3002/health | ✅ |
| Attendance | http://localhost:3003/health | ✅ |
| Notifications | http://localhost:3005/health | ✅ |

---

## 📊 Features to Test

### ✅ Empleados (Employee Management)
- Add, edit, delete employees
- View employee list with pagination
- Filter by status

### ✅ Asistencia (Attendance)
- Clock in/out buttons
- View attendance history
- Calculate working hours

### ✅ Horarios (Schedules)
- Create work schedules
- Filter by department
- View day-wise schedules

### ✅ Real-Time Notifications
- WebSocket auto-connects on login
- Toast messages appear instantly
- Notification bell shows unread count

---

## 🐛 Troubleshooting

### Docker won't start?
```bash
# Check if Docker Desktop is running
docker ps

# If not, start Docker Desktop manually from Windows Start Menu
```

### Database connection error?
```bash
# Check PostgreSQL is running
docker logs laborar-backend-postgres-1

# Reset migrations (CAREFUL!)
npm run prisma:reset
```

### Port already in use?
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

---

## 📝 Environment Variables

All `.env` files are auto-created in:
- `laborar-backend/.env`
- `laborar-backend/packages/*/. env`

Edit these to change ports, database URLs, or JWT secrets.

---

## ✨ Architecture

```
┌─────────────────────┐
│  React + Vite       │ (localhost:5173)
│  (Frontend)         │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  API Gateway        │ (localhost:3000)
│  (Port Routing)     │
└──┬──┬──┬──┬──┬──┬──┘
   │  │  │  │  │  │
   ▼  ▼  ▼  ▼  ▼  ▼
┌──┴────────────────┐
│ Microservices     │
├───────────────────┤
│ Auth (3001)       │
│ Users (3002)      │
│ Attendance (3003) │
│ Tasks (3004)      │
│ Notifications(3005)
│ AI (3006)         │
│ Analytics (3007)  │
└──────────────────┘
   │
   ▼
┌─────────────────────┐
│ PostgreSQL + Redis  │
│ (Docker)            │
└─────────────────────┘
```

---

**Good luck! 🎉**
