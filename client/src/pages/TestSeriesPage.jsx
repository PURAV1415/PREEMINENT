import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useTests } from '../context/TestContext';
import { useAuth } from '../context/AuthContext';
import {
  Clock, FileText, Award, PlayCircle, Lock, Filter,
  CheckCircle, AlertCircle, Calendar, Sparkles, BookOpen
} from 'lucide-react';

export default function TestSeriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { tests, attempts } = useTests();
  const { userProfile, getSubscriptionInfo } = useAuth();
  const subInfo = getSubscriptionInfo();

  const [selectedExam, setSelectedExam] = useState(searchParams.get('exam') || 'ALL');
  const [selectedClass, setSelectedClass] = useState(searchParams.get('class') || 'ALL');
  const [selectedSubject, setSelectedSubject] = useState(searchParams.get('subject') || 'ALL');
  const [selectedType, setSelectedType] = useState('ALL');

  useEffect(() => {
    setSelectedExam(searchParams.get('exam') || 'ALL');
    setSelectedClass(searchParams.get('class') || 'ALL');
    setSelectedSubject(searchParams.get('subject') || 'ALL');
  }, [searchParams]);

  const updateFilter = (key, val) => {
    const newParams = new URLSearchParams(searchParams);
    if (val === 'ALL') newParams.delete(key);
    else newParams.set(key, val);
    setSearchParams(newParams);
  };

  const testTypes = [
    'ALL',
    'Chapter-wise tests',
    'Subject-wise tests',
    'Full syllabus mock tests',
    'Weekly tests',
    'Practice tests'
  ];

  const filteredTests = tests.filter((t) => {
    if (!t.isPublished) return false;
    if (selectedExam !== 'ALL' && t.exam !== selectedExam) return false;
    if (selectedClass !== 'ALL' && t.classLevel !== selectedClass) return false;
    if (selectedSubject !== 'ALL') {
      if (selectedSubject === 'PCM' && t.subject !== 'PCM') return false;
      if (selectedSubject !== 'PCM' && t.subject !== selectedSubject && t.subject !== 'PCM') return false;
    }
    if (selectedType !== 'ALL' && t.testType !== selectedType) return false;
    return true;
  });

  const handleStartTest = (test) => {
    if (test.exam === 'MHT-CET') {
      return;
    }
    if (!userProfile) {
      navigate('/login', { state: { redirectTo: `/exam/${test.id}` } });
      return;
    }
    if (!subInfo.isActive) {
      navigate('/pricing');
      return;
    }
    navigate(`/exam/${test.id}`);
  };

  const getStudentAttemptForTest = (testId) => {
    if (!userProfile) return null;
    return attempts.find(a => a.testId === testId && a.studentEmail === userProfile.email);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy-900">
              PREEMINENT Test Series Hub
            </h1>
            <p className="text-slate-600 mt-1">
              Filter by JEE or MHT-CET, Class 11 or 12, Subject, and Test Format.
            </p>
          </div>

          {userProfile && (
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold ${
              subInfo.isActive
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              <Sparkles className="w-4 h-4" />
              <span>{subInfo.label}</span>
              {!subInfo.isActive && (
                <Link to="/pricing" className="ml-2 underline font-bold">Upgrade ₹500</Link>
              )}
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-8 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-navy-900 mb-2">
            <Filter className="w-4 h-4 text-brand-600" />
            <span>Filter Examination Catalogue</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Exam Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5">Examination</label>
              <select
                value={selectedExam}
                onChange={(e) => {
                  setSelectedExam(e.target.value);
                  updateFilter('exam', e.target.value);
                }}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none"
              >
                <option value="ALL">All Exams (JEE &amp; MHT-CET)</option>
                <option value="JEE">JEE Test Series</option>
                <option value="MHT-CET" disabled>MHT-CET Test Series (Locked)</option>
              </select>
            </div>

            {/* Class Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5">Class</label>
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  updateFilter('class', e.target.value);
                }}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none"
              >
                <option value="ALL">All Classes (11 &amp; 12)</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            {/* Subject Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  updateFilter('subject', e.target.value);
                }}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none"
              >
                <option value="ALL">All Subjects</option>
                <option value="Physics">Physics</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="PCM">PCM (Combined)</option>
              </select>
            </div>

            {/* Test Type Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5">Test Format</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none"
              >
                {testTypes.map(type => (
                  <option key={type} value={type}>{type === 'ALL' ? 'All Test Types' : type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Test Cards Grid */}
        {filteredTests.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-navy-900">No Matching Tests Found</h3>
            <p className="text-slate-500 text-sm mt-1">
              Try changing your filters or ask the administrator to publish tests for this category.
            </p>
            <button
              onClick={() => {
                setSelectedExam('ALL');
                setSelectedClass('ALL');
                setSelectedSubject('ALL');
                setSelectedType('ALL');
                setSearchParams({});
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-brand-50 text-brand-700 font-semibold text-sm hover:bg-brand-100"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTests.map((test) => {
              const attempt = getStudentAttemptForTest(test.id);
              const qCount = (test.questionIds || []).length;
              const isMhtCetLocked = test.exam === 'MHT-CET';
              const canAttempt = !isMhtCetLocked && (!userProfile || subInfo.isActive);

              return (
                <div
                  key={test.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        test.exam === 'JEE'
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        Class {test.classLevel} &bull; {test.exam}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                        {test.subject}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-navy-900 leading-snug mb-2">
                      {test.title}
                    </h3>

                    <p className="text-xs font-semibold text-brand-600 mb-4">
                      {test.testType}
                    </p>

                    <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span>{test.durationMinutes} Mins</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span>{qCount} Questions</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-slate-400" />
                        <span>{test.totalMarks} Marks</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-slate-400" />
                        <span>
                          {test.negativeMarks > 0 ? `-${test.negativeMarks} Negative` : 'No Negative'}
                        </span>
                      </div>
                    </div>

                    {test.scheduledAt && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Available from: {new Date(test.scheduledAt).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 space-y-2">
                    {attempt && (
                      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
                          <CheckCircle className="w-4 h-4" /> Completed ({attempt.score}/{attempt.totalMarks})
                        </span>
                        <Link
                          to={`/results/${attempt.id}`}
                          className="font-bold text-emerald-700 hover:underline"
                        >
                          View Analysis
                        </Link>
                      </div>
                    )}

                    <button
                      onClick={() => handleStartTest(test)}
                      disabled={isMhtCetLocked}
                      className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                        isMhtCetLocked
                          ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          : canAttempt
                            ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm'
                            : 'bg-amber-500 hover:bg-amber-600 text-white'
                      }`}
                    >
                      {isMhtCetLocked ? (
                        <>
                          <Lock className="w-4 h-4" />
                          Locked (Coming Soon)
                        </>
                      ) : canAttempt ? (
                        <>
                          <PlayCircle className="w-4 h-4" />
                          {attempt ? 'Retake Test' : 'Start Examination'}
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          Unlock with Premium (₹500)
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
