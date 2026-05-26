-- CreateTable
CREATE TABLE "Flujo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "tipo" TEXT NOT NULL DEFAULT 'personalizado',
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "FlujoPaso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "flujo_id" INTEGER NOT NULL,
    "orden" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "responsable_rol" TEXT NOT NULL DEFAULT 'rrhh',
    CONSTRAINT "FlujoPaso_flujo_id_fkey" FOREIGN KEY ("flujo_id") REFERENCES "Flujo" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FlujoInstancia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "flujo_id" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "empleado_id" INTEGER,
    "estado" TEXT NOT NULL DEFAULT 'activo',
    "creado_por" INTEGER NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "FlujoInstancia_flujo_id_fkey" FOREIGN KEY ("flujo_id") REFERENCES "Flujo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FlujoInstanciaPaso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "instancia_id" INTEGER NOT NULL,
    "orden" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'pendiente',
    "completado_por" INTEGER,
    "completado_at" DATETIME,
    "notas" TEXT,
    CONSTRAINT "FlujoInstanciaPaso_instancia_id_fkey" FOREIGN KEY ("instancia_id") REFERENCES "FlujoInstancia" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Flujo_tipo_idx" ON "Flujo"("tipo");

-- CreateIndex
CREATE INDEX "Flujo_activo_idx" ON "Flujo"("activo");

-- CreateIndex
CREATE INDEX "FlujoPaso_flujo_id_idx" ON "FlujoPaso"("flujo_id");

-- CreateIndex
CREATE INDEX "FlujoInstancia_flujo_id_idx" ON "FlujoInstancia"("flujo_id");

-- CreateIndex
CREATE INDEX "FlujoInstancia_empleado_id_idx" ON "FlujoInstancia"("empleado_id");

-- CreateIndex
CREATE INDEX "FlujoInstancia_estado_idx" ON "FlujoInstancia"("estado");

-- CreateIndex
CREATE INDEX "FlujoInstanciaPaso_instancia_id_idx" ON "FlujoInstanciaPaso"("instancia_id");
