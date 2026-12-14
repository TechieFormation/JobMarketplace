import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Bookmark,
  BookmarkCheck,
  Code2,
  Sparkles,
  Flame,
  Check,
  Copy,
  Lightbulb,
  Tag,
  Filter,
} from 'lucide-react';
import { InterviewQuestion } from '../types';
import { apiRequest } from '../lib/api';

export const InterviewQuestionsView: React.FC = () => {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [savedQuestionIds, setSavedQuestionIds] = useState<string[]>([]);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [technologyFilter, setTechnologyFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  useEffect(() => {
    fetchQuestions();
  }, [categoryFilter, technologyFilter, difficultyFilter]);

  const fetchQuestions = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.append('q', searchQuery.trim());
    if (categoryFilter !== 'all') params.append('category', categoryFilter);
    if (technologyFilter !== 'all') params.append('technology', technologyFilter);
    if (difficultyFilter !== 'all') params.append('difficulty', difficultyFilter);

    const res = await apiRequest(`/api/interview-questions?${params.toString()}`);
    if (res.success && Array.isArray(res.questions)) {
      setQuestions(res.questions);
      // Expand first 3 by default
      const initial: Record<string, boolean> = {};
      res.questions.slice(0, 3).forEach((q) => {
        initial[q.id] = true;
      });
      setExpandedIds(initial);
    }
    setLoading(false);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleSaveQuestion = (id: string) => {
    setSavedQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleExpandAll = (expand: boolean) => {
    const updated: Record<string, boolean> = {};
    questions.forEach((q) => {
      updated[q.id] = expand;
    });
    setExpandedIds(updated);
  };

  // Derive dynamic list of technologies
  const availableTechs = ['all', ...Array.from(new Set(questions.map((q) => q.technology).filter(Boolean)))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
          <HelpCircle className="w-4 h-4" />
          <span>Real Technical Screening Questions & Answers</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Comprehensive Technical & Accounting Interview Bank
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Complete high-yield questions for Frontend, Backend, Accounting & Tally Prime, Database, and DevOps rounds with verified answers, code snippets, and interview tips.
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-5">
          {[
            { id: 'all', label: 'All Domains' },
            { id: 'frontend', label: 'Frontend Development' },
            { id: 'backend', label: 'Backend & APIs' },
            { id: 'accounting', label: 'Accounting & Tally Prime' },
            { id: 'database', label: 'Database & SQL' },
            { id: 'devops', label: 'DevOps & Cloud' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                categoryFilter === cat.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search and Filters Bar */}
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchQuestions()}
              placeholder="Search by topic (e.g. GST, closure, index, reconciliation, useEffect, virtual dom)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
            />
          </div>

          <select
            value={technologyFilter}
            onChange={(e) => setTechnologyFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2.5 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 outline-none shadow-2xs"
          >
            <option value="all">Tech: All Stacks</option>
            {availableTechs.filter((t) => t !== 'all').map((tech) => (
              <option key={tech} value={tech}>{tech}</option>
            ))}
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2.5 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 outline-none shadow-2xs"
          >
            <option value="all">Difficulty: All Levels</option>
            <option value="Fresher">Fresher / Entry</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button
            onClick={fetchQuestions}
            className="w-full sm:w-auto px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
          >
            Search
          </button>
        </div>
      </div>

      {/* List Toolbar */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-4 font-medium">
        <span>Showing {questions.length} interview questions</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExpandAll(true)}
            className="hover:text-indigo-600 cursor-pointer"
          >
            Expand All
          </button>
          <span>•</span>
          <button
            onClick={() => handleExpandAll(false)}
            className="hover:text-indigo-600 cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs font-bold text-slate-600">Retrieving technical questions...</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-800">No interview questions matched your query</h3>
          <p className="text-xs text-slate-500 mt-1">Try resetting the domain or search term.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q) => {
            const isExpanded = !!expandedIds[q.id];
            const isSaved = savedQuestionIds.includes(q.id);

            return (
              <div
                key={q.id}
                className={`bg-white rounded-2xl border transition-all shadow-xs ${
                  isExpanded ? 'border-indigo-200 ring-1 ring-indigo-500/10' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Question Row Header */}
                <div
                  onClick={() => toggleExpand(q.id)}
                  className="p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      Q
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                          {q.technology}
                        </span>
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                          {q.difficulty}
                        </span>
                        <span className="text-[10px] font-medium text-slate-500">
                          {q.category}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {q.question}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveQuestion(q.id);
                      }}
                      className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-50 cursor-pointer"
                      title={isSaved ? 'Remove from saved' : 'Save for revision'}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-indigo-600" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                    <div className="p-2 text-slate-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Answer Section */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-100 space-y-4 text-xs">
                    {/* Detailed Answer */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                        Comprehensive Model Answer:
                      </h4>
                      <p className="text-slate-700 leading-relaxed whitespace-pre-line font-normal text-xs sm:text-sm">
                        {q.answer}
                      </p>
                    </div>

                    {/* Code Snippet if present */}
                    {q.codeSnippet && (
                      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white mt-3">
                        <div className="px-4 py-2 bg-slate-900 flex items-center justify-between text-xs font-mono border-b border-slate-800 text-slate-400">
                          <div className="flex items-center gap-2">
                            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Code Demonstration</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(q.codeSnippet!, q.id)}
                            className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer text-[11px]"
                          >
                            {copiedCodeId === q.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400 font-bold">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 font-mono text-xs text-indigo-200 overflow-x-auto leading-relaxed">
                          <code>{q.codeSnippet}</code>
                        </pre>
                      </div>
                    )}

                    {/* Interviewer Tip */}
                    {((q as any).interviewTips || (q as any).interviewerTips) && (
                      <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl text-xs space-y-1">
                        <span className="font-bold text-amber-900 flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                          <span>Interviewer Evaluation Criteria:</span>
                        </span>
                        <p className="text-amber-800 leading-relaxed">
                          {(q as any).interviewTips || (q as any).interviewerTips}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
