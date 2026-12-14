import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  User,
  Briefcase,
  Award,
  Bookmark,
  Sparkles,
  Share2,
  Copy,
  Check,
  Clock,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Edit3,
  FileText,
  CreditCard,
  Zap,
} from 'lucide-react';
import { User as UserType, JobApplication, Certificate, QuizAttempt, Job } from '../types';
import { apiRequest } from '../lib/api';
import { CertificateModal } from './CertificateModal';

interface DashboardViewProps {
  currentUser: UserType;
  onNavigate: (viewId: string) => void;
  onUpdateUser: (user: UserType) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  onNavigate,
  onUpdateUser,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'certificates' | 'saved' | 'referrals' | 'profile'>('overview');
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [referralStats, setReferralStats] = useState<any>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Profile Edit State
  const [editFullName, setEditFullName] = useState(currentUser.fullName);
  const [editMobile, setEditMobile] = useState(currentUser.mobile || '');
  const [editQualification, setEditQualification] = useState(currentUser.qualification || '');
  const [editBio, setEditBio] = useState(currentUser.bio || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaveSuccess, setProfileSaveSuccess] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, [currentUser.id]);

  const fetchDashboardData = async () => {
    const [appsRes, certsRes, savedRes, refRes] = await Promise.all([
      apiRequest('/api/jobs-user/applications'),
      apiRequest('/api/user/certificates'),
      apiRequest('/api/jobs-user/saved'),
      apiRequest('/api/referrals/stats'),
    ]);

    if (appsRes.success && Array.isArray(appsRes.applications)) {
      setApplications(appsRes.applications);
    }
    if (certsRes.success && Array.isArray(certsRes.certificates)) {
      setCertificates(certsRes.certificates);
    }
    if (savedRes.success && Array.isArray(savedRes.jobs)) {
      setSavedJobs(savedRes.jobs);
    }
    if (refRes.success) {
      setReferralStats(refRes);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    const res = await apiRequest('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({
        fullName: editFullName,
        mobile: editMobile,
        qualification: editQualification,
        bio: editBio,
      }),
    });
    setSavingProfile(false);
    if (res.success && res.user) {
      onUpdateUser(res.user);
      setProfileSaveSuccess(true);
      setTimeout(() => setProfileSaveSuccess(false), 3000);
    }
  };

  // Calculate profile completion %
  const calculateProfileCompletion = () => {
    let score = 20; // registered
    if (currentUser.isEmailVerified) score += 20;
    if (currentUser.mobile) score += 15;
    if (currentUser.qualification) score += 15;
    if (currentUser.skills && currentUser.skills.length > 0) score += 15;
    if (currentUser.bio) score += 15;
    return Math.min(100, score);
  };

  const profilePct = calculateProfileCompletion();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner / Student Greeting */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-md shadow-indigo-100 shrink-0">
              {currentUser.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{currentUser.fullName}</h1>
                {currentUser.isEmailVerified ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified Student
                  </span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Email Unverified
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {currentUser.qualification || 'Aspiring Software Engineer'} • {currentUser.email}
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs font-semibold">
                <span className="text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
                  {currentUser.subscriptionPlanId ? 'Gold Plan Active' : 'Free Starter Plan'}
                </span>
                <span className="text-slate-500">
                  AI Credits: <strong>{currentUser.aiCreditsRemaining} remaining</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-64 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-slate-700">Profile Strength</span>
              <span className="font-extrabold text-indigo-600">{profilePct}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-2">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${profilePct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500">
              {profilePct === 100
                ? 'Your student profile is complete for recruiters!'
                : 'Add bio, verify email and skills to reach 100%'}
            </p>
          </div>
        </div>

        {/* Quick Nav Tabs */}
        <div className="flex flex-wrap gap-2 pt-4">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'applications', label: `Applications (${applications.length})`, icon: Briefcase },
            { id: 'certificates', label: `Certificates (${certificates.length})`, icon: Award },
            { id: 'saved', label: `Saved Jobs (${savedJobs.length})`, icon: Bookmark },
            { id: 'referrals', label: '20% Referral Code', icon: Share2 },
            { id: 'profile', label: 'Edit Profile', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isCurrent
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 block mb-1">Applied Roles</span>
              <span className="text-3xl font-black text-slate-900">{applications.length}</span>
              <p className="text-[11px] text-slate-400 mt-1">Applications dispatched</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 block mb-1">Bookmarks</span>
              <span className="text-3xl font-black text-slate-900">{savedJobs.length}</span>
              <p className="text-[11px] text-slate-400 mt-1">Saved for later</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 block mb-1">Certifications</span>
              <span className="text-3xl font-black text-amber-600">{certificates.length}</span>
              <p className="text-[11px] text-slate-400 mt-1">90%+ Verified Credentials</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 block mb-1">Friends Referred</span>
              <span className="text-3xl font-black text-indigo-600">{referralStats?.totalInvited || 0}</span>
              <p className="text-[11px] text-slate-400 mt-1">20% discount unlocked</p>
            </div>
          </div>

          {/* Quick Action Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Optimize Resume with AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Run ATS scoring, detect missing target keywords, and rewrite weak bullet points.
                </p>
              </div>
              <button
                onClick={() => onNavigate('resume_ai')}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
              >
                Open ATS Optimizer
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">50-Question Master Assessment</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Test your full-stack engineering proficiency and earn your certified credential.
                </p>
              </div>
              <button
                onClick={() => onNavigate('quizzes')}
                className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
              >
                Launch Assessment
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Browse Vacancies</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Verified campus placement drives and junior software developer roles.
                </p>
              </div>
              <button
                onClick={() => onNavigate('jobs')}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
              >
                View Live Jobs
              </button>
            </div>
          </div>

          {/* Recent Applications Pipeline Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900">Recent Applications Pipeline</h3>
              <button
                onClick={() => setActiveTab('applications')}
                className="text-xs text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>

            {applications.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                You have not submitted any applications yet. Explore our verified vacancies.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {applications.slice(0, 3).map((app) => (
                  <div key={app.id} className="py-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{app.jobTitle}</h4>
                      <p className="text-[11px] text-slate-500">{app.company} • Applied {new Date(app.appliedDate).toLocaleDateString()}</p>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. APPLICATIONS TRACKER TAB */}
      {activeTab === 'applications' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 mb-4">Application Status Tracker</h2>
          {applications.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              No applications submitted yet.
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{app.jobTitle}</h3>
                      <p className="text-xs text-slate-500">{app.company} • Applied on {new Date(app.appliedDate).toLocaleDateString()}</p>
                    </div>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full self-start sm:self-center ${
                        app.status === 'Selected'
                          ? 'bg-emerald-100 text-emerald-800'
                          : app.status === 'Interview'
                          ? 'bg-purple-100 text-purple-800'
                          : app.status === 'Shortlisted'
                          ? 'bg-blue-100 text-blue-800'
                          : app.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-200 text-slate-800'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>

                  {/* Status Steps Visualizer */}
                  <div className="grid grid-cols-4 gap-2 pt-2 text-[11px] font-semibold text-center">
                    {['Applied', 'Shortlisted', 'Interview', 'Selected'].map((step, idx) => {
                      const stages = ['Applied', 'Shortlisted', 'Interview', 'Selected'];
                      const currentIdx = stages.indexOf(app.status);
                      const isPassed = currentIdx >= idx;

                      return (
                        <div
                          key={step}
                          className={`p-2 rounded-lg border ${
                            isPassed
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-800 font-bold'
                              : 'bg-white border-slate-200 text-slate-400'
                          }`}
                        >
                          {step}
                        </div>
                      );
                    })}
                  </div>

                  {app.statusHistory && app.statusHistory.length > 0 && (
                    <div className="pt-2 text-[11px] text-slate-500 space-y-1">
                      <strong className="block text-slate-700">Timeline Notes:</strong>
                      {app.statusHistory.map((hist, i) => (
                        <p key={i}>
                          • {hist.status}: {hist.note} ({new Date(hist.changedAt).toLocaleDateString()})
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. CERTIFICATES GALLERY TAB */}
      {activeTab === 'certificates' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 mb-4">Earned Distinction Certificates (90%+)</h2>
          {certificates.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              <Award className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p>No certificates earned yet.</p>
              <button
                onClick={() => onNavigate('quizzes')}
                className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700"
              >
                Take the 90% Certification Assessment
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50/50 to-white shadow-xs space-y-4 relative"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                      <Award className="w-5 h-5 text-amber-500" />
                      <span>Distinction: {cert.percentage}%</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 font-bold">
                      {cert.certificateNumber}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900">{cert.courseOrQuizTitle}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Awarded to {cert.studentName} on {new Date(cert.issueDate).toLocaleDateString()}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 cursor-pointer"
                    >
                      View & Print
                    </button>
                    <a
                      href={`/certificate/verify/${cert.certificateNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 flex items-center gap-1"
                    >
                      <span>Public Verify URL</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. SAVED JOBS TAB */}
      {activeTab === 'saved' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 mb-4">Bookmarked Roles</h2>
          {savedJobs.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">You haven't bookmarked any jobs yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {savedJobs.map((job) => (
                <div key={job.id} className="py-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{job.title}</h4>
                    <p className="text-xs text-slate-500">{job.company} • {job.location} ({job.workplaceType})</p>
                  </div>
                  <button
                    onClick={() => onNavigate('jobs')}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700"
                  >
                    View & Apply
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. REFERRALS TAB */}
      {activeTab === 'referrals' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Share2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Student Referral Program</h2>
              <p className="text-xs text-slate-500">Share your referral link with classmates. They receive 20% off all plans.</p>
            </div>
          </div>

          <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl space-y-3 mb-6">
            <span className="text-xs font-bold text-indigo-950 block">Your Unique Referral Code</span>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white font-mono text-base font-black px-4 py-2.5 rounded-xl border border-indigo-200 text-indigo-900">
                {currentUser.referralCode || 'SKILLORA20'}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(currentUser.referralCode || 'SKILLORA20');
                  setCopiedCode(true);
                  setTimeout(() => setCopiedCode(false), 2000);
                }}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span>Friends Invited:</span>
              <strong className="text-slate-900">{referralStats?.totalInvited || 0} students</strong>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span>Friend Discount:</span>
              <strong className="text-emerald-700 font-bold">20% Instant Discount on Platinum/Gold/Diamond</strong>
            </div>
          </div>
        </div>
      )}

      {/* 6. PROFILE EDIT TAB */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs max-w-2xl">
          <h2 className="text-base font-bold text-slate-900 mb-4">Edit Profile Credentials</h2>
          {profileSaveSuccess && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Profile updated successfully!</span>
            </div>
          )}
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
              <input
                type="text"
                value={editMobile}
                onChange={(e) => setEditMobile(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Degree / College / Qualification</label>
              <input
                type="text"
                value={editQualification}
                onChange={(e) => setEditQualification(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Bio / Headline</label>
              <textarea
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
            >
              {savingProfile ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Certificate Modal viewer */}
      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </div>
  );
};
