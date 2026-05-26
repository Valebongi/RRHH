@echo off
color 0A
cls

echo.
echo  ============================================
echo  🚀 LaborAr - Backend Services Launcher
echo  ============================================
echo.

cd /d "c:\Codigo\IMB\RRHH\laborar-backend"

echo [*] Iniciando servicios con concurrently...
echo.

npx concurrently ^
  --names "API-GW,Auth,Users,Attend,Tasks,Notif,AI,Analytics" ^
  --prefix "[{name}]" ^
  --kill-others-on-exit ^
  "cd packages\api-gateway && npm run dev" ^
  "cd packages\auth-service && npm run dev" ^
  "cd packages\users-service && npm run dev" ^
  "cd packages\attendance-service && npm run dev" ^
  "cd packages\tasks-service && npm run dev" ^
  "cd packages\notifications-service && npm run dev" ^
  "cd packages\ai-service && npm run dev" ^
  "cd packages\analytics-service && npm run dev"

pause
