import { FormEvent, useState } from "react";
import { readJson } from "../api";
import { PREMIUM_ENABLED } from "../config";

export type ManagedTest = {
  id: string;
  name: string;
  description?: string | null;
  exam: string;
  academicClass: string;
  difficulty?: string;
  type?: string;
  status: string;
  durationMinutes: number;
  maxAttempts?: number;
  subscriptionRequired?: boolean;
  subject?: { id: string; name: string } | null;
  _count: { questions: number; attempts: number };
};

export type ManagedQuestion = {
  id: string;
  text: string;
  exam: string;
  status: string;
  difficulty: string;
  subject: { name: string };
  chapter?: { name: string } | null;
};

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "/api";

const DIFFICULTY_LABELS: Record<string, string> = {
  BASIC: "Basic",
  MODERATE: "Moderate",
  HARD: "Hard",
};

type ContentManagerProps = {
  apiBase: "/admin" | "/qp";
  section: "tests" | "questions";
  tests: ManagedTest[];
  questions: ManagedQuestion[];
  onRefreshTests: () => Promise<void>;
  onRefreshQuestions: () => Promise<void>;
  setMessage: (msg: string) => void;
};

export function ContentManager({
  apiBase,
  section,
  tests,
  questions,
  onRefreshTests,
  onRefreshQuestions,
  setMessage,
}: ContentManagerProps) {
  const [editingTestId, setEditingTestId] = useState<string | null>(null);

  async function createTest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const body = {
      ...payload,
      durationMinutes: Number(payload.durationMinutes),
      maxAttempts: Number(payload.maxAttempts || 1),
      subscriptionRequired: payload.subscriptionRequired === "on",
      subjectName: payload.subjectName?.trim() || null,
    };
    const response = await fetch(`${apiUrl}${apiBase}/tests`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to create test.");
    form.reset();
    setMessage("Test created.");
    await onRefreshTests();
  }

  async function saveEditedTest(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const body = {
      name: payload.name,
      exam: payload.exam,
      academicClass: payload.academicClass,
      difficulty: payload.difficulty,
      type: payload.type,
      status: payload.status,
      durationMinutes: Number(payload.durationMinutes),
      maxAttempts: Number(payload.maxAttempts || 1),
      description: payload.description ?? null,
      subscriptionRequired: payload.subscriptionRequired === "on",
      subjectName: payload.subjectName?.trim() || null,
    };
    const response = await fetch(`${apiUrl}${apiBase}/tests/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to update test.");
    setEditingTestId(null);
    setMessage("Test updated.");
    await onRefreshTests();
  }

  async function updateTestStatus(id: string, status: string) {
    const response = await fetch(`${apiUrl}${apiBase}/tests/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to update test status.");
    setMessage("Test status updated.");
    await onRefreshTests();
  }

  async function deleteTest(test: ManagedTest) {
    const warning =
      test._count.attempts > 0
        ? `Delete "${test.name}"? It already has ${test._count.attempts} student attempt(s).`
        : `Delete "${test.name}"?`;
    if (!window.confirm(warning)) return;
    const response = await fetch(`${apiUrl}${apiBase}/tests/${test.id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to delete test.");
    if (editingTestId === test.id) setEditingTestId(null);
    setMessage("Test deleted.");
    await onRefreshTests();
  }

  async function linkMatchingQuestions(id: string) {
    const response = await fetch(`${apiUrl}${apiBase}/tests/${id}/questions/auto`, {
      method: "POST",
      credentials: "include",
    });
    const data = await readJson<{ linked?: number; error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to link questions.");
    setMessage(`${data.linked ?? 0} matching questions linked.`);
    await onRefreshTests();
  }

  async function createQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const options = ["A", "B", "C", "D"]
      .map((label) => ({ label, text: payload[`option${label}`] }))
      .filter((option) => option.text?.trim());
    const body = {
      ...payload,
      marks: Number(payload.marks),
      negativeMarks: Number(payload.negativeMarks),
      options,
    };
    const response = await fetch(`${apiUrl}${apiBase}/questions`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to create question.");
    form.reset();
    setMessage("Question created.");
    await onRefreshQuestions();
  }

  async function deleteQuestion(id: string) {
    if (!window.confirm("Delete this question?")) return;
    const response = await fetch(`${apiUrl}${apiBase}/questions/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to delete question.");
    setMessage("Question deleted.");
    await onRefreshQuestions();
  }

  if (section === "tests") {
    return (
      <section className="content-card">
        <h2>Create test</h2>
        <form
          className="admin-form"
          onSubmit={(event) =>
            void createTest(event).catch((error) =>
              setMessage(error instanceof Error ? error.message : "Unable to create test."),
            )
          }
        >
          <label>Name<input name="name" required minLength={2} /></label>
          <label>
            Exam
            <select name="exam" required>
              <option value="JEE_MAIN">JEE Main</option>
              <option value="JEE_ADVANCED">JEE Advanced</option>
              <option value="MHT_CET">MHT-CET</option>
              <option value="NEET_UG">NEET UG</option>
            </select>
          </label>
          <label>
            Class
            <select name="academicClass" required>
              <option value="CLASS_11">Class 11</option>
              <option value="CLASS_12">Class 12</option>
            </select>
          </label>
          <label>
            Difficulty
            <select name="difficulty" defaultValue="MODERATE">
              <option value="BASIC">Basic</option>
              <option value="MODERATE">Moderate</option>
              <option value="HARD">Hard</option>
            </select>
          </label>
          <label>
            Subject (optional)
            <select name="subjectName" defaultValue="">
              <option value="">All / Mock Test</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Biology">Biology</option>
            </select>
          </label>
          <label>
            Type
            <select name="type">
              <option value="PRACTICE">Practice</option>
              <option value="MOCK">Mock</option>
              <option value="CHAPTER">Chapter</option>
            </select>
          </label>
          <label>
            Status
            <select name="status">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ACTIVE">Active</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </label>
          <label>Duration (minutes)<input name="durationMinutes" type="number" min="1" max="1440" required /></label>
          <label>Max attempts<input name="maxAttempts" type="number" min="1" max="100" defaultValue="1" /></label>
          <label>Description<textarea name="description" rows={3} /></label>
          {PREMIUM_ENABLED && <label><input name="subscriptionRequired" type="checkbox" /> Subscription required</label>}
          <button className="button" type="submit">Create test</button>
        </form>

        <h2>Existing tests</h2>
        <div className="admin-table">
          {tests.map((test) => (
            <div key={test.id}>
              <article>
                <div>
                  <strong>{test.name}</strong>
                  <span>
                    {test.exam.replaceAll("_", " ")} · {test.academicClass.replace("_", " ")} ·{" "}
                    {DIFFICULTY_LABELS[test.difficulty ?? "MODERATE"] ?? test.difficulty}
                    {test.subject?.name ? ` · ${test.subject.name}` : ""}
                  </span>
                </div>
                <label>
                  <select
                    value={test.status}
                    onChange={(e) =>
                      void updateTestStatus(test.id, e.target.value).catch((err) =>
                        setMessage(err instanceof Error ? err.message : "Unable to update status"),
                      )
                    }
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="ACTIVE">Active</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </label>
                <span>{test._count.questions} questions · {test._count.attempts} attempts</span>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setEditingTestId(editingTestId === test.id ? null : test.id)}
                  >
                    {editingTestId === test.id ? "Cancel" : "Edit"}
                  </button>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() =>
                      void linkMatchingQuestions(test.id).catch((error) =>
                        setMessage(error instanceof Error ? error.message : "Unable to link questions."),
                      )
                    }
                  >
                    Auto-link
                  </button>
                  <button
                    type="button"
                    className="text-link"
                    style={{ color: "#ba3d3d" }}
                    onClick={() =>
                      void deleteTest(test).catch((error) =>
                        setMessage(error instanceof Error ? error.message : "Unable to delete test."),
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              </article>

              {editingTestId === test.id && (
                <form
                  className="admin-form"
                  style={{ marginTop: "12px", padding: "16px", border: "1px solid rgba(168, 85, 247, 0.25)", borderRadius: "12px" }}
                  onSubmit={(event) =>
                    void saveEditedTest(event, test.id).catch((error) =>
                      setMessage(error instanceof Error ? error.message : "Unable to update test."),
                    )
                  }
                >
                  <label>Name<input name="name" defaultValue={test.name} required minLength={2} /></label>
                  <label>
                    Exam
                    <select name="exam" defaultValue={test.exam} required>
                      <option value="JEE_MAIN">JEE Main</option>
                      <option value="JEE_ADVANCED">JEE Advanced</option>
                      <option value="MHT_CET">MHT-CET</option>
                      <option value="NEET_UG">NEET UG</option>
                    </select>
                  </label>
                  <label>
                    Class
                    <select name="academicClass" defaultValue={test.academicClass} required>
                      <option value="CLASS_11">Class 11</option>
                      <option value="CLASS_12">Class 12</option>
                    </select>
                  </label>
                  <label>
                    Difficulty
                    <select name="difficulty" defaultValue={test.difficulty ?? "MODERATE"}>
                      <option value="BASIC">Basic</option>
                      <option value="MODERATE">Moderate</option>
                      <option value="HARD">Hard</option>
                    </select>
                  </label>
                  <label>
                    Subject (optional)
                    <select name="subjectName" defaultValue={test.subject?.name ?? ""}>
                      <option value="">All / Mock Test</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Biology">Biology</option>
                    </select>
                  </label>
                  <label>
                    Type
                    <select name="type" defaultValue={test.type ?? "PRACTICE"}>
                      <option value="PRACTICE">Practice</option>
                      <option value="MOCK">Mock</option>
                      <option value="CHAPTER">Chapter</option>
                    </select>
                  </label>
                  <label>
                    Status
                    <select name="status" defaultValue={test.status}>
                      <option value="DRAFT">Draft</option>
                      <option value="PUBLISHED">Published</option>
                      <option value="ACTIVE">Active</option>
                      <option value="ARCHIVED">Archived</option>
                    </select>
                  </label>
                  <label>
                    Duration (minutes)
                    <input name="durationMinutes" type="number" min="1" max="1440" defaultValue={test.durationMinutes} required />
                  </label>
                  <label>
                    Max attempts
                    <input name="maxAttempts" type="number" min="1" max="100" defaultValue={test.maxAttempts ?? 1} />
                  </label>
                  <label>Description<textarea name="description" rows={2} defaultValue={test.description ?? ""} /></label>
                  {PREMIUM_ENABLED && (
                    <label>
                      <input name="subscriptionRequired" type="checkbox" defaultChecked={Boolean(test.subscriptionRequired)} /> Subscription required
                    </label>
                  )}
                  <button className="button" type="submit">Save changes</button>
                </form>
              )}
            </div>
          ))}
          {tests.length === 0 && <p className="muted">No tests yet.</p>}
        </div>
      </section>
    );
  }

  return (
    <section className="content-card">
      <h2>Create question</h2>
      <form
        className="admin-form"
        onSubmit={(event) =>
          void createQuestion(event).catch((error) =>
            setMessage(error instanceof Error ? error.message : "Unable to create question."),
          )
        }
      >
        <label>Question<textarea name="text" rows={4} required /></label>
        <label>Subject<input name="subjectName" required /></label>
        <label>Chapter<input name="chapterName" /></label>
        <label>
          Exam
          <select name="exam" required>
            <option value="JEE_MAIN">JEE Main</option>
            <option value="JEE_ADVANCED">JEE Advanced</option>
            <option value="MHT_CET">MHT-CET</option>
            <option value="NEET_UG">NEET UG</option>
          </select>
        </label>
        <label>
          Class
          <select name="academicClass" required>
            <option value="CLASS_11">Class 11</option>
            <option value="CLASS_12">Class 12</option>
          </select>
        </label>
        <label>
          Type
          <select name="type">
            <option value="MCQ">MCQ</option>
            <option value="MSQ">MSQ</option>
            <option value="NUMERIC">Numeric</option>
            <option value="TEXT">Text</option>
          </select>
        </label>
        <label>
          Difficulty
          <select name="difficulty">
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
        </label>
        <label>
          Status
          <select name="status">
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </label>
        <label>Correct answer<input name="correctAnswer" placeholder="e.g. A, or B, or 11, or A,C" required /></label>
        <label>Option A<input name="optionA" placeholder="Answer choice A" /></label>
        <label>Option B<input name="optionB" placeholder="Answer choice B" /></label>
        <label>Option C<input name="optionC" placeholder="Answer choice C" /></label>
        <label>Option D<input name="optionD" placeholder="Answer choice D" /></label>
        <label>Marks<input name="marks" type="number" min="0.25" step="0.25" defaultValue="4" required /></label>
        <label>Negative marks<input name="negativeMarks" type="number" min="0" step="0.25" defaultValue="1" /></label>
        <label>Explanation<textarea name="explanation" rows={3} /></label>
        <button className="button" type="submit">Create question</button>
      </form>

      <h2>Existing questions</h2>
      <div className="admin-table">
        {questions.map((question) => (
          <article key={question.id}>
            <div>
              <strong>{question.text}</strong>
              <span>
                {question.subject.name}
                {question.chapter?.name ? ` › ${question.chapter.name}` : ""} · {question.exam.replaceAll("_", " ")}
              </span>
            </div>
            <b>{question.status}</b>
            <span>{question.difficulty}</span>
            <button
              type="button"
              className="text-link"
              onClick={() =>
                void deleteQuestion(question.id).catch((error) =>
                  setMessage(error instanceof Error ? error.message : "Unable to delete question."),
                )
              }
            >
              Delete
            </button>
          </article>
        ))}
        {questions.length === 0 && <p className="muted">No questions yet.</p>}
      </div>
    </section>
  );
}
