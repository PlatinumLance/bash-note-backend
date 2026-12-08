/*
  Warnings:

  - You are about to drop the column `type` on the `Note` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "NoteFormat" AS ENUM ('MARKDOWN', 'RICH_TEXT');

-- AlterTable
ALTER TABLE "Note" DROP COLUMN "type",
ADD COLUMN     "format" "NoteFormat" NOT NULL DEFAULT 'MARKDOWN',
ADD COLUMN     "richContent" JSONB;

-- CreateIndex
CREATE INDEX "Note_userId_updatedAt_idx" ON "Note"("userId", "updatedAt" DESC);
