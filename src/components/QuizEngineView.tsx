import React, { useState, useEffect } from 'react';
import {
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  Flag,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Zap,
  BookOpen,
  Filter,
} from 'lucide-react';
import { Quiz, QuizAttempt, Certificate, User } from '../types';
import { apiRequest } from '../lib/api';
import { CertificateModal } from './CertificateModal';

interface QuizEngineViewProps {
  currentUser: User | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const QuizEngineView: React.FC<QuizEngineViewProps> = ({ currentUser, onOpenAuth }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  // Active Quiz State
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(0);
  const [quizStartTime, setQuizStartTime] = useState(0);

  // Results State
  const [submitting, setSubmitting] = useState(false);
  const [attemptResult, setAttemptResult] = useState<QuizAttempt | null>(null);
  const [awardedCert, setAwardedCert] = useState<Certificate | null>(null);
  const [showCertModal, setShowCertModal] = useState(false);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (!activeQuiz || attemptResult) return;
    if (timeLeftSeconds <= 0) {
      handleAutoSubmit();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeQuiz, timeLeftSeconds, attemptResult]);

  const fetchQuizzes = async () => {
    setLoading(true);
    const res = await apiRequest('/api/quizzes');
    if (res.success && Array.isArray(res.quizzes)) {
      setQuizzes(res.quizzes);
    }
    setLoading(false);
  };

  const startQuiz = async (quizId: string) => {
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }

    setLoading(true);
    const res = await apiRequest(`/api/quizzes/${quizId}`);
    setLoading(false);

