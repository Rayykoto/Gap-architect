-- CreateTable
CREATE TABLE "Analysis" (
    "id" TEXT NOT NULL,
    "contentHash" TEXT NOT NULL,
    "resumeText" TEXT NOT NULL,
    "jdText" TEXT NOT NULL,
    "missingSkills" JSONB NOT NULL,
    "steps" JSONB NOT NULL,
    "interviewQuestions" JSONB NOT NULL,
    "roadmapMarkdown" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Analysis_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Analysis_contentHash_key" ON "Analysis"("contentHash");
