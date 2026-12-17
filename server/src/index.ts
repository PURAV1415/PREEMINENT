import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import crypto from "node:crypto";
import { z } from "zod";
import { PrismaClient, Prisma } from "@prisma/client";
import { gradeAnswer } from "./scoring.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  CashfreeApiError,
  type CashfreeConfig,
  PREMIUM_DURATION_DAYS,
  PREMIUM_PRICE_INR,
  createCashfreeOrder,
  fetchCashfreeOrderStatus,
  verifyCashfreeWebhookSignature,
} from "./cashfree.js";

// Premium/membership is temporarily disabled so every test is free.
// Flip this back to true to re-enable subscriptions and payments.
const PREMIUM_ENABLED = false;

// Physics tests are always free. This guards against older database rows that
// still carry subscriptionRequired: true.
function isPremiumRequired(test: {
  subscriptionRequired: boolean;
  subject?: { name: string | null } | null;
}): boolean {
  if (!PREMIUM_ENABLED) return false;
  if (test.subject?.name === "Physics") return false;
  return test.subscriptionRequired;
}

const env = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CLIENT_URL: z.string().url().default("http://localhost:5173"),
  DATABASE_URL: z.string().min(1).optional(),
  JWT_SECRET: z.string().min(32).default("local-development-secret-change-me-123"),
  CASHFREE_APP_ID: z.string().trim().min(1).optional(),
  CASHFREE_SECRET_KEY: z.string().trim().min(1).optional(),
  CASHFREE_ENV: z.enum(["sandbox", "production"]).default("sandbox"),
}).parse(process.env);

export const prisma = new PrismaClient();
export const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet());
const allowedOrigins = new Set([
  env.CLIENT_URL,
  "https://preeminentedu.in",
  "https://www.preeminentedu.in",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin) || origin.endsWith(".vercel.app")) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true,
}));
app.use(express.json({
  limit: "1mb",
  verify: (req, _res, buf) => {
    (req as express.Request & { rawBody?: string }).rawBody = buf.toString("utf8");
  },
}));
app.use(cookieParser());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: "draft-7", legacyHeaders: false }));

app.get("/health", (_request, response) => {
  response.json({ status: "ok", service: "preeminent-api", environment: env.NODE_ENV });
});

app.get("/api/health", async (_request, response, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    response.json({ status: "ok", databaseConfigured: Boolean(env.DATABASE_URL), databaseConnected: true });
  } catch (error) {
    next(error);
  }
});

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(72),
  academicClass: z.enum(["CLASS_11", "CLASS_12"]).optional(),
  preferredExam: z.enum(["JEE_MAIN", "JEE_ADVANCED", "MHT_CET", "NEET_UG"]).optional(),
});

const loginSchema = z.object({
  email: z.string().trim().min(1),
  password: z.string().min(1).max(72),
  portal: z.enum(["STUDENT", "ADMIN", "TEACHER"]).default("STUDENT"),
});

function setSession(response: express.Response, user: { id: string; role: string }) {
  const token = jwt.sign({ sub: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: "30d" });
  response.cookie("preeminent_session", token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
}

async function authenticated(request: express.Request) {
  const token = request.cookies?.preeminent_session;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as jwt.JwtPayload;
    if (!payload.sub) return null;
    return prisma.user.findUnique({
      where: { id: payload.sub },
      include: { profile: true },
    });
  } catch {
    return null;
  }
}

async function requireAdmin(request: express.Request, response: express.Response, next: express.NextFunction) {
  const user = await authenticated(request);
  if (!user) {
    response.status(401).json({ error: "Unauthorized" });
    return;
  }
  if (user.role !== "ADMIN") {
    response.status(403).json({ error: "Administrator access required." });
    return;
  }
  next();
}

async function requireQpSetter(request: express.Request, response: express.Response, next: express.NextFunction) {
  const user = await authenticated(request);
  if (!user) {
    response.status(401).json({ error: "Unauthorized" });
    return;
  }
  if (user.role !== "TEACHER" && user.role !== "ADMIN") {
    response.status(403).json({ error: "QP setter (Teacher) or Administrator access required." });
    return;
  }
  next();
}

