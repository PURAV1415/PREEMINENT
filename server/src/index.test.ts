import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { app } from "./index.js";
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

  it("allows admin login with seeded credentials", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin@preeminent.local",
        password: "Admin@12345",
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

  it("supports one-click dev admin login", async () => {
    const res = await fetch(`${baseUrl}/api/auth/dev-admin`, { method: "POST" });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.user).toBeDefined();
    expect(json.user.role).toBe("ADMIN");
  });

  it("supports one-click dev student login", async () => {
    const res = await fetch(`${baseUrl}/api/auth/dev-student`, { method: "POST" });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.user).toBeDefined();
    expect(json.user.role).toBe("STUDENT");
  });
});
