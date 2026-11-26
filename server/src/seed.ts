import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function seed() {
  console.log("Seeding database...");

  // 1. Create or update Default Admin
  const adminPasswordHash = await bcrypt.hash("Admin1q#", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@preeminent.local" },
    update: {
      name: "Admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
      accountStatus: "ACTIVE",
    },
    create: {
      name: "Admin",
      email: "admin@preeminent.local",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
      accountStatus: "ACTIVE",
    },
  });
  console.log("Admin ready:", admin.email);

  // 1b. Create or update Default Teacher (QP Setter)
  const teacherPasswordHash = await bcrypt.hash("Teacher1q#", 12);
  const teacher = await prisma.user.upsert({
    where: { email: "teacher@preeminent.local" },
    update: {
      name: "Teacher",
      passwordHash: teacherPasswordHash,
      role: "TEACHER",
      accountStatus: "ACTIVE",
    },
    create: {
      name: "Teacher",
      email: "teacher@preeminent.local",
      passwordHash: teacherPasswordHash,
      role: "TEACHER",
      accountStatus: "ACTIVE",
    },
  });
  console.log("Teacher ready:", teacher.email);

  // 2. Create or update Demo Student
  const studentPasswordHash = await bcrypt.hash("Student@12345", 12);
  const student = await prisma.user.upsert({
    where: { email: "student@preeminent.local" },
    update: {
      role: "STUDENT",
      accountStatus: "ACTIVE",
    },
    create: {
      name: "Demo Student",
      email: "student@preeminent.local",
      passwordHash: studentPasswordHash,
      role: "STUDENT",
      accountStatus: "ACTIVE",
      profile: {
        create: {
          academicClass: "CLASS_11",
          preferredExam: "JEE_MAIN",
          phone: "9876543210",
        },
      },
    },
  });
  console.log("Student ready:", student.email);

  // 3. Subjects and Chapters
  const subjectsData = [
    { name: "Physics", exam: "JEE_MAIN", chapters: ["Kinematics", "Laws of Motion", "Work Power & Energy"] },
    { name: "Chemistry", exam: "JEE_MAIN", chapters: ["Atomic Structure", "Periodic Table", "Chemical Bonding"] },
    { name: "Mathematics", exam: "JEE_MAIN", chapters: ["Quadratic Equations", "Sequences & Series", "Trigonometry"] },
    { name: "Biology", exam: "NEET_UG", chapters: ["Cell Biology", "Plant Physiology", "Human Anatomy"] },
  ];

  const subjects: Record<string, { id: string; chapters: Record<string, string> }> = {};

  for (const s of subjectsData) {
    const subject = await prisma.subject.upsert({
      where: { name_exam: { name: s.name, exam: s.exam } },
      update: {},
      create: { name: s.name, exam: s.exam },
    });

    const chapterMap: Record<string, string> = {};
    for (const cName of s.chapters) {
      const chapter = await prisma.chapter.upsert({
        where: { name_subjectId: { name: cName, subjectId: subject.id } },
        update: {},
        create: { name: cName, subjectId: subject.id },
      });
      chapterMap[cName] = chapter.id;
    }

    subjects[`${s.name}_${s.exam}`] = { id: subject.id, chapters: chapterMap };
  }
  console.log("Subjects and chapters created.");

  // 4. Sample Questions
  const questionsData = [
    {
      text: "A particle moves in a straight line with constant acceleration of 2 m/s². If its initial velocity is 3 m/s, what is its velocity after 4 seconds?",
      type: "MCQ",
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      difficulty: "EASY",
      status: "PUBLISHED",
      subjectId: subjects["Physics_JEE_MAIN"].id,
      chapterId: subjects["Physics_JEE_MAIN"].chapters["Kinematics"],
      correctAnswer: "B",
      explanation: "Using v = u + at: v = 3 + (2 * 4) = 3 + 8 = 11 m/s.",
      marks: 4,
      negativeMarks: 1,
      options: [
        { label: "A", text: "8 m/s" },
        { label: "B", text: "11 m/s" },
        { label: "C", text: "14 m/s" },
        { label: "D", text: "17 m/s" },
      ],
    },
    {
      text: "Which of the following molecules has a linear molecular geometry according to VSEPR theory?",
      type: "MCQ",
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      difficulty: "EASY",
      status: "PUBLISHED",
      subjectId: subjects["Chemistry_JEE_MAIN"].id,
      chapterId: subjects["Chemistry_JEE_MAIN"].chapters["Chemical Bonding"],
      correctAnswer: "C",
      explanation: "BeCl₂ and CO₂ have sp hybridization with bond angle 180°, resulting in linear shape.",
      marks: 4,
      negativeMarks: 1,
      options: [
        { label: "A", text: "H₂O" },
        { label: "B", text: "SO₂" },
        { label: "C", text: "CO₂" },
        { label: "D", text: "NH₃" },
      ],
    },
    {
      text: "If the roots of the equation x² - px + q = 0 are 2 and 3, find the numerical value of (p + q).",
      type: "NUMERIC",
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      difficulty: "MEDIUM",
      status: "PUBLISHED",
      subjectId: subjects["Mathematics_JEE_MAIN"].id,
      chapterId: subjects["Mathematics_JEE_MAIN"].chapters["Quadratic Equations"],
      correctAnswer: "11",
      explanation: "Sum of roots p = 2 + 3 = 5. Product of roots q = 2 * 3 = 6. Hence, p + q = 5 + 6 = 11.",
      marks: 4,
      negativeMarks: 0,
      options: [],
    },
    {
      text: "Which of the following statements are correct regarding ideal projectile motion on flat ground? (Multiple Choice)",
      type: "MSQ",
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      difficulty: "HARD",
      status: "PUBLISHED",
      subjectId: subjects["Physics_JEE_MAIN"].id,
      chapterId: subjects["Physics_JEE_MAIN"].chapters["Kinematics"],
      correctAnswer: ["A", "C"],
      explanation: "Horizontal velocity component remains constant (assuming no air resistance). At highest point, vertical velocity is zero so speed is minimum.",
      marks: 4,
      negativeMarks: 1,
      options: [
        { label: "A", text: "Horizontal component of velocity remains constant." },
        { label: "B", text: "Vertical acceleration changes direction at highest point." },
        { label: "C", text: "At highest point, kinetic energy is non-zero (if launch angle != 90°)." },
        { label: "D", text: "Total momentum is conserved throughout flight." },
      ],
    },
  ];

  const createdQuestions = [];
  for (const q of questionsData) {
    const existing = await prisma.question.findFirst({
      where: { text: q.text },
    });
    if (!existing) {
      const newQ = await prisma.question.create({
        data: {
          text: q.text,
          type: q.type,
          exam: q.exam,
          academicClass: q.academicClass,
          difficulty: q.difficulty,
          status: q.status,
          subjectId: q.subjectId,
          chapterId: q.chapterId,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          marks: q.marks,
          negativeMarks: q.negativeMarks,
          createdById: admin.id,
          options: { create: q.options },
        },
      });
      createdQuestions.push(newQ);
    } else {
      createdQuestions.push(existing);
    }
  }
  console.log(`Questions ready (${createdQuestions.length}).`);

  // 5. Sample Published Test
  const test = await prisma.test.upsert({
    where: { id: "jee-main-practice-test-1" },
    update: {
      status: "PUBLISHED",
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
    },
    create: {
      id: "jee-main-practice-test-1",
      name: "JEE Main 2026 - Foundation Practice Mock 1",
      description: "Comprehensive 180-minute practice simulation covering Class 11 Physics, Chemistry, and Mathematics.",
      instructions: "Each question carries 4 marks. For single MCQ questions, incorrect answers deduct 1 mark. Numeric questions have no negative marking.",
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      difficulty: "MODERATE",
      type: "PRACTICE",
      status: "PUBLISHED",
      durationMinutes: 180,
      maxAttempts: 5,
      subscriptionRequired: false,
    },
  });

  // Link questions to the test
  await prisma.testQuestion.deleteMany({ where: { testId: test.id } });
  for (let i = 0; i < createdQuestions.length; i++) {
    await prisma.testQuestion.create({
      data: {
        testId: test.id,
        questionId: createdQuestions[i].id,
        position: i + 1,
      },
    });
  }

  // Update any existing draft tests like 'MAIN 26/11' to published if present
  await prisma.test.updateMany({
    where: { status: "DRAFT" },
    data: { status: "PUBLISHED" },
  });

  console.log("Seed completed successfully!");
}

seed()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
