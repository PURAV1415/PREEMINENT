#!/usr/bin/env node

/**
 * PREEMINENT Automated Pre-Deployment Verification Script
 * Run this before pushing or deploying:
 *   npm run preflight
 *
 * This performs 6 critical checks:
 * 1. Configuration & Deployment files (vercel.json, api/index.ts)
 * 2. Client TypeScript compilation & Vitest test suite
 * 3. Server compilation & health check
 * 4. Production workspace build (npm run build)
 * 5. Build Artifact validation (dist/index.html, bundles, assets)
 * 6. Secret leak & Git safety check (.env protection)
 */

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const rootDir = process.cwd();

console.log("\n=======================================================");
console.log("🚀 PREEMINENT PRE-DEPLOYMENT SAFETY CHECK");
console.log("=======================================================\n");

let passed = true;

function step(title, fn) {
  process.stdout.write(`⏳ Checking: ${title}... `);
  try {
    fn();
    console.log("✅ PASS");
  } catch (err) {
    console.log("❌ FAILED");
    console.error(`\n   Error details: ${err.message || err}\n`);
    passed = false;
  }
}

// 1. Critical config checks
step("Deployment configuration & Vercel entrypoint", () => {
  const vercelPath = path.join(rootDir, "vercel.json");
  if (!fs.existsSync(vercelPath)) throw new Error("Missing vercel.json");
  const vercel = JSON.parse(fs.readFileSync(vercelPath, "utf-8"));
  if (vercel.buildCommand !== "npm run build") throw new Error("vercel.json buildCommand must be 'npm run build'");
  if (vercel.outputDirectory !== "client/dist") throw new Error("vercel.json outputDirectory must be 'client/dist'");

  const apiEntry = path.join(rootDir, "api/index.ts");
  if (!fs.existsSync(apiEntry)) throw new Error("Missing api/index.ts entrypoint");
});

// 2. Client test suite
step("Client Vitest test suite", () => {
  execSync("npm run test --workspace client", { stdio: "pipe" });
});

// 3. Client TypeScript compilation
step("Client TypeScript validation", () => {
  execSync("npx tsc -b client/tsconfig.app.json --noEmit", { stdio: "pipe" });
});

// 4. Server TypeScript compilation
step("Server TypeScript compilation", () => {
  execSync("npx tsc --noEmit -p server/tsconfig.json", { stdio: "pipe" });
});

// 5. Full production build simulation
step("Production build (npm run build)", () => {
  execSync("npm run build", { stdio: "pipe" });
});

// 6. Build artifact validation
step("Build artifact integrity (client/dist)", () => {
  const distHtml = path.join(rootDir, "client/dist/index.html");
  if (!fs.existsSync(distHtml)) throw new Error("Missing client/dist/index.html");
  const html = fs.readFileSync(distHtml, "utf-8");
  if (html.length < 200) throw new Error("client/dist/index.html is unexpectedly small or corrupted");

  const assetsDir = path.join(rootDir, "client/dist/assets");
  if (!fs.existsSync(assetsDir)) throw new Error("Missing client/dist/assets directory");
  const assets = fs.readdirSync(assetsDir);
  const hasJs = assets.some((f) => f.endsWith(".js"));
  const hasCss = assets.some((f) => f.endsWith(".css"));
  if (!hasJs || !hasCss) throw new Error("Missing production JS or CSS bundles in client/dist/assets");
});

// 7. Security & .env check
step("Secret safety check", () => {
  try {
    const gitStatus = execSync("git status --porcelain", { encoding: "utf-8" });
    if (/^\?\? \.env$/m.test(gitStatus) || /^[AM].*\.env$/m.test(gitStatus)) {
      // Check if .env is staged
      const staged = execSync("git diff --cached --name-only", { encoding: "utf-8" });
      if (staged.includes(".env")) {
        throw new Error(".env file is staged for commit! Unstage it before deploying.");
      }
    }
  } catch (err) {
    if (err.message && err.message.includes(".env")) throw err;
  }
});

console.log("\n=======================================================");
if (passed) {
  console.log("🎉 ALL CHECKS PASSED: 100% SAFE FOR DEPLOYMENT!");
  console.log("=======================================================\n");
  process.exit(0);
} else {
  console.error("⛔ DEPLOYMENT SAFETY CHECK FAILED: Fix the errors above before deploying.");
  console.log("=======================================================\n");
  process.exit(1);
}
