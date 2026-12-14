import React, { useState, useRef, useEffect } from 'react';
import {
  Briefcase,
  BookOpen,
  HelpCircle,
  Award,
  Sparkles,
  ShieldCheck,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  ShieldAlert,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  CreditCard,
  Users,
  Compass,
  Trophy,
  Code2,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  activeView: string;
  setActiveView?: (view: string) => void;
  onNavigate?: (view: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
  onSwitchUserPrompt?: () => void;
  onQuickLogin?: (email: string) => void;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeView,
  setActiveView,
  onNavigate,
  onOpenAuth,
  onLogout,
  onSwitchUserPrompt,
  onQuickLogin,
  mobileMenuOpen: controlledMenuOpen,
  setMobileMenuOpen: setControlledMenuOpen,
}) => {
  const handleNavigate = (view: string) => {
    if (onNavigate) onNavigate(view);
    else if (setActiveView) setActiveView(view);
  };

  const [internalMenuOpen, setInternalMenuOpen] = useState(false);
  const isMenuOpen = controlledMenuOpen !== undefined ? controlledMenuOpen : internalMenuOpen;
  const setMenuOpen = (open: boolean) => {
    if (setControlledMenuOpen) setControlledMenuOpen(open);
    else setInternalMenuOpen(open);
  };

  const [practiceDropdownOpen, setPracticeDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  const practiceRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (practiceRef.current && !practiceRef.current.contains(event.target as Node)) {
        setPracticeDropdownOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (viewId: string) => {
    handleNavigate(viewId);
    setMenuOpen(false);
    setPracticeDropdownOpen(false);
    setMoreDropdownOpen(false);
  };

  const isAdmin = currentUser?.role === 'admin' || currentUser?.role === 'super_admin';

  const isPracticeActive = ['exercises', 'quizzes', 'questions', 'prep', 'tutorials'].includes(activeView);
  const isMoreActive = ['references', 'verify_cert', 'pricing'].includes(activeView);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top micro announcement bar */}
      <div className="bg-slate-900 text-slate-300 text-xs px-3 sm:px-4 py-1.5 flex items-center justify-between font-medium border-b border-slate-800">
        <div className="flex items-center gap-2 truncate max-w-xl">
          <span className="bg-indigo-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded tracking-wider uppercase shrink-0">
            Live
          </span>
          <span className="truncate text-slate-300 text-[11px] sm:text-xs">
            50-Question Master Assessment active! Score 90%+ for verified distinction.
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-[11px] shrink-0">
          {!currentUser && onQuickLogin ? (
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 hidden md:inline text-[10px] uppercase tracking-wider font-bold">Quick Demo:</span>
              <button
                onClick={() => onQuickLogin('student@skillora.com')}
                className="px-1.5 py-0.5 rounded bg-indigo-900/80 hover:bg-indigo-800 text-indigo-200 border border-indigo-700/60 font-bold text-[10px] cursor-pointer transition-colors"
                title="Log in as Student demo account"
              >
                Student
              </button>
              <button
                onClick={() => onQuickLogin('admin@skillora.com')}
                className="px-1.5 py-0.5 rounded bg-amber-400/90 hover:bg-amber-300 text-slate-950 font-black text-[10px] cursor-pointer transition-colors"
                title="Log in as Admin demo account"
              >
                Admin
              </button>
            </div>
          ) : (
            <button
              onClick={onSwitchUserPrompt}
              className="text-amber-300 hover:text-amber-200 transition-colors cursor-pointer flex items-center gap-1 font-semibold"
              title="Click to toggle between Student and Admin testing accounts"
            >
              <span className="hidden sm:inline">Role:</span>
              <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-amber-300 border border-slate-700">
                {currentUser ? (currentUser.role === 'super_admin' ? 'Admin ▾' : 'Student ▾') : 'Guest'}
              </span>
            </button>
          )}
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="text-indigo-300 font-semibold hidden lg:inline">20% Off with Referral</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          {/* Brand Logo - Navigates to Home */}
          <div
            id="brand-logo"
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none shrink-0 group"
            onClick={() => handleNav('home')}
            title="Skillora Home Portal"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-blue-600 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-100" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black tracking-tight text-slate-950">
                  Skillora
                </span>
                <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-indigo-200 hidden sm:inline-block">
                  Career Portal
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium -mt-0.5 hidden md:block">
                Learn • Practice • Optimize • Get Hired
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links (Clean & Non-overlapping with Dropdowns) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {/* 1. Job Portal */}
            <button
              id="nav-link-jobs"
              onClick={() => handleNav('jobs')}
              className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeView === 'jobs'
                  ? 'text-indigo-600 bg-indigo-50/90 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
              }`}
            >
              <Briefcase className={`w-4 h-4 ${activeView === 'jobs' ? 'text-indigo-600' : 'text-slate-400'}`} />
              <span>Jobs & Internships</span>
            </button>

            {/* 2. Competitions */}
            <button
              id="nav-link-competitions"
              onClick={() => handleNav('competitions')}
              className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeView === 'competitions'
                  ? 'text-indigo-600 bg-indigo-50/90 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
              }`}
            >
              <Trophy className={`w-4 h-4 ${activeView === 'competitions' ? 'text-indigo-600' : 'text-slate-400'}`} />
              <span>Competitions</span>
              <span className="text-[9px] bg-amber-500 text-white font-black px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-xs">
                Live
              </span>
            </button>

            {/* 3. AI Resume */}
            <button
              id="nav-link-resume-ai"
              onClick={() => handleNav('resume_ai')}
              className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeView === 'resume_ai'
                  ? 'text-indigo-600 bg-indigo-50/90 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
              }`}
            >
              <Sparkles className={`w-4 h-4 ${activeView === 'resume_ai' ? 'text-indigo-600' : 'text-indigo-500'}`} />
              <span>AI Resume & ATS</span>
              <span className="text-[9px] bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold px-1.5 py-0.2 rounded-full shadow-xs">
                AI
              </span>
            </button>

            {/* 4. Practice & Learn Dropdown */}
            <div className="relative" ref={practiceRef}>
              <button
                id="nav-dropdown-practice"
                onClick={() => {
                  setPracticeDropdownOpen(!practiceDropdownOpen);
                  setMoreDropdownOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isPracticeActive
                    ? 'text-indigo-600 bg-indigo-50/90 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
                }`}
              >
                <Code2 className={`w-4 h-4 ${isPracticeActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>Practice & Prep</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${practiceDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {practiceDropdownOpen && (
                <div className="absolute left-0 top-full mt-1.5 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1">
                    Learning & Code
                  </div>

                  <button
                    onClick={() => handleNav('exercises')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'exercises' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                      <Code2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div>Coding Arena</div>
                      <div className="text-[10px] text-slate-500 font-normal">Algorithmic sandbox & compiler</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('quizzes')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'quizzes' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span>50-Q Assessment</span>
                        <span className="text-[9px] bg-rose-100 text-rose-700 font-bold px-1 rounded">Cert</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">Earn distinction certificate</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('questions')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'questions' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div>Interview Q&A</div>
                      <div className="text-[10px] text-slate-500 font-normal">Top tech interview question bank</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('prep')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'prep' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0">
                      <Compass className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div>STAR Behavioral Prep</div>
                      <div className="text-[10px] text-slate-500 font-normal">Methodology for non-tech rounds</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('tutorials')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'tutorials' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div>Engineering Tutorials</div>
                      <div className="text-[10px] text-slate-500 font-normal">DSA, System Design & Full Stack</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* 5. More Dropdown (References, Certificate Verify, Pricing) */}
            <div className="relative" ref={moreRef}>
              <button
                id="nav-dropdown-more"
                onClick={() => {
                  setMoreDropdownOpen(!moreDropdownOpen);
                  setPracticeDropdownOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  isMoreActive
                    ? 'text-indigo-600 bg-indigo-50/90 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
                }`}
              >
                <span>More</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <button
                    onClick={() => handleNav('references')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'references' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Users className="w-4 h-4 text-slate-400" />
                    <span>Job References</span>
                  </button>

                  <button
                    onClick={() => handleNav('verify_cert')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'verify_cert' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Verify Certificate</span>
                  </button>

                  <button
                    onClick={() => handleNav('pricing')}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeView === 'pricing' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-slate-400" />
                    <span>Plans & Pricing</span>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls (Desktop & Tablet) */}
          <div className="flex items-center gap-2">
            {currentUser ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Admin button if admin */}
                {isAdmin && (
                  <button
                    id="nav-btn-admin"
                    onClick={() => handleNav('admin')}
                    className={`hidden sm:flex px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all items-center gap-1.5 cursor-pointer border ${
                      activeView === 'admin'
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Admin Panel</span>
                    <span className="md:hidden">Admin</span>
                  </button>
                )}

                {/* Dashboard button */}
                <button
                  id="nav-btn-dashboard"
                  onClick={() => handleNav('dashboard')}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer border ${
                    activeView === 'dashboard'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" />
                  <span className="hidden sm:inline">Dashboard</span>
                  {currentUser.isEmailVerified ? (
                    <span className="w-2 h-2 rounded-full bg-emerald-500" title="Email Verified" />
                  ) : (
                    <span className="text-[10px] text-amber-700 bg-amber-100 px-1 rounded font-normal hidden md:inline">
                      Unverified
                    </span>
                  )}
                </button>

                {/* Sign out button */}
                <button
                  onClick={onLogout}
                  title="Sign out"
                  className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  id="btn-nav-login"
                  onClick={() => onOpenAuth('login')}
                  className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-950 hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  Sign In
                </button>
                <button
                  id="btn-nav-register"
                  onClick={() => onOpenAuth('register')}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200 cursor-pointer transition-all flex items-center gap-1 sm:gap-1.5"
                >
                  <span>Register</span>
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            )}

            {/* Mobile & Tablet Hamburger Menu Toggle (Visible below lg) */}
            <div className="flex lg:hidden items-center ml-1">
              <button
                id="btn-mobile-menu"
                onClick={() => setMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 border border-slate-200 cursor-pointer transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Full Slide-Over Drawer with Backdrop */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          {/* Slide-over sheet */}
          <div className="relative w-full max-w-sm sm:max-w-md bg-white h-full shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
            {/* Sheet Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => handleNav('home')}
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-base font-black text-slate-950">Skillora</span>
                  <span className="text-[10px] text-indigo-600 font-bold ml-1.5 bg-indigo-50 px-1.5 py-0.5 rounded-full border border-indigo-200">
                    Menu
                  </span>
                </div>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sheet Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5 overscroll-contain">
              {/* User profile / Auth buttons */}
              {currentUser ? (
                <div className="p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {currentUser.fullName[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-900 truncate">{currentUser.fullName}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-indigo-600 text-white font-bold px-2 py-0.5 rounded-full capitalize shrink-0">
                    {currentUser.role.replace('_', ' ')}
                  </span>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      onOpenAuth('login');
                      setMenuOpen(false);
                    }}
                    className="py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      onOpenAuth('register');
                      setMenuOpen(false);
                    }}
                    className="py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    Create Account
                  </button>
                </div>
              )}

              {/* Section 1: Core Opportunities */}
              <div>
                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-1 mb-2">
                  Careers & Opportunities
                </div>
                <div className="space-y-1.5">
                  <button
                    onClick={() => handleNav('jobs')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'jobs' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-indigo-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Job & Internship Portal</div>
                      <div className="text-[10px] text-slate-500 font-normal">25+ verified campus openings</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('competitions')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'competitions' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="flex items-center gap-1.5 font-bold">
                        <span>Competitions</span>
                        <span className="text-[9px] bg-amber-500 text-white px-1.5 py-0.2 rounded-full">Live</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">Hackathons & prize pools</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('resume_ai')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'resume_ai' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="flex items-center gap-1.5 font-bold">
                        <span>AI Resume & ATS Scorer</span>
                        <span className="text-[9px] bg-indigo-600 text-white px-1.5 py-0.2 rounded-full">AI</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">Score & optimize bullets</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('references')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'references' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Users className="w-4 h-4 text-blue-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Job References</div>
                      <div className="text-[10px] text-slate-500 font-normal">Direct alumni connections</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Section 2: Code, Practice & Certifications */}
              <div>
                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-1 mb-2">
                  Practice & Credentials
                </div>
                <div className="space-y-1.5">
                  <button
                    onClick={() => handleNav('exercises')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'exercises' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Code2 className="w-4 h-4 text-purple-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Coding Arena</div>
                      <div className="text-[10px] text-slate-500 font-normal">Algorithmic sandbox & tests</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('quizzes')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'quizzes' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Award className="w-4 h-4 text-amber-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="flex items-center gap-1 font-bold">
                        <span>50-Q Assessment</span>
                        <span className="text-[9px] bg-rose-100 text-rose-700 px-1 rounded">Cert</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">Earn distinction certificate</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('questions')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'questions' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <HelpCircle className="w-4 h-4 text-purple-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Interview Questions</div>
                      <div className="text-[10px] text-slate-500 font-normal">Top tech company archive</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('prep')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'prep' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Compass className="w-4 h-4 text-cyan-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">STAR Behavioral Prep</div>
                      <div className="text-[10px] text-slate-500 font-normal">Non-tech interview blueprints</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('tutorials')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'tutorials' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Tutorials & Guides</div>
                      <div className="text-[10px] text-slate-500 font-normal">Engineering curriculum</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('verify_cert')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'verify_cert' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Verify Certificate</div>
                      <div className="text-[10px] text-slate-500 font-normal">Cryptographic verification</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('pricing')}
                    className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left font-bold text-xs transition-colors cursor-pointer ${
                      activeView === 'pricing' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-slate-500 shrink-0" />
                    <div className="flex-1 truncate">
                      <div className="font-bold">Plans & Pricing</div>
                      <div className="text-[10px] text-slate-500 font-normal">Student & Pro subscriptions</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Sheet Footer: User Actions & Quick Switch */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
              {currentUser && (
                <>
                  <button
                    onClick={() => handleNav('dashboard')}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Open Student Dashboard</span>
                  </button>

                  {isAdmin && (
                    <button
                      onClick={() => handleNav('admin')}
                      className="w-full py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>Admin Control Center</span>
                    </button>
                  )}

                  <button
                    onClick={onLogout}
                    className="w-full py-2 rounded-xl text-slate-500 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-200 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </>
              )}

              <button
                onClick={() => {
                  if (onSwitchUserPrompt) onSwitchUserPrompt();
                  setMenuOpen(false);
                }}
                className="w-full py-2.5 text-center text-xs text-amber-700 font-bold bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Role Switcher:</span>
                <span className="bg-amber-200/60 px-2 py-0.5 rounded text-[10px] font-black">
                  {currentUser ? (currentUser.role === 'super_admin' ? 'Admin ⇄ Student' : 'Student ⇄ Admin') : 'Guest'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
