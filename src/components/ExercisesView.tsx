import React, { useState, useEffect } from 'react';
import {
  Code2,
  CheckCircle2,
  XCircle,
  Sparkles,
  HelpCircle,
  RotateCcw,
  Zap,
  Play,
  Send,
  ChevronRight,
  Terminal,
  Clock,
  Cpu,
  Layers,
  Award,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { Exercise } from '../types';
import { apiRequest } from '../lib/api';

export const ExercisesView: React.FC = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'algo' | 'mcq'>('algo');

  // Filter
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  // Algorithmic Arena State
  const [selectedAlgoId, setSelectedAlgoId] = useState<string | null>(null);
  const [codeBuffer, setCodeBuffer] = useState<string>('');
  const [showHint, setShowHint] = useState(false);
  const [runningCode, setRunningCode] = useState(false);
  const [submittingCode, setSubmittingCode] = useState(false);
  const [runResult, setRunResult] = useState<any | null>(null);
  const [submitResult, setSubmitResult] = useState<any | null>(null);
  const [activeTestCaseIndex, setActiveTestCaseIndex] = useState(0);

  // MCQ State
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [evaluationResults, setEvaluationResults] = useState<Record<string, any>>({});
  const [submittingMcqId, setSubmittingMcqId] = useState<string | null>(null);

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    setLoading(true);
    try {
      const res = await apiRequest('/api/exercises');
      if (res.success && Array.isArray(res.exercises)) {
        setExercises(res.exercises);
        // Default to the first algorithmic exercise if available
        const firstAlgo = res.exercises.find((e: Exercise) => e.type === 'code');
        if (firstAlgo) {
          setSelectedAlgoId(firstAlgo.id);
          setCodeBuffer(firstAlgo.initialCode || firstAlgo.codeSnippet || '');
        }
      }
    } catch (err) {
      console.error('Failed to fetch exercises', err);
    } finally {
      setLoading(false);
    }
  };

  const algoExercises = exercises.filter((e) => e.type === 'code');
  const mcqExercises = exercises.filter((e) => e.type === 'mcq');

  const filteredAlgoExercises = algoExercises.filter((e) => {
    if (difficultyFilter !== 'all' && e.difficulty !== difficultyFilter) return false;
    return true;
  });

  const filteredMcqExercises = mcqExercises.filter((e) => {
    if (difficultyFilter !== 'all' && e.difficulty !== difficultyFilter) return false;
    return true;
  });

  const currentAlgo = algoExercises.find((e) => e.id === selectedAlgoId) || algoExercises[0];

  const handleSelectAlgo = (exercise: Exercise) => {
    setSelectedAlgoId(exercise.id);
    setCodeBuffer(exercise.initialCode || exercise.codeSnippet || '');
    setRunResult(null);
    setSubmitResult(null);
    setShowHint(false);
    setActiveTestCaseIndex(0);
  };

  // Run against sample test cases
  const handleRunCode = async () => {
    if (!currentAlgo) return;
    setRunningCode(true);
    setSubmitResult(null);
    try {
      const res = await apiRequest('/api/exercises/run-code', {
        method: 'POST',
        body: JSON.stringify({
          exerciseId: currentAlgo.id,
          code: codeBuffer,
        }),
      });
      setRunResult(res);
      setActiveTestCaseIndex(0);
    } catch (err: any) {
      setRunResult({
        success: false,
        error: err.message || 'Execution error',
      });
    } finally {
      setRunningCode(false);
    }
  };

  // Submit solution to test suite
  const handleSubmitCode = async () => {
    if (!currentAlgo) return;
    setSubmittingCode(true);
    setRunResult(null);
    try {
      const res = await apiRequest('/api/exercises/submit-solution', {
        method: 'POST',
        body: JSON.stringify({
          exerciseId: currentAlgo.id,
          code: codeBuffer,
        }),
      });
      setSubmitResult(res);
    } catch (err: any) {
      setSubmitResult({
        success: false,
        status: 'Runtime Error',
        message: err.message || 'Execution failed',
      });
    } finally {
      setSubmittingCode(false);
    }
  };

  // MCQ Handlers
  const handleSelectOption = (exerciseId: string, optIndex: number) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [exerciseId]: optIndex,
    }));
  };

  const handleCheckMcqAnswer = async (exerciseId: string) => {
    const selected = selectedOptions[exerciseId];
    if (selected === undefined) return;

    setSubmittingMcqId(exerciseId);
    const res = await apiRequest('/api/exercises/submit', {
      method: 'POST',
      body: JSON.stringify({
        exerciseId,
        selectedOptionIndex: selected,
      }),
    });
    setSubmittingMcqId(null);

    if (res.success) {
      setEvaluationResults((prev) => ({
        ...prev,
        [exerciseId]: res,
      }));
    }
  };

  const handleResetMcq = (exerciseId: string) => {
    setSelectedOptions((prev) => {
      const copy = { ...prev };
      delete copy[exerciseId];
      return copy;
    });
    setEvaluationResults((prev) => {
      const copy = { ...prev };
      delete copy[exerciseId];
      return copy;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold mb-3 border border-indigo-500/30">
            <Code2 className="w-4 h-4 text-indigo-400" />
            <span>Interactive Algorithmic & Concept Arena</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Skillora Coding Arena
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Practice real algorithmic coding challenges, write solutions directly in your browser, test against automated test suites with instant execution, and master core language output evaluation.
          </p>
        </div>
      </div>

      {/* Tabs & Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('algo')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'algo'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Algorithmic Sandbox ({algoExercises.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('mcq')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'mcq'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Code Analysis & MCQs ({mcqExercises.length})</span>
          </button>
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="text-xs font-semibold text-slate-500">Difficulty:</span>
          {(['all', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {diff === 'all' ? 'All' : diff}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-semibold text-slate-600">Loading interactive coding arena...</p>
        </div>
      ) : activeTab === 'algo' ? (
        /* ALGORITHMIC CODE ARENA VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Problem List (Sidebar) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              Select Problem ({filteredAlgoExercises.length})
            </h3>
            <div className="space-y-2 max-h-[720px] overflow-y-auto pr-1">
              {filteredAlgoExercises.map((ex, idx) => {
                const isSelected = currentAlgo?.id === ex.id;
                return (
                  <div
                    key={ex.id}
                    onClick={() => handleSelectAlgo(ex)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono text-slate-400 font-bold">
                        #{idx + 1}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ex.difficulty === 'Easy'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ex.difficulty === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {ex.difficulty}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-1 mb-1">
                      {ex.title}
                    </h4>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{ex.topic}</span>
                      {ex.acceptanceRate && (
                        <span className="text-indigo-600 font-semibold">{ex.acceptanceRate}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Problem Description & Code Editor */}
          {currentAlgo ? (
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Problem Description Panel */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-200">
                        {currentAlgo.technology}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          currentAlgo.difficulty === 'Easy'
                            ? 'bg-emerald-50 text-emerald-700'
                            : currentAlgo.difficulty === 'Medium'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {currentAlgo.difficulty}
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs font-semibold text-slate-500">{currentAlgo.topic}</span>
                    </div>
                    <h2 className="text-xl font-black text-slate-950">{currentAlgo.title}</h2>
                  </div>

                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-xl cursor-pointer transition-colors shrink-0"
                  >
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>
                </div>

                {/* Problem Statement */}
                <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line mb-6 font-normal">
                  {currentAlgo.problemStatement || currentAlgo.description}
                </div>

                {/* Hint if revealed */}
                {showHint && currentAlgo.hint && (
                  <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl text-xs text-amber-900 mb-6 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block mb-0.5">Algorithm Hint:</strong>
                      <span>{currentAlgo.hint}</span>
                    </div>
                  </div>
                )}

                {/* Constraints */}
                {currentAlgo.constraints && currentAlgo.constraints.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Constraints:
                    </h4>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 font-mono">
                      {currentAlgo.constraints.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Sample Test Cases */}
                {currentAlgo.testCases && currentAlgo.testCases.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Example Test Cases:
                    </h4>
                    <div className="space-y-2">
                      {currentAlgo.testCases.slice(0, 2).map((tc, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono text-xs text-slate-800 space-y-1"
                        >
                          <div>
                            <span className="text-slate-500">Input: </span>
                            <span className="font-bold text-slate-900">{tc.input}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">Output: </span>
                            <span className="font-bold text-indigo-700">{tc.output}</span>
                          </div>
                          {tc.explanation && (
                            <div className="text-[11px] text-slate-500 font-sans mt-1">
                              <strong>Explanation:</strong> {tc.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Code Editor & Test Case Runner */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
                {/* Editor Top Bar */}
                <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-slate-200">Solution Sandbox (JavaScript)</span>
                  </div>

                  <button
                    onClick={() => setCodeBuffer(currentAlgo.initialCode || currentAlgo.codeSnippet || '')}
                    className="text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    title="Reset to starter code"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Editor Textarea */}
                <div className="relative">
                  <textarea
                    value={codeBuffer}
                    onChange={(e) => setCodeBuffer(e.target.value)}
                    rows={12}
                    spellCheck={false}
                    className="w-full bg-slate-950 text-indigo-200 font-mono text-xs p-4 outline-none resize-y leading-relaxed"
                    placeholder="// Write your solution function here..."
                  />
                </div>

                {/* Editor Action Bar */}
                <div className="bg-slate-900/90 px-4 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Run against automated sample cases or submit full test suite.
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRunCode}
                      disabled={runningCode || submittingCode}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Play className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{runningCode ? 'Running...' : 'Run Code'}</span>
                    </button>

                    <button
                      onClick={handleSubmitCode}
                      disabled={runningCode || submittingCode}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{submittingCode ? 'Submitting...' : 'Submit Solution'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Run Test Results Feedback Panel */}
              {runResult && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                    <div className="flex items-center gap-2">
                      {runResult.allPassed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600" />
                      )}
                      <h3 className="text-sm font-bold text-slate-900">
                        {runResult.allPassed
                          ? 'All Sample Test Cases Passed!'
                          : 'Sample Test Cases Failed'}
                      </h3>
                    </div>
                    {runResult.runtimeMs !== undefined && (
                      <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {runResult.runtimeMs}ms
                      </span>
                    )}
                  </div>

                  {runResult.error ? (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-mono">
                      {runResult.error}
                    </div>
                  ) : runResult.testResults ? (
                    <div>
                      {/* Case selector tabs */}
                      <div className="flex items-center gap-2 mb-3">
                        {runResult.testResults.map((tr: any, i: number) => (
                          <button
                            key={i}
                            onClick={() => setActiveTestCaseIndex(i)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                              activeTestCaseIndex === i
                                ? tr.passed
                                  ? 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-500'
                                  : 'bg-rose-100 text-rose-800 ring-1 ring-rose-500'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <span>Case {i + 1}</span>
                            {tr.passed ? (
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <XCircle className="w-3 h-3 text-rose-600" />
                            )}
                          </button>
                        ))}
                      </div>

                      {/* Active Case Details */}
                      {runResult.testResults[activeTestCaseIndex] && (
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 font-mono text-xs space-y-2">
                          <div>
                            <span className="text-slate-500 block text-[11px] uppercase font-bold">Input:</span>
                            <span className="text-slate-900 font-semibold">
                              {runResult.testResults[activeTestCaseIndex].input}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block text-[11px] uppercase font-bold">Expected Output:</span>
                            <span className="text-emerald-700 font-semibold">
                              {runResult.testResults[activeTestCaseIndex].expectedOutput}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block text-[11px] uppercase font-bold">Actual Output:</span>
                            <span
                              className={`font-semibold ${
                                runResult.testResults[activeTestCaseIndex].passed
                                  ? 'text-emerald-700'
                                  : 'text-rose-700'
                              }`}
                            >
                              {runResult.testResults[activeTestCaseIndex].actualOutput}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              )}

              {/* Submit Result Banner */}
              {submitResult && (
                <div
                  className={`rounded-2xl p-6 border shadow-xs ${
                    submitResult.status === 'Accepted'
                      ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50/80 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      {submitResult.status === 'Accepted' ? (
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                      ) : (
                        <XCircle className="w-8 h-8 text-rose-600" />
                      )}
                      <div>
                        <h3 className="text-xl font-black">{submitResult.status}</h3>
                        <p className="text-xs text-slate-600 mt-0.5">{submitResult.message}</p>
                      </div>
                    </div>

                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/80 border border-slate-200">
                      {submitResult.passedTests} / {submitResult.totalTests} Tests Passed
                    </span>
                  </div>

                  {submitResult.status === 'Accepted' && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-emerald-200/80">
                      <div className="bg-white/80 p-3 rounded-xl border border-emerald-200">
                        <div className="text-[11px] text-slate-500 font-semibold">Runtime Benchmark</div>
                        <div className="text-sm font-bold text-emerald-700 mt-0.5">
                          {submitResult.runtimeMs} ms
                        </div>
                        {submitResult.percentileRuntime && (
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Beats {submitResult.percentileRuntime} of solutions
                          </div>
                        )}
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-emerald-200">
                        <div className="text-[11px] text-slate-500 font-semibold">Memory Usage</div>
                        <div className="text-sm font-bold text-emerald-700 mt-0.5">
                          {submitResult.memoryMb} MB
                        </div>
                        {submitResult.percentileMemory && (
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Beats {submitResult.percentileMemory} of submissions
                          </div>
                        )}
                      </div>

                      <div className="col-span-2 sm:col-span-1 bg-white/80 p-3 rounded-xl border border-emerald-200 flex flex-col justify-center">
                        <div className="text-[11px] text-slate-500 font-semibold">Problem Solved</div>
                        <div className="text-xs font-bold text-slate-800 mt-0.5 flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          <span>Recorded to Profile</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="lg:col-span-8 py-20 text-center bg-white rounded-2xl border border-slate-200 p-8">
              <Code2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">No algorithmic problems match the filter.</p>
            </div>
          )}
        </div>
      ) : (
        /* MCQ & CODE ANALYSIS VIEW */
        <div className="space-y-6">
          {filteredMcqExercises.map((ex, index) => {
            const selectedOpt = selectedOptions[ex.id];
            const result = evaluationResults[ex.id];
            const isEvaluated = !!result;

            return (
              <div
                key={ex.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {ex.technology}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          ex.difficulty === 'Easy'
                            ? 'bg-emerald-50 text-emerald-700'
                            : ex.difficulty === 'Medium'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {ex.difficulty}
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs font-semibold text-slate-500">{ex.topic}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{ex.title}</h3>
                  </div>

                  <span className="text-xs text-slate-400 font-mono font-bold">#{index + 1}</span>
                </div>

                <p className="text-xs text-slate-700">{ex.description}</p>

                {/* Code Block Snippet */}
                {ex.codeSnippet && (
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white">
                    <pre className="p-4 font-mono text-xs text-indigo-200 overflow-x-auto leading-relaxed">
                      <code>{ex.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                {/* Options List */}
                <div className="space-y-2">
                  {ex.options?.map((opt: string, optIdx: number) => {
                    const isSelected = selectedOpt === optIdx;
                    let optClass = 'border-slate-200 bg-white hover:bg-slate-50';

                    if (isEvaluated) {
                      if (optIdx === result.correctOptionIndex) {
                        optClass = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-bold';
                      } else if (isSelected && !result.isCorrect) {
                        optClass = 'border-rose-500 bg-rose-50/70 text-rose-950 font-bold';
                      }
                    } else if (isSelected) {
                      optClass = 'border-indigo-600 bg-indigo-50/70 text-indigo-950 ring-1 ring-indigo-600';
                    }

                    return (
                      <div
                        key={optIdx}
                        onClick={() => !isEvaluated && handleSelectOption(ex.id, optIdx)}
                        className={`p-3 rounded-xl border text-xs flex items-center gap-3 transition-all ${
                          isEvaluated ? 'cursor-default' : 'cursor-pointer'
                        } ${optClass}`}
                      >
                        <span className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center text-[10px] font-bold shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation feedback block if checked */}
                {isEvaluated && (
                  <div
                    className={`p-4 rounded-xl border text-xs space-y-1.5 animate-in fade-in ${
                      result.isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      {result.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600" />
                      )}
                      <span>{result.message}</span>
                    </div>
                    <p className="leading-relaxed pl-5.5 text-slate-700">{result.explanation}</p>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-slate-400">
                    Topic Tag: <strong className="text-slate-600 font-semibold">{ex.topic}</strong>
                  </span>

                  <div className="flex items-center gap-2">
                    {isEvaluated ? (
                      <button
                        onClick={() => handleResetMcq(ex.id)}
                        className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Try Again</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleCheckMcqAnswer(ex.id)}
                        disabled={selectedOpt === undefined || submittingMcqId === ex.id}
                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors disabled:opacity-50 flex items-center gap-1.5"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>{submittingMcqId === ex.id ? 'Checking...' : 'Evaluate Answer'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
