@echo off
echo 🚀 Iniciando setup de LaborAr Backend...

REM 1. Instalar dependencias
echo 📦 Instalando dependencias...
call npm install

REM 2. Copiar .env
echo ⚙️  Configurando variables de entorno...
if not exist "packages\auth-service\.env" (
  copy packages\auth-service\.env.example packages\auth-service\.env
  echo ✅ Created packages\auth-service\.env
)

if not exist "packages\api-gateway\.env" (
  copy packages\api-gateway\.env.example packages\api-gateway\.env
  echo ✅ Created packages\api-gateway\.env
)

REM 3. Levantar Docker
echo 🐳 Levantando Docker Compose...
docker-compose up -d

echo.
echo ⏳ Esperando a PostgreSQL (10 segundos)...
timeout /t 10 /nobreak

REM 4. Prisma setup
echo 🗄️  Ejecutando migraciones de Prisma...
cd packages\auth-service
call npx prisma migrate dev --name init
call npx prisma generate
cd ..\..

echo.
echo ✅ Setup completado!
echo.
echo Para iniciar los servicios, ejecuta:
echo   npm run dev
