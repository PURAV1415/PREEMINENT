import { useEffect, useMemo, useState } from "react";

type SyllabusSubject = {
  name: string;
  topics: string[];
};

type SyllabusPlan = {
  id: string;
  title: string;
  className: string;
  exam: string;
  note: string;
  subjects: SyllabusSubject[];
};

const plans: SyllabusPlan[] = [
  {
    id: "jee-main-class-12-2026-27",
    title: "JEE Main 2026–27",
    className: "Class 12",
    exam: "JEE Main",
    note: "Class-wise grouping is for study planning. Check the official NTA syllabus for exact topic scope.",
    subjects: [
      {
        name: "Physics",
        topics: [
          "Electric Charges and Fields",
          "Electrostatic Potential and Capacitance",
          "Current Electricity",
          "Moving Charges and Magnetism",
          "Magnetism and Matter",
          "Electromagnetic Induction",
          "Alternating Current",
          "Electromagnetic Waves",
          "Ray Optics and Optical Instruments",
          "Wave Optics",
          "Dual Nature of Matter and Radiation",
          "Atoms",
          "Nuclei",
          "Semiconductor Electronics",
        ],
      },
      {
        name: "Chemistry",
        topics: [
          "Solutions",
          "Electrochemistry",
          "Chemical Kinetics",
          "The p-Block Elements (Class 12 portion)",
          "The d- and f-Block Elements",
          "Coordination Compounds",
          "Haloalkanes and Haloarenes",
          "Alcohols, Phenols and Ethers",
          "Aldehydes, Ketones and Carboxylic Acids",
          "Amines and Biomolecules",
        ],
      },
      {
        name: "Mathematics",
        topics: [
          "Relations and Functions",
          "Inverse Trigonometric Functions",
          "Matrices",
          "Determinants",
          "Continuity and Differentiability",
          "Applications of Derivatives",
          "Integrals",
          "Applications of Integrals",
          "Differential Equations",
          "Vector Algebra",
          "Three-Dimensional Geometry and Probability",
        ],
      },
    ],
  },
  {
    id: "mht-cet-class-11-2027",
    title: "MHT-CET 2027",
    className: "Class 11",
    exam: "MHT-CET",
    note: "Based on the supplied reference: Class 11 contributes approximately 20%. Check the official Maharashtra CET Cell syllabus.",
    subjects: [
      {
        name: "Physics",
        topics: [
          "Vectors",
          "Error Analysis",
          "Motion in a Plane",
          "Laws of Motion",
          "Gravitation",
          "Thermal Properties of Matter",
          "Sound",
          "Optics",
          "Electrostatics",
          "Semiconductors",
        ],
      },
      {
        name: "Chemistry",
        topics: [
          "Some Basic Concepts of Chemistry",
          "Structure of Atom",
          "Chemical Bonding",
          "States of Matter (Gases and Liquids)",
          "Redox Reactions",
          "Elements of Groups 1 and 2",
          "Adsorption and Colloids (Surface Chemistry)",
          "Hydrocarbons",
          "Basic Principles of Organic Chemistry",
          "Chemistry in Everyday Life",
        ],
      },
      {
        name: "Mathematics",
        topics: [
          "Trigonometry II",
          "Straight Lines",
          "Circles",
          "Probability",
          "Complex Numbers",
          "Permutations and Combinations",
          "Functions",
          "Limits",
          "Continuity",
          "Conic Sections",
        ],
      },
    ],
  },
];

const storageKey = "preeminent-syllabus-progress-v1";
const allTopicIds = new Set(
  plans.flatMap((plan) =>
    plan.subjects.flatMap((subject) =>
      subject.topics.map((_, index) => `${plan.id}:${subject.name}:${index}`),
    ),
  ),
);
const subjects = ["All subjects", "Physics", "Chemistry", "Mathematics"];

function readProgress(): Set<string> {
  const savedProgress: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  if (!Array.isArray(savedProgress)) {
    throw new Error("Saved progress has an invalid format.");
  }
  return new Set(
    savedProgress.filter(
      (topicId): topicId is string => typeof topicId === "string" && allTopicIds.has(topicId),
    ),
  );
}