    if (res.success && res.quiz) {
      setActiveQuiz(res.quiz);
      setCurrentQuestionIndex(0);
      setUserAnswers({});
      setFlaggedQuestions({});
      setTimeLeftSeconds(res.quiz.timeLimitMinutes * 60);
      setQuizStartTime(Date.now());
      setAttemptResult(null);
      setAwardedCert(null);
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleAutoSubmit = () => {
    handleSubmitQuiz();
  };

  const handleSubmitQuiz = async () => {
    if (!activeQuiz) return;
    const timeSpent = Math.round((Date.now() - quizStartTime) / 1000);

    setSubmitting(true);
    const res = await apiRequest('/api/quizzes/submit', {
      method: 'POST',
      body: JSON.stringify({
        quizId: activeQuiz.id,
        answers: userAnswers,
        timeSpentSeconds: timeSpent,
      }),
    });

    setSubmitting(false);
    if (res.success) {
      setAttemptResult(res.attempt);
      if (res.certificate) {
        setAwardedCert(res.certificate);
      }
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 1. ACTIVE QUIZ RUNNER
  if (activeQuiz && !attemptResult) {
    const questionsList = activeQuiz.questions || [];
    const currentQuestion = questionsList[currentQuestionIndex];
    const totalQuestions = questionsList.length;
    const answeredCount = Object.keys(userAnswers).length;
    const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Test Control Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                {activeQuiz.technology} • {activeQuiz.category}
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-1">{activeQuiz.title}</h2>
              <p className="text-xs text-slate-500">
                Passing Threshold: {activeQuiz.passingPercentage}% • Certificate Standard: {activeQuiz.certificateEligiblePercentage}%+
              </p>
            </div>

            {/* Timer Clock */}
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-base shadow-xs ${
                  timeLeftSeconds < 180
                    ? 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse'
                    : 'bg-slate-100 text-slate-800 border border-slate-200'
                }`}
              >
                <Clock className="w-4 h-4 text-slate-500" />
                <span>{formatTimer(timeLeftSeconds)}</span>
              </div>
              <button
                onClick={handleSubmitQuiz}
                disabled={submitting}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer transition-colors"
              >
                {submitting ? 'Submitting...' : 'Finish Test'}
              </button>
            </div>
          </div>

          {/* Progress Bar & Question Jump Navigator */}
          <div className="pt-4">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
              <span>
                Question <strong>{currentQuestionIndex + 1}</strong> of {totalQuestions}
              </span>
              <span>
                Answered: <strong>{answeredCount}</strong> / {totalQuestions}
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%` }}
              />
            </div>

            {/* Quick jump pagination pills */}
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1 bg-slate-50 rounded-xl border border-slate-200">
              {questionsList.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                const isFlagged = flaggedQuestions[q.id];
                const isCurrent = idx === currentQuestionIndex;

                let pillClass = 'bg-white text-slate-700 border-slate-200';
                if (isCurrent) pillClass = 'bg-indigo-600 text-white border-indigo-600 font-bold';
                else if (isFlagged) pillClass = 'bg-amber-100 text-amber-900 border-amber-300 font-bold';
                else if (isAnswered) pillClass = 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold';

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-7 h-7 rounded-lg text-xs border flex items-center justify-center cursor-pointer transition-colors ${pillClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Question & Options Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex items-start justify-between gap-4 mb-6">
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-lg">
              Question #{currentQuestionIndex + 1}
            </span>
            <button
              onClick={() => toggleFlag(currentQuestion.id)}
              className={`text-xs font-semibold px-3 py-1 rounded-lg border flex items-center gap-1.5 cursor-pointer transition-colors ${
                flaggedQuestions[currentQuestion.id]
                  ? 'bg-amber-50 text-amber-700 border-amber-300'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{flaggedQuestions[currentQuestion.id] ? 'Flagged for Review' : 'Flag Question'}</span>
            </button>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-6">
            {currentQuestion.question}
          </h3>

          {/* Options Radio List */}
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = userAnswers[currentQuestion.id] === optIdx;

              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 shadow-xs ring-1 ring-indigo-600'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                      isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 text-slate-600'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </div>
                  <span className="text-sm font-medium text-slate-800">{option}</span>
                </div>
              );
            })}
          </div>

          {/* Nav buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {isLastQuestion ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={submitting}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-colors"
              >
                {submitting ? 'Calculating Result...' : 'Submit Assessment'}
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5 transition-colors"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. ASSESSMENT RESULT & EXPLANATION REVIEW
  if (attemptResult && activeQuiz) {
    const passedCert = attemptResult.certificateIssued;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Certificate Earned Banner (if >= 90%) */}
        {passedCert && (
          <div className="mb-8 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 p-1 rounded-2xl shadow-xl animate-in zoom-in-95">
            <div className="bg-slate-950 text-white p-6 sm:p-8 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-lg">
                  <Award className="w-9 h-9" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>90%+ Distinction Benchmark Achieved!</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    Congratulations! Skillora Certificate Issued
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 max-w-xl">
                    You scored <strong>{attemptResult.percentage}%</strong> on the {attemptResult.quizTitle}. Your credential is authenticated with unique ID <strong className="font-mono text-amber-300">{attemptResult.certificateId}</strong>.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowCertModal(true)}
                className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105 shrink-0 flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>View & Print Certificate</span>
              </button>
            </div>
          </div>
        )}

        {/* Score Summary Metrics */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                Assessment Completed
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-1">{attemptResult.quizTitle}</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Time Spent: {Math.round(attemptResult.timeSpentSeconds / 60)} mins • Attempt ID: {attemptResult.id}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => startQuiz(activeQuiz.id)}
                className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Test</span>
              </button>
              <button
                onClick={() => {
                  setActiveQuiz(null);
                  setAttemptResult(null);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Return to Quizzes
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Total Score</span>
              <span className="text-2xl font-black text-slate-900">
                {attemptResult.score} / {attemptResult.totalQuestions}
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Percentage</span>
              <span
                className={`text-2xl font-black ${
                  attemptResult.percentage >= 90
                    ? 'text-amber-600'
                    : attemptResult.passed
                    ? 'text-emerald-600'
                    : 'text-rose-600'
                }`}
              >
                {attemptResult.percentage}%
              </span>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
              <span className="text-xs text-emerald-700 font-semibold block mb-1">Correct Answers</span>
              <span className="text-2xl font-black text-emerald-800">{attemptResult.correctAnswers}</span>
            </div>

            <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 text-center">
              <span className="text-xs text-rose-700 font-semibold block mb-1">Incorrect / Skipped</span>
              <span className="text-2xl font-black text-rose-800">
                {attemptResult.incorrectAnswers + attemptResult.skipped}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Solutions & Explanations */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <span>Detailed Question Review & Conceptual Explanations</span>
          </h3>

          {attemptResult.answers.map((ans, idx) => (
            <div
              key={ans.questionId}
              className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                ans.isCorrect
                  ? 'bg-white border-emerald-200'
                  : 'bg-white border-rose-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      ans.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded ${
                      ans.isCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {ans.isCorrect ? 'Correct' : 'Incorrect / Skipped'}
                  </span>
                </div>
              </div>

              <p className="text-sm font-bold text-slate-900 mb-4">{ans.questionText}</p>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5 mb-3">
                <p className="text-slate-600">
                  Your Answer:{' '}
                  <strong className={ans.isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                    {ans.selectedOptionIndex === -1 ? 'Skipped (None Selected)' : `Option ${String.fromCharCode(65 + ans.selectedOptionIndex)}`}
                  </strong>
                </p>
                {!ans.isCorrect && (
                  <p className="text-emerald-800 font-semibold">
                    Correct Answer: Option {String.fromCharCode(65 + ans.correctOptionIndex)}
                  </p>
                )}
              </div>

              {ans.explanation && (
                <div className="p-3.5 bg-indigo-50/60 rounded-xl border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
                  <strong className="block font-bold text-indigo-900 mb-0.5">Conceptual Explanation:</strong>
                  {ans.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Certificate Modal */}
        {awardedCert && (
          <CertificateModal
            certificate={awardedCert}
            onClose={() => setShowCertModal(false)}
          />
        )}
      </div>
    );
  }

  // 3. QUIZ CATALOG VIEW
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Catalog Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
          <Award className="w-4 h-4" />
          <span>Accredited Assessments • 90% Certification Standard</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Online Assessments & Mock Test System
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Timed technical evaluations designed after real Tier-1 and startup technical screening rounds. Score 90%+ to generate an official cryptographic certificate.
        </p>
      </div>

      {/* Featured 50-Question Master Test Callout */}
      <div className="mb-10 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl relative z-10">
          <span className="bg-amber-400 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            50 Questions Master Placement Assessment
          </span>
          <h2 className="text-2xl sm:text-3xl font-black mt-3 tracking-tight">
            Full-Stack Software Engineering Master Test
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            A comprehensive 50-question examination spanning React, JavaScript ES6+, PHP/CodeIgniter, Python algorithms, SQL querying, plus analytical reasoning. Simulates enterprise placement drives.
          </p>

          <div className="flex flex-wrap items-center gap-4 my-4 text-xs font-medium text-slate-300">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400" />
              60 Minutes Duration
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              50 MCQ Questions
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              90% Passing Score for Certificate
            </span>
          </div>

          <button
            onClick={() => startQuiz('quiz_50_master')}
            className="mt-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105 flex items-center gap-2"
          >
            <Zap className="w-4 h-4 fill-slate-950" />
            <span>Begin 50-Question Master Assessment</span>
          </button>
        </div>
      </div>

      {/* Subject-Wise Quizzes Grid */}
      <h3 className="text-lg font-bold text-slate-900 mb-4">Subject Practice Modules</h3>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs font-bold text-slate-600">Loading assessments...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quizzes.map((q) => (
            <div
              key={q.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                    {q.technology}
                  </span>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                    {q.difficulty}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 mb-2">{q.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                  {q.description}
                </p>

                <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3 mb-4">
                  <div className="flex justify-between">
                    <span>Number of Questions:</span>
                    <strong className="text-slate-900">{q.questionCount} Questions</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Time Allowed:</span>
                    <strong className="text-slate-900">{q.timeLimitMinutes} Minutes</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Certificate Standard:</span>
                    <strong className="text-amber-700 font-bold">{q.certificateEligiblePercentage}% Score</strong>
                  </div>
                </div>
              </div>

              <button
                onClick={() => startQuiz(q.id)}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Launch Assessment</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
