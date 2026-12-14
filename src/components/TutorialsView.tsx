import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Code2,
  Check,
  Copy,
  ChevronRight,
  Lightbulb,
  AlertOctagon,
  Clock,
  Layers,
  Sparkles,
  Menu,
  ChevronDown,
} from 'lucide-react';
import { Tutorial } from '../types';
import { apiRequest } from '../lib/api';

export const TutorialsView: React.FC = () => {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    fetchTutorials();
  }, []);

  const fetchTutorials = async () => {
    setLoading(true);
    const res = await apiRequest('/api/tutorials');
    if (res.success && Array.isArray(res.tutorials)) {
      setTutorials(res.tutorials);
      if (res.tutorials.length > 0) {
        setSelectedTutorial(res.tutorials[0]);
        if (res.tutorials[0].modules[0]?.lessons[0]) {
          setActiveLessonId(res.tutorials[0].modules[0].lessons[0].id);
        }
      }
    }
    setLoading(false);
  };

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Find active lesson across selected tutorial's modules
  let activeLesson: any = null;
  if (selectedTutorial) {
    for (const mod of selectedTutorial.modules) {
      const found = mod.lessons.find((l: any) => l.id === activeLessonId);
      if (found) {
        activeLesson = found;
        break;
      }
    }
  }

  // Derive unique categories from tutorials list
  const availableCategories = ['all', ...Array.from(new Set(tutorials.map((t) => t.category.toLowerCase())))];

  const filteredTutorials = tutorials.filter((t) => {
    const matchesCategory =
      categoryFilter === 'all' || t.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesSearch =
      !searchTerm.trim() ||
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.technology.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Curated Technical Curriculum • Interview-Focused</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Software Engineering & Corporate Accounting Learning Hub
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Deep-dive concepts, real enterprise code snippets, Tally Prime accounting workflows, architectural gotchas, and interview tips.
        </p>

        {/* Filter Pills & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
          <div className="flex flex-wrap items-center gap-2">
            {availableCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer transition-colors ${
                  categoryFilter === cat
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat === 'all' ? 'All Curricula' : cat}
              </button>
            ))}
          </div>

          <div className="w-full sm:max-w-xs relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tutorials & topics..."
              className="w-full pl-9 pr-3 py-1.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 shadow-2xs"
            />
          </div>
        </div>

        {/* Mobile Course Drawer Toggle */}
        <div className="lg:hidden mt-4">
          <button
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="w-full py-2.5 px-4 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl text-xs font-bold flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>
                {selectedTutorial ? `${selectedTutorial.title} (${activeLesson?.title || 'Lesson'})` : 'Select Course'}
              </span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform ${mobileDrawerOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs font-bold text-slate-600">Loading learning tracks...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Syllabus Outline (4 cols) */}
          <div className={`lg:col-span-4 space-y-5 ${mobileDrawerOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Select Learning Track ({filteredTutorials.length})</span>
              </h2>

              <div className="space-y-2 max-h-[40vh] overflow-y-auto pr-1">
                {filteredTutorials.map((tut) => {
                  const isSelected = selectedTutorial?.id === tut.id;
                  return (
                    <div
                      key={tut.id}
                      onClick={() => {
                        setSelectedTutorial(tut);
                        if (tut.modules[0]?.lessons[0]) {
                          setActiveLessonId(tut.modules[0].lessons[0].id);
                        }
                        setMobileDrawerOpen(false);
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/70 shadow-xs ring-1 ring-indigo-600'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">
                          {tut.technology}
                        </span>
                        <span className="text-[10px] font-bold text-indigo-700">
                          {tut.difficulty}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-slate-900">{tut.title}</h3>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{tut.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Syllabus Outline */}
            {selectedTutorial && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  {selectedTutorial.title} • Syllabus
                </h3>

                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                  {selectedTutorial.modules.map((mod: any) => (
                    <div key={mod.id} className="space-y-1.5">
                      <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                        {mod.title}
                      </p>
                      <div className="pl-3 space-y-1">
                        {mod.lessons.map((les: any) => {
                          const isActive = activeLessonId === les.id;
                          return (
                            <button
                              key={les.id}
                              onClick={() => {
                                setActiveLessonId(les.id);
                                setMobileDrawerOpen(false);
                              }}
                              className={`w-full text-left p-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                                isActive
                                  ? 'bg-indigo-600 text-white font-bold'
                                  : 'text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <span className="truncate pr-2">{les.title}</span>
                              <span className={`text-[10px] shrink-0 ${isActive ? 'text-indigo-200' : 'text-slate-400'}`}>
                                {les.durationMinutes}m
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Active Lesson Reader (8 cols) */}
          <div className="lg:col-span-8">
            {activeLesson ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                {/* Lesson Header */}
                <div className="pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 mb-1 flex-wrap">
                    <span>{selectedTutorial?.technology}</span>
                    <span>•</span>
                    <span className="capitalize">{selectedTutorial?.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {activeLesson.durationMinutes} Min Comprehensive Lesson
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {activeLesson.title}
                  </h2>
                </div>

                {/* Concept Body */}
                <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4">
                  <p className="whitespace-pre-line font-medium text-slate-800 leading-relaxed">
                    {activeLesson.content}
                  </p>
                </div>

                {/* Code Block with Copy */}
                {activeLesson.codeExample && (() => {
                  const isObj = typeof activeLesson.codeExample === 'object' && activeLesson.codeExample !== null;
                  const codeText: string = isObj
                    ? (activeLesson.codeExample.code || '')
                    : String(activeLesson.codeExample || '');
                  const language: string = (isObj && activeLesson.codeExample.language) || selectedTutorial?.technology || 'Code';
                  const sampleOutput: string | undefined = isObj ? activeLesson.codeExample.output : undefined;

                  return (
                    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white shadow-md">
                      <div className="px-4 py-2.5 bg-slate-900 flex items-center justify-between text-xs font-mono border-b border-slate-800 text-slate-400">
                        <div className="flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-indigo-400" />
                          <span className="capitalize">{language} Snippet</span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(codeText, 1)}
                          className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer text-[11px]"
                        >
                          {copiedIndex === 1 ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400 font-bold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 font-mono text-xs text-indigo-200 overflow-x-auto leading-relaxed">
                        <code>{codeText}</code>
                      </pre>
                      {sampleOutput && (
                        <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 text-[11px] font-mono flex items-start gap-2">
                          <span className="text-slate-400 font-semibold select-none">Output / Result:</span>
                          <span className="text-emerald-400">{sampleOutput}</span>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Best Practices vs Common Mistakes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Best Practices */}
                  {activeLesson.bestPractices && activeLesson.bestPractices.length > 0 && (
                    <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs space-y-2">
                      <h4 className="font-bold text-emerald-900 flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4 text-emerald-600" />
                        <span>Industry Best Practices</span>
                      </h4>
                      <ul className="space-y-1.5 text-emerald-800 list-disc pl-4">
                        {activeLesson.bestPractices.map((bp: string, i: number) => (
                          <li key={i}>{bp}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Common Mistakes */}
                  {activeLesson.commonMistakes && activeLesson.commonMistakes.length > 0 && (
                    <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-xl text-xs space-y-2">
                      <h4 className="font-bold text-rose-900 flex items-center gap-1.5">
                        <AlertOctagon className="w-4 h-4 text-rose-600" />
                        <span>Common Anti-Patterns / Gotchas</span>
                      </h4>
                      <ul className="space-y-1.5 text-rose-800 list-disc pl-4">
                        {activeLesson.commonMistakes.map((cm: string, i: number) => (
                          <li key={i}>{cm}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Interview Tips Box */}
                {activeLesson.interviewTips && (
                  <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-xl text-xs space-y-2">
                    <h4 className="font-bold text-indigo-950 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>Interview Round Tips: What Tech Leads Ask</span>
                    </h4>
                    <p className="text-indigo-900 leading-relaxed font-medium">
                      {activeLesson.interviewTips}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700">Select a course module to start reading</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
