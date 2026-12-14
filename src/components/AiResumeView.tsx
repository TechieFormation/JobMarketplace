import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Zap,
  Target,
  BarChart3,
  Layers,
  Wand2,
  Copy,
  Check,
  Award,
  ChevronDown,
  X,
} from 'lucide-react';
import { User, ResumeRecord, ResumeAnalysis } from '../types';
import { apiRequest } from '../lib/api';

interface AiResumeViewProps {
  currentUser: User | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const AiResumeView: React.FC<AiResumeViewProps> = ({ currentUser, onOpenAuth }) => {
  const [resumes, setResumes] = useState<ResumeRecord[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<string>('');
  const [resumeTextInput, setResumeTextInput] = useState('');
  const [targetJobTitle, setTargetJobTitle] = useState('Frontend Developer');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  // AI Rewriter Tool State
  const [rewriteSection, setRewriteSection] = useState<'summary' | 'bullet_points' | 'project'>('summary');
  const [originalTextToRewrite, setOriginalTextToRewrite] = useState('');
  const [rewrittenOutput, setRewrittenOutput] = useState<{ rewrittenText: string; improvementNotes: string } | null>(null);
  const [rewriting, setRewriting] = useState(false);
  const [copied, setCopied] = useState(false);

  // ATS Templates from backend
  const [templates, setTemplates] = useState<any[]>([]);
  const [showTemplateModal, setShowTemplateModal] = useState(false);

  useEffect(() => {
    fetchTemplates();
    if (currentUser) {
      fetchUserResumes();
    }
  }, [currentUser]);

  const fetchTemplates = async () => {
    try {
      const res = await apiRequest('/api/resume/templates');
      if (res.success && Array.isArray(res.templates)) {
        setTemplates(res.templates);
      }
    } catch (err) {
      console.error('Failed to load resume templates', err);
    }
  };

  const fetchUserResumes = async () => {
    const res = await apiRequest('/api/resumes');
    if (res.success && Array.isArray(res.resumes)) {
      setResumes(res.resumes);
      if (res.resumes.length > 0) {
        setSelectedResumeId(res.resumes[0].id);
        const c = res.resumes[0].resumeContent;
        setResumeTextInput(`
Name: ${c.personalInfo.fullName}
Email: ${c.personalInfo.email}
Phone: ${c.personalInfo.phone}
Summary: ${c.summary}
Technical Skills: ${c.skills.technical.join(', ')}
Experience:
${c.experience.map((e: any) => `${e.role} at ${e.company} (${e.startDate} - ${e.endDate}):\n${e.bulletPoints.join('\n')}`).join('\n\n')}
Education:
${c.education.map((ed: any) => `${ed.degree} in ${ed.fieldOfStudy} - ${ed.institution}`).join('\n')}
Projects:
${c.projects.map((p: any) => `${p.title}: ${p.description}`).join('\n')}
        `.trim());
      }
    }
  };

  const handleRunAtsAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }

    if (!resumeTextInput.trim()) {
      setError('Please provide resume text to analyze.');
      return;
    }

    setAnalyzing(true);
    setError(null);

    const res = await apiRequest('/api/ai/resume-optimize', {
      method: 'POST',
      body: JSON.stringify({
        resumeId: selectedResumeId || undefined,
        resumeText: resumeTextInput,
        targetJobTitle,
      }),
    });

    setAnalyzing(false);
    if (res.success && res.analysis) {
      setAnalysisResult(res.analysis);
    } else {
      setError(res.message || 'ATS analysis could not be completed.');
    }
  };

