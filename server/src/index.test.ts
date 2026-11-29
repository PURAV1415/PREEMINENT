import crypto from "node:crypto";
import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { app } from "./index.js";
import { verifyCashfreeWebhookSignature } from "./cashfree.js";
import http from "http";

describe("PREEMINENT Backend API", () => {
  let server: http.Server;
  let port: number;
  let baseUrl: string;

  beforeAll(async () => {
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => {
        const address = server.address();
        if (address && typeof address === "object") {
          port = address.port;
          baseUrl = `http://localhost:${port}`;
        }
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it("responds to /health with service status", async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.service).toBe("preeminent-api");
    expect(json.status).toBe("ok");
  });

  it("checks database connectivity on /api/health", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.status).toBe("ok");
    expect(json.databaseConnected).toBe(true);
  });

  it.each(["https://preeminentedu.in", "https://www.preeminentedu.in"])(
    "allows browser API requests from %s",
    async (origin) => {
      const res = await fetch(`${baseUrl}/api/tests`, {
        method: "OPTIONS",
        headers: {
          Origin: origin,
          "Access-Control-Request-Method": "POST",
          "Access-Control-Request-Headers": "content-type",
        },
      });
      expect(res.status).toBe(204);
      expect(res.headers.get("access-control-allow-origin")).toBe(origin);
    },
  );

  it("lists published tests on /api/tests", async () => {
    const res = await fetch(`${baseUrl}/api/tests`);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json.tests)).toBe(true);
    expect(json.tests.length).toBeGreaterThan(0);
  });

  it("rejects unauthorized access to /api/auth/me", async () => {
    const res = await fetch(`${baseUrl}/api/auth/me`);
    expect(res.status).toBe(401);
  });

  it("rejects unauthorized access to /api/admin/overview", async () => {
    const res = await fetch(`${baseUrl}/api/admin/overview`);
    expect(res.status).toBe(401);
  });

  it("allows admin login with username Admin and password Admin1q#", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "Admin",
        password: "Admin1q#",
        portal: "ADMIN",
      }),
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.user).toBeDefined();
    expect(json.user.role).toBe("ADMIN");
  });

  it("allows student login with seeded credentials", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "student@preeminent.local",
        password: "Student@12345",
        portal: "STUDENT",
      }),
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.user).toBeDefined();
    expect(json.user.role).toBe("STUDENT");
  });

  it("rejects login with incorrect password", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "Admin",
        password: "WrongPassword!",
        portal: "ADMIN",
      }),
    });
    expect(res.status).toBe(401);
  });

  it("allows teacher login on TEACHER portal and manages tests on /api/qp while blocking /api/admin/users", async () => {
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "Teacher",
        password: "Teacher1q#",
        portal: "TEACHER",
      }),
    });
    expect(loginRes.status).toBe(200);
    const loginJson = await loginRes.json();
    expect(loginJson.user.role).toBe("TEACHER");

    const cookie = loginRes.headers.get("set-cookie")?.split(";")[0] ?? "";
    expect(cookie).toContain("preeminent_session=");

    // Teacher must be blocked from admin-only endpoints
    const usersRes = await fetch(`${baseUrl}/api/admin/users`, {
      headers: { Cookie: cookie },
    });
    expect(usersRes.status).toBe(403);

    const overviewRes = await fetch(`${baseUrl}/api/admin/overview`, {
      headers: { Cookie: cookie },
    });
    expect(overviewRes.status).toBe(403);

    // Teacher can create a test via /api/qp/tests
    const createRes = await fetch(`${baseUrl}/api/qp/tests`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({
        name: "QP Setter Temp Test",
        exam: "JEE_MAIN",
        academicClass: "CLASS_11",
        difficulty: "BASIC",
        type: "PRACTICE",
        status: "DRAFT",
        durationMinutes: 30,
        maxAttempts: 1,
        subjectName: "Physics",
      }),
    });
    expect(createRes.status).toBe(201);
    const created = await createRes.json();
    expect(created.test.difficulty).toBe("BASIC");
    const testId = created.test.id as string;

    // Teacher can edit the test
    const patchRes = await fetch(`${baseUrl}/api/qp/tests/${testId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ name: "QP Setter Updated Test", difficulty: "HARD" }),
    });
    expect(patchRes.status).toBe(200);
    const patched = await patchRes.json();
    expect(patched.test.name).toBe("QP Setter Updated Test");
    expect(patched.test.difficulty).toBe("HARD");

    // Teacher can delete the test
    const delRes = await fetch(`${baseUrl}/api/qp/tests/${testId}`, {
      method: "DELETE",
      headers: { Cookie: cookie },
    });
    expect(delRes.status).toBe(200);
  });

  it("rejects student login on TEACHER portal", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "student@preeminent.local",
        password: "Student@12345",
        portal: "TEACHER",
      }),
    });
    expect(res.status).toBe(403);
  });

  it("exposes payment config without secrets and requires auth for order creation and verification", async () => {
    const cfgRes = await fetch(`${baseUrl}/api/payments/config`);
    expect(cfgRes.status).toBe(200);
    const cfgJson = await cfgRes.json();
    expect(cfgJson.amount).toBe(500);
    expect(cfgJson.currency).toBe("INR");
    expect(cfgJson.environment).toBe("sandbox");
    expect(cfgJson.secretKey).toBeUndefined();

    const createRes = await fetch(`${baseUrl}/api/payments/create-order`, { method: "POST" });
    expect(createRes.status).toBe(401);

    const verifyRes = await fetch(`${baseUrl}/api/payments/verify/PREEMINENT_TEST`);
    expect(verifyRes.status).toBe(401);
  });

  it("verifies Cashfree webhook HMAC-SHA256 signatures", () => {
    const secret = "test_cashfree_secret_key_123";
    const timestamp = "1700000000";
    const rawBody = JSON.stringify({ type: "PAYMENT_SUCCESS_WEBHOOK", data: { order: { order_id: "ORD_1" } } });
    const validSignature = crypto
      .createHmac("sha256", secret)
      .update(`${timestamp}${rawBody}`)
      .digest("base64");

    expect(verifyCashfreeWebhookSignature(rawBody, timestamp, validSignature, secret)).toBe(true);
    expect(verifyCashfreeWebhookSignature(rawBody, timestamp, "invalid_sig", secret)).toBe(false);
    expect(verifyCashfreeWebhookSignature(rawBody + " ", timestamp, validSignature, secret)).toBe(false);
  });
});