const testInputSchema = z.object({
  name: z.string().trim().min(2).max(200),
  description: z.string().trim().max(2000).optional().nullable(),
  exam: z.string().trim().min(2).max(50),
  academicClass: z.string().trim().min(2).max(50),
  difficulty: z.enum(["BASIC", "MODERATE", "HARD"]).default("MODERATE"),
  type: z.string().trim().min(2).max(50).default("PRACTICE"),
  status: z.enum(["DRAFT", "PUBLISHED", "ACTIVE", "ARCHIVED"]).default("DRAFT"),
  durationMinutes: z.coerce.number().int().positive().max(1440),
  maxAttempts: z.coerce.number().int().positive().max(100).default(1),
  subscriptionRequired: z.boolean().default(false),
  subjectName: z.string().trim().max(100).optional().nullable(),
});

const questionInputSchema = z.object({
  text: z.string().trim().min(2),
  type: z.enum(["MCQ", "MSQ", "NUMERIC", "TEXT"]).default("MCQ"),
  exam: z.string().trim().min(2).max(50),
  academicClass: z.string().trim().min(2).max(50),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  subjectName: z.string().trim().min(2).max(100),
  chapterName: z.string().trim().max(100).optional().nullable(),
  correctAnswer: z.union([z.string(), z.number(), z.array(z.union([z.string(), z.number()]))]),
  explanation: z.string().trim().max(5000).optional().nullable(),
  marks: z.coerce.number().positive().max(100),
  negativeMarks: z.coerce.number().min(0).max(100).default(0),
  options: z.array(z.object({ label: z.string().trim().min(1).max(5), text: z.string().trim().min(1).max(1000) })).max(20).default([]),
});

app.post("/api/auth/register", async (request, response, next) => {
  try {
    const input = registerSchema.parse(request.body);
    const existing = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    if (existing) {
      response.status(409).json({ error: "An account with this email already exists." });
      return;
    }
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        passwordHash,
        profile: {
          create: {
            academicClass: input.academicClass ?? null,
            preferredExam: input.preferredExam ?? null,
          },
        },
      },
      include: { profile: true },
    });
    setSession(response, user);
    response.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, profile: user.profile } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Please check the registration details.", fields: error.flatten().fieldErrors });
      return;
    }
    next(error);
  }
});

app.post("/api/auth/login", async (request, response, next) => {
  try {
    const input = loginSchema.parse(request.body);
    const identifier = input.email.toLowerCase();

    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: identifier },
          { email: `${identifier}@preeminent.local` },
          { name: identifier },
          { name: input.email },
        ],
      },
      include: { profile: true },
    });

    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      response.status(401).json({ error: "Invalid username or password." });
      return;
    }

    if (user.accountStatus !== "ACTIVE") {
      response.status(403).json({ error: "This account is suspended." });
      return;
    }
    if (input.portal === "ADMIN" && user.role !== "ADMIN") {
      response.status(403).json({ error: "This account does not have administrator access." });
      return;
    }
    if (input.portal === "TEACHER" && user.role !== "TEACHER" && user.role !== "ADMIN") {
      response.status(403).json({ error: "This account does not have QP setter access." });
      return;
    }
    setSession(response, user);
    response.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, profile: user.profile } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Please enter a valid username and password." });
      return;
    }
    next(error);
  }
});

app.get("/api/auth/me", async (request, response) => {
  const user = await authenticated(request);
  if (!user) {
    response.status(401).json({ error: "Unauthorized" });
    return;
  }
  response.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, profile: user.profile } });
});

app.post("/api/auth/logout", (_request, response) => {
  response.clearCookie("preeminent_session", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: env.NODE_ENV === "production" ? "none" : "lax",
  });
  response.json({ ok: true });
});

app.get("/api/user/dashboard", async (request, response, next) => {
  try {
    const user = await authenticated(request);
    if (!user) {
      response.status(401).json({ error: "Unauthorized" });
      return;
    }
    const [availableTestsCount, attempts, activeSubscription] = await Promise.all([
      prisma.test.count({ where: { status: { in: ["PUBLISHED", "ACTIVE"] } } }),
      prisma.testAttempt.findMany({
        where: { userId: user.id },
        include: { test: true },
        orderBy: { startedAt: "desc" },
        take: 10,
      }),
      prisma.subscription.findFirst({
        where: { userId: user.id, status: "ACTIVE", endsAt: { gt: new Date() } },
      }),
    ]);

    const completedAttempts = attempts.filter((a) => a.status === "SUBMITTED");
    const avgScore = completedAttempts.length > 0
      ? Math.round(
          completedAttempts.reduce((sum, a) => {
            const sc = Number(a.score ?? 0);
            const msc = Number(a.maxScore ?? 0);
            return sum + (msc > 0 ? (sc / msc) * 100 : 0);
          }, 0) / completedAttempts.length
        )
      : null;

    response.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role, profile: user.profile },
      metrics: {
        availableTests: availableTestsCount,
        completedTests: completedAttempts.length,
        averageScore: avgScore !== null ? `${avgScore}%` : "--",
        subscription: PREMIUM_ENABLED ? (activeSubscription ? "Active Premium" : "Free Trial") : "Free",
      },
      recentAttempts: attempts.map((a) => ({
        id: a.id,
        testId: a.testId,
        testName: a.test.name,
        exam: a.test.exam,
        status: a.status,
        startedAt: a.startedAt,
        submittedAt: a.submittedAt,
        score: a.score !== null ? Number(a.score) : null,
        maxScore: a.maxScore !== null ? Number(a.maxScore) : null,
      })),
    });
  } catch (error) {
    next(error);
  }
});

