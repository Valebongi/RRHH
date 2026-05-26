-- CreateTable
CREATE TABLE "Horario" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "area" TEXT NOT NULL,
    "day_of_week" INTEGER NOT NULL,
    "start_time" TEXT NOT NULL,
    "end_time" TEXT NOT NULL,
    "break_time" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "HorarioEmpleado" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "empleado_id" INTEGER NOT NULL,
    "horario_id" INTEGER NOT NULL,
    "effective_from" DATETIME NOT NULL,
    "effective_to" DATETIME,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Asistencia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "empleado_id" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "entry_time" DATETIME,
    "exit_time" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'presente',
    "notes" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Permiso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "empleado_id" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "start_date" DATETIME NOT NULL,
    "end_date" DATETIME NOT NULL,
    "reason" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pendiente',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Horario_area_idx" ON "Horario"("area");

-- CreateIndex
CREATE UNIQUE INDEX "Horario_area_day_of_week_key" ON "Horario"("area", "day_of_week");

-- CreateIndex
CREATE INDEX "HorarioEmpleado_empleado_id_idx" ON "HorarioEmpleado"("empleado_id");

-- CreateIndex
CREATE INDEX "Asistencia_empleado_id_idx" ON "Asistencia"("empleado_id");

-- CreateIndex
CREATE INDEX "Asistencia_date_idx" ON "Asistencia"("date");

-- CreateIndex
CREATE UNIQUE INDEX "Asistencia_empleado_id_date_key" ON "Asistencia"("empleado_id", "date");

-- CreateIndex
CREATE INDEX "Permiso_empleado_id_idx" ON "Permiso"("empleado_id");

-- CreateIndex
CREATE INDEX "Permiso_status_idx" ON "Permiso"("status");
