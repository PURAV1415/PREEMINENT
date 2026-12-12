import { load } from "@cashfreepayments/cashfree-js";
import { ArrowRight, Atom, Award, BarChart3, BookOpen, Calculator, CheckCircle2, Dna, Flame, FlaskConical, Gauge, GraduationCap, Home as HomeIcon, Layers, Menu, ShieldCheck, ShoppingCart, Sparkles, X } from "lucide-react";
import { FormEvent, lazy, ReactNode, Suspense, useEffect, useState } from "react";
import { Link, Navigate, Outlet, Route, Routes, useLocation, useParams } from "react-router-dom";
import { readJson } from "./api";
import { ContentManager, ManagedQuestion, ManagedTest } from "./components/ContentManager";
import { PREMIUM_ENABLED } from "./config";
import { getExamLabel, normalizeDifficultyCode, normalizeExamCode } from "./exams";
import { getNcertChapterInfo } from "./ncertChapters";

const QpSetterPage = lazy(() => import("./pages/QpSetterPage"));

const exams = ["JEE Main", "JEE Advanced", "MHT-CET", "NEET UG"];
const tracks = [
  { title: "Class 11 — JEE", description: "Build strong fundamentals with focused practice.", icon: BookOpen, path: "/difficulty?class=CLASS_11&exam=JEE" },
  { title: "Class 11 — MHT-CET", description: "Master concepts early and stay exam-ready.", icon: Sparkles, path: "/difficulty?class=CLASS_11&exam=MHT_CET" },
  { title: "Class 12 — JEE", description: "Simulate the pressure of the real examination.", icon: BarChart3, path: "/difficulty?class=CLASS_12&exam=JEE" },
  { title: "Class 12 — MHT-CET", description: "Turn preparation into measurable progress.", icon: ShieldCheck, path: "/difficulty?class=CLASS_12&exam=MHT_CET" },
];

export function BrandLogo() {
  return (
    <div className="brand">
      <div className="brand-logo-container">
        <img src="/logo.png" alt="PREEMINENT" className="brand-logo-img" />
      </div>
      <div className="brand-text-block">
        <span className="brand-title">PREEMINENT</span>
        <span className="brand-tagline">
          <span className="tagline-dash">—</span> LEARN • PREPARE • ACHIEVE <span className="tagline-dash">—</span>
        </span>
      </div>
    </div>
  );
}