const difficultyToQuestionMap: Record<string, string> = {
  BASIC: "EASY",
  MODERATE: "MEDIUM",
  HARD: "HARD",
};

async function recordAudit(actorId: string | undefined, action: string, entity: string, entityId: string) {
  if (!actorId) return;
  try {
    await prisma.auditLog.create({
      data: { actorId, action, entity, entityId },
    });
  } catch {
    // Non-blocking audit log
  }
}

const contentRouter = express.Router();

contentRouter.get("/tests", async (_request, response) => {
  const tests = await prisma.test.findMany({
    include: { subject: true, _count: { select: { questions: true, attempts: true } } },
    orderBy: { updatedAt: "desc" },
  });
  response.json({ tests });
});

contentRouter.post("/tests", async (request, response, next) => {
  try {
    const input = testInputSchema.parse(request.body);
    const actor = await authenticated(request);
    let subjectId: string | null = null;
    if (input.subjectName && input.subjectName.trim().length >= 2) {
      const subject = await prisma.subject.upsert({
        where: { name_exam: { name: input.subjectName.trim(), exam: input.exam } },
        update: {},
        create: { name: input.subjectName.trim(), exam: input.exam },
      });
      subjectId = subject.id;
    }
    const test = await prisma.test.create({
      data: {
        name: input.name,
        description: input.description ?? null,
        exam: input.exam,
        academicClass: input.academicClass,
        difficulty: input.difficulty,
        type: input.type,
        status: input.status,
        durationMinutes: input.durationMinutes,
        maxAttempts: input.maxAttempts,
        subscriptionRequired: input.subscriptionRequired,
        subjectId,
      },
      include: { subject: true, _count: { select: { questions: true, attempts: true } } },
    });
    await recordAudit(actor?.id, "CREATE_TEST", "Test", test.id);
    response.status(201).json({ test });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Please check the test details.", fields: error.flatten().fieldErrors });
      return;
    }
    next(error);
  }
});

contentRouter.patch("/tests/:id", async (request, response, next) => {
  try {
    const input = testInputSchema.partial().parse(request.body);
    const actor = await authenticated(request);
    const existing = await prisma.test.findUnique({ where: { id: request.params.id } });
    if (!existing) {
      response.status(404).json({ error: "Test not found." });
      return;
    }
    let subjectUpdate: { subjectId?: string | null } = {};
    if (input.subjectName !== undefined) {
      if (input.subjectName && input.subjectName.trim().length >= 2) {
        const subject = await prisma.subject.upsert({
          where: { name_exam: { name: input.subjectName.trim(), exam: input.exam ?? existing.exam } },
          update: {},
          create: { name: input.subjectName.trim(), exam: input.exam ?? existing.exam },
        });
        subjectUpdate = { subjectId: subject.id };
      } else {
        subjectUpdate = { subjectId: null };
      }
    }
    const test = await prisma.test.update({
      where: { id: request.params.id },
      data: {
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.exam !== undefined ? { exam: input.exam } : {}),
        ...(input.academicClass !== undefined ? { academicClass: input.academicClass } : {}),
        ...(input.difficulty !== undefined ? { difficulty: input.difficulty } : {}),
        ...(input.type !== undefined ? { type: input.type } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
        ...(input.durationMinutes !== undefined ? { durationMinutes: input.durationMinutes } : {}),
        ...(input.maxAttempts !== undefined ? { maxAttempts: input.maxAttempts } : {}),
        ...(input.subscriptionRequired !== undefined ? { subscriptionRequired: input.subscriptionRequired } : {}),
        ...subjectUpdate,
      },
      include: { subject: true, _count: { select: { questions: true, attempts: true } } },
    });
    await recordAudit(actor?.id, "UPDATE_TEST", "Test", test.id);
    response.json({ test });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Please check the test details.", fields: error.flatten().fieldErrors });
      return;
    }
    next(error);
  }
});

