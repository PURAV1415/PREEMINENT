import { ArrowRight, Atom, Award, BarChart3, BookOpen, Calculator, CheckCircle2, FlaskConical, GraduationCap, Home as HomeIcon, Menu, ShieldCheck, ShoppingCart, Sparkles, X } from "lucide-react";
import { FormEvent, ReactNode, useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { readJson } from "./api";

const exams = ["JEE Main", "JEE Advanced", "MHT-CET", "NEET UG"];
const tracks = [
  { title: "Class 11 — JEE", description: "Build strong fundamentals with focused practice.", icon: BookOpen, path: "/subjects?class=CLASS_11&exam=JEE" },
  { title: "Class 11 — MHT-CET", description: "Master concepts early and stay exam-ready.", icon: Sparkles, path: "/subjects?class=CLASS_11&exam=MHT_CET" },
  { title: "Class 12 — JEE", description: "Simulate the pressure of the real examination.", icon: BarChart3, path: "/subjects?class=CLASS_12&exam=JEE" },
  { title: "Class 12 — MHT-CET", description: "Turn preparation into measurable progress.", icon: ShieldCheck, path: "/subjects?class=CLASS_12&exam=MHT_CET" },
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
        <Link to="/subjects?class=CLASS_11&exam=JEE" className="class-glow-card" aria-label="Class 11th JEE">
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
        <Link to="/subjects?class=CLASS_11&exam=MHT_CET" className="class-glow-card" aria-label="Class 11th MHT-CET">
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
        <Link to="/subjects?class=CLASS_12&exam=JEE" className="class-glow-card" aria-label="Class 12th JEE">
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
        <Link to="/subjects?class=CLASS_12&exam=MHT_CET" className="class-glow-card" aria-label="Class 12th MHT-CET">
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
      <Route path="/" element={<Home menuOpen={menuOpen} setMenuOpen={setMenuOpen} />} />
      <Route path="/subjects" element={<PageShell title="Subject Selection"><SubjectSelectionPage /></PageShell>} />
      <Route path="/series" element={<PageShell title="Test Series"><SeriesPage /></PageShell>} />
      <Route path="/test/:id" element={<TestPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/pricing" element={<PageShell title="Pricing"><PricingPage /></PageShell>} />
      <Route path="/about" element={<PageShell title="About"><SimplePage title="About PREEMINENT" text="Structured practice and honest performance insights for competitive exam preparation." /></PageShell>} />
      <Route path="/contact" element={<PageShell title="Contact"><SimplePage title="Contact" text="Configure a support address and contact workflow before production launch." /></PageShell>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Home({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" aria-label="PREEMINENT home">
          <BrandLogo />
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          <a href="#series">Test Series</a>
          <a href="#approach">Our approach</a>
          <Link to="/admin" style={{ color: "#c084fc", fontWeight: 700 }}>Admin</Link>
          <Link className="nav-login" to="/login">Log in</Link>
          <Link className="btn-pill-home" to="/"><HomeIcon size={15} /><span>Home</span></Link>
          <Link className="btn-pill-purchase" to="/pricing"><ShoppingCart size={15} /><span>Purchase</span></Link>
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

        <section className="pricing-banner" id="pricing"><div><div className="eyebrow">Simple, focused, fair</div><h2>Serious preparation.<br /><em>One clear plan.</em></h2></div><div className="price"><strong>₹500</strong><span>/ premium access</span><p>Payment is securely processed through Razorpay when configured.</p><Link className="button" to="/register">Get started <ArrowRight size={17} /></Link></div></section>
      </main>
      <footer>
        <Link to="/" aria-label="PREEMINENT home"><BrandLogo /></Link>
        <span>© {new Date().getFullYear()} PREEMINENT. Prepare with intent.</span>
        <span>Built for the next attempt.</span>
        <div className="founder-attribution">founder:-riddhimanerpagare</div>
      </footer>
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
        <Link to="/" aria-label="PREEMINENT home">
          <BrandLogo />
        </Link>
        <nav className="main-nav">
          <Link className="btn-pill-home" to="/"><HomeIcon size={15} /><span>Home</span></Link>
          <Link to="/series">Test Series</Link>
          <Link className="btn-pill-purchase" to="/pricing"><ShoppingCart size={15} /><span>Purchase</span></Link>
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
        <Link to="/" aria-label="PREEMINENT home"><BrandLogo /></Link>
        <span>© {new Date().getFullYear()} PREEMINENT. Prepare with intent.</span>
        <span>Built for the next attempt.</span>
        <div className="founder-attribution">founder:-riddhimanerpagare</div>
      </footer>
    </div>
  );
}

function SubjectSelectionPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const classParam = searchParams.get("class") || "CLASS_11";
  const examParam = searchParams.get("exam") || "JEE";

  const displayClass = classParam === "CLASS_12" ? "12th" : "11th";
  const displayExam = examParam.toUpperCase().includes("MHT") ? "MHT-CET" : "JEE";

  const subjects = [
    {
      name: "Physics",
      tagline: "Concepts, numericals & problem sets",
      icon: Atom,
      path: `/series?class=${classParam}&exam=${examParam}&subject=Physics`,
    },
    {
      name: "Chemistry",
      tagline: "Organic, Inorganic & Physical sets",
      icon: FlaskConical,
      path: `/series?class=${classParam}&exam=${examParam}&subject=Chemistry`,
    },
    {
      name: "Mathematics",
      tagline: "Problem solving & speed practice",
      icon: Calculator,
      path: `/series?class=${classParam}&exam=${examParam}&subject=Mathematics`,
    },
    {
      name: "Mock Test",
      tagline: "Full-length timed exam simulation",
      icon: Award,
      path: `/series?class=${classParam}&exam=${examParam}&type=mock`,
    },
  ];

  return (
    <div className="subject-selection-container">
      <div className="subject-selection-context">
        <span className="series-tag" style={{ fontSize: "14px", padding: "6px 18px" }}>
          Target: {displayClass} {displayExam}
        </span>
        <Link to="/" className="text-link" style={{ fontSize: "13px", color: "#c084fc", textDecoration: "underline" }}>
          ← Change Class / Exam
        </Link>
      </div>

      <div className="subject-cards-grid">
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

function SeriesPage() {
  const [tests, setTests] = useState<Array<{
    id: string;
    name: string;
    exam: string;
    academicClass: string;
    type?: string;
    durationMinutes: number;
    subject?: { id: string; name: string } | null;
    _count: { questions: number };
  }>>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const classFilter = searchParams.get("class");
  const examFilter = searchParams.get("exam");
  const subjectFilter = searchParams.get("subject");
  const typeFilter = searchParams.get("type");

  useEffect(() => {
    fetch(`${apiUrl}/tests`, { credentials: "include" })
      .then((response) => response.ok ? readJson<{ tests?: typeof tests }>(response) : { tests: [] })
      .then((data) => setTests(data?.tests ?? []))
      .catch(() => setTests([]))
      .finally(() => setLoading(false));
  }, []);

  const displayTests = tests.filter((t) => {
    if (classFilter) {
      const c = classFilter.toLowerCase().replace("class_", "");
      const tc = (t.academicClass || "").toLowerCase().replace("class_", "");
      if (t.academicClass !== classFilter && !tc.includes(c)) return false;
    }
    if (examFilter) {
      const ef = examFilter.toLowerCase().replace(/[-_]/g, "");
      const te = (t.exam || "").toLowerCase().replace(/[-_]/g, "");
      const matchExam = te.includes(ef) || ef.includes(te) ||
        (ef.includes("jee") && te.includes("jee"));
      if (!matchExam) return false;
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
        const isMock =
          t.type?.toUpperCase() === "MOCK" ||
          t.type?.toUpperCase() === "FULL_LENGTH" ||
          t.type?.toUpperCase() === "PRACTICE" ||
          t.name.toLowerCase().includes("mock") ||
          !t.subject;
        if (!isMock) return false;
      } else {
        if (!t.type?.toLowerCase().includes(tf)) return false;
      }
    }
    return true;
  });

  const hasFilter = Boolean(classFilter || examFilter || subjectFilter || typeFilter);
  const displayClassLabel = classFilter ? (classFilter === "CLASS_12" ? "12th" : "11th") : "";
  const displayExamLabel = examFilter ? (examFilter.toUpperCase().includes("MHT") ? "MHT-CET" : "JEE") : "";

  return (
    <section className="content-card">
      {hasFilter && (
        <div style={{ marginBottom: "22px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
          {classFilter && <span className="series-tag">Class {displayClassLabel}</span>}
          {examFilter && <span className="series-tag">{displayExamLabel}</span>}
          {subjectFilter && <span className="series-tag">{subjectFilter}</span>}
          {typeFilter === "mock" && <span className="series-tag">Mock Test</span>}
          {classFilter && examFilter && (
            <Link
              to={`/subjects?class=${classFilter}&exam=${examFilter}`}
              style={{ color: "#c084fc", fontSize: "12px", textDecoration: "underline", marginLeft: "6px" }}
            >
              ← Back to Subjects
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
            {subjectFilter || typeFilter
              ? `No published ${subjectFilter || "mock"} tests found for Class ${displayClassLabel || "selected"} (${displayExamLabel || "exam"}).`
              : "Published test series will appear here once they are added by an administrator."}
          </p>
          {classFilter && examFilter && (
            <div style={{ marginTop: "16px" }}>
              <Link className="button button-small" to={`/subjects?class=${classFilter}&exam=${examFilter}`}>
                ← Choose another subject
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="series-grid">
          {displayTests.map((test) => (
            <article className="series-card" key={test.id}>
              <span className="series-tag">{test.exam.replaceAll("_", " ")}</span>
              <h2>{test.name}</h2>
              <p>
                {test.academicClass.replace("_", " ")} · {test.durationMinutes} minutes · {_count(test)}
              </p>
              <Link className="button button-small" to={`/test/${test.id}`}>
                View test <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function _count(test: { _count: { questions: number } }) {
  return `${test._count.questions} questions`;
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
  userAnswer: string | number | string[] | null;
  correctAnswer: unknown;
  explanation: string | null;
  isCorrect: boolean;
  isAttempted: boolean;
};

type TestResult = {
  score: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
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

          {showReview && result.breakdown && (
            <div style={{ marginTop: "32px", borderTop: "1px solid rgba(168, 85, 247, 0.3)", paddingTop: "24px" }}>
              <h3 style={{ marginBottom: "18px" }}>Question-by-Question Review</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {result.breakdown.map((item, idx) => (
                  <article key={item.questionId} style={{ border: `1px solid ${item.isCorrect ? "#22c55e" : item.isAttempted ? "#ef4444" : "rgba(168, 85, 247, 0.3)"}`, borderRadius: "10px", padding: "18px", background: item.isCorrect ? "rgba(34, 197, 94, 0.12)" : item.isAttempted ? "rgba(239, 68, 68, 0.12)" : "rgba(18, 7, 42, 0.6)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <strong>Question {idx + 1} ({item.type})</strong>
                      <span style={{ fontSize: "12px", fontWeight: "bold", color: item.isCorrect ? "#4ade80" : item.isAttempted ? "#f87171" : "#c084fc" }}>
                        {item.isCorrect ? `+${item.marks} marks (Correct)` : item.isAttempted ? `-${item.negativeMarks} marks (Incorrect)` : "0 marks (Unanswered)"}
                      </span>
                    </div>
                    <p style={{ margin: "8px 0 14px", fontSize: "15px" }}>{item.text}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "13px", margin: "10px 0" }}>
                      <div><strong>Your Answer:</strong> {item.userAnswer !== null ? JSON.stringify(item.userAnswer) : "(No answer)"}</div>
                      <div><strong>Correct Answer:</strong> {JSON.stringify(item.correctAnswer)}</div>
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
          <div style={{ fontSize: "12px", color: "#60708f", marginBottom: "10px" }}>Answered: {answeredCount}/{questions.length}</div>
          <div>{questions.map((item, index) => <button key={item.id} type="button" className={`${current === index ? "active " : ""}${isAnswered(item.id) ? "answered" : ""}`} onClick={() => setCurrent(index)}>{index + 1}</button>)}</div>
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
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="button" className="button button-secondary" disabled={current === 0} onClick={() => setCurrent((index) => Math.max(0, index - 1))}>Previous</button>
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
      window.location.href = mode === "login" && portal === "ADMIN" ? "/admin" : "/dashboard";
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
          {mode === "login" && <label>Login as<select name="portal"><option value="STUDENT">Student</option><option value="ADMIN">Admin</option></select></label>}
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
        <article className="metric-card"><span>Subscription</span><strong>{metrics.subscription}</strong></article>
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
      </div>
    </PageShell>
  );
}

type AdminTest = {
  id: string;
  name: string;
  exam: string;
  academicClass: string;
  status: string;
  _count: { questions: number; attempts: number };
};

type AdminQuestion = {
  id: string;
  text: string;
  exam: string;
  status: string;
  difficulty: string;
  subject: { name: string };
};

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
  const [tests, setTests] = useState<AdminTest[]>([]);
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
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
    if (testsResponse.ok) setTests((await readJson<{ tests: AdminTest[] }>(testsResponse)).tests ?? []);
    if (questionsResponse.ok) setQuestions((await readJson<{ questions: AdminQuestion[] }>(questionsResponse)).questions ?? []);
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

  async function createTest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const body = {
      ...payload,
      durationMinutes: Number(payload.durationMinutes),
      maxAttempts: Number(payload.maxAttempts),
      subscriptionRequired: payload.subscriptionRequired === "on",
    };
    const response = await fetch(`${apiUrl}/admin/tests`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to create test.");
    form.reset();
    setMessage("Test created.");
    await load();
  }

  async function updateTestStatus(id: string, status: string) {
    const response = await fetch(`${apiUrl}/admin/tests/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to update test status.");
    setMessage("Test status updated.");
    await load();
  }

  async function deleteTest(id: string) {
    if (!window.confirm("Delete this test?")) return;
    await fetch(`${apiUrl}/admin/tests/${id}`, { method: "DELETE", credentials: "include" });
    setMessage("Test deleted.");
    await load();
  }

  async function linkMatchingQuestions(id: string) {
    const response = await fetch(`${apiUrl}/admin/tests/${id}/questions/auto`, {
      method: "POST",
      credentials: "include",
    });
    const data = await readJson<{ linked?: number; error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to link questions.");
    setMessage(`${data.linked ?? 0} matching questions linked.`);
    await load();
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
    const response = await fetch(`${apiUrl}/admin/questions`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await readJson<{ error?: string }>(response);
    if (!response.ok) throw new Error(data.error ?? "Unable to create question.");
    form.reset();
    setMessage("Question created.");
    await load();
  }

  async function deleteQuestion(id: string) {
    if (!window.confirm("Delete this question?")) return;
    await fetch(`${apiUrl}/admin/questions/${id}`, { method: "DELETE", credentials: "include" });
    setMessage("Question deleted.");
    await load();
  }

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

      {section === "tests" && (
        <section className="content-card">
          <h2>Create test</h2>
          <form className="admin-form" onSubmit={(event) => void createTest(event).catch((error) => setMessage(error instanceof Error ? error.message : "Unable to create test."))}>
            <label>Name<input name="name" required minLength={2} /></label>
            <label>Exam<select name="exam" required><option value="JEE_MAIN">JEE Main</option><option value="JEE_ADVANCED">JEE Advanced</option><option value="MHT_CET">MHT-CET</option><option value="NEET_UG">NEET UG</option></select></label>
            <label>Class<select name="academicClass" required><option value="CLASS_11">Class 11</option><option value="CLASS_12">Class 12</option></select></label>
            <label>Type<select name="type"><option value="PRACTICE">Practice</option><option value="MOCK">Mock</option><option value="CHAPTER">Chapter</option></select></label>
            <label>Status<select name="status"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ACTIVE">Active</option><option value="ARCHIVED">Archived</option></select></label>
            <label>Duration (minutes)<input name="durationMinutes" type="number" min="1" max="1440" required /></label>
            <label>Max attempts<input name="maxAttempts" type="number" min="1" max="100" defaultValue="1" /></label>
            <label>Description<textarea name="description" rows={3} /></label>
            <label><input name="subscriptionRequired" type="checkbox" /> Subscription required</label>
            <button className="button" type="submit">Create test</button>
          </form>
          <h2>Existing tests</h2>
          <div className="admin-table">
            {tests.map((test) => (
              <article key={test.id}>
                <div><strong>{test.name}</strong><span>{test.exam.replaceAll("_", " ")} · {test.academicClass.replace("_", " ")}</span></div>
                <label>
                  <select value={test.status} onChange={(e) => void updateTestStatus(test.id, e.target.value).catch((err) => setMessage(err instanceof Error ? err.message : "Unable to update status"))}>
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="ACTIVE">Active</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </label>
                <span>{test._count.questions} questions · {test._count.attempts} attempts</span>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button type="button" className="text-link" onClick={() => void linkMatchingQuestions(test.id).catch((error) => setMessage(error instanceof Error ? error.message : "Unable to link questions."))}>Auto-link</button>
                  <button type="button" className="text-link" style={{ color: "#ba3d3d" }} onClick={() => void deleteTest(test.id)}>Delete</button>
                </div>
              </article>
            ))}
            {tests.length === 0 && <p className="muted">No tests yet.</p>}
          </div>
        </section>
      )}

      {section === "questions" && (
        <section className="content-card">
          <h2>Create question</h2>
          <form className="admin-form" onSubmit={(event) => void createQuestion(event).catch((error) => setMessage(error instanceof Error ? error.message : "Unable to create question."))}>
            <label>Question<textarea name="text" rows={4} required /></label>
            <label>Subject<input name="subjectName" required /></label>
            <label>Chapter<input name="chapterName" /></label>
            <label>Exam<select name="exam" required><option value="JEE_MAIN">JEE Main</option><option value="JEE_ADVANCED">JEE Advanced</option><option value="MHT_CET">MHT-CET</option><option value="NEET_UG">NEET UG</option></select></label>
            <label>Class<select name="academicClass" required><option value="CLASS_11">Class 11</option><option value="CLASS_12">Class 12</option></select></label>
            <label>Type<select name="type"><option value="MCQ">MCQ</option><option value="MSQ">MSQ</option><option value="NUMERIC">Numeric</option><option value="TEXT">Text</option></select></label>
            <label>Difficulty<select name="difficulty"><option value="EASY">Easy</option><option value="MEDIUM">Medium</option><option value="HARD">Hard</option></select></label>
            <label>Status<select name="status"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ARCHIVED">Archived</option></select></label>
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
                <div><strong>{question.text}</strong><span>{question.subject.name} · {question.exam.replaceAll("_", " ")}</span></div>
                <b>{question.status}</b><span>{question.difficulty}</span>
                <button type="button" className="text-link" onClick={() => void deleteQuestion(question.id)}>Delete</button>
              </article>
            ))}
            {questions.length === 0 && <p className="muted">No questions yet.</p>}
          </div>
        </section>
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
  return <section className="content-card pricing-page"><div><div className="eyebrow">PREEMINENT PREMIUM</div><h2>One clear plan</h2><p>Premium access is ₹500. Payment activation is available only after a verified Razorpay payment is configured.</p></div><div className="price"><strong>₹500</strong><span>/ premium access</span><Link className="button" to="/register">Create account <ArrowRight size={17} /></Link></div></section>;
}

function SimplePage({ title, text }: { title: string; text: string }) {
  return <section className="content-card"><h2>{title}</h2><p className="muted">{text}</p></section>;
}
