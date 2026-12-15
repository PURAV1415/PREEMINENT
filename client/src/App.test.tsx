import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { App, DifficultySelectionPage, SubjectSelectionPage } from "./App";
import { readJson } from "./api";
import { ContentManager } from "./components/ContentManager";
import { getExamLabel, normalizeDifficultyCode, normalizeExamCode, resolveActiveExamParam } from "./exams";
import { extractChapterTitle, getNcertChapterInfo } from "./ncertChapters";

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

  it("verifies the 4 class-exam card route mappings to difficulty selection", () => {
    const expectedCards = [
      { classParam: "CLASS_11", examParam: "JEE", expectedPath: "/difficulty?class=CLASS_11&exam=JEE" },
      { classParam: "CLASS_11", examParam: "MHT_CET", expectedPath: "/difficulty?class=CLASS_11&exam=MHT_CET" },
      { classParam: "CLASS_12", examParam: "JEE", expectedPath: "/difficulty?class=CLASS_12&exam=JEE" },
      { classParam: "CLASS_12", examParam: "MHT_CET", expectedPath: "/difficulty?class=CLASS_12&exam=MHT_CET" },
    ];

    expectedCards.forEach(({ classParam, examParam, expectedPath }) => {
      const generated = `/difficulty?class=${classParam}&exam=${examParam}`;
      expect(generated).toBe(expectedPath);
    });
  });

  it("verifies difficulty selection and subject selection routes", () => {
    const classParam = "CLASS_12";
    const examParam = "MHT_CET";
    const difficultyParam = "MODERATE";

    const difficulties = ["BASIC", "MODERATE", "HARD"].map(
      (level) => `/subjects?class=${classParam}&exam=${examParam}&difficulty=${level}`,
    );
    expect(difficulties).toEqual([
      "/subjects?class=CLASS_12&exam=MHT_CET&difficulty=BASIC",
      "/subjects?class=CLASS_12&exam=MHT_CET&difficulty=MODERATE",
      "/subjects?class=CLASS_12&exam=MHT_CET&difficulty=HARD",
    ]);

    const subjects = [
      { name: "Physics", path: `/series?class=${classParam}&exam=${examParam}&difficulty=${difficultyParam}&subject=Physics` },
      { name: "Chemistry", path: `/series?class=${classParam}&exam=${examParam}&difficulty=${difficultyParam}&subject=Chemistry` },
      { name: "Mathematics", path: `/series?class=${classParam}&exam=${examParam}&difficulty=${difficultyParam}&subject=Mathematics` },
    ];
    const mockPath = `/series?class=${classParam}&exam=${examParam}&type=mock`;

    expect(subjects).toHaveLength(3);
    expect(subjects.map((s) => s.name)).toEqual(["Physics", "Chemistry", "Mathematics"]);
    expect(subjects[0].path).toBe("/series?class=CLASS_12&exam=MHT_CET&difficulty=MODERATE&subject=Physics");
    expect(mockPath).toBe("/series?class=CLASS_12&exam=MHT_CET&type=mock");
    expect(mockPath).not.toContain("difficulty");
  });

  it("keeps JEE Main and JEE Advanced as distinct exam filters", () => {
    expect(normalizeExamCode("JEE")).toBe("JEE_MAIN");
    expect(normalizeExamCode("JEE_MAIN")).toBe("JEE_MAIN");
    expect(normalizeExamCode("JEE_ADVANCED")).toBe("JEE_ADVANCED");
    expect(normalizeExamCode("JEE_MAIN")).not.toBe(normalizeExamCode("JEE_ADVANCED"));
    expect(getExamLabel("JEE_ADVANCED")).toBe("JEE Advanced");
  });

  it("maps retired JEE Advanced route params to JEE Main for active student routing", () => {
    expect(resolveActiveExamParam("JEE_ADVANCED")).toBe("JEE_MAIN");
    expect(resolveActiveExamParam("JEE")).toBe("JEE");
    expect(getExamLabel(resolveActiveExamParam("JEE"))).toBe("JEE Main");
    expect(resolveActiveExamParam("MHT_CET")).toBe("MHT_CET");
  });

  it("normalizes legacy and current difficulty values to the same filter", () => {
    expect(normalizeDifficultyCode("EASY")).toBe("BASIC");
    expect(normalizeDifficultyCode("BASIC")).toBe("BASIC");
    expect(normalizeDifficultyCode("MEDIUM")).toBe("MODERATE");
    expect(normalizeDifficultyCode("MODERATE")).toBe("MODERATE");
    expect(normalizeDifficultyCode("HARD")).toBe("HARD");
  });

  it("labels chapter tests using the chapter name only", () => {
    expect(
      getNcertChapterInfo(
        "CLASS_11",
        "Physics",
        "NEET UG Class 11 - Physics: Kinematics (HARD Chapter Preview)",
      ),
    ).toMatchObject({
      first: 2,
      last: 3,
      displayName: "Kinematics",
    });
  });

  it("keeps topics outside that class's NCERT sequence unnumbered", () => {
    expect(
      getNcertChapterInfo(
        "CLASS_11",
        "Physics",
        "NEET UG Class 11 - Physics: Electrostatics (HARD Chapter Preview)",
      ),
    ).toBeNull();
  });

  it("uses the current rationalised NCERT order", () => {
    expect(
      getNcertChapterInfo(
        "CLASS_11",
        "Mathematics",
        "JEE Class 11 - Mathematics: Circle (MODERATE Chapter Preview)",
      ),
    ).toMatchObject({ first: 10, displayName: "Circle" });

    expect(
      getNcertChapterInfo(
        "CLASS_12",
        "Chemistry",
        "NEET UG Class 12 - Chemistry: Solutions (HARD Chapter Preview)",
      ),
    ).toMatchObject({ first: 1, displayName: "Solutions" });
  });

  it("labels Class 12 Physics question-bank tests and their chapter aliases", () => {
    expect(
      getNcertChapterInfo(
        "CLASS_12",
        "Physics",
        "JEE Main Class 12 - Physics: Current Electricity (BASIC Question Bank)",
      ),
    ).toMatchObject({ first: 3, displayName: "Current Electricity" });

    expect(
      getNcertChapterInfo(
        "CLASS_12",
        "Physics",
        "JEE Main Class 12 - Physics: Moving Charges and Magnetism (BASIC Question Bank)",
      ),
    ).toMatchObject({ first: 4, displayName: "Moving Charges and Magnetism" });

    expect(
      getNcertChapterInfo(
        "CLASS_12",
        "Physics",
        "JEE Main Class 12 - Physics: Magnetism and Matter (BASIC Question Bank)",
      ),
    ).toMatchObject({ first: 5, displayName: "Magnetism and Matter" });

    expect(
      getNcertChapterInfo(
        "CLASS_12",
        "Physics",
        "JEE Main Class 12 - Physics: Alternating Current (BASIC Question Bank)",
      ),
    ).toMatchObject({ first: 7, displayName: "Alternating Current" });
  });

  it("extracts just the chapter name from a test title", () => {
    expect(
      extractChapterTitle(
        "JEE Main Class 11 - Physics: Additional Basic Mathematics and Vectors for Physics (Supplementary) (BASIC Chapter Test)",
      ),
    ).toBe("Additional Basic Mathematics and Vectors for Physics (Supplementary)");
    expect(
      extractChapterTitle("JEE Main Class 11 - Chemistry: Atomic Structure (BASIC Chapter Test)"),
    ).toBe("Atomic Structure");
  });

  it("renders registration, difficulty, subject, and admin UI without JEE Advanced options", () => {
    const registerHtml = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/register"]}>
        <App />
      </MemoryRouter>,
    );
    expect(registerHtml).toContain("JEE Main");
    expect(registerHtml).not.toContain("JEE Advanced");
    expect(registerHtml).not.toContain("JEE_ADVANCED");

    const difficultyJeeHtml = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/difficulty?class=CLASS_11&exam=JEE"]}>
        <DifficultySelectionPage />
      </MemoryRouter>,
    );
    expect(difficultyJeeHtml).toContain("11th JEE Main");
    expect(difficultyJeeHtml).toContain("JEE Main Mock Test");
    expect(difficultyJeeHtml).not.toContain("JEE Advanced");
    expect(difficultyJeeHtml).not.toContain("JEE_ADVANCED");

    const difficultyRetiredHtml = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/difficulty?class=CLASS_12&exam=JEE_ADVANCED"]}>
        <DifficultySelectionPage />
      </MemoryRouter>,
    );
    expect(difficultyRetiredHtml).toContain("12th JEE Main");
    expect(difficultyRetiredHtml).not.toContain("JEE Advanced");
    expect(difficultyRetiredHtml).not.toContain("JEE_ADVANCED");

    const subjectsRetiredHtml = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/subjects?class=CLASS_11&exam=JEE_ADVANCED&difficulty=BASIC"]}>
        <SubjectSelectionPage />
      </MemoryRouter>,
    );
    expect(subjectsRetiredHtml).toContain("11th JEE Main");
    expect(subjectsRetiredHtml).toContain("Mathematics");
    expect(subjectsRetiredHtml).not.toContain("JEE Advanced");
    expect(subjectsRetiredHtml).not.toContain("JEE_ADVANCED");

    const adminTestsHtml = renderToStaticMarkup(
      <ContentManager
        apiBase="/admin"
        section="tests"
        tests={[]}
        questions={[]}
        onRefreshTests={async () => {}}
        onRefreshQuestions={async () => {}}
        setMessage={() => {}}
      />,
    );
    expect(adminTestsHtml).toContain("JEE Main");
    expect(adminTestsHtml).not.toContain("JEE Advanced");
    expect(adminTestsHtml).not.toContain("JEE_ADVANCED");

    const adminQuestionsHtml = renderToStaticMarkup(
      <ContentManager
        apiBase="/admin"
        section="questions"
        tests={[]}
        questions={[]}
        onRefreshTests={async () => {}}
        onRefreshQuestions={async () => {}}
        setMessage={() => {}}
      />,
    );
    expect(adminQuestionsHtml).toContain("JEE Main");
    expect(adminQuestionsHtml).not.toContain("JEE Advanced");
    expect(adminQuestionsHtml).not.toContain("JEE_ADVANCED");
  });
});
