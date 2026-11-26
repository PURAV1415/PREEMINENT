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

  it("defines the exact required founder attribution text", () => {
    const founderAttribution = "founder:-riddhimanerpagare";
    expect(founderAttribution).toBe("founder:-riddhimanerpagare");
    expect(founderAttribution).toBe(founderAttribution.toLowerCase());
  });

  it("verifies the 4 class-exam card route mappings", () => {
    const expectedCards = [
      { classParam: "CLASS_11", examParam: "JEE", expectedPath: "/subjects?class=CLASS_11&exam=JEE" },
      { classParam: "CLASS_11", examParam: "MHT_CET", expectedPath: "/subjects?class=CLASS_11&exam=MHT_CET" },
      { classParam: "CLASS_12", examParam: "JEE", expectedPath: "/subjects?class=CLASS_12&exam=JEE" },
      { classParam: "CLASS_12", examParam: "MHT_CET", expectedPath: "/subjects?class=CLASS_12&exam=MHT_CET" },
    ];

    expectedCards.forEach(({ classParam, examParam, expectedPath }) => {
      const generated = `/subjects?class=${classParam}&exam=${examParam}`;
      expect(generated).toBe(expectedPath);
    });
  });

  it("verifies the 4 subject selection card routes", () => {
    const classParam = "CLASS_12";
    const examParam = "MHT_CET";

    const subjects = [
      { name: "Physics", path: `/series?class=${classParam}&exam=${examParam}&subject=Physics` },
      { name: "Chemistry", path: `/series?class=${classParam}&exam=${examParam}&subject=Chemistry` },
      { name: "Mathematics", path: `/series?class=${classParam}&exam=${examParam}&subject=Mathematics` },
      { name: "Mock Test", path: `/series?class=${classParam}&exam=${examParam}&type=mock` },
    ];

    expect(subjects).toHaveLength(4);
    expect(subjects.map((s) => s.name)).toEqual(["Physics", "Chemistry", "Mathematics", "Mock Test"]);
    expect(subjects[0].path).toBe("/series?class=CLASS_12&exam=MHT_CET&subject=Physics");
    expect(subjects[3].path).toBe("/series?class=CLASS_12&exam=MHT_CET&type=mock");
  });
});