contentRouter.delete("/tests/:id", async (request, response, next) => {
  try {
    const actor = await authenticated(request);
    await prisma.test.delete({ where: { id: request.params.id } });
    await recordAudit(actor?.id, "DELETE_TEST", "Test", request.params.id);
    response.json({ ok: true });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      response.status(409).json({ error: "Cannot delete this test because students have already attempted it. Archive it instead." });
      return;
    }
    next(error);
  }
});

contentRouter.post("/tests/:id/questions/auto", async (request, response, next) => {
  try {
    const test = await prisma.test.findUnique({ where: { id: request.params.id } });
    if (!test) {
      response.status(404).json({ error: "Test not found." });
      return;
    }
    const targetDifficulty = difficultyToQuestionMap[test.difficulty] ?? null;
    const baseWhere: Prisma.QuestionWhereInput = {
      exam: test.exam,
      academicClass: test.academicClass,
      status: { in: ["PUBLISHED", "DRAFT"] },
      ...(test.subjectId ? { subjectId: test.subjectId } : {}),
    };
    let questions = targetDifficulty
      ? await prisma.question.findMany({
          where: { ...baseWhere, difficulty: targetDifficulty },
          orderBy: { createdAt: "asc" },
        })
      : [];
    if (questions.length === 0) {
      questions = await prisma.question.findMany({
        where: baseWhere,
        orderBy: { createdAt: "asc" },
      });
    }
    await prisma.testQuestion.deleteMany({ where: { testId: test.id } });
    await prisma.testQuestion.createMany({
      data: questions.map((question, index) => ({ testId: test.id, questionId: question.id, position: index + 1 })),
      skipDuplicates: true,
    });
    response.json({ linked: questions.length });
  } catch (error) {
    next(error);
  }
});

contentRouter.get("/questions", async (_request, response) => {
  const questions = await prisma.question.findMany({
    include: { subject: true, chapter: true, options: true },
    orderBy: { updatedAt: "desc" },
  });
  response.json({ questions });
});

contentRouter.post("/questions", async (request, response, next) => {
  try {
    const input = questionInputSchema.parse(request.body);
    const actor = await authenticated(request);
    if (!actor) {
      response.status(401).json({ error: "Unauthorized" });
      return;
    }
    const subject = await prisma.subject.upsert({
      where: { name_exam: { name: input.subjectName, exam: input.exam } },
      update: {},
      create: { name: input.subjectName, exam: input.exam },
    });
    const chapter = input.chapterName
      ? await prisma.chapter.upsert({
          where: { name_subjectId: { name: input.chapterName, subjectId: subject.id } },
          update: {},
          create: { name: input.chapterName, subjectId: subject.id },
        })
      : null;
    const question = await prisma.question.create({
      data: {
        text: input.text,
        type: input.type,
        exam: input.exam,
        academicClass: input.academicClass,
        difficulty: input.difficulty,
        status: input.status,
        correctAnswer: input.correctAnswer,
        explanation: input.explanation ?? null,
        marks: input.marks,
        negativeMarks: input.negativeMarks,
        subjectId: subject.id,
        chapterId: chapter?.id ?? null,
        createdById: actor.id,
        options: {
          create: input.options.map((option) => ({
            label: option.label,
            text: option.text,
          })),
        },
      },
      include: { subject: true, chapter: true, options: true },
    });
    response.status(201).json({ question });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Please check the question details.", fields: error.flatten().fieldErrors });
      return;
    }
    next(error);
  }
});

contentRouter.delete("/questions/:id", async (request, response, next) => {
  try {
    await prisma.question.delete({ where: { id: request.params.id } });
    response.json({ ok: true });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      response.status(409).json({ error: "Cannot delete this question because it is linked to existing tests or student attempts." });
      return;
    }
    next(error);
  }
});

app.use("/api/qp", requireQpSetter, contentRouter);

app.use("/api/admin", requireAdmin);
app.use("/api/admin", contentRouter);

app.get("/api/admin/overview", async (_request, response) => {
  const [tests, questions, users, subjects] = await Promise.all([
    prisma.test.count(),
    prisma.question.count(),
    prisma.user.count(),
    prisma.subject.count(),
  ]);
  response.json({ counts: { tests, questions, users, subjects } });
});

