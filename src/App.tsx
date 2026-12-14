import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Briefcase,
  BookOpen,
  Award,
  HelpCircle,
  Compass,
  Code2,
  Users,
  ShieldCheck,
  CreditCard,
  LayoutDashboard,
  ShieldAlert,
  ArrowRight,
  Zap,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { User } from './types';
import { apiRequest, setAuthToken, removeAuthToken, getAuthToken } from './lib/api';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { JobsSection } from './components/JobsSection';
import { AiResumeView } from './components/AiResumeView';
import { QuizEngineView } from './components/QuizEngineView';
import { TutorialsView } from './components/TutorialsView';
import { InterviewQuestionsView } from './components/InterviewQuestionsView';
import { InterviewPrepView } from './components/InterviewPrepView';
import { ExercisesView } from './components/ExercisesView';
import { CompetitionsView } from './components/CompetitionsView';
import { JobReferencesView } from './components/JobReferencesView';
import { PricingView } from './components/PricingModal';
import { CertificateVerifyView } from './components/CertificateVerifyView';
import { DashboardView } from './components/DashboardView';
import { AdminPanel } from './components/AdminPanel';
import { HomeView } from './components/HomeView';
import { MobileBottomNav } from './components/MobileBottomNav';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState<string>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick Demo Account login convenience
  const [quickLoginLoading, setQuickLoginLoading] = useState(false);

  useEffect(() => {
    checkCurrentUser();
  }, []);

  const checkCurrentUser = async () => {
    const token = getAuthToken();
    if (!token) {
      setLoadingAuth(false);
      return;
    }

    try {
      const res = await apiRequest('/api/auth/me');
      if (res.success && res.user) {
        setCurrentUser(res.user);
      } else {
        removeAuthToken();
      }
    } catch {
      removeAuthToken();
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleLoginSuccess = (user: User, token: string) => {
    setAuthToken(token);
    setCurrentUser(user);
    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    removeAuthToken();
    setCurrentUser(null);
    if (activeView === 'dashboard' || activeView === 'admin') {
      setActiveView('jobs');
    }
  };

  const handleQuickLogin = async (email: string) => {
    setQuickLoginLoading(true);
    const res = await apiRequest('/api/auth/demo-login', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    setQuickLoginLoading(false);

    if (res.success && res.user && res.token) {
      handleLoginSuccess(res.user, res.token);
    }
  };

  const handleSwitchUser = () => {
    if (currentUser?.role === 'super_admin' || currentUser?.role === 'admin') {
      handleQuickLogin('student@skillora.com');
    } else {
      handleQuickLogin('admin@skillora.com');
    }
  };

  const openAuth = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Main Navigation Bar with integrated top bar */}
      <Navbar
        currentUser={currentUser}
        activeView={activeView}
        onNavigate={(view) => setActiveView(view)}
        onOpenAuth={openAuth}
        onLogout={handleLogout}
        onSwitchUserPrompt={handleSwitchUser}
        onQuickLogin={handleQuickLogin}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main View Router Content */}
      <main className="flex-1 pb-20 lg:pb-0">
        {(activeView === 'home' || activeView === '') && (
          <HomeView
            currentUser={currentUser}
            onNavigate={(v) => setActiveView(v)}
            onOpenAuth={openAuth}
          />
        )}

        {activeView === 'jobs' && (
          <JobsSection
            currentUser={currentUser}
            onOpenAuth={() => openAuth('login')}
            onNavigate={(v) => setActiveView(v)}
          />
        )}

        {activeView === 'resume_ai' && (
          <AiResumeView
            currentUser={currentUser}
            onOpenAuth={() => openAuth('login')}
          />
        )}

        {activeView === 'quizzes' && (
          <QuizEngineView
            currentUser={currentUser}
            onOpenAuth={() => openAuth('login')}
          />
        )}

        {activeView === 'tutorials' && <TutorialsView />}

        {activeView === 'questions' && <InterviewQuestionsView />}

        {activeView === 'prep' && <InterviewPrepView />}

        {activeView === 'exercises' && <ExercisesView />}

        {activeView === 'competitions' && (
          <CompetitionsView
            currentUser={currentUser}
            onOpenAuth={(mode) => openAuth(mode || 'login')}
          />
        )}

        {activeView === 'references' && <JobReferencesView />}

        {activeView === 'pricing' && (
          <PricingView
            currentUser={currentUser}
            onOpenAuth={openAuth}
            onPaymentComplete={checkCurrentUser}
          />
        )}

        {activeView === 'verify_cert' && <CertificateVerifyView />}

        {activeView === 'dashboard' && (
          currentUser ? (
            <DashboardView
              currentUser={currentUser}
              onNavigate={(v) => setActiveView(v)}
              onUpdateUser={(updated) => setCurrentUser(updated)}
            />
          ) : (
            <div className="py-20 text-center px-4">
              <GraduationCap className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <h2 className="text-xl font-bold text-slate-900 mb-2">Student Login Required</h2>
              <p className="text-xs text-slate-600 mb-4">Please authenticate to access your dashboard, applications, and certificates.</p>
              <button
                onClick={() => openAuth('login')}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
              >
                Sign In to Dashboard
              </button>
            </div>
          )
        )}

        {activeView === 'admin' && (
          currentUser && (currentUser.role === 'admin' || currentUser.role === 'super_admin') ? (
            <AdminPanel
              currentUser={currentUser}
              onNavigateHome={() => setActiveView('jobs')}
            />
          ) : (
            <div className="py-20 text-center px-4">
              <ShieldAlert className="w-12 h-12 text-rose-600 mx-auto mb-3" />
              <h2 className="text-xl font-bold text-slate-900 mb-2">Restricted Admin Portal</h2>
              <p className="text-xs text-slate-600 mb-4">
                You must be authenticated with administrative privileges (admin@skillora.com) to view this console.
              </p>
              <button
                onClick={() => handleQuickLogin('admin@skillora.com')}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
              >
                Login with Admin Demo Credentials
              </button>
            </div>
          )
        )}
      </main>

      {/* Global Comprehensive Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16 pt-12 pb-24 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-10 border-b border-slate-100">
            {/* Brand column */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
                  S
                </div>
                <span className="font-extrabold text-base tracking-tight text-slate-900">
                  Skillora
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Campus to Career
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                Next-generation technical career platform for students and fresh graduates. Real verified job opportunities, AI ATS optimization, distinction certification assessments, and curated software engineering curricula.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
                <span>Secure Payments in INR (₹)</span>
                <span>•</span>
                <span>256-Bit SSL Verification</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-2.5 text-xs">
              <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">Placement Tools</h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button onClick={() => setActiveView('jobs')} className="hover:text-indigo-600 cursor-pointer">
                    Verified Job Postings
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('resume_ai')} className="hover:text-indigo-600 cursor-pointer">
                    AI ATS Resume Scorer
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('quizzes')} className="hover:text-indigo-600 cursor-pointer">
                    50-Question Assessment
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('references')} className="hover:text-indigo-600 cursor-pointer">
                    Direct Job References
                  </button>
                </li>
              </ul>
            </div>

            {/* Learning Hub */}
            <div className="space-y-2.5 text-xs">
              <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">Engineering Curricula</h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button onClick={() => setActiveView('tutorials')} className="hover:text-indigo-600 cursor-pointer">
                    Tutorials & Best Practices
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('questions')} className="hover:text-indigo-600 cursor-pointer">
                    Interview Questions Archive
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('prep')} className="hover:text-indigo-600 cursor-pointer">
                    STAR Behavioral Method
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('exercises')} className="hover:text-indigo-600 cursor-pointer">
                    Interactive Exercises
                  </button>
                </li>
              </ul>
            </div>

            {/* Compliance & Verification */}
            <div className="space-y-2.5 text-xs">
              <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">Accreditation</h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button onClick={() => setActiveView('verify_cert')} className="hover:text-indigo-600 cursor-pointer flex items-center gap-1 font-semibold text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verify Certificate ID</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('pricing')} className="hover:text-indigo-600 cursor-pointer">
                    Plans: ₹9 / ₹99 / ₹999
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      if (currentUser?.role === 'admin' || currentUser?.role === 'super_admin') {
                        setActiveView('admin');
                      } else {
                        handleQuickLogin('admin@skillora.com');
                      }
                    }}
                    className="hover:text-rose-600 cursor-pointer text-slate-500"
                  >
                    Admin Console
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Skillora Educational Technologies. All rights reserved.</p>
            <div className="flex items-center gap-4 text-[11px]">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Student Honor Code</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                API Health: Operational
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Authentication Modal */}
      {authModalOpen && (
        <AuthModal
          mode={authModalMode}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={handleLoginSuccess}
          onSwitchMode={(mode) => setAuthModalMode(mode)}
        />
      )}

      {/* Mobile Bottom Navigation Bar (Hidden on lg+ screens) */}
      <MobileBottomNav
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenMenu={() => setMobileMenuOpen(true)}
        menuOpen={mobileMenuOpen}
      />
    </div>
  );
}
