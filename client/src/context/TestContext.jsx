import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import { db, isFirebaseReady } from '../firebase/config';
import { SEED_QUESTIONS, SEED_TESTS } from '../data/initialData';

const TestContext = createContext(null);

export function TestProvider({ children }) {
  // Central dynamic state
  const [questions, setQuestions] = useState([]);
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load Initial / Stored Data
  useEffect(() => {
    const loadPlatformData = async () => {
      let initialQuestions = [...SEED_QUESTIONS];
      let initialTests = [...SEED_TESTS];
      let initialAttempts = [];
      let initialPayments = [];

      // 1. Try local storage cache
      try {
        const storedQuestions = localStorage.getItem('preeminent_questions');
        if (storedQuestions) {
          initialQuestions = JSON.parse(storedQuestions);
        } else {
          localStorage.setItem('preeminent_questions', JSON.stringify(SEED_QUESTIONS));
        }

        const storedTests = localStorage.getItem('preeminent_tests');
        if (storedTests) {
          initialTests = JSON.parse(storedTests);
        } else {
          localStorage.setItem('preeminent_tests', JSON.stringify(SEED_TESTS));
        }

        const storedAttempts = localStorage.getItem('preeminent_attempts');
        if (storedAttempts) {
          initialAttempts = JSON.parse(storedAttempts);
        }

        const storedPayments = localStorage.getItem('preeminent_payments');
        if (storedPayments) {
          initialPayments = JSON.parse(storedPayments);
        }
      } catch (err) {
        console.warn('LocalStorage load warning:', err);
      }

      // 2. If Firestore is active, sync with Cloud Firestore
      if (db && isFirebaseReady) {
        try {
          // Sync Questions
          const qSnap = await getDocs(collection(db, 'questions'));
          if (!qSnap.empty) {
            const remoteQ = qSnap.docs.map(d => ({ id: d.id, ...d.data() }));
            initialQuestions = remoteQ;
          }

          // Sync Tests
          const tSnap = await getDocs(collection(db, 'tests'));
          if (!tSnap.empty) {
            const remoteT = tSnap.docs.map(d => ({ id: d.id, ...d.data() }));
            initialTests = remoteT;
          }

          // Sync Attempts
          const aSnap = await getDocs(collection(db, 'test_attempts'));
          if (!aSnap.empty) {
            initialAttempts = aSnap.docs.map(d => ({ id: d.id, ...d.data() }));
          }

          // Sync Payments
          const pSnap = await getDocs(collection(db, 'payments'));
          if (!pSnap.empty) {
            initialPayments = pSnap.docs.map(d => ({ id: d.id, ...d.data() }));
          }
        } catch (err) {
          console.warn('Firestore sync notice (running on resilient client store):', err.message);
        }
      }

      // 3. Ensure any newly added SEED_QUESTIONS / SEED_TESTS are merged in
      // Also remove retired Class 11 JEE Main mock test if cached in localStorage
      initialTests = initialTests.filter(t => t.id !== 'test_jee_11_full');
      const existingQIds = new Set(initialQuestions.map(q => q.id));
      const missingQ = SEED_QUESTIONS.filter(q => !existingQIds.has(q.id));
      if (missingQ.length > 0) {
        initialQuestions = [...initialQuestions, ...missingQ];
      }

      const existingTIds = new Set(initialTests.map(t => t.id));
      const missingT = SEED_TESTS.filter(t => !existingTIds.has(t.id));
      if (missingT.length > 0) {
        initialTests = [...initialTests, ...missingT];
      }

      setQuestions(initialQuestions);
      setTests(initialTests);
      setAttempts(initialAttempts);
      setPayments(initialPayments);
      setLoading(false);
    };

    loadPlatformData();
  }, []);

  // Save changes to localStorage helper
  const persistQuestions = (newQ) => {
    setQuestions(newQ);
    localStorage.setItem('preeminent_questions', JSON.stringify(newQ));
  };

  const persistTests = (newT) => {
    setTests(newT);
    localStorage.setItem('preeminent_tests', JSON.stringify(newT));
  };

  const persistAttempts = (newA) => {
    setAttempts(newA);
    localStorage.setItem('preeminent_attempts', JSON.stringify(newA));
  };

  const persistPayments = (newP) => {
    setPayments(newP);
    localStorage.setItem('preeminent_payments', JSON.stringify(newP));
  };

  // ----------------------------------------------------
  // QUESTION MANAGEMENT (Admin CRUD)
  // ----------------------------------------------------
  const addQuestion = async (questionData) => {
    const id = questionData.id || `q_${Date.now()}`;
    const newQuestion = { ...questionData, id, createdAt: new Date().toISOString() };

    const updated = [newQuestion, ...questions];
    persistQuestions(updated);

    if (db && isFirebaseReady) {
      try {
        await setDoc(doc(db, 'questions', id), newQuestion);
      } catch (e) {
        console.warn('Firestore add question notice:', e);
      }
    }
    return newQuestion;
  };

  const updateQuestion = async (id, updatedFields) => {
    const updated = questions.map(q => q.id === id ? { ...q, ...updatedFields } : q);
    persistQuestions(updated);

    if (db && isFirebaseReady) {
      try {
        await updateDoc(doc(db, 'questions', id), updatedFields);
      } catch (e) {
        console.warn('Firestore update question notice:', e);
      }
    }
  };

  const deleteQuestion = async (id) => {
    const updated = questions.filter(q => q.id !== id);
    persistQuestions(updated);

    // Also remove question from any tests that reference it
    const updatedTests = tests.map(t => ({
      ...t,
      questionIds: (t.questionIds || []).filter(qId => qId !== id)
    }));
    persistTests(updatedTests);

    if (db && isFirebaseReady) {
      try {
        await deleteDoc(doc(db, 'questions', id));
      } catch (e) {
        console.warn('Firestore delete question notice:', e);
      }
    }
  };

  // ----------------------------------------------------
  // TEST MANAGEMENT (Admin CRUD)
  // ----------------------------------------------------
  const createTest = async (testData) => {
    const id = testData.id || `test_${Date.now()}`;
    const newTest = {
      ...testData,
      id,
      isPublished: testData.isPublished !== undefined ? testData.isPublished : true,
      createdAt: new Date().toISOString()
    };

    const updated = [newTest, ...tests];
    persistTests(updated);

    if (db && isFirebaseReady) {
      try {
        await setDoc(doc(db, 'tests', id), newTest);
      } catch (e) {
        console.warn('Firestore create test notice:', e);
      }
    }
    return newTest;
  };

  const updateTest = async (id, updatedFields) => {
    const updated = tests.map(t => t.id === id ? { ...t, ...updatedFields } : t);
    persistTests(updated);

    if (db && isFirebaseReady) {
      try {
        await updateDoc(doc(db, 'tests', id), updatedFields);
      } catch (e) {
        console.warn('Firestore update test notice:', e);
      }
    }
  };

  const deleteTest = async (id) => {
    const updated = tests.filter(t => t.id !== id);
    persistTests(updated);

    if (db && isFirebaseReady) {
      try {
        await deleteDoc(doc(db, 'tests', id));
      } catch (e) {
        console.warn('Firestore delete test notice:', e);
      }
    }
  };

  const togglePublishTest = async (id) => {
    const target = tests.find(t => t.id === id);
    if (!target) return;
    const newStatus = !target.isPublished;
    await updateTest(id, { isPublished: newStatus });
  };

  // ----------------------------------------------------
  // IN-PROGRESS EXAM AUTO-SAVE (Refresh-proof)
  // ----------------------------------------------------
  const saveExamProgress = (testId, answers, statusMap, timeRemaining) => {
    const key = `preeminent_exam_progress_${testId}`;
    const payload = {
      testId,
      answers,
      statusMap,
      timeRemaining,
      savedAt: Date.now()
    };
    try {
      localStorage.setItem(key, JSON.stringify(payload));
    } catch (e) {
      console.warn('Auto-save error:', e);
    }
  };

  const loadExamProgress = (testId) => {
    const key = `preeminent_exam_progress_${testId}`;
    try {
      const data = localStorage.getItem(key);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Load auto-save error:', e);
    }
    return null;
  };

  const clearExamProgress = (testId) => {
    const key = `preeminent_exam_progress_${testId}`;
    localStorage.removeItem(key);
  };

  // ----------------------------------------------------
  // SUBMIT TEST & EVALUATION
  // ----------------------------------------------------
  const submitTestAttempt = async ({ test, answers, timeSpentSeconds, student }) => {
    // Collect questions belonging to this test
    const testQuestions = (test.questionIds || [])
      .map(qId => questions.find(q => q.id === qId))
      .filter(Boolean);

    let totalMarks = 0;
    let scoredMarks = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    const evaluationDetails = testQuestions.map(q => {
      const qMarks = Number(q.marks) || 4;
      const qNeg = Math.abs(Number(q.negativeMarks) || 0);
      totalMarks += qMarks;

      const studentAns = answers[q.id];
      const isAttempted = studentAns !== undefined && studentAns !== null && studentAns !== '';

      let isCorrect = false;

      if (isAttempted) {
        if (q.questionType === 'numerical') {
          const sNum = parseFloat(studentAns);
          const cNum = parseFloat(q.correctAnswer);
          const tol = parseFloat(q.tolerance || 0);
          isCorrect = !isNaN(sNum) && !isNaN(cNum) && Math.abs(sNum - cNum) <= tol;
        } else if (q.questionType === 'multiple') {
          const sArr = Array.isArray(studentAns) ? [...studentAns].sort() : [studentAns];
          const cArr = Array.isArray(q.correctAnswer) ? [...q.correctAnswer].sort() : [q.correctAnswer];
          isCorrect = JSON.stringify(sArr) === JSON.stringify(cArr);
        } else {
          isCorrect = String(studentAns).trim() === String(q.correctAnswer).trim();
        }

        if (isCorrect) {
          scoredMarks += qMarks;
          correctCount++;
        } else {
          scoredMarks -= qNeg;
          incorrectCount++;
        }
      } else {
        unattemptedCount++;
      }

      return {
        questionId: q.id,
        questionText: q.questionText,
        options: q.options || [],
        questionType: q.questionType,
        studentAnswer: studentAns ?? null,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || '',
        isAttempted,
        isCorrect,
        awardedMarks: isAttempted ? (isCorrect ? qMarks : -qNeg) : 0,
        marksPossible: qMarks,
        negativeMarks: qNeg,
        subject: q.subject,
        chapter: q.chapter
      };
    });

    const attemptedTotal = correctCount + incorrectCount;
    const accuracy = attemptedTotal > 0 ? Math.round((correctCount / attemptedTotal) * 100) : 0;
    const percentage = totalMarks > 0 ? Math.max(0, Math.round((scoredMarks / totalMarks) * 100)) : 0;

    const attemptRecord = {
      id: `attempt_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      testId: test.id,
      testTitle: test.title,
      exam: test.exam,
      classLevel: test.classLevel,
      subject: test.subject,
      studentId: student?.uid || 'guest',
      studentName: student?.displayName || 'Student',
      studentEmail: student?.email || 'student@example.com',
      submittedAt: new Date().toISOString(),
      timeSpentSeconds,
      score: scoredMarks,
      totalMarks,
      correctCount,
      incorrectCount,
      unattemptedCount,
      accuracy,
      percentage,
      evaluationDetails
    };

    const updatedAttempts = [attemptRecord, ...attempts];
    persistAttempts(updatedAttempts);
    clearExamProgress(test.id);

    // Save to Firestore if connected
    if (db && isFirebaseReady) {
      try {
        await setDoc(doc(db, 'test_attempts', attemptRecord.id), attemptRecord);
      } catch (e) {
        console.warn('Firestore attempt save notice:', e);
      }
    }

    return attemptRecord;
  };

  // ----------------------------------------------------
  // PAYMENT RECORDING & SUBSCRIPTION
  // ----------------------------------------------------
  const recordPayment = async (paymentData) => {
    const id = paymentData.id || `pay_${Date.now()}`;
    const newPayment = {
      ...paymentData,
      id,
      createdAt: new Date().toISOString()
    };

    const updated = [newPayment, ...payments];
    persistPayments(updated);

    if (db && isFirebaseReady) {
      try {
        await setDoc(doc(db, 'payments', id), newPayment);
      } catch (e) {
        console.warn('Firestore payment save notice:', e);
      }
    }

    return newPayment;
  };

  // ----------------------------------------------------
  // FILTER HELPERS
  // ----------------------------------------------------
  const getFilteredTests = ({ exam, classLevel, subject, testType }) => {
    return tests.filter(t => {
      if (!t.isPublished) return false;
      if (exam && t.exam !== exam) return false;
      if (classLevel && t.classLevel !== classLevel) return false;
      if (subject) {
        if (subject === 'PCM') {
          // Matches PCM or multi-subject tests
          if (t.subject !== 'PCM') return false;
        } else if (t.subject !== subject && t.subject !== 'PCM') {
          return false;
        }
      }
      if (testType && t.testType !== testType) return false;
      return true;
    });
  };

  // Analytics Aggregation for Admin
  const getAnalytics = () => {
    const totalStudentsRegistered = attempts.reduce((acc, cur) => {
      acc.add(cur.studentEmail);
      return acc;
    }, new Set()).size + (localStorage.getItem('preeminent_user') ? 1 : 0);

    const successfulPayments = payments.filter(p => p.status === 'SUCCESS');
    const totalRevenue = successfulPayments.reduce((sum, p) => sum + (p.amount || 500), 0);
    const activeSubscriptionsCount = successfulPayments.length + (localStorage.getItem('preeminent_user') && JSON.parse(localStorage.getItem('preeminent_user') || '{}').isSubscribed ? 1 : 0);

    const totalAttemptsCount = attempts.length;
    const avgScore = totalAttemptsCount > 0
      ? Math.round(attempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalAttemptsCount)
      : 0;

    return {
      totalRegisteredStudents: Math.max(totalStudentsRegistered, 1),
      activeSubscriptions: activeSubscriptionsCount,
      totalTests: tests.length,
      totalQuestions: questions.length,
      totalAttempts: totalAttemptsCount,
      averageScorePercentage: avgScore,
      totalRevenue
    };
  };

  const value = {
    loading,
    questions,
    tests,
    attempts,
    payments,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    createTest,
    updateTest,
    deleteTest,
    togglePublishTest,
    saveExamProgress,
    loadExamProgress,
    clearExamProgress,
    submitTestAttempt,
    recordPayment,
    getFilteredTests,
    getAnalytics
  };

  return <TestContext.Provider value={value}>{children}</TestContext.Provider>;
}

export function useTests() {
  const context = useContext(TestContext);
  if (!context) throw new Error('useTests must be used within a TestProvider');
  return context;
}