app.get("/api/admin/users", async (_request, response) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, accountStatus: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  response.json({ users });
});

app.patch("/api/admin/users/:id", async (request, response, next) => {
  try {
    const input = z.object({
      role: z.enum(["STUDENT", "TEACHER", "ADMIN"]).optional(),
      accountStatus: z.enum(["ACTIVE", "SUSPENDED"]).optional(),
    }).parse(request.body);
    const user = await prisma.user.update({ where: { id: request.params.id }, data: input });
    response.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, accountStatus: user.accountStatus } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Please check the user details." });
      return;
    }
    next(error);
  }
});

app.get("/api/tests", async (_request, response) => {
  const tests = await prisma.test.findMany({
    where: { status: { in: ["PUBLISHED", "ACTIVE"] } },
    include: { subject: true, _count: { select: { questions: true } } },
    orderBy: { createdAt: "desc" },
  });
  response.json({
    tests: tests.map((test) => ({ ...test, subscriptionRequired: isPremiumRequired(test) })),
  });
});

app.get("/api/tests/:id", async (request, response) => {
  const test = await prisma.test.findFirst({
    where: { id: request.params.id, status: { in: ["PUBLISHED", "ACTIVE"] } },
    include: { subject: true, _count: { select: { questions: true } } },
  });
  if (!test) {
    response.status(404).json({ error: "Test not found." });
    return;
  }
  response.json({ test: { ...test, subscriptionRequired: isPremiumRequired(test) } });
});

app.post("/api/tests/:id/start", async (request, response, next) => {
  try {
    const user = await authenticated(request);
    if (!user) {
      response.status(401).json({ error: "Please log in before starting a test." });
      return;
    }
    const test = await prisma.test.findFirst({
      where: { id: request.params.id, status: { in: ["PUBLISHED", "ACTIVE"] } },
      include: {
        subject: { select: { name: true } },
        questions: {
          include: {
            question: {
              include: {
                options: {
                  orderBy: { label: "asc" },
                },
              },
            },
          },
          orderBy: { position: "asc" },
        },
      },
    });
    if (!test) {
      response.status(404).json({ error: "Test not found." });
      return;
    }
    if (isPremiumRequired(test)) {
      const subscription = await prisma.subscription.findFirst({
        where: { userId: user.id, status: "ACTIVE", endsAt: { gt: new Date() } },
      });
      if (!subscription) {
        response.status(403).json({ error: "A premium subscription is required for this test." });
        return;
      }
    }

    const existing = await prisma.testAttempt.findFirst({
      where: { userId: user.id, testId: test.id, status: "IN_PROGRESS" },
      include: { answers: true },
    });

    let attempt = existing;

    if (existing) {
      if (existing.endsAt <= new Date()) {
        await prisma.testAttempt.update({
          where: { id: existing.id },
          data: { status: "SUBMITTED", submittedAt: new Date() },
        });
        response.status(410).json({ error: "The previous attempt has expired." });
        return;
      }
    } else {
      const attemptCount = await prisma.testAttempt.count({ where: { userId: user.id, testId: test.id } });
      if (attemptCount >= test.maxAttempts) {
        response.status(409).json({ error: "Maximum attempts reached." });
        return;
      }
      attempt = await prisma.testAttempt.create({
        data: {
          userId: user.id,
          testId: test.id,
          status: "IN_PROGRESS",
          endsAt: new Date(Date.now() + test.durationMinutes * 60 * 1000),
          maxScore: test.questions.reduce((total, item) => total + Number(item.question.marks), 0),
        },
        include: { answers: true },
      });
    }

    if (!attempt) {
      response.status(500).json({ error: "Unable to start or resume test attempt." });
      return;
    }

    const answers = attempt.answers ?? [];
    response.json({
      attempt: {
        id: attempt.id,
        startedAt: attempt.startedAt,
        endsAt: attempt.endsAt,
        status: attempt.status,
      },
      test: {
        id: test.id,
        name: test.name,
        instructions: test.instructions,
        durationMinutes: test.durationMinutes,
      },
      questions: test.questions.map(({ question }) => ({
        id: question.id,
        text: question.text,
        type: question.type,
        marks: Number(question.marks),
        negativeMarks: Number(question.negativeMarks),
        options: question.options,
        subject: null,
      })),
      answers: Object.fromEntries(answers.map((answer) => [answer.questionId, answer.response])),
    });
  } catch (error) {
    next(error);
  }
});

