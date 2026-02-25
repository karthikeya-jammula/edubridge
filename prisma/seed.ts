// ============================================
// EduBridge AI – Database Seed Script
// Run: npx tsx prisma/seed.ts
// ============================================

import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { hashSync } from "bcryptjs";

const url = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || "file:./dev.db";
const authToken = process.env.TURSO_AUTH_TOKEN;

const config: { url: string; authToken?: string } = { url };
if (authToken) config.authToken = authToken;

const adapter = new PrismaLibSql(config);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding EduBridge database...\n");

  // ─── Create Demo Users ────────────────────────────
  const passwordHash = hashSync("Password123!", 10);

  const student = await prisma.user.upsert({
    where: { email: "student@edubridge.ai" },
    update: {},
    create: {
      email: "student@edubridge.ai",
      name: "Demo Student",
      passwordHash,
      role: "STUDENT",
      studentProfile: { create: { averageScore: 72, totalQuizzesTaken: 5, streakDays: 3, currentDifficulty: "INTERMEDIATE" } },
    },
  });
  console.log("✅ Student:", student.email);

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@edubridge.ai" },
    update: {},
    create: {
      email: "teacher@edubridge.ai",
      name: "Demo Teacher",
      passwordHash,
      role: "TEACHER",
    },
  });
  console.log("✅ Teacher:", teacher.email);

  const admin = await prisma.user.upsert({
    where: { email: "admin@edubridge.ai" },
    update: {},
    create: {
      email: "admin@edubridge.ai",
      name: "Demo Admin",
      passwordHash,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin:", admin.email);

  // ─── Create Subjects ──────────────────────────────
  const physics = await prisma.subject.upsert({
    where: { name: "Physics" },
    update: {},
    create: { name: "Physics", description: "Study of matter, energy, and fundamental forces" },
  });

  const biology = await prisma.subject.upsert({
    where: { name: "Biology" },
    update: {},
    create: { name: "Biology", description: "Study of living organisms and life processes" },
  });

  const chemistry = await prisma.subject.upsert({
    where: { name: "Chemistry" },
    update: {},
    create: { name: "Chemistry", description: "Study of matter, its properties and reactions" },
  });

  const math = await prisma.subject.upsert({
    where: { name: "Mathematics" },
    update: {},
    create: { name: "Mathematics", description: "Study of numbers, patterns, and logical reasoning" },
  });

  console.log("✅ Subjects: Physics, Biology, Chemistry, Mathematics");

  // ─── Create Topics ────────────────────────────────
  const topicsData = [
    { name: "Newton's Laws", subjectId: physics.id, difficulty: "BEGINNER" as const },
    { name: "Thermodynamics", subjectId: physics.id, difficulty: "INTERMEDIATE" as const },
    { name: "Electromagnetism", subjectId: physics.id, difficulty: "ADVANCED" as const },
    { name: "Cell Biology", subjectId: biology.id, difficulty: "BEGINNER" as const },
    { name: "Genetics", subjectId: biology.id, difficulty: "INTERMEDIATE" as const },
    { name: "Photosynthesis", subjectId: biology.id, difficulty: "BEGINNER" as const },
    { name: "Periodic Table", subjectId: chemistry.id, difficulty: "BEGINNER" as const },
    { name: "Chemical Bonding", subjectId: chemistry.id, difficulty: "INTERMEDIATE" as const },
    { name: "Organic Chemistry", subjectId: chemistry.id, difficulty: "ADVANCED" as const },
    { name: "Algebra", subjectId: math.id, difficulty: "BEGINNER" as const },
    { name: "Calculus", subjectId: math.id, difficulty: "ADVANCED" as const },
    { name: "Trigonometry", subjectId: math.id, difficulty: "INTERMEDIATE" as const },
  ];

  const topics: Record<string, string> = {};
  for (const t of topicsData) {
    const topic = await prisma.topic.upsert({
      where: { subjectId_name: { subjectId: t.subjectId, name: t.name } },
      update: {},
      create: { name: t.name, subjectId: t.subjectId, difficulty: t.difficulty },
    });
    topics[t.name] = topic.id;
  }
  console.log("✅ Topics:", Object.keys(topics).length, "created");

  // ─── Create Sample Quiz ───────────────────────────
  const quiz = await prisma.quiz.create({
    data: {
      title: "Newton's Laws of Motion",
      description: "Test your understanding of fundamental physics laws",
      difficulty: "BEGINNER",
      subjectId: physics.id,
      creatorId: teacher.id,
      isPublished: true,
      questions: {
        create: [
          {
            questionText: "What does Newton's First Law state?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Force equals mass times acceleration", "B. An object at rest stays at rest unless acted upon by an external force", "C. For every action there is an equal and opposite reaction", "D. Energy cannot be created or destroyed"]),
            correctAnswer: "B",
            explanation: "Newton's First Law (Law of Inertia) states that an object will remain at rest or in uniform motion unless acted upon by an external net force.",
            points: 1,
            topicId: topics["Newton's Laws"],
          },
          {
            questionText: "According to F = ma, if you double the force on an object, what happens to its acceleration?",
            questionType: "MCQ",
            options: JSON.stringify(["A. It halves", "B. It stays the same", "C. It doubles", "D. It quadruples"]),
            correctAnswer: "C",
            explanation: "Since F = ma, if F doubles and m stays constant, then a must also double.",
            points: 1,
            topicId: topics["Newton's Laws"],
          },
          {
            questionText: "Which law explains why a table pushes back on a book resting on it?",
            questionType: "MCQ",
            options: JSON.stringify(["A. First Law", "B. Second Law", "C. Third Law", "D. Law of Gravitation"]),
            correctAnswer: "C",
            explanation: "Newton's Third Law: for every action, there is an equal and opposite reaction.",
            points: 1,
            topicId: topics["Newton's Laws"],
          },
          {
            questionText: "What is the SI unit of force?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Joule", "B. Watt", "C. Newton", "D. Pascal"]),
            correctAnswer: "C",
            explanation: "The SI unit of force is the Newton (N). 1 N = 1 kg·m/s².",
            points: 1,
            topicId: topics["Newton's Laws"],
          },
          {
            questionText: "A 10 kg object accelerates at 3 m/s². What is the net force?",
            questionType: "MCQ",
            options: JSON.stringify(["A. 3.33 N", "B. 13 N", "C. 30 N", "D. 7 N"]),
            correctAnswer: "C",
            explanation: "F = ma = 10 kg × 3 m/s² = 30 N.",
            points: 1,
            topicId: topics["Newton's Laws"],
          },
        ],
      },
    },
  });
  console.log("✅ Quiz:", quiz.title, `(${5} questions)`);

  const quiz2 = await prisma.quiz.create({
    data: {
      title: "Cell Biology Basics",
      description: "Explore the fundamental building blocks of life",
      difficulty: "BEGINNER",
      subjectId: biology.id,
      creatorId: teacher.id,
      isPublished: true,
      questions: {
        create: [
          {
            questionText: "Which organelle is known as the 'powerhouse of the cell'?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Nucleus", "B. Ribosome", "C. Mitochondria", "D. Golgi Apparatus"]),
            correctAnswer: "C",
            explanation: "Mitochondria generate most of the cell's ATP through cellular respiration.",
            points: 1,
            topicId: topics["Cell Biology"],
          },
          {
            questionText: "What is the primary function of the cell membrane?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Protein synthesis", "B. Energy production", "C. Controlling what enters and leaves the cell", "D. Storing genetic information"]),
            correctAnswer: "C",
            explanation: "The cell membrane is selectively permeable, controlling substance movement.",
            points: 1,
            topicId: topics["Cell Biology"],
          },
          {
            questionText: "Which of these is found in plant cells but NOT in animal cells?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Mitochondria", "B. Cell wall", "C. Ribosomes", "D. Nucleus"]),
            correctAnswer: "B",
            explanation: "Plant cells have a rigid cell wall made of cellulose.",
            points: 1,
            topicId: topics["Cell Biology"],
          },
          {
            questionText: "Where is DNA primarily located in a eukaryotic cell?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Cytoplasm", "B. Cell membrane", "C. Nucleus", "D. Ribosome"]),
            correctAnswer: "C",
            explanation: "In eukaryotic cells, DNA is housed within the membrane-bound nucleus.",
            points: 1,
            topicId: topics["Cell Biology"],
          },
          {
            questionText: "What process do plant cells use to convert sunlight into energy?",
            questionType: "MCQ",
            options: JSON.stringify(["A. Cellular respiration", "B. Fermentation", "C. Osmosis", "D. Photosynthesis"]),
            correctAnswer: "D",
            explanation: "Photosynthesis occurs in chloroplasts, converting sunlight, CO₂, and water into glucose and oxygen.",
            points: 1,
            topicId: topics["Photosynthesis"],
          },
        ],
      },
    },
  });
  console.log("✅ Quiz:", quiz2.title, `(${5} questions)`);

  console.log("\n🎉 Seed complete!");
  console.log("\n📋 Demo Accounts (all passwords: Password123!):");
  console.log("   Student: student@edubridge.ai");
  console.log("   Teacher: teacher@edubridge.ai");
  console.log("   Admin:   admin@edubridge.ai");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
