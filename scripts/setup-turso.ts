// Script to set up Turso database schema directly using @libsql/client
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  console.error("Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN");
  process.exit(1);
}

const client = createClient({ url, authToken });

const statements = [
  // Drop existing tables (in reverse order of dependencies)
  `DROP TABLE IF EXISTS "ai_cache"`,
  `DROP TABLE IF EXISTS "teacher_notes"`,
  `DROP TABLE IF EXISTS "lab_sessions"`,
  `DROP TABLE IF EXISTS "study_plans"`,
  `DROP TABLE IF EXISTS "weak_topics"`,
  `DROP TABLE IF EXISTS "student_profiles"`,
  `DROP TABLE IF EXISTS "quiz_attempts"`,
  `DROP TABLE IF EXISTS "quiz_questions"`,
  `DROP TABLE IF EXISTS "quizzes"`,
  `DROP TABLE IF EXISTS "topics"`,
  `DROP TABLE IF EXISTS "subjects"`,
  `DROP TABLE IF EXISTS "users"`,

  // Create Tables
  `CREATE TABLE "users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'STUDENT',
    "avatarUrl" TEXT,
    "preferredLang" TEXT NOT NULL DEFAULT 'en',
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "deletedAt" TEXT,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL
  )`,

  `CREATE TABLE "subjects" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "iconUrl" TEXT,
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "deletedAt" TEXT,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL
  )`,

  `CREATE TABLE "topics" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'BEGINNER',
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "deletedAt" TEXT,
    "subjectId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("subjectId") REFERENCES "subjects" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE "quizzes" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'BEGINNER',
    "timeLimit" INTEGER,
    "isPublished" INTEGER NOT NULL DEFAULT 0,
    "deletedAt" TEXT,
    "subjectId" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("subjectId") REFERENCES "subjects" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY ("creatorId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
  )`,

  `CREATE TABLE "quiz_questions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionText" TEXT NOT NULL,
    "questionType" TEXT NOT NULL DEFAULT 'MCQ',
    "options" TEXT,
    "correctAnswer" TEXT NOT NULL,
    "explanation" TEXT,
    "points" INTEGER NOT NULL DEFAULT 1,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "quizId" TEXT NOT NULL,
    "topicId" TEXT,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("quizId") REFERENCES "quizzes" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY ("topicId") REFERENCES "topics" ("id") ON DELETE SET NULL ON UPDATE CASCADE
  )`,

  `CREATE TABLE "quiz_attempts" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "score" REAL NOT NULL,
    "maxScore" REAL NOT NULL,
    "percentage" REAL NOT NULL,
    "answers" TEXT NOT NULL,
    "timeTaken" INTEGER,
    "completedAt" TEXT,
    "userId" TEXT NOT NULL,
    "quizId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY ("quizId") REFERENCES "quizzes" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE "student_profiles" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "learningStyle" TEXT,
    "currentDifficulty" TEXT NOT NULL DEFAULT 'BEGINNER',
    "totalQuizzesTaken" INTEGER NOT NULL DEFAULT 0,
    "averageScore" REAL NOT NULL DEFAULT 0,
    "streakDays" INTEGER NOT NULL DEFAULT 0,
    "lastActiveAt" TEXT,
    "accessibilityPrefs" TEXT,
    "careerInterests" TEXT,
    "userId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE "weak_topics" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "proficiencyScore" REAL NOT NULL DEFAULT 0,
    "attemptCount" INTEGER NOT NULL DEFAULT 0,
    "profileId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("profileId") REFERENCES "student_profiles" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY ("topicId") REFERENCES "topics" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
  )`,

  `CREATE TABLE "study_plans" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "goals" TEXT NOT NULL,
    "schedule" TEXT NOT NULL,
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "completedAt" TEXT,
    "userId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE "lab_sessions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "experimentTitle" TEXT NOT NULL,
    "experimentData" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NOT_STARTED',
    "score" REAL,
    "feedback" TEXT,
    "duration" INTEGER,
    "userId" TEXT NOT NULL,
    "topicId" TEXT,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY ("topicId") REFERENCES "topics" ("id") ON DELETE SET NULL ON UPDATE CASCADE
  )`,

  `CREATE TABLE "teacher_notes" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "isPublic" INTEGER NOT NULL DEFAULT 0,
    "deletedAt" TEXT,
    "teacherId" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TEXT NOT NULL,
    FOREIGN KEY ("teacherId") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE "ai_cache" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cacheKey" TEXT NOT NULL,
    "response" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "expiresAt" TEXT NOT NULL,
    "createdAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  // Create Indexes
  `CREATE UNIQUE INDEX "users_email_key" ON "users"("email")`,
  `CREATE INDEX "users_role_idx" ON "users"("role")`,
  `CREATE UNIQUE INDEX "subjects_name_key" ON "subjects"("name")`,
  `CREATE INDEX "topics_subjectId_idx" ON "topics"("subjectId")`,
  `CREATE UNIQUE INDEX "topics_subjectId_name_key" ON "topics"("subjectId", "name")`,
  `CREATE INDEX "quizzes_subjectId_idx" ON "quizzes"("subjectId")`,
  `CREATE INDEX "quizzes_creatorId_idx" ON "quizzes"("creatorId")`,
  `CREATE INDEX "quiz_questions_quizId_idx" ON "quiz_questions"("quizId")`,
  `CREATE INDEX "quiz_questions_topicId_idx" ON "quiz_questions"("topicId")`,
  `CREATE INDEX "quiz_attempts_userId_idx" ON "quiz_attempts"("userId")`,
  `CREATE INDEX "quiz_attempts_quizId_idx" ON "quiz_attempts"("quizId")`,
  `CREATE INDEX "quiz_attempts_userId_quizId_idx" ON "quiz_attempts"("userId", "quizId")`,
  `CREATE UNIQUE INDEX "student_profiles_userId_key" ON "student_profiles"("userId")`,
  `CREATE INDEX "weak_topics_profileId_idx" ON "weak_topics"("profileId")`,
  `CREATE UNIQUE INDEX "weak_topics_profileId_topicId_key" ON "weak_topics"("profileId", "topicId")`,
  `CREATE INDEX "study_plans_userId_idx" ON "study_plans"("userId")`,
  `CREATE INDEX "lab_sessions_userId_idx" ON "lab_sessions"("userId")`,
  `CREATE INDEX "lab_sessions_topicId_idx" ON "lab_sessions"("topicId")`,
  `CREATE INDEX "teacher_notes_teacherId_idx" ON "teacher_notes"("teacherId")`,
  `CREATE UNIQUE INDEX "ai_cache_cacheKey_key" ON "ai_cache"("cacheKey")`,
  `CREATE INDEX "ai_cache_cacheKey_idx" ON "ai_cache"("cacheKey")`,
  `CREATE INDEX "ai_cache_expiresAt_idx" ON "ai_cache"("expiresAt")`,
];

async function main() {
  console.log("🚀 Setting up Turso database...\n");
  console.log(`Database: ${url}\n`);

  for (const sql of statements) {
    try {
      await client.execute(sql);
      const preview = sql.substring(0, 60).replace(/\n/g, " ");
      console.log(`✓ ${preview}...`);
    } catch (error: any) {
      console.error(`✗ Failed: ${sql.substring(0, 50)}...`);
      console.error(`  Error: ${error.message}\n`);
    }
  }

  console.log("\n✅ Database schema setup complete!");
  client.close();
}

main().catch(console.error);