  const handleRewrite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }

    if (!originalTextToRewrite.trim()) return;

    setRewriting(true);
    const res = await apiRequest('/api/ai/resume-rewrite', {
      method: 'POST',
      body: JSON.stringify({
        sectionType: rewriteSection,
        originalText: originalTextToRewrite,
        targetRole: targetJobTitle,
      }),
    });

    setRewriting(false);
    if (res.success) {
      setRewrittenOutput({
        rewrittenText: res.rewrittenText,
        improvementNotes: res.improvementNotes,
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Server-Side Gemini 3.8 Flash • AI Career Suite</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          AI Resume Optimization & ATS Compatibility Engine
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Evaluate your resume against enterprise Applicant Tracking Systems (ATS). Identify keyword gaps, evaluate action verbs, and rewrite weak bullet points using strict factual source data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>Resume Input & Target Role</span>
            </h2>

            {/* If user has stored resumes */}
            {resumes.length > 0 && (
              <div className="mb-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Load Existing Stored Version
                </label>
                <select
                  value={selectedResumeId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedResumeId(id);
                    const target = resumes.find((r) => r.id === id);
                    if (target) {
                      const c = target.resumeContent;
                      setResumeTextInput(`
Name: ${c.personalInfo.fullName}
Email: ${c.personalInfo.email}
Phone: ${c.personalInfo.phone}
Summary: ${c.summary}
Technical Skills: ${c.skills.technical.join(', ')}
Experience:
${c.experience.map((exp) => `${exp.role} at ${exp.company} (${exp.startDate} - ${exp.endDate}):\n${exp.bulletPoints.join('\n')}`).join('\n\n')}
Education:
${c.education.map((ed) => `${ed.degree} in ${ed.fieldOfStudy} - ${ed.institution}`).join('\n')}
Projects:
${c.projects.map((p) => `${p.title}: ${p.description}`).join('\n')}
                      `.trim());
                    }
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none"
                >
                  {resumes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.versionName} {r.atsScore ? `(ATS: ${r.atsScore}%)` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <form onSubmit={handleRunAtsAnalysis} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Job Role
                </label>
                <input
                  type="text"
                  required
                  value={targetJobTitle}
                  onChange={(e) => setTargetJobTitle(e.target.value)}
                  placeholder="e.g. Junior Frontend Developer / React Engineer"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Resume Text Stream
                  </label>
                  {templates.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowTemplateModal(true)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Use ATS Template ({templates.length})</span>
                    </button>
                  )}
                </div>
                <textarea
                  rows={14}
                  required
                  value={resumeTextInput}
                  onChange={(e) => setResumeTextInput(e.target.value)}
                  placeholder="Paste your full resume content here (Summary, Skills, Experience, Education, Projects)..."
                  className="w-full p-3 font-mono text-[11px] leading-relaxed rounded-xl border border-slate-300 text-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={analyzing}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing ATS Compatibility with Gemini...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>Run Deep AI Resume & ATS Audit</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Bullet Point Rewriter Widget */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <Wand2 className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold tracking-tight">AI Section Rewriter (XYZ Formula)</h3>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Transforms weak bullet points or generic summaries into active, punchy statements. Never invents facts.
            </p>

            <form onSubmit={handleRewrite} className="space-y-3">
              <div className="flex gap-2 text-xs">
                {(['summary', 'bullet_points', 'project'] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setRewriteSection(sec)}
                    className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer capitalize ${
                      rewriteSection === sec
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                  >
                    {sec.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                required
                value={originalTextToRewrite}
                onChange={(e) => setOriginalTextToRewrite(e.target.value)}
                placeholder={
                  rewriteSection === 'summary'
                    ? 'Paste your current summary to make it punchy...'
                    : 'Paste a task-oriented bullet point (e.g. Worked on React components)...'
                }
                className="w-full p-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 outline-none focus:ring-1 focus:ring-indigo-400"
              />

              <button
                type="submit"
                disabled={rewriting}
                className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60"
              >
                {rewriting ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Rewrite with Google Gemini</span>
                  </>
                )}
              </button>

              {rewrittenOutput && (
                <div className="mt-3 p-3 bg-white/15 border border-white/20 rounded-xl text-xs space-y-2 animate-in fade-in">
                  <div className="flex items-center justify-between text-[11px] text-amber-300 font-bold">
                    <span>AI Enhanced Version:</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(rewrittenOutput.rewrittenText)}
                      className="flex items-center gap-1 text-white hover:text-amber-300 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-slate-100 font-medium whitespace-pre-wrap">{rewrittenOutput.rewrittenText}</p>
                  <p className="text-[10px] text-slate-400 italic">{rewrittenOutput.improvementNotes}</p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right Audit Results Column (7 cols) */}
        <div className="lg:col-span-7">
          {analysisResult ? (
            <div className="space-y-6">
              {/* Score Dashboard Header */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-5">
                    {/* ATS Radial / Gauge */}
                    <div className="relative w-24 h-24 rounded-full bg-slate-50 border-4 border-indigo-600 flex flex-col items-center justify-center shrink-0 shadow-inner">
                      <span className="text-2xl font-black text-slate-900 tracking-tight">
                        {analysisResult.atsScore}%
                      </span>
                      <span className="text-[9px] font-bold uppercase text-indigo-700">ATS Score</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-slate-900">
                          Target: {analysisResult.targetJobTitle}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Overall Resume Quality Index: <strong>{analysisResult.overallScore}/100</strong> • Keyword Match: <strong>{analysisResult.keywordMatchScore}%</strong>
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-flex border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Ready for recruiter screening</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="pt-4 text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4">
                  <span className="font-bold text-slate-900 block mb-1">Executive Assessment:</span>
                  {analysisResult.executiveSummary}
                </div>
              </div>

              {/* Category Scores Breakdown */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-indigo-600" />
                  <span>Category-by-Category ATS Evaluation</span>
                </h3>

                <div className="space-y-4">
                  {analysisResult.categoryScores.map((cat, idx) => (
                    <div key={idx} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-slate-800">{cat.name}</span>
                        <span className="font-bold text-slate-900">
                          {cat.score} / {cat.maxScore}
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-1.5">
                        <div
                          className={`h-full rounded-full ${
                            cat.status === 'excellent'
                              ? 'bg-emerald-500'
                              : cat.status === 'good'
                              ? 'bg-blue-500'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${Math.round((cat.score / cat.maxScore) * 100)}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">{cat.feedback}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actionable Suggestions */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Target className="w-4 h-4 text-rose-600" />
                  <span>Prioritized Actionable Suggestions</span>
                </h3>

                <div className="space-y-3">
                  {analysisResult.actionableSuggestions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-indigo-600" />
                          {item.category}: {item.issue}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            item.priority === 'high'
                              ? 'bg-rose-100 text-rose-800'
                              : item.priority === 'medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {item.priority} priority
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{item.recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keyword Comparison (Identified vs Missing) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Identified Keywords ({analysisResult.identifiedSkills.length})</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.identifiedSkills.map((sk, i) => (
                      <span
                        key={i}
                        className="bg-emerald-50 text-emerald-800 text-[11px] font-medium px-2.5 py-1 rounded-md border border-emerald-200"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-amber-200 p-5 shadow-xs">
                  <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Missing Target Keywords</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.missingKeywords.map((sk, i) => (
                      <span
                        key={i}
                        className="bg-amber-50 text-amber-800 text-[11px] font-medium px-2.5 py-1 rounded-md border border-amber-200"
                      >
                        + {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 shadow-xs">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No ATS Audit Run Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1 mb-6">
                Paste your resume text or pick an existing student version from the left panel, specify your target engineering role, and trigger the AI evaluation.
              </p>
              <div className="grid grid-cols-3 gap-4 text-left max-w-md w-full text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-indigo-600 block text-base">ATS 90%+</span>
                  <span className="text-slate-500 text-[11px]">Recruiter parseable format</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-emerald-600 block text-base">Keywords</span>
                  <span className="text-slate-500 text-[11px]">Match high-demand tech</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-purple-600 block text-base">XYZ Formula</span>
                  <span className="text-slate-500 text-[11px]">Quantified impact verbs</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ATS TEMPLATES MODAL */}
      {showTemplateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowTemplateModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>ATS High-Pass Rate Presets</span>
              </div>
              <h2 className="text-2xl font-black text-slate-950">Select ATS-Optimized Template</h2>
              <p className="text-xs text-slate-600 mt-1">
                Single-column, high-contrast layouts designed to parse cleanly across major ATS systems with maximum keyword density.
              </p>
            </div>

            <div className="space-y-4">
              {templates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:border-indigo-400 transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{tpl.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{tpl.description}</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0">
                      ATS Verified
                    </span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tpl.features.map((feat: string, i: number) => (
                      <span
                        key={i}
                        className="bg-white text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded-md border border-slate-200"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200/60">
                    <button
                      onClick={() => {
                        setResumeTextInput(tpl.sampleMarkdown);
                        setShowTemplateModal(false);
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
                    >
                      Use This Template Format
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
