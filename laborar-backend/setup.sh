#!/bin/bash

echo "🚀 Iniciando setup de LaborAr Backend..."

# 1. Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# 2. Copiar .env
echo "⚙️  Configurando variables de entorno..."
if [ ! -f packages/auth-service/.env ]; then
  cp packages/auth-service/.env.example packages/auth-service/.env
  echo "✅ Created packages/auth-service/.env"
fi

if [ ! -f packages/api-gateway/.env ]; then
  cp packages/api-gateway/.env.example packages/api-gateway/.env
  echo "✅ Created packages/api-gateway/.env"
fi

# 3. Levantar Docker
echo "🐳 Levantando Docker Compose (PostgreSQL + Redis)..."
docker-compose up -d

# Esperar a que PostgreSQL esté listo
echo "⏳ Esperando a PostgreSQL..."
sleep 5

# 4. Migrar BD
echo "🗄️  Ejecutando migraciones de Prisma..."
cd packages/auth-service
npx prisma migrate dev --name init || true
npx prisma generate
cd ../..

echo ""
echo "✅ Setup completado!"
echo ""
echo "Para iniciar los servicios, ejecuta:"
echo "  npm run dev"
echo ""
echo "Servicios:"
echo "  API Gateway:           http://localhost:3000"
echo "  Auth Service:          http://localhost:3001"
echo "  Users Service:         http://localhost:3002"
echo "  Attendance Service:    http://localhost:3003"
echo "  Tasks Service:         http://localhost:3004"
echo "  Notifications Service: http://localhost:3005"
echo "  AI Service:            http://localhost:3006"
echo "  Analytics Service:     http://localhost:3007"
