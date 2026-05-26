-- CreateTable
CREATE TABLE "Reporte" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "parametros" TEXT NOT NULL,
    "datos" TEXT NOT NULL,
    "generado_por" INTEGER NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "Reporte_tipo_idx" ON "Reporte"("tipo");

-- CreateIndex
CREATE INDEX "Reporte_generado_por_idx" ON "Reporte"("generado_por");
