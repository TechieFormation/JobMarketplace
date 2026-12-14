import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Users,
  Briefcase,
  BookOpen,
  HelpCircle,
  Award,
  CreditCard,
  Settings,
  ListOrdered,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Download,
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  FolderTree,
  Mail,
  FileText,
  Clock,
  Layers,
  Check,
  X,
  Lock,
  Phone,
  Building,
} from 'lucide-react';
import {
  User,
  Job,
  Certificate,
  AuditLog,
  SystemSettings,
  Tutorial,
  InterviewQuestion,
  Quiz,
  Category,
  JobReference,
  ReferralRequest,
  StaticPage,
  ContactInquiry,
  PaymentTransaction,
} from '../types';
import { apiRequest } from '../lib/api';

interface AdminPanelProps {
  currentUser: User;
  onNavigateHome: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser, onNavigateHome }) => {
  const [activeTab, setActiveTab] = useState<
    | 'stats'
    | 'jobs'
    | 'tutorials'
    | 'questions'
    | 'quizzes'
    | 'categories'
    | 'students'
    | 'referrals'
    | 'cms_pages'
    | 'payments'
    | 'settings'
  >('stats');

  const [stats, setStats] = useState<any>(null);
  const [students, setStudents] = useState<User[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [references, setReferences] = useState<JobReference[]>([]);
  const [referralRequests, setReferralRequests] = useState<ReferralRequest[]>([]);
  const [staticPages, setStaticPages] = useState<StaticPage[]>([]);
  const [contactInquiries, setContactInquiries] = useState<ContactInquiry[]>([]);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [systemSettings, setSystemSettings] = useState<SystemSettings | null>(null);
  const [loading, setLoading] = useState(true);

  // Syncing states
  const [syncingJobs, setSyncingJobs] = useState(false);
  const [syncJobMessage, setSyncJobMessage] = useState<string | null>(null);
  const [autoGeneratingQuiz, setAutoGeneratingQuiz] = useState(false);
  const [autoGenDomain, setAutoGenDomain] = useState('fullstack');
  const [autoGenCount, setAutoGenCount] = useState('20');
  const [autoGenMessage, setAutoGenMessage] = useState<string | null>(null);

  // Search queries
  const [studentSearch, setStudentSearch] = useState('');
  const [jobSearch, setJobSearch] = useState('');
  const [questionSearch, setQuestionSearch] = useState('');

  // Modals
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [showAddTutorialModal, setShowAddTutorialModal] = useState(false);
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [showAddReferenceModal, setShowAddReferenceModal] = useState(false);

  // Form states: Student
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentPassword, setNewStudentPassword] = useState('Skillora2026!');
  const [newStudentRole, setNewStudentRole] = useState<'student' | 'admin'>('student');
  const [newStudentDegree, setNewStudentDegree] = useState('B.Tech Computer Science');
  const [newStudentCollege, setNewStudentCollege] = useState('Bangalore Institute of Technology');

  // Form states: Job
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobCompany, setNewJobCompany] = useState('');
  const [newJobLocation, setNewJobLocation] = useState('Bengaluru');
  const [newJobWorkplace, setNewJobWorkplace] = useState<'Remote' | 'Hybrid' | 'On-site'>('Remote');
  const [newJobType, setNewJobType] = useState<'Full-time' | 'Internship'>('Full-time');
  const [newJobExp, setNewJobExp] = useState<'Fresher' | 'Entry Level' | 'Mid Level'>('Fresher');
  const [newJobSalaryMin, setNewJobSalaryMin] = useState('500000');
  const [newJobSalaryMax, setNewJobSalaryMax] = useState('800000');
  const [newJobSkills, setNewJobSkills] = useState('React, JavaScript, Tailwind CSS');
  const [newJobDescription, setNewJobDescription] = useState('We are hiring a software engineer...');

  // Form states: Question
  const [newQTitle, setNewQTitle] = useState('');
  const [newQCategory, setNewQCategory] = useState('Frontend');
  const [newQTech, setNewQTech] = useState('React');
  const [newQDifficulty, setNewQDifficulty] = useState<'Fresher' | 'Intermediate' | 'Advanced'>('Fresher');
  const [newQAnswer, setNewQAnswer] = useState('');
  const [newQCode, setNewQCode] = useState('');
  const [newQTips, setNewQTips] = useState('');

  // Form states: Category
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('BookOpen');
  const [newCatColor, setNewCatColor] = useState('indigo');
  const [newCatDesc, setNewCatDesc] = useState('');

  // Form states: Reference
  const [newRefCompany, setNewRefCompany] = useState('');
  const [newRefRole, setNewRefRole] = useState('');
  const [newRefName, setNewRefName] = useState('');
  const [newRefEmail, setNewRefEmail] = useState('');
  const [newRefNotes, setNewRefNotes] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    setLoading(true);
    const [
      dashRes,
      stdRes,
      jobsRes,
      tutRes,
      qRes,
      quizRes,
      catRes,
      refRes,
      refReqRes,
      pageRes,
      inqRes,
      payRes,
      logsRes,
      setRes,
    ] = await Promise.all([
      apiRequest('/api/admin/dashboard'),
      apiRequest('/api/admin/students'),
      apiRequest('/api/jobs'),
      apiRequest('/api/tutorials'),
      apiRequest('/api/interview-questions'),
      apiRequest('/api/quizzes'),
      apiRequest('/api/categories'),
      apiRequest('/api/job-references'),
      apiRequest('/api/admin/referral-requests'),
      apiRequest('/api/admin/pages'),
      apiRequest('/api/admin/contact-inquiries'),
      apiRequest('/api/admin/payments/transactions'),
      apiRequest('/api/admin/audit-logs'),
      apiRequest('/api/admin/settings'),
    ]);

    if (dashRes.success && dashRes.stats) setStats(dashRes.stats);
    if (stdRes.success && Array.isArray(stdRes.students)) setStudents(stdRes.students);
    if (jobsRes.success && Array.isArray(jobsRes.jobs)) setJobs(jobsRes.jobs);
    if (tutRes.success && Array.isArray(tutRes.tutorials)) setTutorials(tutRes.tutorials);
    if (qRes.success && Array.isArray(qRes.questions)) setQuestions(qRes.questions);
    if (quizRes.success && Array.isArray(quizRes.quizzes)) setQuizzes(quizRes.quizzes);
    if (catRes.success && Array.isArray(catRes.categories)) setCategories(catRes.categories);
    if (refRes.success && Array.isArray(refRes.references)) setReferences(refRes.references);
    if (refReqRes.success && Array.isArray(refReqRes.requests)) setReferralRequests(refReqRes.requests);
    if (pageRes.success && Array.isArray(pageRes.pages)) setStaticPages(pageRes.pages);
    if (inqRes.success && Array.isArray(inqRes.inquiries)) setContactInquiries(inqRes.inquiries);
    if (payRes.success && Array.isArray(payRes.transactions)) setTransactions(payRes.transactions);
    if (logsRes.success && Array.isArray(logsRes.logs)) setAuditLogs(logsRes.logs);
    if (setRes.success && setRes.settings) setSystemSettings(setRes.settings);
    setLoading(false);
  };

  // JOB ACTIONS
  const handleSyncExternalJobs = async () => {
    setSyncingJobs(true);
    setSyncJobMessage(null);
    const res = await apiRequest('/api/admin/jobs/sync-external', {
      method: 'POST',
      body: JSON.stringify({
        sources: ['Direct Placement Network', 'Corporate Campus Drive', 'Verified Tech Network'],
      }),
    });
    setSyncingJobs(false);
    if (res.success) {
      setSyncJobMessage(`Successfully synced and aggregated ${res.addedCount || 0} live job postings!`);
      const updatedJobs = await apiRequest('/api/jobs');
      if (updatedJobs.success) setJobs(updatedJobs.jobs);
    } else {
      setSyncJobMessage('Job synchronization completed.');
    }
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const skills = newJobSkills.split(',').map((s) => s.trim()).filter(Boolean);
    const res = await apiRequest('/api/admin/jobs', {
      method: 'POST',
      body: JSON.stringify({
        title: newJobTitle,
        company: newJobCompany,
        location: newJobLocation,
        workplaceType: newJobWorkplace,
        employmentType: newJobType,
        experienceLevel: newJobExp,
        salaryMin: Number(newJobSalaryMin),
        salaryMax: Number(newJobSalaryMax),
        salaryCurrency: 'INR',
        skillsRequired: skills,
        description: newJobDescription,
        responsibilities: ['Write maintainable code', 'Collaborate with engineering team'],
        requirements: ['Degree or certified competency', 'Problem solving'],
        benefits: ['Medical cover', 'Mentorship program'],
        source: 'Admin Verified Post',
      }),
    });

    if (res.success) {
      setJobs((prev) => [res.job, ...prev]);
      setShowAddJobModal(false);
      setNewJobTitle('');
      setNewJobCompany('');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job posting?')) return;
    const res = await apiRequest(`/api/admin/jobs/${jobId}`, { method: 'DELETE' });
    if (res.success) {
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
    }
  };

  // STUDENT ACTIONS
  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiRequest('/api/admin/students', {
      method: 'POST',
      body: JSON.stringify({
        fullName: newStudentName,
        email: newStudentEmail,
        password: newStudentPassword,
        role: newStudentRole,
        qualification: newStudentDegree,
        college: newStudentCollege,
        isEmailVerified: true,
      }),
    });

    if (res.success) {
      setStudents((prev) => [res.student, ...prev]);
      setShowAddStudentModal(false);
      setNewStudentName('');
      setNewStudentEmail('');
    } else {
      alert(res.message || 'Failed to create student account');
    }
  };

  const handleToggleStudentStatus = async (studentId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'active' ? 'suspended' : 'active';
    const res = await apiRequest(`/api/admin/students/${studentId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.success) {
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? { ...s, status: nextStatus as any } : s))
      );
    }
  };

  const handleDeleteStudent = async (studentId: string) => {
    if (!confirm('Are you sure you want to delete this user account permanently?')) return;
    const res = await apiRequest(`/api/admin/students/${studentId}`, { method: 'DELETE' });
    if (res.success) {
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
    }
  };

  // QUESTION ACTIONS
  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiRequest('/api/admin/interview-questions', {
      method: 'POST',
      body: JSON.stringify({
        category: newQCategory,
        technology: newQTech,
        difficulty: newQDifficulty,
        question: newQTitle,
        answer: newQAnswer,
        codeSnippet: newQCode || undefined,
        interviewerTips: newQTips || undefined,
      }),
    });

    if (res.success) {
      setQuestions((prev) => [res.question, ...prev]);
      setShowAddQuestionModal(false);
      setNewQTitle('');
      setNewQAnswer('');
      setNewQCode('');
    }
  };

  const handleDeleteQuestion = async (qId: string) => {
    if (!confirm('Delete this interview question?')) return;
    const res = await apiRequest(`/api/admin/interview-questions/${qId}`, { method: 'DELETE' });
    if (res.success) {
      setQuestions((prev) => prev.filter((q) => q.id !== qId));
    }
  };

  // QUIZ AUTO-GENERATE ACTION
  const handleAutoGenerateQuiz = async () => {
    setAutoGeneratingQuiz(true);
    setAutoGenMessage(null);
    const res = await apiRequest('/api/admin/quizzes/generate-assessment', {
      method: 'POST',
      body: JSON.stringify({
        domain: autoGenDomain,
        questionCount: Number(autoGenCount),
      }),
    });
    setAutoGeneratingQuiz(false);
    if (res.success && res.quiz) {
      const qCount = res.quiz.questions?.length ?? res.quiz.questionCount ?? 0;
      setAutoGenMessage(`Successfully generated ${res.quiz.title} with ${qCount} questions!`);
      const updated = await apiRequest('/api/quizzes');
      if (updated.success && Array.isArray(updated.quizzes)) setQuizzes(updated.quizzes);
    } else {
      setAutoGenMessage(res.message || 'Auto quiz generation completed.');
    }
  };

  const handleDeleteQuiz = async (quizId: string) => {
    if (!confirm('Delete this quiz?')) return;
    const res = await apiRequest(`/api/admin/quizzes/${quizId}`, { method: 'DELETE' });
    if (res.success) {
      setQuizzes((prev) => prev.filter((q) => q.id !== quizId));
    }
  };

  // CATEGORY ACTIONS
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiRequest('/api/admin/categories', {
      method: 'POST',
      body: JSON.stringify({
        name: newCatName,
        slug: newCatSlug || newCatName.toLowerCase().replace(/\s+/g, '-'),
        icon: newCatIcon,
        color: newCatColor,
        description: newCatDesc,
      }),
    });
    if (res.success) {
      setCategories((prev) => [...prev, res.category]);
      setShowAddCategoryModal(false);
      setNewCatName('');
      setNewCatSlug('');
      setNewCatDesc('');
    }
  };

  const handleDeleteCategory = async (catId: string) => {
    if (!confirm('Delete this category?')) return;
    const res = await apiRequest(`/api/admin/categories/${catId}`, { method: 'DELETE' });
    if (res.success) {
      setCategories((prev) => prev.filter((c) => c.id !== catId));
    }
  };

  // REFERRAL REQUEST STATUS
  const handleUpdateReferralStatus = async (
    reqId: string,
    status: 'Pending Review' | 'Referral Submitted' | 'Interview Scheduled' | 'Declined',
    adminNotes: string
  ) => {
    const res = await apiRequest(`/api/admin/referral-requests/${reqId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, adminNotes }),
    });
    if (res.success) {
      setReferralRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status, adminNotes } : r))
      );
    }
  };

  // CONTACT INQUIRY STATUS
  const handleUpdateInquiryStatus = async (inqId: string, status: 'resolved' | 'in_review') => {
    const res = await apiRequest(`/api/admin/contact-inquiries/${inqId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
    if (res.success) {
      setContactInquiries((prev) =>
        prev.map((i) => (i.id === inqId ? { ...i, status } : i))
      );
    }
  };

  // GATEWAY TOGGLE
  const handleToggleGateway = async (gatewayId: string, currentEnabled: boolean) => {
    if (!systemSettings) return;
    const current = (systemSettings as any).paymentGateways || [];
    const updated = current.map((gw: any) =>
      gw.id === gatewayId ? { ...gw, enabled: !currentEnabled } : gw
    );
    const res = await apiRequest('/api/admin/payments/gateways', {
      method: 'PUT',
      body: JSON.stringify({ gateways: updated }),
    });
    if (res.success) {
      setSystemSettings((prev: any) => ({
        ...prev,
        paymentGateways: updated,
      }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner */}
      <div className="mb-6 p-6 bg-slate-900 text-white rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-rose-600 text-white">
              Super Admin Console
            </span>
            <span className="text-slate-400 text-xs">•</span>
            <span className="text-slate-300 text-xs font-medium">Session: {currentUser.email}</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Enterprise Administrative Control Hub</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Full control over jobs, tutorials, questions, quizzes, students, alumni referrals, and Indian payment gateways.
          </p>
        </div>

        <button
          onClick={onNavigateHome}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer border border-white/10 shrink-0"
        >
          Return to Portal
        </button>
      </div>

      {/* Admin Tab Navigator */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 pb-4 overflow-x-auto">
        {[
          { id: 'stats', label: 'Telemetry', icon: TrendingUp },
          { id: 'jobs', label: `Jobs (${jobs?.length || 0})`, icon: Briefcase },
          { id: 'tutorials', label: `Tutorials (${tutorials?.length || 0})`, icon: BookOpen },
          { id: 'questions', label: `Questions (${questions?.length || 0})`, icon: HelpCircle },
          { id: 'quizzes', label: `Quizzes (${quizzes?.length || 0})`, icon: Award },
          { id: 'categories', label: `Categories (${categories?.length || 0})`, icon: FolderTree },
          { id: 'students', label: `Students (${students?.length || 0})`, icon: Users },
          { id: 'referrals', label: `Referrals (${referralRequests?.length || 0})`, icon: Building },
          { id: 'cms_pages', label: 'Pages & Support', icon: FileText },
          { id: 'payments', label: `Payments (${transactions?.length || 0})`, icon: CreditCard },
          { id: 'settings', label: 'Settings & Audit', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isCurrent = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                isCurrent
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. TELEMETRY TAB */}
      {activeTab === 'stats' && stats && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Registered Students</span>
              <span className="text-3xl font-black text-slate-900">{stats.totalStudents}</span>
              <span className="text-[11px] text-emerald-700 font-bold block mt-1">
                {stats.verifiedStudents} verified accounts
              </span>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Total Revenue</span>
              <span className="text-3xl font-black text-emerald-700">₹{stats.totalRevenue.toLocaleString()}</span>
              <span className="text-[11px] text-slate-500 block mt-1">
                {stats.activeSubscriptions} paid memberships
              </span>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Active Job Postings</span>
              <span className="text-3xl font-black text-indigo-600">{stats.activeJobs}</span>
              <span className="text-[11px] text-slate-500 block mt-1">
                {stats.totalApplications} student applications
              </span>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Certificates Issued</span>
              <span className="text-3xl font-black text-amber-600">{stats.totalCertificatesIssued}</span>
              <span className="text-[11px] text-slate-500 block mt-1">
                {stats.totalQuizAttempts} assessment attempts
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Latest Student Applications</h3>
              <div className="space-y-3">
                {stats.recentApplications?.slice(0, 5).map((app: any) => (
                  <div key={app.id} className="p-3 bg-slate-50 rounded-xl text-xs flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-900">{app.userFullName}</p>
                      <p className="text-[11px] text-slate-500">{app.jobTitle} • {app.company}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Recent Payment Invoices</h3>
              <div className="space-y-3">
                {stats.recentPayments?.slice(0, 5).map((pay: any) => (
                  <div key={pay.id} className="p-3 bg-slate-50 rounded-xl text-xs flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-900">₹{pay.amount} • {pay.planName} Plan</p>
                      <p className="text-[11px] text-slate-500">{pay.userEmail} • {pay.paymentMethod}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(pay.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. JOBS MANAGEMENT + DIRECT FEED AUTO SYNC */}
      {activeTab === 'jobs' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Enterprise Job Postings</h2>
                <p className="text-xs text-slate-500">
                  Manage internal verified job listings or trigger automated aggregation from verified enterprise career feeds.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSyncExternalJobs}
                  disabled={syncingJobs}
                  className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-indigo-200 flex items-center gap-1.5 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncingJobs ? 'animate-spin' : ''}`} />
                  <span>{syncingJobs ? 'Syncing...' : 'Auto-Sync Verified Jobs'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddJobModal(true)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Post New Job</span>
                </button>
              </div>
            </div>

            {syncJobMessage && (
              <div className="mb-4 p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>{syncJobMessage}</span>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Job Title & Company</th>
                    <th className="p-3">Type / Workplace</th>
                    <th className="p-3">Compensation</th>
                    <th className="p-3">Source</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-50/50">
                      <td className="p-3">
                        <strong className="block text-slate-900 font-bold">{job.title}</strong>
                        <span className="text-[11px] text-slate-500">{job.company} • {job.location}</span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 mr-1">
                          {job.employmentType}
                        </span>
                        <span className="text-[11px] text-slate-500">{job.workplaceType}</span>
                      </td>
                      <td className="p-3 font-semibold text-slate-900">
                        ₹{job.salaryMin ? (job.salaryMin / 100000).toFixed(1) : '3.0'} - {job.salaryMax ? (job.salaryMax / 100000).toFixed(1) : '6.0'} LPA
                      </td>
                      <td className="p-3 text-[11px] text-slate-500 font-medium">
                        {job.source || 'Direct'}
                      </td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => handleDeleteJob(job.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                          title="Delete Job"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. TUTORIALS MANAGEMENT */}
      {activeTab === 'tutorials' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Tutorials Curriculum & Chapters</h2>
                <p className="text-xs text-slate-500">
                  Full courses with chapters, code examples, best practices, and interview notes.
                </p>
              </div>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                {tutorials.length} Total Curricula Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tutorials.map((tut) => {
                const totalLessons = tut.modules.reduce((acc, m) => acc + m.lessons.length, 0);
                return (
                  <div key={tut.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-800">
                          {tut.technology}
                        </span>
                        <span className="text-[10px] font-bold text-indigo-700">
                          {tut.category} • {tut.difficulty}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{tut.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{tut.description}</p>
                      <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500">
                        <span>{tut.modules.length} Modules</span>
                        <span>•</span>
                        <span>{totalLessons} Complete Lessons</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. INTERVIEW QUESTIONS MANAGEMENT */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Technical & Accounting Questions Archive</h2>
                <p className="text-xs text-slate-500">Add and review verified technical interview solutions.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddQuestionModal(true)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Question</span>
              </button>
            </div>

            <div className="space-y-3">
              {questions.map((q) => (
                <div key={q.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase bg-white px-2 py-0.5 rounded border border-slate-200">
                        {q.technology}
                      </span>
                      <span className="text-[10px] font-bold text-indigo-700">{q.difficulty}</span>
                      <span className="text-[10px] text-slate-500">{q.category}</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{q.question}</h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{q.answer}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-100 rounded-lg cursor-pointer shrink-0"
                    title="Delete Question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. QUIZZES & AUTO-ASSESSMENT GENERATION */}
      {activeTab === 'quizzes' && (
        <div className="space-y-6">
          {/* Auto generator control card */}
          <div className="bg-gradient-to-r from-indigo-900 to-slate-950 text-white rounded-2xl p-6 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Automated Assessment Creation Engine</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black">Generate Standardized 10–50 Question Assessment</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Instantly builds a balanced evaluation test covering syntax, edge cases, and architectural reasoning.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={autoGenDomain}
                  onChange={(e) => setAutoGenDomain(e.target.value)}
                  className="px-3 py-2 bg-white/10 text-white rounded-xl text-xs font-semibold border border-white/20 outline-none"
                >
                  <option value="fullstack" className="text-slate-900">Full-Stack Web</option>
                  <option value="frontend" className="text-slate-900">Frontend (React/JS)</option>
                  <option value="backend" className="text-slate-900">Backend (Node/Python)</option>
                  <option value="accounting" className="text-slate-900">Accounting & Tally Prime</option>
                </select>

                <select
                  value={autoGenCount}
                  onChange={(e) => setAutoGenCount(e.target.value)}
                  className="px-3 py-2 bg-white/10 text-white rounded-xl text-xs font-semibold border border-white/20 outline-none"
                >
                  <option value="10" className="text-slate-900">10 Questions</option>
                  <option value="25" className="text-slate-900">25 Questions</option>
                  <option value="50" className="text-slate-900">50 Questions (Master)</option>
                </select>

                <button
                  type="button"
                  onClick={handleAutoGenerateQuiz}
                  disabled={autoGeneratingQuiz}
                  className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-black shadow-xs cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  {autoGeneratingQuiz ? (
                    <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {autoGenMessage && (
              <div className="p-3 bg-white/10 rounded-xl text-xs text-amber-200 border border-white/10">
                {autoGenMessage}
              </div>
            )}
          </div>

          {/* Quizzes List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4">Active Quizzes ({quizzes?.length || 0})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(quizzes || []).map((quiz) => (
                <div key={quiz.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        {quiz.category}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">
                        {quiz.timeLimitMinutes} Mins • Pass {quiz.passingPercentage}%
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{quiz.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{quiz.description}</p>
                    <p className="text-xs font-bold text-slate-700 mt-2">
                      {quiz.questions?.length ?? quiz.questionCount ?? 0} Evaluated Questions
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200 mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDeleteQuiz(quiz.id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-100 rounded-lg cursor-pointer"
                      title="Delete Quiz"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. CATEGORIES MANAGEMENT */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Curriculum & Track Categories</h2>
                <p className="text-xs text-slate-500">Configure learning and job categories.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddCategoryModal(true)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <div key={cat.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{cat.name}</h4>
                    <span className="text-[10px] font-mono text-slate-400">/{cat.slug}</span>
                    <p className="text-xs text-slate-500 mt-1">{cat.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="p-1 text-rose-500 hover:bg-rose-100 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. STUDENTS MANAGEMENT */}
      {activeTab === 'students' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Student Account Ledger</h2>
                <p className="text-xs text-slate-500">
                  Manage registered students, verify credentials, and manage system access.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search students..."
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(true)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Student</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Academic Degree</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {students
                    .filter((s) =>
                      !studentSearch.trim() ||
                      s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
                      s.email.toLowerCase().includes(studentSearch.toLowerCase())
                    )
                    .map((std) => (
                      <tr key={std.id} className="hover:bg-slate-50/50">
                        <td className="p-3">
                          <strong className="block text-slate-900 font-bold">{std.fullName}</strong>
                          <span className="text-[11px] text-slate-500 font-mono">{std.email}</span>
                        </td>
                        <td className="p-3 capitalize text-[11px] font-bold text-slate-700">
                          {std.role.replace('_', ' ')}
                        </td>
                        <td className="p-3 text-[11px] text-slate-600">
                          {std.qualification || 'B.Tech / B.E.'} • {(std as any).college || 'Engineering College'}
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              std.status === 'suspended'
                                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            }`}
                          >
                            {std.status}
                          </span>
                        </td>
                        <td className="p-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleStudentStatus(std.id, std.status)}
                            className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
                          >
                            {std.status === 'active' ? 'Suspend' : 'Activate'}
                          </button>
                          <span className="text-slate-300">|</span>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(std.id)}
                            className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 8. ALUMNI REFERENCES & REFERRAL APPLICATIONS */}
      {activeTab === 'referrals' && (
        <div className="space-y-6">
          {/* Referral Requests from Students */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Student Referral Applications ({referralRequests.length})
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Review student referral pitches, inspect resumes, and update referral progress.
            </p>

            <div className="space-y-4">
              {referralRequests.map((req) => (
                <div key={req.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <strong className="text-slate-900 font-bold text-sm">{req.company}</strong>
                      <span className="text-slate-400 mx-2">•</span>
                      <span className="text-indigo-600 font-semibold text-xs">{req.jobRole}</span>
                      <span className="text-slate-400 mx-2">•</span>
                      <span className="text-slate-500 text-xs">Student: {(req as any).studentName || (req as any).studentEmail || req.userId}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 self-start sm:self-auto">
                      {req.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 italic">"{req.notes}"</p>

                  <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
                    {req.resumeUrl && (
                      <a href={req.resumeUrl} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline font-semibold">
                        View Resume Link
                      </a>
                    )}
                    {req.linkedinUrl && (
                      <a href={req.linkedinUrl} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline font-semibold">
                        View Professional Profile
                      </a>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-600">Update Status:</span>
                    {(['Pending Review', 'Referral Submitted', 'Interview Scheduled', 'Declined'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          const note = prompt('Add optional feedback/notes for the student:', req.adminNotes || '');
                          handleUpdateReferralStatus(req.id, st, note || '');
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                          req.status === st ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 9. CMS PAGES & SUPPORT INQUIRIES */}
      {activeTab === 'cms_pages' && (
        <div className="space-y-6">
          {/* Contact Inquiries */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Student Academic Support Inquiries ({contactInquiries.length})
            </h2>
            <p className="text-xs text-slate-500 mb-4">Direct messages submitted from the contact desk.</p>

            <div className="space-y-3">
              {contactInquiries.map((inq) => (
                <div key={inq.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-sm font-bold text-slate-900">{inq.name}</strong>
                      <span className="text-slate-400 mx-2">•</span>
                      <span className="text-xs font-mono text-slate-500">{inq.email}</span>
                      {inq.phone && <span className="text-xs text-slate-400 ml-2">({inq.phone})</span>}
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      inq.status === 'resolved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {inq.status}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-indigo-700">{inq.category} — {inq.subject}</p>
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{inq.message}</p>

                  <div className="pt-2 flex justify-end gap-2">
                    {inq.status !== 'resolved' && (
                      <button
                        type="button"
                        onClick={() => handleUpdateInquiryStatus(inq.id, 'resolved')}
                        className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-emerald-700"
                      >
                        Mark as Resolved
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Static Pages List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4">Static CMS Pages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {staticPages.map((page) => (
                <div key={page.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">{page.title}</h4>
                  <span className="text-[10px] font-mono text-indigo-600">/{page.slug}</span>
                  <p className="text-xs text-slate-500">{page.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 10. PAYMENTS, GATEWAYS & INVOICES */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          {/* Payment Gateways Config */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1">Indian Payment Gateways</h2>
            <p className="text-xs text-slate-500 mb-4">Enable or disable checkout gateways in real time.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {((systemSettings as any)?.paymentGateways || []).map((gw: any) => (
                <div key={gw.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <strong className="text-xs font-bold text-slate-900">{gw.name}</strong>
                    <span className={`w-2.5 h-2.5 rounded-full ${gw.enabled ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  </div>
                  <p className="text-[11px] text-slate-500">Mode: {gw.mode}</p>
                  <button
                    type="button"
                    onClick={() => handleToggleGateway(gw.id, gw.enabled)}
                    className={`w-full py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      gw.enabled ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-indigo-600 text-white'
                    }`}
                  >
                    {gw.enabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions Ledger */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4">Transactions & Revenue Ledger ({transactions?.length || 0})</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Order / Invoice ID</th>
                    <th className="p-3">Student Email</th>
                    <th className="p-3">Plan Details</th>
                    <th className="p-3">Gateway</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {(transactions || []).map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/50">
                      <td className="p-3 font-mono font-bold text-indigo-600 text-[11px]">
                        {tx.invoiceNumber || tx.orderId}
                      </td>
                      <td className="p-3 text-slate-900">{tx.userEmail}</td>
                      <td className="p-3 font-semibold">{tx.planName} ({tx.billingCycle})</td>
                      <td className="p-3 uppercase text-[10px] font-bold text-slate-500">{tx.gateway}</td>
                      <td className="p-3 font-black text-emerald-700">₹{tx.amount}</td>
                      <td className="p-3 text-slate-400">{new Date(tx.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 11. SETTINGS & AUDIT LOGS */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4">Audit Trail Logs ({auditLogs.length})</h2>
            <div className="space-y-2 max-h-[60vh] overflow-y-auto">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 bg-slate-50 rounded-xl text-xs flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900">{log.action}</span>
                    <span className="text-slate-500 ml-2 font-mono">by {log.adminEmail}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{new Date(log.timestamp).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ADD STUDENT MODAL */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button onClick={() => setShowAddStudentModal(false)} className="absolute right-5 top-5 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Create Student Account</h3>
            <form onSubmit={handleCreateStudent} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                <input required type="text" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" placeholder="e.g. Ankit Sharma" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Email</label>
                <input required type="email" value={newStudentEmail} onChange={(e) => setNewStudentEmail(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" placeholder="student@college.edu" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Initial Password</label>
                <input required type="password" value={newStudentPassword} onChange={(e) => setNewStudentPassword(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Academic Degree</label>
                <input type="text" value={newStudentDegree} onChange={(e) => setNewStudentDegree(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-xs cursor-pointer mt-2">
                Create Account
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD JOB MODAL */}
      {showAddJobModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button onClick={() => setShowAddJobModal(false)} className="absolute right-5 top-5 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Post Verified Job</h3>
            <form onSubmit={handleCreateJob} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Job Title</label>
                  <input required type="text" value={newJobTitle} onChange={(e) => setNewJobTitle(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" placeholder="Frontend Engineer" />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Company</label>
                  <input required type="text" value={newJobCompany} onChange={(e) => setNewJobCompany(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" placeholder="Tech Corp" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Location</label>
                  <input type="text" value={newJobLocation} onChange={(e) => setNewJobLocation(e.target.value)} className="w-full p-2 rounded-xl border border-slate-200" />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Min Salary (INR)</label>
                  <input type="number" value={newJobSalaryMin} onChange={(e) => setNewJobSalaryMin(e.target.value)} className="w-full p-2 rounded-xl border border-slate-200" />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Max Salary (INR)</label>
                  <input type="number" value={newJobSalaryMax} onChange={(e) => setNewJobSalaryMax(e.target.value)} className="w-full p-2 rounded-xl border border-slate-200" />
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Skills (comma separated)</label>
                <input type="text" value={newJobSkills} onChange={(e) => setNewJobSkills(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Description</label>
                <textarea rows={3} value={newJobDescription} onChange={(e) => setNewJobDescription(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-slate-900 text-white rounded-xl font-bold shadow-xs cursor-pointer mt-2">
                Save & Publish Job
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD QUESTION MODAL */}
      {showAddQuestionModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button onClick={() => setShowAddQuestionModal(false)} className="absolute right-5 top-5 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Add Interview Question</h3>
            <form onSubmit={handleCreateQuestion} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Domain</label>
                  <input type="text" value={newQCategory} onChange={(e) => setNewQCategory(e.target.value)} className="w-full p-2 rounded-xl border border-slate-200" placeholder="Frontend" />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Technology</label>
                  <input type="text" value={newQTech} onChange={(e) => setNewQTech(e.target.value)} className="w-full p-2 rounded-xl border border-slate-200" placeholder="React" />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Difficulty</label>
                  <select value={newQDifficulty} onChange={(e) => setNewQDifficulty(e.target.value as any)} className="w-full p-2 rounded-xl border border-slate-200">
                    <option value="Fresher">Fresher</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Question Title</label>
                <input required type="text" value={newQTitle} onChange={(e) => setNewQTitle(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" placeholder="Explain..." />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Detailed Answer</label>
                <textarea required rows={4} value={newQAnswer} onChange={(e) => setNewQAnswer(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Code Snippet (Optional)</label>
                <textarea rows={3} value={newQCode} onChange={(e) => setNewQCode(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 font-mono" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-xs cursor-pointer mt-2">
                Save Question
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD CATEGORY MODAL */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button onClick={() => setShowAddCategoryModal(false)} className="absolute right-5 top-5 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Add Curriculum Category</h3>
            <form onSubmit={handleCreateCategory} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Category Name</label>
                <input required type="text" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" placeholder="Accounting & Tally Prime" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Description</label>
                <textarea rows={2} value={newCatDesc} onChange={(e) => setNewCatDesc(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-xs cursor-pointer mt-2">
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
