import React, { useState } from 'react';
import {
  Compass,
  GraduationCap,
  Briefcase,
  Star,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  TrendingUp,
  Target,
  ShieldCheck,
  Video,
  DollarSign,
  Mic,
  Shirt,
  Eye,
  Smile,
  Volume2,
  AlertTriangle,
  FileCheck,
} from 'lucide-react';

export const InterviewPrepView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'presentation' | 'talking_way' | 'dressing' | 'star' | 'fresher' | 'negotiation'
  >('presentation');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
          <Compass className="w-4 h-4" />
          <span>Professional Career Blueprint & Playbook</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Executive Career Prep: How to Speak, Present & Dress for High-Paying Roles
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          A definitive handbook covering executive communication, vocal articulation, interview grooming, behavioral psychology, and technical presentation.
        </p>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-2 mt-6">
          {[
            { id: 'presentation', label: '1. How to Present', icon: Eye },
            { id: 'talking_way', label: '2. Talking Way & Speech', icon: Mic },
            { id: 'dressing', label: '3. Interview Dressing & Grooming', icon: Shirt },
            { id: 'star', label: '4. STAR Method Masterclass', icon: Star },
            { id: 'fresher', label: '5. Campus Placement Playbook', icon: GraduationCap },
            { id: 'negotiation', label: '6. Salary & CTC Negotiation', icon: DollarSign },
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isCurrent
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. HOW TO PRESENT & EXECUTIVE BODY LANGUAGE */}
      {activeTab === 'presentation' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Eye className="w-4 h-4" />
              <span>Phase 1: Visual Authority & Stage Presence</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              The Architecture of High-Impact Technical Presentation
            </h2>
            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
              In high-stakes interviews, 55% of communication effectiveness is conveyed through non-verbal demeanor and physical poise. Here is how top engineering and business leaders conduct themselves.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs">1</span>
                  <span>Webcam Alignment & Virtual Eye Contact</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>The Flaw:</strong> Looking down at the interviewer's face on your laptop screen gives the impression you are avoiding eye contact or reading notes.
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1.5">
                  <p className="font-semibold text-emerald-800">The Fix (Pro Camera Rule):</p>
                  <p className="text-slate-600">Elevate your laptop so the camera lens is directly at eye level. When delivering critical explanations, look directly into the camera green dot.</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs">2</span>
                  <span>Posture, Hand Gestures & Spatial Frame</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Keep your elbows gently off the table. Sit tall with shoulders retracted. Frame your camera from the mid-chest up so your open hand gestures are visible.
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1.5">
                  <p className="font-semibold text-emerald-800">The Open Palm Gesture:</p>
                  <p className="text-slate-600">When detailing architecture tradeoffs, use open-palmed gestures between your chest and chin to project transparency and confidence.</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs">3</span>
                  <span>Screen-Sharing & Live Code Walkthrough</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Before clicking 'Share Screen', zoom in your code editor font (Command/Ctrl + twice) and close unrelated tabs, notifications, and messaging apps.
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1.5">
                  <p className="font-semibold text-indigo-800">Top-Down Code Narrative:</p>
                  <p className="text-slate-600">"Before jumping into line 40, let me give you a 10,000-foot overview of the state machine, then we will trace the execution path together."</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs">4</span>
                  <span>Whiteboard & Diagramming Discipline</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Never start writing code before drawing the boundaries. Clarify inputs, outputs, edge cases (null inputs, scale limits), and data contracts first.
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1.5">
                  <p className="font-semibold text-indigo-800">3-Minute Sanity Check:</p>
                  <p className="text-slate-600">"Does this schema align with our latency target of under 100ms before I begin the implementation?"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. TALKING WAY & VOCAL ARTICULATION */}
      {activeTab === 'talking_way' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Mic className="w-4 h-4" />
              <span>Phase 2: Vocal Inflection, Clarity & Tone</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              The Talking Way: Mastering Cadence, Tone & Conciseness
            </h2>
            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
              Engineers often fail interviews not because of lack of syntax knowledge, but because they ramble, use filler words, or speak too quickly when nervous.
            </p>

            <div className="space-y-6">
              {/* Cadence */}
              <div className="p-5 bg-indigo-50/50 rounded-xl border border-indigo-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
                    Optimal Cadence: 130 to 150 Words Per Minute
                  </span>
                  <span className="text-[11px] font-bold text-indigo-600 bg-white px-2 py-0.5 rounded border border-indigo-200">
                    Pacing Gold Standard
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  When adrenaline rushes, speech speed increases to 190+ WPM, causing recruiters to lose your train of thought. Consciously slow down and replace filler words (<em>"like", "um", "you know", "basically"</em>) with deliberate 1-second silence pauses.
                </p>
              </div>

              {/* Practical Scripts for Tricky Moments */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded inline-block">
                    When You Don't Know the Exact Answer
                  </span>
                  <p className="text-xs text-slate-500 line-through">
                    "I don't know that. We weren't taught this in our college curriculum."
                  </p>
                  <p className="text-xs text-emerald-800 font-semibold bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                    "I haven't encountered that specific optimization in production yet, but based on how Node's event loop handles asynchronous microtasks, my intuition is that it will queue behind promises. Let me talk through how I'd verify that."
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded inline-block">
                    When You Need 20 Seconds to Think
                  </span>
                  <p className="text-xs text-slate-500 line-through">
                    *Awkward dead silence or saying "Wait, wait, wait"*
                  </p>
                  <p className="text-xs text-indigo-800 font-semibold bg-indigo-50 p-2.5 rounded-lg border border-indigo-200">
                    "That's a thoughtful constraint regarding data consistency. May I take 15 seconds to sketch the tradeoff on my scratchpad before voicing the solution?"
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded inline-block">
                    When Question Is Ambiguous
                  </span>
                  <p className="text-xs text-slate-500 line-through">
                    "Your question isn't clear to me."
                  </p>
                  <p className="text-xs text-blue-900 font-semibold bg-blue-50 p-2.5 rounded-lg border border-blue-200">
                    "To ensure we are solving the most impactful problem: are we optimizing primarily for read latency across distributed nodes, or for write throughput during peak bursts?"
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded inline-block">
                    Concluding an Answer Without Trailing Off
                  </span>
                  <p className="text-xs text-slate-500 line-through">
                    "Yeah... so that's pretty much it I guess..."
                  </p>
                  <p className="text-xs text-purple-900 font-semibold bg-purple-50 p-2.5 rounded-lg border border-purple-200">
                    "In summary, that architecture reduces API roundtrips by 60% with an O(1) cache lookup. Does that address the requirement, or would you like me to dive deeper into the database indexing?"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. INTERVIEW DRESSING & GROOMING */}
      {activeTab === 'dressing' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Shirt className="w-4 h-4" />
              <span>Phase 3: Visual Polish & Industry Grooming Standards</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Interview Dressing Code: By Industry & Format
            </h2>
            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
              Your attire sets the psychological anchor before you speak a single word. Dressing 10% above the company's daily dress code demonstrates respect and organizational readiness.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Category A: Tech Startups */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded uppercase">
                    Tech Startups & SaaS
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-2 mb-1">Smart Casual Executive</h3>
                  <p className="text-xs text-slate-500 mb-4">
                    For product companies (e.g. Swiggy, Razorpay, Atlassian, Google).
                  </p>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc pl-4">
                    <li><strong>Men:</strong> Solid collared button-down shirt (Light blue, navy, or charcoal white), tailored dark trousers or raw indigo denim. Clean minimalist sneakers or loafers.</li>
                    <li><strong>Women:</strong> Structured blouse, formal kurti with trousers, or blazer with clean inner tee. Subtle accessories.</li>
                    <li><strong>Banned:</strong> Graphic tees, hooded sweatshirts, athletic gym wear, beach sandals.</li>
                  </ul>
                </div>
              </div>

              {/* Category B: IT Services & Campus */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded uppercase">
                    Campus Drives & IT Giants
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-2 mb-1">Corporate Business Formal</h3>
                  <p className="text-xs text-slate-500 mb-4">
                    For TCS, Infosys, Wipro, Accenture, Cognizant, and tier-1 campus hiring.
                  </p>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc pl-4">
                    <li><strong>Men:</strong> Crisp ironed light-colored formal shirt (white/sky blue), dark trousers, leather belt matching formal polished black/brown shoes. Optional tie for leadership rounds.</li>
                    <li><strong>Women:</strong> Formal western shirt with formal trousers/pencil skirt, or formal sober cotton salwar suit/kurti.</li>
                    <li><strong>Banned:</strong> Unironed fabric, loud neon patterns, rolling sleeves up untidily.</li>
                  </ul>
                </div>
              </div>

              {/* Category C: Accounting & Banking */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded uppercase">
                    Fintech, Tally & Banking
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-2 mb-1">Strict Business Formal</h3>
                  <p className="text-xs text-slate-500 mb-4">
                    For Big 4 accounting firms, banks (HDFC, ICICI), and corporate finance.
                  </p>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc pl-4">
                    <li><strong>Men:</strong> Two-piece formal suit or formal blazer, white/light shirt, dark tie, formal oxford shoes. Clean-shaven or neatly trimmed facial hair.</li>
                    <li><strong>Women:</strong> Formal business suit, structured blazer over formal sheath dress or formal business kurti.</li>
                    <li><strong>Banned:</strong> Casual polo t-shirts, sneakers, jeans.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Virtual Video Setup Checklist */}
            <div className="mt-8 p-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl space-y-3">
              <h4 className="text-sm font-bold flex items-center gap-2 text-indigo-300">
                <Video className="w-4 h-4 text-indigo-400" />
                <span>The 5-Point Virtual Interview Setup Checklist</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Lighting:</strong> Face a window or desk lamp directly. Never have a window behind you (causes silhouette).</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Audio:</strong> Use a wired headset or dedicated mic rather than laptop speakerphone to eliminate echo.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Background:</strong> Clean neutral wall or gentle blur (15%). Never use cartoon or beach virtual backgrounds.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. STAR METHOD MASTERCLASS */}
      {activeTab === 'star' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Star className="w-4 h-4" />
              <span>Behavioral Psychology & Amazon Leadership Principles</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              The STAR Method Masterclass: Situation, Task, Action, Result
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every FAANG, unicorn, and MNC recruiter rates behavioral rounds using the STAR framework. Learn how to convert standard college and work experiences into multi-million metric achievements.
            </p>

            {/* STAR Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-indigo-50/60 rounded-xl border border-indigo-100">
                <span className="text-xs font-black text-indigo-900 uppercase tracking-wider block mb-1">S - Situation (15%)</span>
                <p className="text-xs text-slate-700">Set the background context: company, timeline, scale, and the core engineering or financial problem.</p>
              </div>
              <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-100">
                <span className="text-xs font-black text-blue-900 uppercase tracking-wider block mb-1">T - Task (15%)</span>
                <p className="text-xs text-slate-700">Clarify your explicit personal ownership: what was your exact deliverable vs the wider team's role?</p>
              </div>
              <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-100">
                <span className="text-xs font-black text-emerald-900 uppercase tracking-wider block mb-1">A - Action (55%)</span>
                <p className="text-xs text-slate-700">Detail step-by-step logic, tools chosen (React, PostgreSQL, Tally), debugging, and how you overcame roadblocks.</p>
              </div>
              <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-100">
                <span className="text-xs font-black text-amber-900 uppercase tracking-wider block mb-1">R - Result (15%)</span>
                <p className="text-xs text-slate-700">Quantifiable impact: % latency reduced, ₹ cost saved, test coverage increased, or stakeholder feedback.</p>
              </div>
            </div>

            {/* Real Full Script Example */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider block">
                Full Verbatim Script: "Tell Me About a Time a Project Failed or Broke in Production"
              </span>
              <div className="text-xs text-slate-700 space-y-3 leading-relaxed">
                <p>
                  <strong>[Situation]:</strong> "During our final semester campus portal rollout, our team deployed a real-time notification service to handle 5,000 concurrent students checking their placement exam rankings."
                </p>
                <p>
                  <strong>[Task]:</strong> "Within 10 minutes of launch, database connection pools were exhausted, and CPU utilization hit 100%, causing HTTP 504 gateway timeouts."
                </p>
                <p>
                  <strong>[Action]:</strong> "Instead of panicking, I immediately initiated our rollback script to stabilize the core site. Then, I analyzed server logs using Winston and identified that an un-indexed query was performing a full table scan on every socket connection. I wrote an index migration for the user_id foreign key, implemented Redis connection pooling with exponential backoff, and set up load tests with Artillery to simulate 10,000 virtual users before re-deploying."
                </p>
                <p>
                  <strong>[Result]:</strong> "The portal handled 7,200 peak connections without a single dropped packet, reducing query response times from 3.2 seconds down to 42 milliseconds. That failure taught me the irreplaceable value of pre-production load testing."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. FRESHER PLAYBOOK */}
      {activeTab === 'fresher' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <span>Fresher Candidate Placement Blueprint (2025/2026 Batch)</span>
            </h2>
            <p className="text-xs text-slate-600 mb-6">
              Recruiters do not expect 10 years of experience from freshers; they evaluate core engineering fundamentals, learnability, and technical curiosity.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-3">
                <span className="text-xs font-bold text-indigo-900 block uppercase tracking-wider">
                  The 60-Second "Tell Me About Yourself" Formula
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Avoid starting with high school or birthplace. Structure into 3 phases:
                </p>
                <ul className="text-xs text-slate-700 space-y-2 list-disc pl-4">
                  <li><strong>Present:</strong> Academic degree, primary technical stack (React, Node, Java, or Accounting/Tally), and passion for scalable systems.</li>
                  <li><strong>Past:</strong> 1 key project or internship milestone with real written code or financial reconciliation.</li>
                  <li><strong>Future:</strong> Why this specific company/role aligns with your engineering aspirations.</li>
                </ul>
              </div>

              <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-3">
                <span className="text-xs font-bold text-emerald-900 block uppercase tracking-wider">
                  How to Explain Academic Projects Like a Senior
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Never just say "I built an e-commerce website". Follow this template:
                </p>
                <ul className="text-xs text-slate-700 space-y-2 list-disc pl-4">
                  <li><strong>The Problem:</strong> Why did you build it? (e.g. "Automating inventory tracking for local retailers").</li>
                  <li><strong>The Architecture:</strong> Frontend layer, REST API design, state management choice.</li>
                  <li><strong>The Hardest Bug:</strong> What gave you a headache for 2 days, and how did you debug it?</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. SALARY & CTC NEGOTIATION */}
      {activeTab === 'negotiation' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <DollarSign className="w-4 h-4" />
              <span>Phase 6: CTC Structuring & Professional Negotiation</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Salary Negotiation Playbook for Indian Tech & Corporate Placements
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Negotiating does not mean being aggressive; it means anchoring your market value with polite professionalism. 84% of hiring managers have discretionary budget buffers they only release upon request.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Fresher Offer Response Script
                </h3>
                <p className="text-xs text-slate-600">
                  When offered ₹6 LPA:
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-800 space-y-2 leading-relaxed">
                  <p className="font-semibold text-indigo-700">"Thank you so much for the offer! I am thrilled about joining the platform team."</p>
                  <p>"Based on my distinction score in the Skillora Full-Stack Assessment and my prior production internship, I was hoping to anchor closer to ₹7.5 LPA. Is there flexibility in the base salary, or could we discuss a one-time joining bonus?"</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Handling "What Is Your Current CTC?"
                </h3>
                <p className="text-xs text-slate-600">
                  To avoid being anchored to past low salaries:
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-800 space-y-2 leading-relaxed">
                  <p className="font-semibold text-emerald-700">"I am currently targeting roles in the ₹12–15 LPA band based on the technical scope and microservice responsibilities we discussed."</p>
                  <p>"I'd love to evaluate the overall compensation package including stock grants, learning budgets, and health benefits once we confirm mutual technical fit."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