app.put("/api/tests/attempts/:attemptId/answers/:questionId", async (request, response, next) => {
  try {
    const user = await authenticated(request);
    if (!user) {
      response.status(401).json({ error: "Unauthorized" });
      return;
    }
    const attempt = await prisma.testAttempt.findFirst({
      where: { id: request.params.attemptId, userId: user.id, status: "IN_PROGRESS" },
    });
    if (!attempt) {
      response.status(404).json({ error: "Active attempt not found." });
      return;
    }
    if (attempt.endsAt <= new Date()) {
      response.status(410).json({ error: "The attempt has expired." });
      return;
    }
    const input = z.object({ response: z.union([z.string(), z.number(), z.array(z.union([z.string(), z.number()])), z.null()]) }).parse(request.body);
    const jsonResponse = input.response === null ? Prisma.JsonNull : (input.response as Prisma.InputJsonValue);
    await prisma.attemptAnswer.upsert({
      where: { attemptId_questionId: { attemptId: attempt.id, questionId: request.params.questionId } },
      create: { attemptId: attempt.id, questionId: request.params.questionId, response: jsonResponse },
      update: { response: jsonResponse },
    });
    response.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Invalid answer." });
      return;
    }
    next(error);
  }
});

app.post("/api/tests/attempts/:attemptId/submit", async (request, response, next) => {
  try {
    const user = await authenticated(request);
    if (!user) {
      response.status(401).json({ error: "Unauthorized" });
      return;
    }
    const attempt = await prisma.testAttempt.findFirst({
      where: { id: request.params.attemptId, userId: user.id },
      include: {
        test: {
          include: {
            questions: {
              include: {
                question: {
                  include: {
                    subject: true,
                    chapter: true,
                    options: { orderBy: { label: "asc" } },
                  },
                },
              },
              orderBy: { position: "asc" },
            },
          },
        },
        answers: true,
      },
    });
    if (!attempt) {
      response.status(404).json({ error: "Attempt not found." });
      return;
    }

    const answerMap = new Map(attempt.answers.map((answer) => [answer.questionId, answer.response]));

    const breakdown = attempt.test.questions.map((item) => {
      const q = item.question;
      const userAns = answerMap.get(q.id) ?? null;
      const grade = gradeAnswer(
        q.type,
        q.correctAnswer,
        userAns,
        Number(q.marks),
        Number(q.negativeMarks),
      );
      return {
        questionId: q.id,
        text: q.text,
        type: q.type,
        marks: Number(q.marks),
        negativeMarks: Number(q.negativeMarks),
        awardedMarks: grade.awardedMarks,
        userAnswer: userAns,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        subject: q.subject?.name ?? null,
        chapter: q.chapter?.name ?? null,
        difficulty: q.difficulty,
        options: q.options.map((option) => ({ label: option.label, text: option.text })),
        isCorrect: grade.isCorrect,
        isPartiallyCorrect: grade.isPartiallyCorrect,
        isAttempted: grade.isAttempted,
      };
    });

    if (attempt.status !== "IN_PROGRESS") {
      response.json({
        result: {
          id: attempt.id,
          score: attempt.score !== null ? Number(attempt.score) : 0,
          maxScore: attempt.maxScore !== null ? Number(attempt.maxScore) : 0,
          correctCount: attempt.correctCount,
          incorrectCount: breakdown.filter((item) => item.isAttempted && !item.isCorrect && !item.isPartiallyCorrect).length,
          unansweredCount: attempt.unansweredCount,
          partiallyCorrectCount: breakdown.filter((item) => item.isPartiallyCorrect).length,
          breakdown,
        },
      });
      return;
    }

    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let partiallyCorrectCount = 0;

    for (const item of breakdown) {
      if (!item.isAttempted) continue;
      if (item.isCorrect) {
        correctCount++;
      } else if (item.isPartiallyCorrect) {
        partiallyCorrectCount++;
      } else {
        incorrectCount++;
      }
      score += item.awardedMarks;
    }

    const maxScore = attempt.test.questions.reduce((total, item) => total + Number(item.question.marks), 0);
    const unansweredCount = attempt.test.questions.length - correctCount - incorrectCount - partiallyCorrectCount;
    const submitted = await prisma.testAttempt.update({
      where: { id: attempt.id },
      data: {
        status: "SUBMITTED",
        submittedAt: new Date(),
        score,
        maxScore,
        correctCount,
        incorrectCount: incorrectCount + partiallyCorrectCount,
        unansweredCount,
      },
    });
    response.json({
      result: {
        id: submitted.id,
        score,
        maxScore,
        correctCount,
        incorrectCount,
        unansweredCount,
        partiallyCorrectCount,
        breakdown,
      },
    });
  } catch (error) {
    next(error);
  }
});

