-- CreateTable
CREATE TABLE "OKRObjetivo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "periodo" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "responsable_id" INTEGER NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'activo',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "OKRKeyResult" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "objetivo_id" INTEGER NOT NULL,
    "descripcion" TEXT NOT NULL,
    "valor_base" REAL NOT NULL DEFAULT 0,
    "valor_target" REAL NOT NULL,
    "valor_actual" REAL NOT NULL DEFAULT 0,
    "tipo" TEXT NOT NULL DEFAULT 'numero',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "OKRKeyResult_objetivo_id_fkey" FOREIGN KEY ("objetivo_id") REFERENCES "OKRObjetivo" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "OKRCheckin" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "keyresult_id" INTEGER NOT NULL,
    "valor" REAL NOT NULL,
    "comentario" TEXT,
    "usuario_id" INTEGER NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "OKRCheckin_keyresult_id_fkey" FOREIGN KEY ("keyresult_id") REFERENCES "OKRKeyResult" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Curso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "descripcion" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'activo',
    "fecha_lanzamiento" DATETIME,
    "brochure_url" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "OKRObjetivo_area_idx" ON "OKRObjetivo"("area");

-- CreateIndex
CREATE INDEX "OKRObjetivo_periodo_idx" ON "OKRObjetivo"("periodo");

-- CreateIndex
CREATE INDEX "OKRKeyResult_objetivo_id_idx" ON "OKRKeyResult"("objetivo_id");

-- CreateIndex
CREATE INDEX "OKRCheckin_keyresult_id_idx" ON "OKRCheckin"("keyresult_id");

-- CreateIndex
CREATE INDEX "Curso_estado_idx" ON "Curso"("estado");

-- CreateIndex
CREATE INDEX "Curso_area_idx" ON "Curso"("area");
