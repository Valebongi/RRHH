#!/bin/sh
set -e

if [ -f "prisma/schema.prisma" ]; then
  echo "🔄 Syncing database schema..."
  npx prisma db push --accept-data-loss
  echo "✅ Database ready"
fi

echo "🚀 Starting $(basename $(pwd))..."
exec npx tsx src/index.ts