export default function SyllabusPage() {
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0].id);
  const [selectedSubject, setSelectedSubject] = useState("All subjects");
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [storageReady, setStorageReady] = useState(false);
  const [progressChanged, setProgressChanged] = useState(false);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      setCompletedTopics(readProgress());
    } catch {
      setStorageError("Progress could not be loaded from this browser. Your changes will remain for this visit.");
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady || !progressChanged) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify([...completedTopics]));
      setStorageError((current) =>
        current.startsWith("Progress could not be saved") ? "" : current,
      );
    } catch {
      setStorageError("Progress could not be saved in this browser. Your changes will remain for this visit.");
    }
  }, [completedTopics, progressChanged, storageReady]);

  const plan = plans.find((item) => item.id === selectedPlanId) ?? plans[0];
  const topicCount = useMemo(
    () => plan.subjects.reduce((total, subject) => total + subject.topics.length, 0),
    [plan],
  );
  const completedCount = plan.subjects.reduce(
    (total, subject) =>
      total + subject.topics.filter((_, index) => completedTopics.has(`${plan.id}:${subject.name}:${index}`)).length,
    0,
  );
  const progressPercent = topicCount === 0 ? 0 : Math.round((completedCount / topicCount) * 100);
  const visibleSubjects =
    selectedSubject === "All subjects"
      ? plan.subjects
      : plan.subjects.filter((subject) => subject.name === selectedSubject);

  function toggleTopic(topicId: string) {
    setProgressChanged(true);
    setCompletedTopics((current) => {
      const next = new Set(current);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  }

  function resetProgress() {
    setProgressChanged(true);
    setCompletedTopics((current) => {
      const next = new Set(current);
      for (const subject of plan.subjects) {
        subject.topics.forEach((_, index) => next.delete(`${plan.id}:${subject.name}:${index}`));
      }
      return next;
    });
  }

  return (
    <div className="syllabus-page">
      <section className="syllabus-overview" aria-label="Syllabus progress">
        <div className="syllabus-plan-select">
          <label htmlFor="syllabus-plan">Choose your study plan</label>
          <select
            id="syllabus-plan"
            value={plan.id}
            onChange={(event) => setSelectedPlanId(event.target.value)}
          >
            {plans.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} · {item.className}
              </option>
            ))}
          </select>
        </div>
        <div className="syllabus-progress">
          <div className="syllabus-progress-copy">
            <div>
              <span className="series-tag">{plan.className} · {plan.exam}</span>
              <h2>{completedCount} of {topicCount} topics completed</h2>
            </div>
            <strong>{progressPercent}%</strong>
          </div>
          <progress value={completedCount} max={topicCount} aria-label="Syllabus completion" />
          <button type="button" className="text-link syllabus-reset" onClick={resetProgress}>
            Reset this syllabus
          </button>
        </div>
      </section>

      <div className="syllabus-filter" aria-label="Filter syllabus by subject">
        {subjects.map((subject) => (
          <button
            type="button"
            key={subject}
            className={selectedSubject === subject ? "active" : ""}
            aria-pressed={selectedSubject === subject}
            onClick={() => setSelectedSubject(subject)}
          >
            {subject}
          </button>
        ))}
      </div>

      <div className="syllabus-subjects">
        {visibleSubjects.map((subject) => {
          const subjectCompleted = subject.topics.filter((_, index) =>
            completedTopics.has(`${plan.id}:${subject.name}:${index}`),
          ).length;
          return (
            <section
              className={`syllabus-subject syllabus-subject-${plan.subjects.indexOf(subject) % 3}`}
              key={subject.name}
            >
              <header>
                <h2>{subject.name}</h2>
                <span>{subjectCompleted} / {subject.topics.length} done</span>
              </header>
              <ul>
                {subject.topics.map((topic, index) => {
                  const topicId = `${plan.id}:${subject.name}:${index}`;
                  return (
                    <li key={topicId}>
                      <label>
                        <input
                          type="checkbox"
                          checked={completedTopics.has(topicId)}
                          onChange={() => toggleTopic(topicId)}
                        />
                        <span>{topic}</span>
                      </label>
                      <span className="syllabus-topic-number">{String(index + 1).padStart(2, "0")}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <p className="syllabus-note"><strong>Note:</strong> {plan.note}</p>
      {storageError && <p className="syllabus-storage-error" role="status">{storageError}</p>}
    </div>
  );
}
