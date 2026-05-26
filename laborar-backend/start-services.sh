#!/bin/bash

echo "🚀 Iniciando LaborAr Backend Services..."

cd packages/api-gateway && npm run dev > ../../../logs/api-gateway.log 2>&1 &
echo "✅ API Gateway iniciado (puerto 3000)"

cd ../auth-service && npm run dev > ../../../logs/auth-service.log 2>&1 &
echo "✅ Auth Service iniciado (puerto 3001)"

cd ../users-service && npm run dev > ../../../logs/users-service.log 2>&1 &
echo "✅ Users Service iniciado (puerto 3002)"

cd ../attendance-service && npm run dev > ../../../logs/attendance-service.log 2>&1 &
echo "✅ Attendance Service iniciado (puerto 3003)"

cd ../tasks-service && npm run dev > ../../../logs/tasks-service.log 2>&1 &
echo "✅ Tasks Service iniciado (puerto 3004)"

cd ../notifications-service && npm run dev > ../../../logs/notifications-service.log 2>&1 &
echo "✅ Notifications Service iniciado (puerto 3005)"

cd ../ai-service && npm run dev > ../../../logs/ai-service.log 2>&1 &
echo "✅ AI Service iniciado (puerto 3006)"

cd ../analytics-service && npm run dev > ../../../logs/analytics-service.log 2>&1 &
echo "✅ Analytics Service iniciado (puerto 3007)"

echo ""
echo "⏳ Esperando 5 segundos a que se inicialicen los servicios..."
sleep 5

echo ""
echo "✨ Todos los servicios están iniciándose!"
echo "📊 Visita: http://localhost:5173"
