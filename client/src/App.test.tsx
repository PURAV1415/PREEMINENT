import { describe, expect, it } from "vitest";
import { readJson } from "./api";

describe("PREEMINENT client", () => {
  it("has a valid test harness", () => {
    expect("PREEMINENT").toBe("PREEMINENT");
  });

  it("reads valid JSON responses", async () => {
    const response = new Response(JSON.stringify({ tests: [] }), {
      headers: { "Content-Type": "application/json" },
    });
    await expect(readJson<{ tests: unknown[] }>(response)).resolves.toEqual({ tests: [] });
  });

  it("handles empty responses", async () => {
    await expect(readJson(new Response(""))).resolves.toEqual({});
  });

  it("rejects non-JSON responses", async () => {
    await expect(readJson(new Response("<html></html>"))).rejects.toThrow(
      "The server returned an invalid response.",
    );
  });
});
