import React from 'react';
import {
  Briefcase,
  Sparkles,
  Trophy,
  Code2,
  Award,
  BookOpen,
  HelpCircle,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Star,
  Users,
  TrendingUp,
  Zap,
  Building2,
  ChevronRight,
} from 'lucide-react';
import { User } from '../types';

interface HomeViewProps {
  currentUser: User | null;
  onNavigate: (view: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ currentUser, onNavigate, onOpenAuth }) => {
  const pillars = [
    {
      id: 'jobs',
      title: 'Job & Internship Portal',
      desc: 'Explore 25+ verified campus openings with transparent monthly stipends (₹15,000 - ₹50,000) and guaranteed PPO tracks.',
      icon: Briefcase,
      badge: 'Active Hiring',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      actionText: 'Browse Jobs',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'resume_ai',
      title: 'AI Resume & ATS Intelligence',
      desc: 'Scan your resume against real job specs. Get match scores, critical missing keywords, and automated AI bullet-point rewrites.',
      icon: Sparkles,
      badge: 'Gemini AI Powered',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      actionText: 'Score Resume Free',
      color: 'from-indigo-600 to-violet-600',
    },
    {
      id: 'competitions',
      title: 'Competitions & Hackathons',
      desc: 'Compete in live national hackathons, innovation challenges, and coding sprints with ₹5,00,000+ prize pools and fast-track hiring.',
      icon: Trophy,
      badge: 'Live Events',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      actionText: 'Join Hackathons',
      color: 'from-amber-600 to-orange-600',
    },
    {
      id: 'exercises',
      title: 'Algorithmic Coding Arena',
      desc: 'Practice curated DSA challenges with an in-browser code editor, multi-language support, automated test suites, and runtime metrics.',
      icon: Code2,
      badge: 'Interactive Sandbox',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      actionText: 'Start Coding',
      color: 'from-purple-600 to-pink-600',
    },
    {
      id: 'quizzes',
      title: '50-Question Master Assessment',
      desc: 'Take the comprehensive 50-question industry benchmark test. Score 90%+ to earn an authenticated Skillora Distinction Certificate.',
      icon: Award,
      badge: 'Distinction Certificate',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
      actionText: 'Take Assessment',
      color: 'from-rose-600 to-red-600',
    },
    {
      id: 'prep',
      title: 'Interview Q&A & STAR Prep',
      desc: 'Master behavioral and system design interviews using our structured STAR method blueprints and company-specific question archives.',
      icon: Compass,
      badge: 'Interview Ready',
      badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      actionText: 'Prepare Now',
      color: 'from-cyan-600 to-teal-600',
    },
  ];

  const highlights = [
    { label: 'Verified Students Placed', value: '2,450+' },
    { label: 'ATS Screening Pass Rate', value: '98.4%' },
    { label: 'Top Graduate Package', value: '₹18.5 LPA' },
    { label: 'Hiring Partner Companies', value: '55+' },
  ];

  const testimonials = [
    {
      name: 'Aakash Sharma',
      role: 'Associate Software Engineer',
      company: 'Razorpay',
      text: 'The AI Resume tool identified 6 missing keywords for backend engineering roles. Within 2 weeks of updating, I had 3 interview calls!',
      rating: 5,
    },
    {
      name: 'Pooja Iyer',
      role: 'Full Stack Intern',
      company: 'Cred',
      text: 'Secured a 6-month internship with a ₹45,000 stipend through the Skillora Hackathon track. The PPO conversion guidelines were a game changer.',
      rating: 5,
    },
    {
      name: 'Rohan Deshmukh',
      role: 'Frontend Developer',
      company: 'Zomato',
      text: 'Scoring 94% on the Skillora 50-Question Assessment gave me an authenticated distinction certificate that impressed recruiters on LinkedIn.',
      rating: 5,
    },
  ];

  return (
    <div className="space-y-16 pb-16 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 text-white pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-indigo-900/40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),rgba(255,255,255,0))]" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Skillora Career Ecosystem • 2026 Batch Ready</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Where Ambition Meets <br />
            <span className="bg-gradient-to-r from-indigo-400 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
              Opportunity & Preparation.
            </span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            The all-in-one technical career gateway for ambitious students and fresh graduates. Discover verified job openings, optimize your resume with AI ATS intelligence, compete in hackathons, and practice real-world engineering problems.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => onNavigate('jobs')}
              className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer flex items-center gap-2 group"
            >
              <span>Explore Job Openings</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('resume_ai')}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 backdrop-blur-xs transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-indigo-300" />
              <span>Analyze Resume with AI</span>
            </button>

            <button
              onClick={() => onNavigate('competitions')}
              className="px-6 py-3.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-bold text-sm border border-amber-400/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Live Hackathons</span>
            </button>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 border-t border-slate-800/80 max-w-4xl mx-auto">
            {highlights.map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Platform Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            Comprehensive Career Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Everything You Need to Get Hired
          </h2>
          <p className="text-sm text-slate-600">
            From discovering high-stipend openings to acing algorithmic technical rounds and STAR interviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-indigo-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${pillar.badgeColor}`}>
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6">
                  <button
                    onClick={() => onNavigate(pillar.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 hover:border-indigo-200 transition-all cursor-pointer"
                  >
                    <span>{pillar.actionText}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Distinction Certification Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden border border-indigo-800/50">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10">
            <Award className="w-96 h-96" />
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official Skillora Engineering Credential</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Earn an Authenticated Distinction Certificate
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Validate your technical aptitude across Data Structures, Web Systems, Databases, and Software Design. All certificates include unique cryptographic serial IDs verifiable by recruiters worldwide.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onNavigate('quizzes')}
                className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>Take 50-Question Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('verify_cert')}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-colors cursor-pointer flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verify Existing Certificate</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            Verified Placements
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Hear from Placed Students
          </h2>
          <p className="text-sm text-slate-600">
            Real campus candidates who accelerated their placement preparation with Skillora.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                  <p className="text-[11px] text-slate-500">{t.role} • <span className="font-semibold text-indigo-600">{t.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ready to start bar */}
      <section className="max-w-5xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Ready to Accelerate Your Placement Journey?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
          Sign up today to track your applications, score your resume against real jobs, and test your engineering skills.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          {!currentUser ? (
            <>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm cursor-pointer transition-colors"
              >
                Create Free Student Account
              </button>
              <button
                onClick={() => onNavigate('jobs')}
                className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
              >
                Browse Job Board
              </button>
            </>
          ) : (
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm cursor-pointer transition-colors"
            >
              Go to My Student Dashboard
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