function getCashfreeConfig(): CashfreeConfig | null {
  if (!env.CASHFREE_APP_ID || !env.CASHFREE_SECRET_KEY) return null;
  return {
    appId: env.CASHFREE_APP_ID,
    secretKey: env.CASHFREE_SECRET_KEY,
    environment: env.CASHFREE_ENV,
  };
}

function resolveClientOrigin(request: express.Request): string {
  const origin = request.headers.origin;
  if (origin && (allowedOrigins.has(origin) || origin.endsWith(".vercel.app"))) {
    return origin.replace(/\/$/, "");
  }
  return env.CLIENT_URL.replace(/\/$/, "");
}

async function activateSubscriptionForPayment(paymentId: string, providerPaymentId: string | null) {
  return prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { id: paymentId } });
    if (!payment) return null;
    if (payment.status === "PAID" && payment.subscriptionId) {
      return { payment, alreadyActivated: true };
    }

    const startsAt = new Date();
    const endsAt = new Date(startsAt.getTime() + PREMIUM_DURATION_DAYS * 24 * 60 * 60 * 1000);
    const subscription = await tx.subscription.create({
      data: {
        userId: payment.userId,
        status: "ACTIVE",
        startsAt,
        endsAt,
        providerReference: payment.orderId,
      },
    });

    const updatedPayment = await tx.payment.update({
      where: { id: payment.id },
      data: {
        status: "PAID",
        providerPaymentId: providerPaymentId ?? payment.providerPaymentId,
        subscriptionId: subscription.id,
      },
    });

    return { payment: updatedPayment, subscription, alreadyActivated: false };
  });
}

app.get("/api/payments/config", (_request, response) => {
  const config = getCashfreeConfig();
  response.json({
    configured: Boolean(config),
    environment: env.CASHFREE_ENV,
    amount: PREMIUM_PRICE_INR,
    currency: "INR",
  });
});

