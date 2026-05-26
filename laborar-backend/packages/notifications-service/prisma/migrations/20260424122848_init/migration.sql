-- CreateTable
CREATE TABLE "Notificacion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "data" TEXT,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "read_at" DATETIME,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Notificacion_user_id_idx" ON "Notificacion"("user_id");

-- CreateIndex
CREATE INDEX "Notificacion_read_idx" ON "Notificacion"("read");

-- CreateIndex
CREATE INDEX "Notificacion_created_at_idx" ON "Notificacion"("created_at");
