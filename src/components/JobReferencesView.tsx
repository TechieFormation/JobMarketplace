import React, { useState, useEffect } from 'react';
import {
  Users,
  Building,
  Mail,
  Phone,
  ShieldCheck,
  Search,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Plus,
  Clock,
  AlertCircle,
  X,
  FileText,
  Send,
  Sparkles,
} from 'lucide-react';
import { JobReference, ReferralRequest, User } from '../types';
import { apiRequest } from '../lib/api';

interface JobReferencesViewProps {
  currentUser?: User | null;
  onOpenAuth?: (mode: 'login' | 'register') => void;
}

export const JobReferencesView: React.FC<JobReferencesViewProps> = ({
  currentUser,
  onOpenAuth,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'browse' | 'my_requests'>('browse');
  const [references, setReferences] = useState<JobReference[]>([]);
  const [myRequests, setMyRequests] = useState<ReferralRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Referral Request Modal State
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedReference, setSelectedReference] = useState<JobReference | null>(null);
  const [requestRole, setRequestRole] = useState('');
  const [requestResumeUrl, setRequestResumeUrl] = useState('');
  const [requestLinkedinUrl, setRequestLinkedinUrl] = useState('');
  const [requestNotes, setRequestNotes] = useState('');
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);

  useEffect(() => {
    fetchReferences();
    if (currentUser) {
      fetchMyRequests();
    }
  }, [currentUser]);

  const fetchReferences = async () => {
    setLoading(true);
    const res = await apiRequest('/api/job-references');
    if (res.success && Array.isArray(res.references)) {
      setReferences(res.references);
    }
    setLoading(false);
  };

  const fetchMyRequests = async () => {
    const res = await apiRequest('/api/job-references/my-requests');
    if (res.success && Array.isArray(res.requests)) {
      setMyRequests(res.requests);
    }
  };

  const handleOpenRequestModal = (ref?: JobReference) => {
    if (!currentUser) {
      if (onOpenAuth) onOpenAuth('login');
      return;
    }
    setSelectedReference(ref || null);
    setRequestRole(ref ? (ref.jobTitle || ref.jobRole || '') : (currentUser.preferredJobRole || ''));
    setRequestResumeUrl('');
    setRequestLinkedinUrl('');
    setRequestNotes('');
    setRequestSuccess(null);
    setRequestError(null);
    setShowRequestModal(true);
  };

  const handleSubmitReferralRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setSubmittingRequest(true);
    setRequestSuccess(null);
    setRequestError(null);

    const payload = {
      referenceId: selectedReference ? selectedReference.id : 'general',
      company: selectedReference ? selectedReference.company : 'Skillora Alumni Partner Pool',
      jobRole: requestRole,
      resumeUrl: requestResumeUrl,
      linkedinUrl: requestLinkedinUrl,
      notes: requestNotes,
    };

    const res = await apiRequest('/api/job-references/request', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    setSubmittingRequest(false);
    if (res.success) {
      setRequestSuccess('Referral request submitted successfully! An alumni partner will review your profile.');
      fetchMyRequests();
      setTimeout(() => {
        setShowRequestModal(false);
        setActiveSubTab('my_requests');
      }, 1500);
    } else {
      setRequestError(res.message || 'Failed to submit referral request.');
    }
  };

  const filtered = references.filter((r) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    const title = (r.jobTitle || r.jobRole || '').toLowerCase();
    const refName = (r.referrerName || r.hiringTeam || '').toLowerCase();
    const skills = (r.skillsRequired || []).map((s: string) => s.toLowerCase());

    return (
      r.company.toLowerCase().includes(term) ||
      title.includes(term) ||
      refName.includes(term) ||
      skills.some((s: string) => s.includes(term))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Verified Alumni & Direct Employer Connections</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Verified Student Job References & Alumni Referrals
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Connect with verified senior engineers, alumni, and recruitment partners offering internal referrals at premier software and corporate firms.
            </p>
          </div>
          <button
            onClick={() => handleOpenRequestModal()}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Request Custom Referral</span>
          </button>
        </div>

        {/* Tab Switcher & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
          <div className="flex items-center gap-2 border-b sm:border-b-0 border-slate-200 pb-2 sm:pb-0">
            <button
              onClick={() => setActiveSubTab('browse')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'browse'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Available Alumni Referrers ({references.length})</span>
            </button>
            <button
              onClick={() => {
                if (!currentUser && onOpenAuth) {
                  onOpenAuth('login');
                  return;
                }
                setActiveSubTab('my_requests');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative ${
                activeSubTab === 'my_requests'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>My Referral Applications</span>
              {myRequests.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 text-[10px] rounded-full bg-amber-400 text-slate-950 font-black">
                  {myRequests.length}
                </span>
              )}
            </button>
          </div>

          {activeSubTab === 'browse' && (
            <div className="w-full sm:max-w-xs relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by company, role, skills..."
                className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500 shadow-2xs"
              />
            </div>
          )}
        </div>
      </div>

      {/* 1. BROWSE AVAILABLE REFERRERS TAB */}
      {activeSubTab === 'browse' && (
        <>
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-xs font-bold text-slate-600">Loading verified references...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-800">No matching references found</h3>
              <p className="text-xs text-slate-500 mt-1">Try refining your search terms or submit a general referral request.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((ref) => (
                <div
                  key={ref.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{ref.verificationStatus || 'Verified Referrer'}</span>
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">{ref.referenceSource || ref.source || 'Alumni Network'}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{ref.jobTitle || ref.jobRole}</h3>
                    <p className="text-xs font-semibold text-indigo-600 mb-3">{ref.company}</p>

                    {/* Referrer Details */}
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">{ref.referrerName || ref.hiringTeam}</span>
                        <span className="text-[11px] text-slate-500">{ref.referrerRole || ref.referenceType || 'Senior Engineer'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{ref.referrerEmail || ref.recruitmentContact || 'alumni-referral@skillora.internal'}</span>
                      </div>
                      {ref.referrerPhone && (
                        <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{ref.referrerPhone}</span>
                        </div>
                      )}
                    </div>

                    {/* Notes */}
                    <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                      "{ref.notes}"
                    </p>

                    {/* Skills Required */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {(ref.skillsRequired || ['Software Engineering', 'Problem Solving']).map((sk: string, i: number) => (
                        <span
                          key={i}
                          className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenRequestModal(ref)}
                      className="py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold text-center cursor-pointer transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Referral</span>
                    </button>
                    <a
                      href={`mailto:${ref.referrerEmail || ref.recruitmentContact || 'alumni@skillora.internal'}?subject=Skillora Referral Request: ${ref.jobTitle || ref.jobRole}`}
                      className="py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold text-center cursor-pointer transition-colors flex items-center justify-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>Direct Email</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* 2. MY REFERRAL APPLICATIONS TAB */}
      {activeSubTab === 'my_requests' && (
        <div className="space-y-4">
          {myRequests.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900 mb-1">No Referral Requests Submitted Yet</h3>
              <p className="text-xs text-slate-500 mb-4 max-w-sm mx-auto">
                Select an alumni card from the directory or request a general placement referral.
              </p>
              <button
                onClick={() => handleOpenRequestModal()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
              >
                Submit Your First Referral Request
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {myRequests.map((req) => {
                const isPending = req.status === 'Pending Review';
                const isSubmitted = req.status === 'Referral Submitted';
                const isScheduled = req.status === 'Interview Scheduled';
                const isDeclined = req.status === 'Declined';

                const statusColor = isSubmitted
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : isScheduled
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : isDeclined
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200';

                return (
                  <div
                    key={req.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-900">{req.company}</span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs font-semibold text-indigo-600">{req.jobRole}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        "{req.notes || 'No custom notes provided.'}"
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          Submitted {new Date(req.submittedAt).toLocaleDateString()}
                        </span>
                        {req.resumeUrl && (
                          <a
                            href={req.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 hover:underline flex items-center gap-1"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Resume</span>
                          </a>
                        )}
                        {req.linkedinUrl && (
                          <a
                            href={req.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Professional Profile</span>
                          </a>
                        )}
                      </div>
                      {req.adminNotes && (
                        <div className="mt-2 p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-700">
                          <strong className="text-indigo-900 block text-[10px] uppercase tracking-wider mb-0.5">
                            Alumni / Referrer Desk Feedback:
                          </strong>
                          <span>{req.adminNotes}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColor}`}>
                        {req.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* REFERRAL REQUEST MODAL */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setShowRequestModal(false)}
              className="absolute right-5 top-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified Alumni Placement Network</span>
              </div>
              <h2 className="text-xl font-black text-slate-950">
                Request Employee Referral
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                {selectedReference
                  ? `Applying for referral at ${selectedReference.company} via ${selectedReference.referrerName || selectedReference.hiringTeam}`
                  : 'Submit a general referral request to our network of alumni and corporate hiring partners.'}
              </p>
            </div>

            {requestSuccess && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{requestSuccess}</span>
              </div>
            )}

            {requestError && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{requestError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitReferralRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Target Job Role <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={requestRole}
                  onChange={(e) => setRequestRole(e.target.value)}
                  placeholder="e.g. Associate Software Engineer (Frontend / Backend)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Resume Link (Google Drive / GitHub / Portfolio) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={requestResumeUrl}
                  onChange={(e) => setRequestResumeUrl(e.target.value)}
                  placeholder="https://drive.google.com/... or https://github.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Professional Profile / Portfolio URL
                </label>
                <input
                  type="url"
                  value={requestLinkedinUrl}
                  onChange={(e) => setRequestLinkedinUrl(e.target.value)}
                  placeholder="https://portfolio.dev or career profile link"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Elevator Pitch / Note to Alumni Referrer <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={requestNotes}
                  onChange={(e) => setRequestNotes(e.target.value)}
                  placeholder="Hi, I recently graduated with a degree in Computer Science and built a full-stack Next.js project. I scored 94% on the Skillora Assessment and would be grateful for a referral for the junior opening..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 bg-slate-50/50 leading-relaxed"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingRequest}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  {submittingRequest ? (
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