app.post("/api/payments/create-order", async (request, response, next) => {
  try {
    const user = await authenticated(request);
    if (!user) {
      response.status(401).json({ error: "Please log in to purchase premium access." });
      return;
    }

    if (!PREMIUM_ENABLED) {
      response.status(503).json({ error: "Premium purchases are currently disabled. All tests are free." });
      return;
    }

    const config = getCashfreeConfig();
    if (!config) {
      response.status(503).json({ error: "Payment gateway is not configured." });
      return;
    }

    const activeSubscription = await prisma.subscription.findFirst({
      where: { userId: user.id, status: "ACTIVE", endsAt: { gt: new Date() } },
    });
    if (activeSubscription) {
      response.status(409).json({ error: "You already have an active premium subscription." });
      return;
    }

    const orderId = `PREEMINENT_${Date.now()}_${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
    const origin = resolveClientOrigin(request);
    const returnUrl = `${origin}/payment-status?order_id={order_id}`;
    const notifyUrl = `${origin}/api/payments/webhook`;

    const cfOrder = await createCashfreeOrder(config, {
      orderId,
      amount: PREMIUM_PRICE_INR,
      currency: "INR",
      customerId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      returnUrl,
      notifyUrl,
    });

    await prisma.payment.create({
      data: {
        userId: user.id,
        orderId: cfOrder.order_id,
        amount: PREMIUM_PRICE_INR,
        currency: "INR",
        status: "CREATED",
      },
    });

    response.status(201).json({
      orderId: cfOrder.order_id,
      paymentSessionId: cfOrder.payment_session_id,
      environment: config.environment,
      amount: PREMIUM_PRICE_INR,
      currency: "INR",
    });
  } catch (error) {
    if (error instanceof CashfreeApiError) {
      console.error("Cashfree create-order error:", error.message);
      response.status(error.statusCode).json({ error: error.message });
      return;
    }
    next(error);
  }
});

app.get("/api/payments/verify/:orderId", async (request, response, next) => {
  try {
    const user = await authenticated(request);
    if (!user) {
      response.status(401).json({ error: "Please log in to verify your payment." });
      return;
    }

    if (!PREMIUM_ENABLED) {
      response.status(503).json({ error: "Premium purchases are currently disabled. All tests are free." });
      return;
    }

    const config = getCashfreeConfig();
    if (!config) {
      response.status(503).json({ error: "Payment gateway is not configured." });
      return;
    }

    const payment = await prisma.payment.findUnique({
      where: { orderId: request.params.orderId },
    });
    if (!payment || payment.userId !== user.id) {
      response.status(404).json({ error: "Payment order not found." });
      return;
    }

    if (payment.status === "PAID" && payment.subscriptionId) {
      response.json({
        status: "PAID",
        orderId: payment.orderId,
        amount: payment.amount,
        currency: payment.currency,
        message: "Payment verified and premium access is active.",
        subscriptionActive: true,
      });
      return;
    }

    const cfStatus = await fetchCashfreeOrderStatus(config, payment.orderId);

    if (cfStatus.state === "PAID") {
      await activateSubscriptionForPayment(payment.id, cfStatus.providerPaymentId);
      await recordAudit(user.id, "PAYMENT_VERIFIED", "Payment", payment.id);
      response.json({
        status: "PAID",
        orderId: payment.orderId,
        amount: payment.amount,
        currency: payment.currency,
        message: cfStatus.message,
        subscriptionActive: true,
      });
      return;
    }

    if (cfStatus.state === "FAILED") {
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: "FAILED",
          providerPaymentId: cfStatus.providerPaymentId ?? payment.providerPaymentId,
        },
      });
      response.json({
        status: "FAILED",
        orderId: payment.orderId,
        amount: payment.amount,
        currency: payment.currency,
        message: cfStatus.message,
        subscriptionActive: false,
      });
      return;
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "PENDING",
        providerPaymentId: cfStatus.providerPaymentId ?? payment.providerPaymentId,
      },
    });
    response.json({
      status: "PENDING",
      orderId: payment.orderId,
      amount: payment.amount,
      currency: payment.currency,
      message: cfStatus.message,
      subscriptionActive: false,
    });
  } catch (error) {
    if (error instanceof CashfreeApiError) {
      console.error("Cashfree verify error:", error.message);
      response.status(error.statusCode).json({ error: error.message });
      return;
    }
    next(error);
  }
});

app.post("/api/payments/webhook", async (request, response, next) => {
  try {
    if (!PREMIUM_ENABLED) {
      response.status(503).json({ error: "Premium purchases are currently disabled." });
      return;
    }

    const config = getCashfreeConfig();
    if (!config) {
      response.status(503).json({ error: "Payment gateway is not configured." });
      return;
    }

    const rawBody = (request as express.Request & { rawBody?: string }).rawBody ?? "";
    const timestamp = request.header("x-webhook-timestamp");
    const signature = request.header("x-webhook-signature");

    if (!verifyCashfreeWebhookSignature(rawBody, timestamp, signature, config.secretKey)) {
      response.status(401).json({ error: "Invalid webhook signature." });
      return;
    }

    const payload = request.body as {
      type?: string;
      data?: {
        order?: { order_id?: string };
        payment?: { cf_payment_id?: string | number; payment_status?: string };
      };
    };

    const orderId = payload?.data?.order?.order_id;
    if (!orderId) {
      response.json({ received: true });
      return;
    }

    const payment = await prisma.payment.findUnique({ where: { orderId } });
    if (!payment) {
      response.json({ received: true });
      return;
    }

    const cfPaymentId = payload?.data?.payment?.cf_payment_id
      ? String(payload.data.payment.cf_payment_id)
      : null;
    const paymentStatus = payload?.data?.payment?.payment_status?.toUpperCase();
    const eventType = payload?.type?.toUpperCase() ?? "";

    if (paymentStatus === "SUCCESS" || eventType === "PAYMENT_SUCCESS_WEBHOOK") {
      await activateSubscriptionForPayment(payment.id, cfPaymentId);
    } else if (
      paymentStatus === "FAILED" ||
      paymentStatus === "USER_DROPPED" ||
      eventType === "PAYMENT_FAILED_WEBHOOK" ||
      eventType === "PAYMENT_USER_DROPPED_WEBHOOK"
    ) {
      if (payment.status !== "PAID") {
        await prisma.payment.update({
          where: { id: payment.id },
          data: { status: "FAILED", providerPaymentId: cfPaymentId ?? payment.providerPaymentId },
        });
      }
    }

    response.json({ received: true });
  } catch (error) {
    next(error);
  }
});

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  console.error(error);
  response.status(500).json({ error: "Internal server error" });
});

if (!process.env.VERCEL && process.env.NODE_ENV !== "test") {
  app.listen(env.PORT, () => console.log(`PREEMINENT API listening on port ${env.PORT}`));
}
