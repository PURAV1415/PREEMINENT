import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readJson } from "../api";
import { ContentManager, ManagedQuestion, ManagedTest } from "../components/ContentManager";

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "/api";

export default function QpSetterPage() {
  const [user, setUser] = useState<{ name?: string; role: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [section, setSection] = useState<"tests" | "questions">("tests");
  const [tests, setTests] = useState<ManagedTest[]>([]);
  const [questions, setQuestions] = useState<ManagedQuestion[]>([]);
  const [message, setMessage] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  async function refreshTests() {
    const res = await fetch(`${apiUrl}/qp/tests`, { credentials: "include" });
    if (res.ok) setTests((await readJson<{ tests: ManagedTest[] }>(res)).tests ?? []);
  }

  async function refreshQuestions() {
    const res = await fetch(`${apiUrl}/qp/questions`, { credentials: "include" });
    if (res.ok) setQuestions((await readJson<{ questions: ManagedQuestion[] }>(res)).questions ?? []);
  }

  async function loadAll() {
    await Promise.all([refreshTests(), refreshQuestions()]);
  }

  useEffect(() => {
    fetch(`${apiUrl}/auth/me`, { credentials: "include" })
      .then((res) => (res.ok ? readJson<{ user?: { name?: string; role: string } }>(res) : null))
      .then(async (data) => {
        setUser(data?.user ?? null);
        if (data?.user?.role === "TEACHER" || data?.user?.role === "ADMIN") {
          await loadAll();
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function handleSignIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: identifier.trim(),
          password,
          portal: "TEACHER",
        }),
      });
      const data = await readJson<{ error?: string; user?: { name?: string; role: string } }>(res);
      if (!res.ok) {
        throw new Error(data.error ?? "Invalid QP setter credentials.");
      }
      if (data.user?.role !== "TEACHER" && data.user?.role !== "ADMIN") {
        throw new Error("This account does not have QP setter privileges.");
      }
      setUser(data.user);
      await loadAll();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Unable to authenticate as QP setter.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleSignOut() {
    await fetch(`${apiUrl}/auth/logout`, { method: "POST", credentials: "include" });
    setUser(null);
    setTests([]);
    setQuestions([]);
    setMessage("");
  }

  const hasAccess = user?.role === "TEACHER" || user?.role === "ADMIN";

  return (
    <div className="app-shell inner-shell">
      <header className="site-header">
        <Link to="/home" aria-label="PREEMINENT home">
          <div className="brand">
            <div className="brand-logo-container">
              <img src="/logo.png" alt="PREEMINENT" className="brand-logo-img" />
            </div>
            <div className="brand-text-block">
              <span className="brand-title">PREEMINENT</span>
              <span className="brand-tagline">
                <span className="tagline-dash">—</span> QP SETTER PORTAL <span className="tagline-dash">—</span>
              </span>
            </div>
          </div>
        </Link>
        <nav className="main-nav">
          <Link to="/home">Home</Link>
          <Link to="/series">Test Series</Link>
          {hasAccess && (
            <button
              type="button"
              className="text-link"
              style={{ background: "none", border: "none", cursor: "pointer", font: "inherit", padding: 0 }}
              onClick={() => void handleSignOut()}
            >
              Sign out
            </button>
          )}
        </nav>
      </header>

      <main className="inner-main">
        <div className="page-heading">
          <p className="eyebrow">PREEMINENT</p>
          <h1>{hasAccess ? "QP Setter Workspace" : "QP Setter Portal"}</h1>
        </div>

        {loading ? (
          <p className="muted">Loading...</p>
        ) : !hasAccess ? (
          <section className="content-card" style={{ maxWidth: 460, margin: "40px auto", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
              <img
                src="/logo.png"
                alt="PREEMINENT Logo"
                style={{ width: 84, height: 84, borderRadius: "50%", filter: "drop-shadow(0 0 16px rgba(168, 85, 247, 0.8))" }}
              />
            </div>
            <div className="eyebrow" style={{ justifyContent: "center" }}>TEACHER / QP SETTER ACCESS</div>
            <h2 style={{ margin: "14px 0" }}>QP Setter Sign In</h2>
            <p className="muted" style={{ marginBottom: "24px", fontSize: "14px" }}>
              Enter your teacher username and password to manage tests and questions.
            </p>

            {loginError && (
              <div className="form-error" role="alert" style={{ marginBottom: "16px", textAlign: "left" }}>
                {loginError}
              </div>
            )}

            <form onSubmit={handleSignIn} style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "7px", fontSize: "12px", fontWeight: 600, color: "#d8b4fe" }}>
                Username
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Teacher"
                  style={{
                    height: "44px",
                    border: "1.5px solid rgba(168, 85, 247, 0.35)",
                    borderRadius: "10px",
                    padding: "0 14px",
                    font: "inherit",
                    color: "#ffffff",
                    background: "rgba(12, 4, 28, 0.85)",
                  }}
                />
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "7px", fontSize: "12px", fontWeight: 600, color: "#d8b4fe" }}>
                Password
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  style={{
                    height: "44px",
                    border: "1.5px solid rgba(168, 85, 247, 0.35)",
                    borderRadius: "10px",
                    padding: "0 14px",
                    font: "inherit",
                    color: "#ffffff",
                    background: "rgba(12, 4, 28, 0.85)",
                  }}
                />
              </label>

              <button
                className="button auth-submit"
                type="submit"
                disabled={loggingIn}
                style={{ marginTop: "8px", width: "100%", justifyContent: "center" }}
              >
                {loggingIn ? "Signing In..." : "Sign In to QP Setter Portal"}
              </button>
            </form>
          </section>
        ) : (
          <>
            {message && <div className="form-error" role="status">{message}</div>}
            <section className="dashboard-grid">
              <article className="metric-card"><span>Tests</span><strong>{tests.length}</strong></article>
              <article className="metric-card"><span>Questions</span><strong>{questions.length}</strong></article>
              <article className="metric-card"><span>Role</span><strong>{user?.role}</strong></article>
            </section>
            <nav className="admin-tabs">
              <button type="button" className={section === "tests" ? "active" : ""} onClick={() => setSection("tests")}>
                Tests
              </button>
              <button type="button" className={section === "questions" ? "active" : ""} onClick={() => setSection("questions")}>
                Questions
              </button>
            </nav>
            <ContentManager
              apiBase="/qp"
              section={section}
              tests={tests}
              questions={questions}
              onRefreshTests={refreshTests}
              onRefreshQuestions={refreshQuestions}
              setMessage={setMessage}
            />
          </>
        )}
      </main>
    </div>
  );
}