export function ChooseYourClass() {
  return (
    <section className="class-selection-section">
      <div className="cosmic-sparkle-stars" aria-hidden="true">
        <span className="star-point star-p1">✦</span>
        <span className="star-point star-p2">✦</span>
        <span className="star-point star-p3">✦</span>
        <span className="star-point star-p4">✦</span>
        <span className="star-point star-p5">✦</span>
        <span className="star-dot dot-1" />
        <span className="star-dot dot-2" />
        <span className="star-dot dot-3" />
        <span className="star-dot dot-4" />
        <div className="shooting-arc arc-right" />
      </div>

      <div className="class-section-header">
        <h2 className="class-main-title">Choose Your Class</h2>
        <div className="title-swoosh-wrap">
          <svg viewBox="0 0 340 24" className="title-swoosh-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="titleSwooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.2" />
                <stop offset="30%" stopColor="#a855f7" />
                <stop offset="70%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#e879f9" stopOpacity="0.8" />
              </linearGradient>
              <filter id="swooshGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <path d="M 12 18 C 90 2 240 4 330 14" stroke="url(#titleSwooshGrad)" strokeWidth="4.5" strokeLinecap="round" filter="url(#swooshGlow)" />
          </svg>
        </div>
      </div>

      <div className="class-cards-container">
        {/* Card 1: 11th JEE */}
        <Link to="/difficulty?class=CLASS_11&exam=JEE" className="class-glow-card" aria-label="Class 11th JEE">
          <div className="card-burst-accents left-burst" aria-hidden="true">
            <span className="burst-dash" />
            <span className="burst-dash" />
            <span className="burst-dash" />
          </div>
          <div className="card-inner-glow" />
          <div className="class-number-wrap">
            <span className="class-number">11</span>
            <span className="class-th">th</span>
          </div>
          <div className="card-swoosh-wrap">
            <svg viewBox="0 0 160 20" className="card-swoosh-svg" fill="none">
              <path d="M 8 15 Q 75 3 152 14" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="class-pill-badge">11th JEE</div>
          <div className="class-card-icon">
            <BookOpen size={46} strokeWidth={2.2} />
          </div>
        </Link>

        {/* Card 2: 11th MHT-CET */}
        <Link to="/difficulty?class=CLASS_11&exam=MHT_CET" className="class-glow-card" aria-label="Class 11th MHT-CET">
          <div className="card-burst-accents right-burst" aria-hidden="true">
            <span className="burst-dash" />
            <span className="burst-dash" />
            <span className="burst-dash" />
          </div>
          <div className="card-inner-glow" />
          <div className="class-number-wrap">
            <span className="class-number">11</span>
            <span className="class-th">th</span>
          </div>
          <div className="card-swoosh-wrap">
            <svg viewBox="0 0 160 20" className="card-swoosh-svg" fill="none">
              <path d="M 8 15 Q 75 3 152 14" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="class-pill-badge">11th MHT-CET</div>
          <div className="class-card-icon">
            <Sparkles size={46} strokeWidth={2.2} />
          </div>
        </Link>

        {/* Card 3: 12th JEE */}
        <Link to="/difficulty?class=CLASS_12&exam=JEE" className="class-glow-card" aria-label="Class 12th JEE">
          <div className="card-burst-accents left-burst" aria-hidden="true">
            <span className="burst-dash" />
            <span className="burst-dash" />
            <span className="burst-dash" />
          </div>
          <div className="card-inner-glow" />
          <div className="class-number-wrap">
            <span className="class-number">12</span>
            <span className="class-th">th</span>
          </div>
          <div className="card-swoosh-wrap">
            <svg viewBox="0 0 160 20" className="card-swoosh-svg" fill="none">
              <path d="M 8 15 Q 75 3 152 14" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="class-pill-badge">12th JEE</div>
          <div className="class-card-icon">
            <GraduationCap size={46} strokeWidth={2.2} />
          </div>
        </Link>

        {/* Card 4: 12th MHT-CET */}
        <Link to="/difficulty?class=CLASS_12&exam=MHT_CET" className="class-glow-card" aria-label="Class 12th MHT-CET">
          <div className="card-burst-accents right-burst" aria-hidden="true">
            <span className="burst-dash" />
            <span className="burst-dash" />
            <span className="burst-dash" />
          </div>
          <div className="card-inner-glow" />
          <div className="class-number-wrap">
            <span className="class-number">12</span>
            <span className="class-th">th</span>
          </div>
          <div className="card-swoosh-wrap">
            <svg viewBox="0 0 160 20" className="card-swoosh-svg" fill="none">
              <path d="M 8 15 Q 75 3 152 14" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="class-pill-badge">12th MHT-CET</div>
          <div className="class-card-icon">
            <ShieldCheck size={46} strokeWidth={2.2} />
          </div>
        </Link>
      </div>

      {/* Billowing Purple Nebula Clouds at bottom */}
      <div className="purple-clouds-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="clouds-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cloudBackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#2e1065" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#581c87" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="cloudMidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7e22ce" stopOpacity="0.75" />
              <stop offset="30%" stopColor="#6b21a8" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#9333ea" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="cloudFrontGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.7" />
              <stop offset="25%" stopColor="#c084fc" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.8" />
              <stop offset="85%" stopColor="#a855f7" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path d="M 0 240 L 0 130 C 80 80, 190 120, 290 85 C 410 40, 540 100, 700 70 C 880 35, 1040 110, 1190 65 C 1310 30, 1380 90, 1440 100 L 1440 240 Z" fill="url(#cloudBackGrad)" />
          <path d="M 0 240 L 0 160 C 110 110, 220 150, 340 125 C 480 95, 610 160, 760 130 C 920 100, 1070 170, 1220 125 C 1330 90, 1390 145, 1440 135 L 1440 240 Z" fill="url(#cloudMidGrad)" />
          <path d="M 0 240 L 0 190 C 130 160, 240 210, 390 180 C 560 150, 690 220, 850 185 C 1020 150, 1180 215, 1310 180 C 1380 160, 1420 185, 1440 180 L 1440 240 Z" fill="url(#cloudFrontGrad)" />
        </svg>
      </div>
    </section>
  );
}

export function App() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route element={<RequireAuth />}>
        <Route path="/home" element={<Home menuOpen={menuOpen} setMenuOpen={setMenuOpen} />} />
        <Route path="/difficulty" element={<PageShell title="Difficulty Level"><DifficultySelectionPage /></PageShell>} />
        <Route path="/subjects" element={<PageShell title="Subject Selection"><SubjectSelectionPage /></PageShell>} />
        <Route path="/series" element={<PageShell title="Test Series"><SeriesPage /></PageShell>} />
        <Route path="/test/:id" element={<TestPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
      <Route path="/admin" element={<AdminPage />} />
      <Route
        path="/qp-setter"
        element={
          <Suspense fallback={<PageShell title="QP Setter"><p className="muted">Loading...</p></PageShell>}>
            <QpSetterPage />
          </Suspense>
        }
      />
      <Route path="/teacher" element={<Navigate to="/qp-setter" replace />} />
      <Route path="/pricing" element={PREMIUM_ENABLED ? <PageShell title="Pricing"><PricingPage /></PageShell> : <Navigate to="/series" replace />} />
      <Route path="/payment-status" element={PREMIUM_ENABLED ? <PageShell title="Payment Status"><PaymentStatusPage /></PageShell> : <Navigate to="/series" replace />} />
      <Route path="/about" element={<PageShell title="About"><SimplePage title="About PREEMINENT" text="Structured practice and honest performance insights for competitive exam preparation." /></PageShell>} />
      <Route path="/contact" element={<PageShell title="Contact"><SimplePage title="Contact" text="Configure a support address and contact workflow before production launch." /></PageShell>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function RequireAuth() {
  const location = useLocation();
  const [status, setStatus] = useState<"loading" | "authenticated" | "anonymous">("loading");

  useEffect(() => {
    let active = true;
    fetch(`${apiUrl}/auth/me`, { credentials: "include" })
      .then((response) => {
        if (active) setStatus(response.ok ? "authenticated" : "anonymous");
      })
      .catch(() => {
        if (active) setStatus("anonymous");
      });
    return () => {
      active = false;
    };
  }, [location.pathname]);

  if (status === "loading") {
    return (
      <PageShell title="Loading">
        <p className="muted">Checking your session...</p>
      </PageShell>
    );
  }

  if (status === "anonymous") {
    const redirect = `${location.pathname}${location.search}`;
    return <Navigate to={`/login?redirect=${encodeURIComponent(redirect)}`} replace />;
  }

  return <Outlet />;
}

function Home({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/home" aria-label="PREEMINENT home">
          <BrandLogo />
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          <a href="#series">Test Series</a>
          <a href="#approach">Our approach</a>
          <Link to="/qp-setter" style={{ color: "#c084fc", fontWeight: 700 }}>QP Setter</Link>
          <Link to="/admin" style={{ color: "#c084fc", fontWeight: 700 }}>Admin</Link>
          <Link to="/dashboard">Dashboard</Link>
          <button
            className="text-link"
            style={{ background: "none", border: "none", cursor: "pointer", font: "inherit", padding: 0 }}
            onClick={async () => {
              await fetch(`${apiUrl}/auth/logout`, { method: "POST", credentials: "include" });
              window.location.href = "/login";
            }}
          >
            Sign out
          </button>
          <Link className="btn-pill-home" to="/home"><HomeIcon size={15} /><span>Home</span></Link>
          {PREMIUM_ENABLED && <Link className="btn-pill-purchase" to="/pricing"><ShoppingCart size={15} /><span>Purchase</span></Link>}
        </nav>
      </header>

      <main>
        <ChooseYourClass />

        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Built for ambitious learners</div>
            <h1>Prepare smarter.<br /><em>Perform better.</em><br />Rise above.</h1>
            <p className="hero-text">Structured test series, real exam simulations, and detailed performance analytics for your competitive exam journey.</p>
            <div className="hero-actions">
              <a className="button" href="#series">Explore test series <ArrowRight size={17} /></a>
              <Link className="text-link" to="/register">Create free account <ArrowRight size={16} /></Link>
            </div>
            <div className="exam-strip">
              {exams.map((exam) => <span key={exam}><CheckCircle2 size={15} />{exam}</span>)}
            </div>
          </div>
          <div className="hero-panel" aria-label="Performance preview">
            <div className="panel-orb orb-one" /><div className="panel-orb orb-two" />
            <div className="panel-top"><span>Performance overview</span><span className="preview-dot">Example</span></div>
            <div className="score-row"><div><small>Your score</small><strong>--</strong><span className="positive">Available after your first test</span></div><div className="score-ring">--<span>%</span></div></div>
            <div className="chart empty-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><div className="chart-line" /></div>
            <div className="panel-footer"><span>Strongest subject <b>Not yet measured</b></span><span>Tests completed <b>0</b></span></div>
          </div>
        </section>

        <section className="trust-row"><span>Focused preparation for</span>{exams.map((exam) => <b key={exam}>{exam}</b>)}</section>

        <section className="section" id="series">
          <div className="section-heading"><div><div className="eyebrow">Find your path</div><h2>Start where you are.<br /><em>Go where you want.</em></h2></div><p>Choose your class and examination to discover a focused preparation path that grows with you.</p></div>
          <div className="track-grid">{tracks.map(({ title, description, icon: Icon, path }) => <Link className="track-card" to={path} key={title}><span className="track-icon"><Icon size={20} /></span><h3>{title}</h3><p>{description}</p><span className="card-arrow"><ArrowRight size={17} /></span></Link>)}</div>
        </section>

        <section className="approach section" id="approach">
          <div className="approach-card"><div className="eyebrow">A better way to prepare</div><h2>Every attempt tells<br />you <em>what to do next.</em></h2><p>Stop guessing. PREEMINENT turns every test into a clear, actionable study plan with honest insights into your strengths and gaps.</p><Link className="text-link light" to="/register">See how it works <ArrowRight size={16} /></Link></div>
          <div className="approach-points"><div><span>01</span><h3>Practice with purpose</h3><p>Exam-style tests built around the concepts that matter most.</p></div><div><span>02</span><h3>Measure what matters</h3><p>Know your speed, accuracy, and chapter-level performance.</p></div><div><span>03</span><h3>Improve every day</h3><p>Use your data to focus your time where it creates the biggest gains.</p></div></div>
        </section>

        {PREMIUM_ENABLED && <section className="pricing-banner" id="pricing"><div><div className="eyebrow">Simple, focused, fair</div><h2>Serious preparation.<br /><em>One clear plan.</em></h2></div><div className="price"><strong>₹500</strong><span>/ premium access</span><p>Payment is securely processed through Cashfree Hosted Checkout.</p><Link className="button" to="/pricing">Purchase now <ArrowRight size={17} /></Link></div></section>}
      </main>
      <footer>
        <Link to="/home" aria-label="PREEMINENT home"><BrandLogo /></Link>
        <span>© {new Date().getFullYear()} PREEMINENT. Prepare with intent.</span>
        <span>Built for the next attempt.</span>
      </footer>
      <div className="founder-attribution">founder:-riddhimanerpagare</div>
    </div>
  );
}

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "/api";

function PageShell({ title, children }: { title: string; children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    fetch(`${apiUrl}/auth/me`, { credentials: "include" })
      .then((res) => (res.ok ? readJson<{ user?: { name: string; role: string } }>(res) : null))
      .then((data) => setCurrentUser(data?.user ?? null))
      .catch(() => setCurrentUser(null));
  }, []);

  return (
    <div className="app-shell inner-shell">
      <header className="site-header">
        <Link to="/home" aria-label="PREEMINENT home">
          <BrandLogo />
        </Link>
        <nav className="main-nav">
          <Link className="btn-pill-home" to="/home"><HomeIcon size={15} /><span>Home</span></Link>
          <Link to="/series">Test Series</Link>
          {PREMIUM_ENABLED && <Link className="btn-pill-purchase" to="/pricing"><ShoppingCart size={15} /><span>Purchase</span></Link>}
          <Link to="/qp-setter" style={{ color: "#c084fc", fontWeight: 700 }}>QP Setter</Link>
          <Link to="/admin" style={{ color: "#c084fc", fontWeight: 700 }}>Admin</Link>
          {currentUser ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button
                className="text-link"
                style={{ background: "none", border: "none", cursor: "pointer", font: "inherit", padding: 0 }}
                onClick={async () => {
                  await fetch(`${apiUrl}/auth/logout`, { method: "POST", credentials: "include" });
                  window.location.href = "/login";
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="nav-login" to="/login">Log in</Link>
              <Link className="button button-small" to="/register">Start preparing</Link>
            </>
          )}
        </nav>
      </header>
      <main className="inner-main">
        <div className="page-heading"><div className="eyebrow">PREEMINENT</div><h1>{title}</h1></div>
        {children}
      </main>
      <footer>
        <Link to="/home" aria-label="PREEMINENT home"><BrandLogo /></Link>
        <span>© {new Date().getFullYear()} PREEMINENT. Prepare with intent.</span>
        <span>Built for the next attempt.</span>
      </footer>
      <div className="founder-attribution">founder:-riddhimanerpagare</div>
    </div>
  );
}

const DIFFICULTY_LEVELS = [
  {
    key: "BASIC",
    name: "Basic",
    tagline: "Core concepts & foundational accuracy",
    icon: Layers,
  },
  {
    key: "MODERATE",
    name: "Moderate",
    tagline: "Standard exam-level practice & speed",
    icon: Gauge,
  },
  {
    key: "HARD",
    name: "Hard",
    tagline: "Challenging & rank-booster problems",
    icon: Flame,
  },
];

function DifficultySelectionPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const classParam = searchParams.get("class") || "CLASS_11";
  const examParam = searchParams.get("exam") || "JEE";

  const displayClass = classParam === "CLASS_12" ? "12th" : "11th";
  const chooseJeeExam = normalizeExamCode(examParam) === "JEE_MAIN" && examParam.toUpperCase() === "JEE";
  const displayExam = chooseJeeExam ? "JEE" : getExamLabel(examParam);

  return (
    <div className="subject-selection-container">
      <div className="subject-selection-context">
        <span className="series-tag" style={{ fontSize: "14px", padding: "6px 18px" }}>
          Target: {displayClass} {displayExam}
        </span>
        <Link to="/home" className="text-link" style={{ fontSize: "13px", color: "#c084fc", textDecoration: "underline" }}>
          ← Change Class / Exam
        </Link>
      </div>

      {chooseJeeExam ? (
        <div className="subject-cards-grid difficulty-cards-grid">
          {[
            { code: "JEE_MAIN", name: "JEE Main", tagline: "Build speed and accuracy for JEE Main." },
            { code: "JEE_ADVANCED", name: "JEE Advanced", tagline: "Practice deeper, multi-step problem solving." },
          ].map((exam) => (
            <Link
              to={`/difficulty?class=${classParam}&exam=${exam.code}`}
              key={exam.code}
              className="class-glow-card subject-glow-card"
              aria-label={`${exam.name} for ${displayClass}`}
            >
              <div className="card-inner-glow" />
              <div className="subject-card-icon-wrap"><GraduationCap size={48} strokeWidth={2.2} /></div>
              <h2 className="subject-card-title">{exam.name}</h2>
              <div className="subject-pill-badge">{displayClass}</div>
              <p className="subject-card-tagline">{exam.tagline}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="subject-cards-grid difficulty-cards-grid">
          {DIFFICULTY_LEVELS.map((level) => {
            const Icon = level.icon;
            return (
              <Link
                to={`/subjects?class=${classParam}&exam=${examParam}&difficulty=${level.key}`}
                key={level.key}
                className="class-glow-card subject-glow-card"
                aria-label={`${level.name} difficulty for ${displayClass} ${displayExam}`}
              >
                <div className="card-burst-accents left-burst" aria-hidden="true">
                  <span className="burst-dash" />
                  <span className="burst-dash" />
                  <span className="burst-dash" />
                </div>
                <div className="card-inner-glow" />
                <div className="subject-card-icon-wrap">
                  <Icon size={48} strokeWidth={2.2} />
                </div>
                <h2 className="subject-card-title">{level.name}</h2>
                <div className="subject-pill-badge">{displayClass} {displayExam}</div>
                <p className="subject-card-tagline">{level.tagline}</p>
              </Link>
            );
          })}
        </div>
      )}

      {!chooseJeeExam && (
        <section style={{ marginTop: "32px" }}>
          <h2>Mock Test</h2>
          <p className="muted">Practice a complete exam without choosing a difficulty level.</p>
          <div className="subject-cards-grid difficulty-cards-grid">
            <Link
              to={`/series?class=${classParam}&exam=${examParam}&type=mock`}
              className="class-glow-card subject-glow-card"
              aria-label={`${displayExam} mock tests for ${displayClass}`}
            >
              <div className="card-inner-glow" />
              <div className="subject-card-icon-wrap"><Award size={48} strokeWidth={2.2} /></div>
              <h2 className="subject-card-title">{displayExam} Mock Test</h2>
              <div className="subject-pill-badge">{displayClass}</div>
              <p className="subject-card-tagline">Full-length timed exam simulation</p>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function SubjectSelectionPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const classParam = searchParams.get("class") || "CLASS_11";
  const examParam = searchParams.get("exam") || "JEE";
  const difficultyParam = searchParams.get("difficulty") || "";

  const displayClass = classParam === "CLASS_12" ? "12th" : "11th";
  const displayExam = getExamLabel(examParam);
  const displayDifficulty = difficultyParam
    ? difficultyParam.charAt(0).toUpperCase() + difficultyParam.slice(1).toLowerCase()
    : "";
  const diffQuery = difficultyParam ? `&difficulty=${difficultyParam}` : "";

  const isNeet = normalizeExamCode(examParam) === "NEET_UG";
  const thirdSubject = isNeet
    ? {
        name: "Biology",
        tagline: "Botany, Zoology & NCERT mastery",
        icon: Dna,
        path: `/series?class=${classParam}&exam=${examParam}${diffQuery}&subject=Biology`,
      }
    : {
        name: "Mathematics",
        tagline: "Problem solving & speed practice",
        icon: Calculator,
        path: `/series?class=${classParam}&exam=${examParam}${diffQuery}&subject=Mathematics`,
      };

  const subjects = [
    {
      name: "Physics",
      tagline: "Concepts, numericals & problem sets",
      icon: Atom,
      path: `/series?class=${classParam}&exam=${examParam}${diffQuery}&subject=Physics`,
    },
    {
      name: "Chemistry",
      tagline: "Organic, Inorganic & Physical sets",
      icon: FlaskConical,
      path: `/series?class=${classParam}&exam=${examParam}${diffQuery}&subject=Chemistry`,
    },
    thirdSubject,
  ];

  return (
    <div className="subject-selection-container">
      <div className="subject-selection-context">
        <span className="series-tag" style={{ fontSize: "14px", padding: "6px 18px" }}>
          Target: {displayClass} {displayExam}{displayDifficulty ? ` · ${displayDifficulty}` : ""}
        </span>
        <Link
          to={`/difficulty?class=${classParam}&exam=${examParam}`}
          className="text-link"
          style={{ fontSize: "13px", color: "#c084fc", textDecoration: "underline" }}
        >
          ← Change Difficulty
        </Link>
      </div>

      <div className="subject-cards-grid difficulty-cards-grid">
        {subjects.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              to={item.path}
              key={item.name}
              className="class-glow-card subject-glow-card"
              aria-label={`${item.name} for ${displayClass} ${displayExam}`}
            >
              <div className="card-burst-accents left-burst" aria-hidden="true">
                <span className="burst-dash" />
                <span className="burst-dash" />
                <span className="burst-dash" />
              </div>
              <div className="card-inner-glow" />
              <div className="subject-card-icon-wrap">
                <Icon size={48} strokeWidth={2.2} />
              </div>
              <h2 className="subject-card-title">{item.name}</h2>
              <div className="subject-pill-badge">{displayClass} {displayExam}</div>
              <p className="subject-card-tagline">{item.tagline}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function isMockTest(test: { type?: string; name: string; subject?: unknown }) {
  const type = test.type?.toUpperCase();
  return type === "MOCK" || type === "FULL_LENGTH" || test.name.toLowerCase().includes("mock") || !test.subject;
}

function SeriesPage() {
  const [tests, setTests] = useState<Array<{
    id: string;
    name: string;
    exam: string;
    academicClass: string;
    description?: string | null;
    difficulty?: string;
    type?: string;
    subscriptionRequired: boolean;
    durationMinutes: number;
    subject?: { id: string; name: string } | null;
    _count: { questions: number };
  }>>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const classFilter = searchParams.get("class");
  const examFilter = searchParams.get("exam");
  const difficultyFilter = searchParams.get("difficulty");
  const subjectFilter = searchParams.get("subject");
  const typeFilter = searchParams.get("type");
  const isMockFilter = typeFilter?.toLowerCase() === "mock";
  const effectiveDifficultyFilter = isMockFilter ? null : difficultyFilter;

  useEffect(() => {
    fetch(`${apiUrl}/tests`, { credentials: "include" })
      .then((response) => response.ok ? readJson<{ tests?: typeof tests }>(response) : { tests: [] })
      .then((data) => setTests(data?.tests ?? []))
      .catch(() => setTests([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredTests = tests.filter((t) => {
    if (classFilter) {
      const c = classFilter.toLowerCase().replace("class_", "");
      const tc = (t.academicClass || "").toLowerCase().replace("class_", "");
      if (t.academicClass !== classFilter && !tc.includes(c)) return false;
    }
    if (examFilter) {
      if (normalizeExamCode(t.exam) !== normalizeExamCode(examFilter)) return false;
    }
    if (effectiveDifficultyFilter) {
      const testDiff = normalizeDifficultyCode(t.difficulty || "MODERATE");
      if (testDiff !== normalizeDifficultyCode(effectiveDifficultyFilter)) return false;
    }
    if (subjectFilter) {
      const sf = subjectFilter.toLowerCase();
      const matchSub =
        (t.subject?.name && t.subject.name.toLowerCase().includes(sf)) ||
        t.name.toLowerCase().includes(sf);
      if (!matchSub) return false;
    }
    if (typeFilter) {
      const tf = typeFilter.toLowerCase();
      if (tf === "mock") {
        if (!isMockTest(t)) return false;
      } else {
        if (!t.type?.toLowerCase().includes(tf)) return false;
      }
    } else if (isMockTest(t)) {
      return false;
    }
    return true;
  });
  const testsByCanonicalName = new Map<string, (typeof tests)[number]>();
  for (const test of filteredTests) {
    const difficulty = normalizeDifficultyCode(test.difficulty || "MODERATE");
    const canonicalName = test.name.replace(/\((?:EASY|BASIC|MEDIUM|MODERATE|HARD)\b/i, "(");
    const key = [
      normalizeExamCode(test.exam),
      test.academicClass,
      test.subject?.name ?? "",
      difficulty,
      canonicalName,
    ].join("|");
    const existing = testsByCanonicalName.get(key);
    const hasMoreQuestions = !existing || test._count.questions > existing._count.questions;
    const isCanonicalDifficulty = test.difficulty?.toUpperCase() === difficulty;
    const existingIsCanonicalDifficulty = existing?.difficulty?.toUpperCase() === difficulty;
    const sameCountHasCanonicalDifficulty =
      existing &&
      test._count.questions === existing._count.questions &&
      isCanonicalDifficulty &&
      !existingIsCanonicalDifficulty;
    if (hasMoreQuestions || sameCountHasCanonicalDifficulty) {
      testsByCanonicalName.set(key, test);
    }
  }
  const difficultySortOrder = (difficulty: string) => {
    switch (normalizeDifficultyCode(difficulty)) {
      case "BASIC":
        return 0;
      case "MODERATE":
        return 1;
      case "HARD":
        return 2;
      default:
        return 3;
    }
  };
  const displayTests = [...testsByCanonicalName.values()].sort((a, b) => {
    const examDifference = normalizeExamCode(a.exam).localeCompare(normalizeExamCode(b.exam));
    if (examDifference !== 0) return examDifference;

    const classA = Number(a.academicClass.match(/\d+/)?.[0] ?? 0);
    const classB = Number(b.academicClass.match(/\d+/)?.[0] ?? 0);
    if (classA !== classB) return classA - classB;

    const subjectDifference = (a.subject?.name ?? "").localeCompare(b.subject?.name ?? "");
    if (subjectDifference !== 0) return subjectDifference;

    const chapterA = getNcertChapterInfo(a.academicClass, a.subject?.name ?? "", a.name);
    const chapterB = getNcertChapterInfo(b.academicClass, b.subject?.name ?? "", b.name);
    if (chapterA && chapterB) {
      const chapterDifference = chapterA.first - chapterB.first || chapterA.last - chapterB.last;
      if (chapterDifference !== 0) return chapterDifference;
    } else if (chapterA || chapterB) {
      return chapterA ? -1 : 1;
    }

    if (!isMockFilter) {
      const difficultyDifference =
        difficultySortOrder(a.difficulty || "MODERATE") -
        difficultySortOrder(b.difficulty || "MODERATE");
      if (difficultyDifference !== 0) return difficultyDifference;
    }

    return a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
  });

  const hasFilter = Boolean(classFilter || examFilter || effectiveDifficultyFilter || subjectFilter || typeFilter);
  const displayClassLabel = classFilter ? (classFilter === "CLASS_12" ? "12th" : "11th") : "";
  const displayExamLabel = examFilter ? getExamLabel(examFilter) : "";
  const displayDifficultyLabel = effectiveDifficultyFilter
    ? effectiveDifficultyFilter.charAt(0).toUpperCase() + effectiveDifficultyFilter.slice(1).toLowerCase()
    : "";

  return (
    <section className="content-card">
      {hasFilter && (
        <div style={{ marginBottom: "22px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
          {classFilter && <span className="series-tag">Class {displayClassLabel}</span>}
          {examFilter && <span className="series-tag">{displayExamLabel}</span>}
          {effectiveDifficultyFilter && <span className="series-tag">{displayDifficultyLabel}</span>}
          {subjectFilter && <span className="series-tag">{subjectFilter}</span>}
          {isMockFilter && <span className="series-tag">Mock Test</span>}
          {classFilter && examFilter && (
            <Link
              to={
                isMockFilter
                  ? `/difficulty?class=${classFilter}&exam=${examFilter}`
                  : `/subjects?class=${classFilter}&exam=${examFilter}${effectiveDifficultyFilter ? `&difficulty=${effectiveDifficultyFilter}` : ""}`
              }
              style={{ color: "#c084fc", fontSize: "12px", textDecoration: "underline", marginLeft: "6px" }}
            >
              {isMockFilter ? "← Back to Difficulty" : "← Back to Subjects"}
            </Link>
          )}
          <Link to="/series" style={{ color: "#d8b4fe", fontSize: "12px", textDecoration: "underline", marginLeft: "6px" }}>
            Clear all filters
          </Link>
        </div>
      )}
      {loading ? (
        <p className="muted">Loading test series...</p>
      ) : displayTests.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={30} />
          <h2>No tests published yet</h2>
          <p>
            {subjectFilter || typeFilter || effectiveDifficultyFilter
              ? `No published ${displayDifficultyLabel ? `${displayDifficultyLabel.toLowerCase()} ` : ""}${subjectFilter || "mock"} tests found for Class ${displayClassLabel || "selected"} (${displayExamLabel || "exam"}).`
              : "Published test series will appear here once they are added by an administrator."}
          </p>
          {classFilter && examFilter && (
            <div style={{ marginTop: "16px" }}>
              <Link
                className="button button-small"
                to={
                  isMockFilter
                    ? `/difficulty?class=${classFilter}&exam=${examFilter}`
                    : `/subjects?class=${classFilter}&exam=${examFilter}${effectiveDifficultyFilter ? `&difficulty=${effectiveDifficultyFilter}` : ""}`
                }
              >
                {isMockFilter ? "← Choose another option" : "← Choose another subject"}
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="series-grid">
          {displayTests.map((test) => (
            <article className="series-card" key={test.id}>
              <span className="series-tag">
                {test.exam.replaceAll("_", " ")} · {isMockFilter
                  ? "Mock Test"
                  : normalizeDifficultyCode(test.difficulty || "MODERATE").charAt(0) + normalizeDifficultyCode(test.difficulty || "MODERATE").slice(1).toLowerCase()}
              </span>
              {PREMIUM_ENABLED && test.subscriptionRequired && <span className="series-tag">Premium required</span>}
              <h2>{getNcertChapterInfo(test.academicClass, test.subject?.name ?? "", test.name)?.displayName ?? test.name}</h2>
              {test.description && <p>{test.description}</p>}
              {PREMIUM_ENABLED && test.subscriptionRequired && (
                <p>
                  Requires an active subscription. <Link className="text-link" to="/pricing">View Premium plan</Link>
                </p>
              )}
              <p>
                {test.academicClass.replace("_", " ")} · {test.durationMinutes} minutes · {_count(test)}
              </p>
              <Link className="button button-small" to={`/test/${test.id}`}>
                Start test <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function _count(test: { _count: { questions: number } }) {
  return `${test._count.questions} ${test._count.questions === 1 ? "question" : "questions"}`;
}

type TestQuestion = {
  id: string;
  text: string;
  type: string;
  marks: number;
  negativeMarks: number;
  options: Array<{ id: string; label: string; text: string }>;
};

type BreakdownItem = {
  questionId: string;
  text: string;
  type: string;
  marks: number;
  negativeMarks: number;
  awardedMarks: number;
  userAnswer: string | number | string[] | null;
  correctAnswer: unknown;
  explanation: string | null;
  subject?: string | null;
  chapter?: string | null;
  difficulty?: string;
  options?: Array<{ label: string; text: string }>;
  isCorrect: boolean;
  isPartiallyCorrect: boolean;
  isAttempted: boolean;
};

function answerToText(answer: unknown, options?: Array<{ label: string; text: string }>): string {
  if (answer === null || answer === undefined || answer === "") return "No answer";
  const values = Array.isArray(answer) ? answer : [answer];
  if (values.length === 0) return "No answer";
  return values
    .map((value) => {
      const label = String(value);
      const option = options?.find((item) => item.label.toLowerCase() === label.toLowerCase());
      return option ? `${option.label}. ${option.text}` : label;
    })
    .join(", ");
}

type ChapterStat = {
  key: string;
  subject: string;
  chapter: string;
  total: number;
  correct: number;
  wrong: number;
  marksLost: number;
};

type DifficultyStat = {
  label: string;
  total: number;
  correct: number;
};

function analyseMistakes(breakdown: BreakdownItem[]) {
  const total = breakdown.length;
  const correct = breakdown.filter((item) => item.isCorrect);
  const partial = breakdown.filter((item) => item.isPartiallyCorrect);
  const attemptedWrong = breakdown.filter((item) => item.isAttempted && !item.isCorrect && !item.isPartiallyCorrect);
  const attemptedMisses = breakdown.filter((item) => item.isAttempted && !item.isCorrect);
  const skipped = breakdown.filter((item) => !item.isAttempted);
  const wrong = breakdown.filter((item) => !item.isCorrect && !item.isPartiallyCorrect);

  const penalty = attemptedWrong.reduce((sum, item) => sum + Math.max(0, -item.awardedMarks), 0);
  const lostToWrong = attemptedMisses.reduce(
    (sum, item) => sum + item.marks - Math.max(0, item.awardedMarks),
    0,
  );
  const lostToSkipped = skipped.reduce((sum, item) => sum + item.marks, 0);

  const chapterMap = new Map<string, ChapterStat>();
  for (const item of breakdown) {
    const subject = item.subject ?? "Unclassified";
    const chapter = item.chapter ?? "General";
    const key = `${subject}||${chapter}`;
    const stat = chapterMap.get(key) ?? { key, subject, chapter, total: 0, correct: 0, wrong: 0, marksLost: 0 };
    stat.total += 1;
    if (item.isCorrect) {
      stat.correct += 1;
    } else {
      stat.wrong += 1;
      stat.marksLost += item.marks - Math.max(0, item.awardedMarks);
    }
    chapterMap.set(key, stat);
  }
  const chapters = [...chapterMap.values()]
    .filter((stat) => stat.wrong > 0)
    .sort((a, b) => b.marksLost - a.marksLost || a.correct / a.total - b.correct / b.total);

  const difficultyMap = new Map<string, DifficultyStat>();
  for (const item of breakdown) {
    const raw = (item.difficulty ?? "MEDIUM").toUpperCase();
    const label = raw === "EASY" ? "Easy" : raw === "HARD" ? "Hard" : raw === "MEDIUM" ? "Medium" : raw;
    const stat = difficultyMap.get(label) ?? { label, total: 0, correct: 0 };
    stat.total += 1;
    if (item.isCorrect) stat.correct += 1;
    difficultyMap.set(label, stat);
  }
  const difficultyOrder = ["Easy", "Medium", "Hard"];
  const difficulties = [...difficultyMap.values()].sort(
    (a, b) => difficultyOrder.indexOf(a.label) - difficultyOrder.indexOf(b.label),
  );

  return {
    total,
    correct: correct.length,
    partial: partial.length,
    attemptedWrong,
    skipped,
    wrong,
    penalty,
    lostToWrong,
    lostToSkipped,
    accuracy: total ? Math.round((correct.length / total) * 100) : 0,
    chapters,
    difficulties,
  };
}

function MistakeAnalysis({ breakdown }: { breakdown: BreakdownItem[] }) {
  if (breakdown.length === 0) return null;
  const stats = analyseMistakes(breakdown);
  const hasMistakes = stats.wrong.length > 0;

  return (
    <section className="mistake-analysis" aria-label="Mistake analysis">
      <div className="mistake-analysis-head">
        <div>
          <div className="eyebrow">Performance analysis</div>
          <h3>Mistake analysis</h3>
          <p className="muted">
            {hasMistakes
              ? "Where you lost marks and what to revise before your next attempt."
              : "Every question was answered correctly. Keep this momentum going."}
          </p>
        </div>
        <div className={`accuracy-pill ${stats.accuracy >= 70 ? "good" : stats.accuracy >= 40 ? "fair" : "poor"}`}>
          <strong>{stats.accuracy}%</strong>
          <span>accuracy</span>
        </div>
      </div>

      <div className="mistake-summary">
        <article className="metric-card mistake-stat">
          <span>Correct</span>
          <strong style={{ color: "#4ade80" }}>{stats.correct}</strong>
          <small>of {stats.total} questions</small>
        </article>
        <article className="metric-card mistake-stat">
          <span>Wrong answers</span>
          <strong style={{ color: "#f87171" }}>{stats.attemptedWrong.length}</strong>
          <small>revisit the concepts below</small>
        </article>
        <article className="metric-card mistake-stat">
          <span>Negative penalty</span>
          <strong style={{ color: "#f87171" }}>{stats.penalty > 0 ? `-${stats.penalty}` : "0"}</strong>
          <small>marks deducted for wrong attempts</small>
        </article>
        <article className="metric-card mistake-stat">
          <span>Marks left on table</span>
          <strong style={{ color: "#fbbf24" }}>{stats.lostToWrong + stats.lostToSkipped}</strong>
          <small>
            {stats.lostToSkipped > 0
              ? `${stats.skipped.length} skipped (${stats.lostToSkipped} marks)`
              : "from attempted questions"}
          </small>
        </article>
      </div>

      {hasMistakes && (
        <div className="mistake-columns">
          <div className="mistake-panel">
            <h4>Weak chapters</h4>
            <p className="muted mistake-hint">Ranked by marks lost. These are your priority revisions.</p>
            <div className="chapter-list">
              {stats.chapters.map((chapter, index) => {
                const chapterAccuracy = chapter.total ? Math.round((chapter.correct / chapter.total) * 100) : 0;
                return (
                  <div className="chapter-row" key={chapter.key}>
                    <div className="chapter-row-head">
                      <div>
                        <strong>{chapter.chapter}</strong>
                        <span>
                          {chapter.subject} · {chapter.correct}/{chapter.total} correct
                        </span>
                      </div>
                      <div className="chapter-row-meta">
                        {index === 0 && <span className="focus-tag">Focus area</span>}
                        <b style={{ color: chapterAccuracy >= 50 ? "#fbbf24" : "#f87171" }}>
                          {chapter.marksLost > 0 ? `-${chapter.marksLost}` : "0"}
                        </b>
                      </div>
                    </div>
                    <div className="accuracy-bar">
                      <span
                        className={chapterAccuracy >= 50 ? "fair" : "poor"}
                        style={{ width: `${chapterAccuracy}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mistake-panel">
            <h4>Mistake breakdown</h4>
            <p className="muted mistake-hint">How the marks were lost this attempt.</p>
            <ul className="mistake-types">
              <li>
                <span>Concept gap (wrong answers)</span>
                <b>{stats.attemptedWrong.length}</b>
              </li>
              {stats.partial > 0 && (
                <li>
                  <span>Partial credit</span>
                  <b>{stats.partial}</b>
                </li>
              )}
              <li>
                <span>Skipped / time pressure</span>
                <b>{stats.skipped.length}</b>
              </li>
              <li>
                <span>Negative marking damage</span>
                <b style={{ color: "#f87171" }}>{stats.penalty > 0 ? `-${stats.penalty} marks` : "None"}</b>
              </li>
            </ul>

            <h4 style={{ marginTop: "18px" }}>Accuracy by difficulty</h4>
            <div className="chapter-list">
              {stats.difficulties.map((difficulty) => {
                const value = difficulty.total ? Math.round((difficulty.correct / difficulty.total) * 100) : 0;
                return (
                  <div className="chapter-row" key={difficulty.label}>
                    <div className="chapter-row-head">
                      <strong>{difficulty.label}</strong>
                      <span className="muted">
                        {difficulty.correct}/{difficulty.total} · {value}%
                      </span>
                    </div>
                    <div className="accuracy-bar">
                      <span
                        className={value >= 70 ? "good" : value >= 40 ? "fair" : "poor"}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {hasMistakes && (
        <div className="mistake-panel mistake-revisit">
          <h4>Questions to revisit</h4>
          <p className="muted mistake-hint">
            Your answer vs the correct answer. Open a question to read the explanation.
          </p>
          <div className="revisit-list">
            {stats.wrong.map((item) => {
              const number = breakdown.findIndex((entry) => entry.questionId === item.questionId) + 1;
              return (
                <details className="revisit-item" key={item.questionId}>
                  <summary>
                    <span className="revisit-number">{number}</span>
                    <span className="revisit-title">{item.text}</span>
                    <span className={`revisit-status ${item.isAttempted ? "wrong" : "skipped"}`}>
                      {item.isAttempted ? "Wrong" : "Skipped"}
                    </span>
                  </summary>
                  <div className="revisit-body">
                    {(item.chapter || item.subject) && (
                      <p className="muted" style={{ margin: "0 0 10px" }}>
                        {[item.subject, item.chapter].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <p>
                      <strong>Your answer:</strong>{" "}
                      <span className={item.isAttempted ? "answer-wrong" : "answer-muted"}>
                        {answerToText(item.userAnswer, item.options)}
                      </span>
                    </p>
                    <p>
                      <strong>Correct answer:</strong>{" "}
                      <span className="answer-correct">{answerToText(item.correctAnswer, item.options)}</span>
                    </p>
                    {item.explanation && (
                      <p className="revisit-explanation">
                        <strong>Explanation:</strong> {item.explanation}
                      </p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

type TestResult = {
  score: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  partiallyCorrectCount?: number;
  breakdown?: BreakdownItem[];
};

type TestMeta = {
  id: string;
  name: string;
  description: string | null;
  instructions: string | null;
  durationMinutes: number;
  exam: string;
  academicClass: string;
  _count: { questions: number };
};

function TestPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [testMeta, setTestMeta] = useState<TestMeta | null>(null);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [testName, setTestName] = useState("");
  const [instructions, setInstructions] = useState<string | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | number | string[]>>({});
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<TestResult | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch(`${apiUrl}/tests/${id}`, { credentials: "include" })
      .then((res) => (res.ok ? readJson<{ test?: TestMeta }>(res) : null))
      .then((data) => {
        if (data?.test) {
          setTestMeta(data.test);
          setTestName(data.test.name);
          setInstructions(data.test.instructions);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  async function startTest() {
    setLoading(true);
    setError("");
    const response = await fetch(`${apiUrl}/tests/${id}/start`, {
      method: "POST",
      credentials: "include",
    });
    const data = await readJson<{
      error?: string;
      attempt?: { id: string; endsAt: string };
      test?: { name: string; instructions: string | null };
      questions?: TestQuestion[];
      answers?: Record<string, string | number | string[]>;
    }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to start the test.");
    setAttemptId(data.attempt!.id);
    setEndsAt(data.attempt!.endsAt);
    setTestName(data.test!.name);
    setInstructions(data.test!.instructions);
    setQuestions(data.questions ?? []);
    setAnswers(data.answers ?? {});
    setMarkedForReview({});
    setStarted(true);
    setLoading(false);
  }

  async function quickStudentSignIn() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${apiUrl}/auth/dev-student`, { method: "POST", credentials: "include" });
      if (res.ok) {
        await startTest();
      } else {
        setError("Could not sign in as student.");
        setLoading(false);
      }
    } catch {
      setError("Network error signing in.");
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!started || !endsAt) return;
    const calculateTime = () => {
      const diff = Math.max(0, Math.floor((new Date(endsAt).getTime() - Date.now()) / 1000));
      setRemaining(diff);
      if (diff <= 0) {
        void submitTest();
      }
    };
    calculateTime();
    const timer = window.setInterval(calculateTime, 1000);
    return () => window.clearInterval(timer);
  }, [started, endsAt]);

  async function saveAnswer(questionId: string, value: string | number | string[] | null) {
    if (value === null) {
      const updated = { ...answers };
      delete updated[questionId];
      setAnswers(updated);
    } else {
      setAnswers((currentAnswers) => ({ ...currentAnswers, [questionId]: value }));
    }
    try {
      await fetch(`${apiUrl}/tests/attempts/${attemptId}/answers/${questionId}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ response: value }),
      });
    } catch {
      // offline or temporary network hitch
    }
  }

  function toggleMsq(questionId: string, label: string) {
    const currentVal = Array.isArray(answers[questionId]) ? (answers[questionId] as string[]) : [];
    const nextVal = currentVal.includes(label)
      ? currentVal.filter((l) => l !== label)
      : [...currentVal, label].sort();
    void saveAnswer(questionId, nextVal.length > 0 ? nextVal : null);
  }

  function clearCurrentAnswer() {
    if (!question) return;
    void saveAnswer(question.id, null);
  }

  function toggleMarkedForReview(questionId: string) {
    setMarkedForReview((current) => ({ ...current, [questionId]: !current[questionId] }));
  }

  function isAnswered(qId: string) {
    const ans = answers[qId];
    if (ans === undefined || ans === null || ans === "") return false;
    if (Array.isArray(ans) && ans.length === 0) return false;
    return true;
  }

  async function submitTest() {
    if (!attemptId || result) return;
    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/tests/attempts/${attemptId}/submit`, {
        method: "POST",
        credentials: "include",
      });
      const data = await readJson<{ error?: string; result?: TestResult }>(response);
      if (!response.ok) throw new Error(data.error ?? "Unable to submit the test.");
      setResult(data.result!);
    } finally {
      setLoading(false);
    }
  }

  const minutes = remaining !== null ? Math.floor(remaining / 60) : 0;
  const seconds = remaining !== null ? remaining % 60 : 0;
  const question = questions[current];

  if (loading && !started) return <PageShell title="Test"><p className="muted">Loading test details...</p></PageShell>;

  if (result) {
    const percentage = result.maxScore ? Math.round((result.score / result.maxScore) * 100) : 0;
    return (
      <PageShell title="Test result">
        <section className="content-card test-result">
          <div className="eyebrow">Attempt submitted</div>
          <h2>{testName}</h2>
          <div className="result-score"><strong>{percentage}%</strong><span>{result.score} / {result.maxScore} marks</span></div>
          <section className="dashboard-grid">
            <article className="metric-card"><span>Correct</span><strong style={{ color: "#4ade80" }}>{result.correctCount}</strong></article>
            {result.partiallyCorrectCount ? <article className="metric-card"><span>Partial credit</span><strong style={{ color: "#4ade80" }}>{result.partiallyCorrectCount}</strong></article> : null}
            <article className="metric-card"><span>Incorrect</span><strong style={{ color: "#f87171" }}>{result.incorrectCount}</strong></article>
            <article className="metric-card"><span>Unanswered</span><strong>{result.unansweredCount}</strong></article>
            <article className="metric-card"><span>Final Score</span><strong>{result.score}</strong></article>
          </section>

          <div style={{ display: "flex", gap: "14px", marginTop: "24px" }}>
            <Link className="button" to="/series">Back to test series</Link>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => setShowReview(!showReview)}
            >
              {showReview ? "Hide Solutions" : "Review Questions & Explanations"}
            </button>
          </div>

          {result.breakdown && <MistakeAnalysis breakdown={result.breakdown} />}

          {showReview && result.breakdown && (
            <div style={{ marginTop: "32px", borderTop: "1px solid rgba(168, 85, 247, 0.3)", paddingTop: "24px" }}>
              <h3 style={{ marginBottom: "18px" }}>Question-by-Question Review</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {result.breakdown.map((item, idx) => (
                  <article key={item.questionId} style={{ border: `1px solid ${item.isCorrect || item.isPartiallyCorrect ? "#22c55e" : item.isAttempted ? "#ef4444" : "rgba(168, 85, 247, 0.3)"}`, borderRadius: "10px", padding: "18px", background: item.isCorrect || item.isPartiallyCorrect ? "rgba(34, 197, 94, 0.12)" : item.isAttempted ? "rgba(239, 68, 68, 0.12)" : "rgba(18, 7, 42, 0.6)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <strong>Question {idx + 1} ({item.type})</strong>
                      <span style={{ fontSize: "12px", fontWeight: "bold", color: item.isCorrect || item.isPartiallyCorrect ? "#4ade80" : item.isAttempted ? "#f87171" : "#c084fc" }}>
                        {item.isCorrect
                          ? `+${item.awardedMarks} marks (Correct)`
                          : item.isPartiallyCorrect
                            ? `+${item.awardedMarks} marks (Partial credit)`
                            : item.isAttempted
                              ? `${item.awardedMarks} marks (Incorrect)`
                              : "0 marks (Unanswered)"}
                      </span>
                    </div>
                    <p style={{ margin: "8px 0 14px", fontSize: "15px" }}>{item.text}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "13px", margin: "10px 0" }}>
                      <div><strong>Your Answer:</strong> {answerToText(item.userAnswer, item.options)}</div>
                      <div><strong>Correct Answer:</strong> {answerToText(item.correctAnswer, item.options)}</div>
                    </div>
                    {item.explanation && (
                      <div className="test-instructions" style={{ marginTop: "12px", fontSize: "13px" }}>
                        <strong>Explanation:</strong> {item.explanation}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      </PageShell>
    );
  }

  if (!started) {
    return (
      <PageShell title={testMeta?.name ?? "Start test"}>
        <section className="content-card test-start">
          {error && <div className="form-error" role="alert">{error}</div>}
          <h2>{testMeta?.name ?? "Examination"}</h2>
          {testMeta?.description && <p>{testMeta.description}</p>}
          <div style={{ display: "flex", gap: "16px", margin: "16px 0", fontSize: "14px", color: "#d8b4fe" }}>
            <span><strong>Duration:</strong> {testMeta?.durationMinutes ?? 180} minutes</span>
            <span><strong>Questions:</strong> {testMeta?._count?.questions ?? 0}</span>
            <span><strong>Exam:</strong> {testMeta?.exam?.replaceAll("_", " ")}</span>
          </div>
          {testMeta?.instructions && (
            <div className="test-instructions" style={{ margin: "14px 0" }}>
              <strong>Instructions:</strong> {testMeta.instructions}
            </div>
          )}
          <p className="muted" style={{ fontSize: "13px" }}>Starting the test begins a timed attempt and tracks your answers.</p>
          <div style={{ display: "flex", gap: "14px", marginTop: "18px" }}>
            <button className="button" type="button" onClick={() => void startTest().catch((submissionError) => { setError(submissionError instanceof Error ? submissionError.message : "Unable to start the test."); setLoading(false); })}>Start test</button>
            <button className="button button-secondary" type="button" onClick={() => void quickStudentSignIn()}>⚡ One-Click Sign In & Start</button>
          </div>
        </section>
      </PageShell>
    );
  }

  if (!question) {
    return (
      <PageShell title={testName}>
        <section className="content-card test-result">
          <h2>No questions assigned</h2>
          <p className="muted">Ask the administrator to link questions to this test.</p>
          <button className="button" type="button" onClick={() => void submitTest().catch((submissionError) => setError(submissionError instanceof Error ? submissionError.message : "Unable to submit."))}>Submit attempt</button>
        </section>
      </PageShell>
    );
  }

  const answeredCount = Object.keys(answers).filter((k) => isAnswered(k)).length;
  const markedCount = questions.filter((item) => markedForReview[item.id]).length;

  return (
    <div className="test-runner">
      <header className="test-runner-header">
        <div><span>PREEMINENT</span><strong>{testName}</strong></div>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div className="test-timer">Time left <strong>{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}</strong></div>
          <button
            type="button"
            className="button button-small"
            style={{ background: "#ba3d3d" }}
            onClick={() => {
              if (window.confirm(`Submit test? You have answered ${answeredCount} of ${questions.length} questions.`)) {
                void submitTest().catch((err) => setError(err instanceof Error ? err.message : "Submit error"));
              }
            }}
          >
            Finish & Submit
          </button>
        </div>
      </header>
      <main className="test-runner-main">
        <aside className="question-palette">
          <h3>Questions</h3>
          <div style={{ fontSize: "12px", color: "#60708f", marginBottom: "10px" }}>Answered: {answeredCount}/{questions.length} · Marked: {markedCount}</div>
          <div>{questions.map((item, index) => <button key={item.id} type="button" className={`${current === index ? "active " : ""}${isAnswered(item.id) ? "answered " : ""}${markedForReview[item.id] ? "marked" : ""}`} onClick={() => setCurrent(index)}>{index + 1}</button>)}</div>
          <button
            type="button"
            className="button button-small"
            style={{ marginTop: "24px", width: "100%", background: "#ba3d3d", justifyContent: "center" }}
            onClick={() => {
              if (window.confirm(`Submit test now? You answered ${answeredCount} of ${questions.length} questions.`)) {
                void submitTest().catch((err) => setError(err instanceof Error ? err.message : "Submit error"));
              }
            }}
          >
            Submit Test
          </button>
        </aside>
        <section className="question-panel">
          {instructions && <p className="test-instructions">{instructions}</p>}
          <div className="question-meta"><span>Question {current + 1} of {questions.length} ({question.type})</span><span>{question.marks} marks · -{question.negativeMarks}</span></div>
          <h2>{question.text}</h2>
          {question.type === "NUMERIC" || question.type === "TEXT" ? (
            <input className="answer-input" value={String(answers[question.id] ?? "")} onChange={(event) => void saveAnswer(question.id, event.target.value)} placeholder="Enter numerical/text answer" />
          ) : question.type === "MSQ" ? (
            <div className="answer-options">
              {question.options.map((option) => {
                const currentArr = Array.isArray(answers[question.id]) ? (answers[question.id] as string[]) : [];
                const isSelected = currentArr.includes(option.label);
                return (
                  <label key={option.id} className={isSelected ? "selected" : ""}>
                    <input type="checkbox" checked={isSelected} onChange={() => toggleMsq(question.id, option.label)} />
                    <b>{option.label}</b><span>{option.text}</span>
                  </label>
                );
              })}
            </div>
          ) : (
            <div className="answer-options">
              {question.options.map((option) => (
                <label key={option.id} className={answers[question.id] === option.label ? "selected" : ""}>
                  <input type="radio" name={question.id} checked={answers[question.id] === option.label} onChange={() => void saveAnswer(question.id, option.label)} />
                  <b>{option.label}</b><span>{option.text}</span>
                </label>
              ))}
            </div>
          )}
          <div className="question-actions" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button type="button" className="button button-secondary" disabled={current === 0} onClick={() => setCurrent((index) => Math.max(0, index - 1))}>Previous</button>
              <button type="button" className="button button-secondary" onClick={() => toggleMarkedForReview(question.id)}>
                {markedForReview[question.id] ? "Unmark Review" : "Mark for Review"}
              </button>
              {isAnswered(question.id) && (
                <button type="button" className="text-link" style={{ color: "#ba3d3d", marginLeft: "12px" }} onClick={clearCurrentAnswer}>
                  Clear response
                </button>
              )}
            </div>
            {current < questions.length - 1 ? (
              <button type="button" className="button" onClick={() => setCurrent((index) => index + 1)}>Save & next</button>
            ) : (
              <button type="button" className="button" style={{ background: "#ba3d3d" }} onClick={() => {
                if (window.confirm(`Submit test now? You answered ${answeredCount} of ${questions.length} questions.`)) {
                  void submitTest().catch((submissionError) => setError(submissionError instanceof Error ? submissionError.message : "Unable to submit."));
                }
              }}>Submit test</button>
            )}
          </div>
          {error && <div className="form-error" role="alert" style={{ marginTop: "14px" }}>{error}</div>}
        </section>
      </main>
      <div className="founder-attribution">founder:-riddhimanerpagare</div>
    </div>
  );
}

function AuthPage({ mode }: { mode: "login" | "register" }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  const redirectParam = new URLSearchParams(location.search).get("redirect");
  const safeRedirect = redirectParam && redirectParam.startsWith("/") && !redirectParam.startsWith("//") ? redirectParam : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    for (const key of ["academicClass", "preferredExam"]) {
      if (payload[key] === "") delete payload[key];
    }
    if (mode === "register" && payload.password !== payload.confirmPassword) {
      setError("Passwords do not match.");
      setBusy(false);
      return;
    }
    try {
      const response = await fetch(`${apiUrl}/auth/${mode}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await readJson<{ error?: string }>(response);
      if (!response.ok) throw new Error(data.error ?? "Unable to continue.");
      const portal = payload.portal;
      window.location.href =
        mode === "login" && portal === "ADMIN"
          ? "/admin"
          : mode === "login" && portal === "TEACHER"
            ? "/qp-setter"
            : safeRedirect ?? "/home";
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Unable to continue.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <Link className="brand auth-brand" to="/"><BrandLogo /></Link>
      <main className="auth-card">
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "14px" }}>
          <img src="/logo.png" alt="PREEMINENT Logo" style={{ width: 72, height: 72, borderRadius: "50%", filter: "drop-shadow(0 0 14px rgba(168, 85, 247, 0.7))" }} />
        </div>
        <div className="eyebrow">{mode === "login" ? "WELCOME BACK" : "CREATE YOUR ACCOUNT"}</div>
        <h1>{mode === "login" ? "Continue preparing" : "Start preparing"}</h1>
        <p>{mode === "login" ? "Sign in with your username or email and password." : "Create a local student account to use PREEMINENT."}</p>

        <form onSubmit={submit}>
          {mode === "register" && <label>Full name<input name="name" autoComplete="name" required minLength={2} /></label>}
          <label>Username or Email address<input name="email" type="text" autoComplete="username" required /></label>
          <label>Password<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "register" ? 8 : 1} /></label>
          {mode === "login" && (
            <label>
              Login as
              <select name="portal">
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher (QP Setter)</option>
                <option value="ADMIN">Admin</option>
              </select>
            </label>
          )}
          {mode === "register" && <>
            <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" required /></label>
            <div className="form-grid"><label>Academic class<select name="academicClass"><option value="">Select</option><option value="CLASS_11">Class 11</option><option value="CLASS_12">Class 12</option></select></label><label>Preferred exam<select name="preferredExam"><option value="">Select</option><option value="JEE_MAIN">JEE Main</option><option value="JEE_ADVANCED">JEE Advanced</option><option value="MHT_CET">MHT-CET</option><option value="NEET_UG">NEET UG</option></select></label></div>
          </>}
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button auth-submit" type="submit" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}<ArrowRight size={16} /></button>
        </form>
        <p className="auth-switch">{mode === "login" ? "New to PREEMINENT?" : "Already have an account?"} <Link to={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Create account" : "Sign in"}</Link></p>
      </main>
      <div className="founder-attribution">founder:-riddhimanerpagare</div>
    </div>
  );
}

type RecentAttempt = {
  id: string;
  testId: string;
  testName: string;
  exam: string;
  status: string;
  startedAt: string;
  submittedAt: string | null;
  score: number | null;
  maxScore: number | null;
};

type DashboardData = {
  user: { id: string; name: string; email: string; role: string; profile: { academicClass: string | null; preferredExam: string | null } | null };
  metrics: { availableTests: number; completedTests: number; averageScore: string; subscription: string };
  recentAttempts: RecentAttempt[];
};

function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiUrl}/user/dashboard`, { credentials: "include" })
      .then((response) => (response.ok ? readJson<DashboardData>(response) : null))
      .then((d) => setData(d ?? null))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageShell title="Dashboard"><p className="muted">Loading dashboard...</p></PageShell>;
  if (!data?.user) return <Navigate to="/login" replace />;

  const { user, metrics, recentAttempts } = data;

  return (
    <PageShell title={`Welcome back, ${user.name}`}>
      <section className="dashboard-grid">
        <article className="metric-card"><span>Available tests</span><strong>{metrics.availableTests}</strong></article>
        <article className="metric-card"><span>Completed tests</span><strong>{metrics.completedTests}</strong></article>
        <article className="metric-card"><span>Average score</span><strong>{metrics.averageScore}</strong></article>
        {PREMIUM_ENABLED && <article className="metric-card"><span>Subscription</span><strong>{metrics.subscription}</strong></article>}
      </section>

      <section className="content-card">
        <h2>Your test attempts</h2>
        {recentAttempts.length === 0 ? (
          <div className="empty-state compact">
            <BookOpen size={26} />
            <p>No test attempts yet. Choose from our published test series to start preparing.</p>
            <Link className="text-link" to="/series">Browse test series <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <div className="admin-table">
            {recentAttempts.map((attempt) => (
              <article key={attempt.id}>
                <div>
                  <strong>{attempt.testName}</strong>
                  <span>{attempt.exam.replaceAll("_", " ")} · {new Date(attempt.startedAt).toLocaleDateString()}</span>
                </div>
                <b>{attempt.status}</b>
                <span>{attempt.score !== null ? `${attempt.score} / ${attempt.maxScore} marks` : "In progress"}</span>
                {attempt.status === "IN_PROGRESS" ? (
                  <Link className="button button-small" to={`/test/${attempt.testId}`}>Resume</Link>
                ) : (
                  <Link className="text-link" to={`/test/${attempt.testId}`}>Retake</Link>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
      <div style={{ marginTop: "24px", display: "flex", gap: "16px", alignItems: "center" }}>
        <button
          className="text-link logout-button"
          type="button"
          onClick={async () => {
            await fetch(`${apiUrl}/auth/logout`, { method: "POST", credentials: "include" });
            window.location.href = "/login";
          }}
        >
          Sign out
        </button>
        {user.role === "ADMIN" && <Link className="button button-small" to="/admin">Admin Portal</Link>}
        {user.role === "TEACHER" && <Link className="button button-small" to="/qp-setter">QP Setter Portal</Link>}
      </div>
    </PageShell>
  );
}

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  accountStatus: string;
};

function AdminPage() {
  const [user, setUser] = useState<{ role: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [section, setSection] = useState<"tests" | "questions" | "users">("tests");
  const [overview, setOverview] = useState<{ tests: number; questions: number; users: number; subjects: number } | null>(null);
  const [tests, setTests] = useState<ManagedTest[]>([]);
  const [questions, setQuestions] = useState<ManagedQuestion[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [message, setMessage] = useState("");
  const [adminIdentifier, setAdminIdentifier] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminLoginError, setAdminLoginError] = useState("");
  const [adminLoggingIn, setAdminLoggingIn] = useState(false);

  async function handleAdminSignIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAdminLoginError("");
    setAdminLoggingIn(true);
    try {
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: adminIdentifier.trim(),
          password: adminPassword,
          portal: "ADMIN",
        }),
      });
      const data = await readJson<{ error?: string; user?: { role: string } }>(res);
      if (!res.ok) {
        throw new Error(data.error ?? "Invalid administrator credentials.");
      }
      if (data.user?.role !== "ADMIN") {
        throw new Error("This account does not have administrator privileges.");
      }
      setUser(data.user);
      await load();
    } catch (err) {
      setAdminLoginError(err instanceof Error ? err.message : "Unable to authenticate as admin.");
    } finally {
      setAdminLoggingIn(false);
    }
  }

  async function refreshOverview() {
    const overviewResponse = await fetch(`${apiUrl}/admin/overview`, { credentials: "include" });
    if (overviewResponse.ok) {
      const data = await readJson<{ counts: { tests: number; questions: number; users: number; subjects: number } }>(overviewResponse);
      setOverview(data.counts);
    }
  }

  async function refreshTests() {
    const testsResponse = await fetch(`${apiUrl}/admin/tests`, { credentials: "include" });
    if (testsResponse.ok) setTests((await readJson<{ tests: ManagedTest[] }>(testsResponse)).tests ?? []);
    await refreshOverview();
  }

  async function refreshQuestions() {
    const questionsResponse = await fetch(`${apiUrl}/admin/questions`, { credentials: "include" });
    if (questionsResponse.ok) setQuestions((await readJson<{ questions: ManagedQuestion[] }>(questionsResponse)).questions ?? []);
    await refreshOverview();
  }

  async function load() {
    const [overviewResponse, testsResponse, questionsResponse, usersResponse] = await Promise.all([
      fetch(`${apiUrl}/admin/overview`, { credentials: "include" }),
      fetch(`${apiUrl}/admin/tests`, { credentials: "include" }),
      fetch(`${apiUrl}/admin/questions`, { credentials: "include" }),
      fetch(`${apiUrl}/admin/users`, { credentials: "include" }),
    ]);
    if (overviewResponse.ok) {
      const data = await readJson<{ counts: { tests: number; questions: number; users: number; subjects: number } }>(overviewResponse);
      setOverview(data.counts);
    }
    if (testsResponse.ok) setTests((await readJson<{ tests: ManagedTest[] }>(testsResponse)).tests ?? []);
    if (questionsResponse.ok) setQuestions((await readJson<{ questions: ManagedQuestion[] }>(questionsResponse)).questions ?? []);
    if (usersResponse.ok) setUsers((await readJson<{ users: AdminUser[] }>(usersResponse)).users ?? []);
  }

  useEffect(() => {
    fetch(`${apiUrl}/auth/me`, { credentials: "include" })
      .then((response) => response.ok ? readJson<{ user?: { role: string } }>(response) : null)
      .then(async (data) => {
        setUser(data?.user ?? null);
        if (data?.user?.role === "ADMIN") await load();
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function updateUser(id: string, field: "role" | "accountStatus", value: string) {
    await fetch(`${apiUrl}/admin/users/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    await load();
  }

  if (loading) return <PageShell title="Admin"><p className="muted">Loading...</p></PageShell>;
  if (!user || user.role !== "ADMIN") {
    return (
      <PageShell title="Administration Portal">
        <section className="content-card" style={{ maxWidth: 460, margin: "40px auto", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
            <img src="/logo.png" alt="PREEMINENT Logo" style={{ width: 84, height: 84, borderRadius: "50%", filter: "drop-shadow(0 0 16px rgba(168, 85, 247, 0.8))" }} />
          </div>
          <div className="eyebrow" style={{ justifyContent: "center" }}>ADMIN ACCESS</div>
          <h2 style={{ margin: "14px 0" }}>Admin Sign In</h2>
          <p className="muted" style={{ marginBottom: "24px", fontSize: "14px" }}>
            Enter your administrator username and password to log in.
          </p>

          {adminLoginError && (
            <div className="form-error" role="alert" style={{ marginBottom: "16px", textAlign: "left" }}>
              {adminLoginError}
            </div>
          )}

          <form onSubmit={handleAdminSignIn} style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
            <label style={{ display: "flex", flexDirection: "column", gap: "7px", fontSize: "12px", fontWeight: 600, color: "#d8b4fe" }}>
              Username
              <input
                type="text"
                required
                autoComplete="username"
                value={adminIdentifier}
                onChange={(e) => setAdminIdentifier(e.target.value)}
                placeholder="Admin"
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
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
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
              disabled={adminLoggingIn}
              style={{ marginTop: "8px", width: "100%", justifyContent: "center" }}
            >
              {adminLoggingIn ? "Signing In..." : "Sign In to Admin Portal"}
            </button>
          </form>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell title="Administration">
      {message && <div className="form-error" role="status">{message}</div>}
      {overview && (
        <section className="dashboard-grid">
          <article className="metric-card"><span>Tests</span><strong>{overview.tests}</strong></article>
          <article className="metric-card"><span>Questions</span><strong>{overview.questions}</strong></article>
          <article className="metric-card"><span>Users</span><strong>{overview.users}</strong></article>
          <article className="metric-card"><span>Subjects</span><strong>{overview.subjects}</strong></article>
        </section>
      )}
      <nav className="admin-tabs">
        <button type="button" className={section === "tests" ? "active" : ""} onClick={() => setSection("tests")}>Tests</button>
        <button type="button" className={section === "questions" ? "active" : ""} onClick={() => setSection("questions")}>Questions</button>
        <button type="button" className={section === "users" ? "active" : ""} onClick={() => setSection("users")}>Users</button>
      </nav>

      {(section === "tests" || section === "questions") && (
        <ContentManager
          apiBase="/admin"
          section={section}
          tests={tests}
          questions={questions}
          onRefreshTests={refreshTests}
          onRefreshQuestions={refreshQuestions}
          setMessage={setMessage}
        />
      )}

      {section === "users" && (
        <section className="content-card">
          <h2>Manage users</h2>
          <div className="admin-table">
            {users.map((managedUser) => (
              <article key={managedUser.id}>
                <div><strong>{managedUser.name}</strong><span>{managedUser.email}</span></div>
                <label>Role<select value={managedUser.role} onChange={(event) => void updateUser(managedUser.id, "role", event.target.value)}><option value="STUDENT">Student</option><option value="TEACHER">Teacher</option><option value="ADMIN">Admin</option></select></label>
                <label>Status<select value={managedUser.accountStatus} onChange={(event) => void updateUser(managedUser.id, "accountStatus", event.target.value)}><option value="ACTIVE">Active</option><option value="SUSPENDED">Suspended</option></select></label>
              </article>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}

function PricingPage() {
  const [checking, setChecking] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [hasPremium, setHasPremium] = useState(false);
  const [gatewayConfigured, setGatewayConfigured] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch(`${apiUrl}/user/dashboard`, { credentials: "include" })
        .then((res) => (res.ok ? readJson<{ metrics?: { subscription?: string } }>(res) : null))
        .catch(() => null),
      fetch(`${apiUrl}/payments/config`)
        .then((res) => (res.ok ? readJson<{ configured?: boolean }>(res) : null))
        .catch(() => null),
    ])
      .then(([dash, cfg]) => {
        if (dash) {
          setLoggedIn(true);
          setHasPremium(dash.metrics?.subscription === "Active Premium");
        }
        if (cfg && cfg.configured === false) {
          setGatewayConfigured(false);
        }
      })
      .finally(() => setChecking(false));
  }, []);

  async function startCheckout() {
    setError("");
    setBusy(true);
    try {
      const response = await fetch(`${apiUrl}/payments/create-order`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      const data = await readJson<{
        orderId?: string;
        paymentSessionId?: string;
        environment?: "sandbox" | "production";
        error?: string;
      }>(response);

      if (!response.ok || !data.paymentSessionId) {
        throw new Error(data.error ?? "Unable to initiate Cashfree checkout.");
      }

      const cashfree = await load({ mode: data.environment ?? "sandbox" });
      await cashfree.checkout({
        paymentSessionId: data.paymentSessionId,
        redirectTarget: "_self",
      });
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Unable to start payment.");
      setBusy(false);
    }
  }

  return (
    <section className="content-card pricing-page">
      <div>
        <div className="eyebrow">PREEMINENT PREMIUM</div>
        <h2>One clear plan</h2>
        <p>
          Unlock all premium test series and full-length mock exams for ₹500. Payments are securely processed via Cashfree Hosted Checkout.
        </p>
        {error && <div className="error-banner" style={{ marginTop: "14px" }}>{error}</div>}
      </div>
      <div className="price">
        <strong>₹500</strong>
        <span>/ premium access</span>
        {checking ? (
          <button className="button" type="button" disabled>Loading...</button>
        ) : hasPremium ? (
          <>
            <span className="series-tag" style={{ marginBottom: "8px" }}>Active Premium</span>
            <Link className="button" to="/dashboard">Go to dashboard <ArrowRight size={17} /></Link>
          </>
        ) : !loggedIn ? (
          <>
            <Link className="button" to="/login?redirect=/pricing">Log in to purchase <ArrowRight size={17} /></Link>
            <Link to="/register?redirect=/pricing" style={{ color: "#c084fc", fontSize: "13px", textDecoration: "underline" }}>
              New here? Create an account
            </Link>
          </>
        ) : (
          <button
            className="button"
            type="button"
            onClick={startCheckout}
            disabled={busy || !gatewayConfigured}
          >
            {busy ? "Redirecting to Cashfree..." : !gatewayConfigured ? "Gateway not configured" : "Purchase with Cashfree"}
            {!busy && gatewayConfigured && <ArrowRight size={17} />}
          </button>
        )}
      </div>
    </section>
  );
}

function PaymentStatusPage() {
  const location = useLocation();
  const orderId = new URLSearchParams(location.search).get("order_id") ?? "";
  const [status, setStatus] = useState<"LOADING" | "PAID" | "PENDING" | "FAILED" | "ERROR">("LOADING");
  const [message, setMessage] = useState("Verifying your payment with Cashfree...");

  async function verifyOrder() {
    if (!orderId) {
      setStatus("ERROR");
      setMessage("Missing order ID in return URL.");
      return;
    }
    setStatus("LOADING");
    setMessage("Verifying your payment with Cashfree...");
    try {
      const response = await fetch(`${apiUrl}/payments/verify/${encodeURIComponent(orderId)}`, {
        credentials: "include",
      });
      const data = await readJson<{
        status?: "PAID" | "PENDING" | "FAILED";
        message?: string;
        error?: string;
      }>(response);
      if (!response.ok) {
        throw new Error(data.error ?? "Unable to verify payment.");
      }
      setStatus(data.status ?? "PENDING");
      setMessage(data.message ?? "Payment status updated.");
    } catch (verifyError) {
      setStatus("ERROR");
      setMessage(verifyError instanceof Error ? verifyError.message : "Unable to verify payment.");
    }
  }

  useEffect(() => {
    void verifyOrder();
  }, [orderId]);

  return (
    <section className="content-card">
      <div className="eyebrow">CASHFREE CHECKOUT</div>
      <h2>
        {status === "LOADING" && "Verifying payment..."}
        {status === "PAID" && "Payment successful"}
        {status === "PENDING" && "Payment pending"}
        {(status === "FAILED" || status === "ERROR") && "Payment not completed"}
      </h2>
      {orderId && <p className="muted" style={{ marginBottom: "10px" }}>Order ID: {orderId}</p>}
      <p>{message}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
        {status === "PAID" && (
          <>
            <Link className="button" to="/series">Explore test series <ArrowRight size={17} /></Link>
            <Link className="button button-small" to="/dashboard">Go to dashboard</Link>
          </>
        )}
        {status === "PENDING" && (
          <>
            <button className="button" type="button" onClick={() => void verifyOrder()}>
              Re-check payment status
            </button>
            <Link className="button button-small" to="/dashboard">Go to dashboard</Link>
          </>
        )}
        {(status === "FAILED" || status === "ERROR") && (
          <>
            <Link className="button" to="/pricing">Try again <ArrowRight size={17} /></Link>
            <Link className="button button-small" to="/dashboard">Back to dashboard</Link>
          </>
        )}
      </div>
    </section>
  );
}

function SimplePage({ title, text }: { title: string; text: string }) {
  return <section className="content-card"><h2>{title}</h2><p className="muted">{text}</p></section>;
}
