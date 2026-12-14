import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPin,
  Building2,
  Briefcase,
  DollarSign,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Filter,
  CheckCircle2,
  Share2,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Send,
  X,
  FileText,
  Award,
} from 'lucide-react';
import { Job, User } from '../types';
import { apiRequest } from '../lib/api';

interface JobsSectionProps {
  currentUser: User | null;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onNavigateToDashboard?: () => void;
  onNavigate?: (view: string) => void;
}

export const JobsSection: React.FC<JobsSectionProps> = ({
  currentUser,
  onOpenAuth,
  onNavigateToDashboard,
}) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [userApplications, setUserApplications] = useState<any[]>([]);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [workplaceFilter, setWorkplaceFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Application Modal State
  const [isApplying, setIsApplying] = useState(false);
  const [applyNotes, setApplyNotes] = useState('');
  const [submittingApp, setSubmittingApp] = useState(false);
  const [applySuccess, setApplySuccess] = useState<string | null>(null);

  const fetchJobs = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (locationFilter !== 'all') params.append('location', locationFilter);
    if (workplaceFilter !== 'all') params.append('workplaceType', workplaceFilter);
    if (experienceFilter !== 'all') params.append('experience', experienceFilter);
    if (typeFilter !== 'all') params.append('employmentType', typeFilter);

    const res = await apiRequest(`/api/jobs?${params.toString()}`);
    if (res.success && Array.isArray(res.jobs)) {
      setJobs(res.jobs);
    }
    setLoading(false);
  };

  const fetchUserData = async () => {
    if (!currentUser) return;
    const [savedRes, appsRes] = await Promise.all([
      apiRequest('/api/jobs-user/saved'),
      apiRequest('/api/jobs-user/applications'),
    ]);

    if (savedRes.success && Array.isArray(savedRes.jobs)) {
      setSavedJobIds(savedRes.jobs.map((j: Job) => j.id));
    }
    if (appsRes.success && Array.isArray(appsRes.applications)) {
      setUserApplications(appsRes.applications);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [locationFilter, workplaceFilter, experienceFilter, typeFilter]);

  useEffect(() => {
    fetchUserData();
  }, [currentUser]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleToggleSave = async (jobId: string) => {
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }

    const res = await apiRequest('/api/jobs/save-toggle', {
      method: 'POST',
      body: JSON.stringify({ jobId }),
    });

    if (res.success) {
      if (res.saved) {
        setSavedJobIds((prev) => [...prev, jobId]);
      } else {
        setSavedJobIds((prev) => prev.filter((id) => id !== jobId));
      }
    }
  };

  const handleApplyClick = (job: Job) => {
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }
    setSelectedJob(job);
    setIsApplying(true);
    setApplySuccess(null);
  };

  const handleConfirmApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    setSubmittingApp(true);
    const res = await apiRequest('/api/jobs/apply', {
      method: 'POST',
      body: JSON.stringify({
        jobId: selectedJob.id,
        notes: applyNotes,
      }),
    });

    setSubmittingApp(false);
    if (res.success) {
      setApplySuccess(`Application successfully submitted for ${selectedJob.title} at ${selectedJob.company}!`);
      fetchUserData();
      setTimeout(() => {
        setIsApplying(false);
        setApplySuccess(null);
        setApplyNotes('');
      }, 2000);
    }
  };

  const hasApplied = (jobId: string) => {
    return userApplications.some((a) => a.jobId === jobId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header & Search Bar */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-xs uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Employer & Campus Vacancies</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Student & Fresher Job Portal
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Authentic software opportunities, verified tech startups, and campus placement drives. Zero fake listings.
            </p>
          </div>

          {currentUser && (
            <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-2.5 rounded-xl text-xs">
              <Briefcase className="w-4 h-4 text-indigo-600" />
              <span className="text-slate-700">
                You have applied to <strong>{userApplications.length}</strong> active roles
              </span>
              {onNavigateToDashboard && (
                <button
                  onClick={onNavigateToDashboard}
                  className="text-indigo-600 hover:text-indigo-800 font-bold ml-1 underline cursor-pointer"
                >
                  Track Status
                </button>
              )}
            </div>
          )}
        </div>

        {/* Global Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white p-2 rounded-2xl border border-slate-200 shadow-md flex flex-col sm:flex-row items-center gap-2"
        >
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by job title, skill (e.g. React, PHP, SQL), or company..."
              className="w-full pl-11 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-sm cursor-pointer transition-colors flex items-center justify-center gap-2"
          >
            <span>Search Jobs</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Segment Buttons */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 mr-1">Quick Filter:</span>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('all');
              setWorkplaceFilter('all');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              typeFilter === 'all' && workplaceFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Openings
          </button>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('Internship');
              setWorkplaceFilter('all');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
              typeFilter === 'Internship'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Internships & Training</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('Full-time');
              setWorkplaceFilter('all');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              typeFilter === 'Full-time'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Corporate Full-Time
          </button>
          <button
            type="button"
            onClick={() => {
              setWorkplaceFilter('Remote');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              workplaceFilter === 'Remote'
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/60'
            }`}
          >
            Remote Opportunities
          </button>
        </div>

        {/* Quick Filter Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3">
          <select
            value={workplaceFilter}
            onChange={(e) => setWorkplaceFilter(e.target.value)}
            className="px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500 shadow-2xs"
          >
            <option value="all">Workplace: All Types</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>

          <select
            value={experienceFilter}
            onChange={(e) => setExperienceFilter(e.target.value)}
            className="px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500 shadow-2xs"
          >
            <option value="all">Experience: Any Level</option>
            <option value="Fresher">Fresher Friendly</option>
            <option value="Entry Level">Entry Level (0-2 Yrs)</option>
            <option value="Mid Level">Mid Level (2-4 Yrs)</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500 shadow-2xs"
          >
            <option value="all">Employment: All</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Paid Internship</option>
            <option value="Part-time">Part-time</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500 shadow-2xs"
          >
            <option value="all">Location: All Cities</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Pune">Pune</option>
            <option value="Remote">Remote / Anywhere</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Jobs List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12">
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm font-semibold text-slate-600">Loading verified job openings...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No matching jobs found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
                Try loosening your search terms or resetting workplace filters to view all available vacancies.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setLocationFilter('all');
                  setWorkplaceFilter('all');
                  setExperienceFilter('all');
                  setTypeFilter('all');
                  fetchJobs();
                }}
                className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-indigo-700"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => {
                const isSaved = savedJobIds.includes(job.id);
                const applied = hasApplied(job.id);

                return (
                  <div
                    key={job.id}
                    id={`job-card-${job.id}`}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group relative"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-start gap-3">
                          <img
                            src={job.companyLogo || 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=128&auto=format&fit=crop&q=80'}
                            alt={job.company}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0 shadow-2xs"
                          />
                          <div>
                            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                              {job.title}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-0.5">
                              <Building2 className="w-3.5 h-3.5 text-slate-400" />
                              <span className="font-semibold">{job.company}</span>
                              <span className="text-slate-300">•</span>
                              <span className="text-slate-500">{job.source}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleSave(job.id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer shrink-0"
                          title={isSaved ? 'Remove Bookmark' : 'Save Job'}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-5 h-5 text-indigo-600 fill-indigo-100" />
                          ) : (
                            <Bookmark className="w-5 h-5" />
                          )}
                        </button>
                      </div>

                      {/* Chips / Metadata */}
                      <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                        <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md font-semibold border border-blue-100">
                          {job.workplaceType}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md font-semibold border border-emerald-100">
                          {job.employmentType}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-800 px-2.5 py-1 rounded-md font-semibold border border-purple-100">
                          {job.experienceLevel}
                        </span>
                        {job.ppoOffered && (
                          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded-md font-bold border border-amber-200 text-[10px] uppercase tracking-wider">
                            <Award className="w-3 h-3 text-amber-600" />
                            PPO Opportunity
                          </span>
                        )}
                        {job.trainingIncluded && (
                          <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 px-2 py-0.5 rounded-md font-semibold border border-teal-200 text-[10px]">
                            <Sparkles className="w-3 h-3 text-teal-600" />
                            Training Included
                          </span>
                        )}
                      </div>

                      {/* Stipend or Salary */}
                      {job.stipend ? (
                        <div className="text-xs font-bold text-indigo-700 flex items-center gap-1 mb-3 bg-indigo-50/70 border border-indigo-100 px-2.5 py-1 rounded-lg w-fit">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                          <span>Stipend: ₹{Number(job.stipend) ? Number(job.stipend).toLocaleString() : String(job.stipend)} / month</span>
                          {job.duration && <span className="text-slate-500 font-normal">({job.duration})</span>}
                        </div>
                      ) : job.salaryMin ? (
                        <div className="text-xs font-semibold text-slate-900 flex items-center gap-1 mb-3">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                          <span>
                            ₹{job.salaryMin.toLocaleString()} - ₹{job.salaryMax?.toLocaleString()} /{' '}
                            {job.salaryCurrency === 'INR' ? 'Year' : job.salaryCurrency}
                          </span>
                        </div>
                      ) : null}

                      {/* Description snippet */}
                      <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                        {job.description}
                      </p>

                      {/* Skills Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {job.skillsRequired.slice(0, 4).map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] bg-slate-50 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200 font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.skillsRequired.length > 4 && (
                          <span className="text-[11px] text-slate-400 self-center">
                            +{job.skillsRequired.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="text-xs font-bold text-slate-700 hover:text-indigo-600 cursor-pointer flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      {applied ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Applied
                        </span>
                      ) : (
                        <button
                          onClick={() => handleApplyClick(job)}
                          className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
                        >
                          Apply Now
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* JOB DETAILS MODAL */}
      {selectedJob && !isApplying && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] sm:max-h-[88vh] flex flex-col animate-in slide-in-from-bottom-4 duration-200">
            {/* Mobile drag handle */}
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-2 sm:hidden shrink-0" />

            <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <img
                  src={selectedJob.companyLogo || 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=128&auto=format&fit=crop&q=80'}
                  alt={selectedJob.company}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">{selectedJob.title}</h3>
                  <p className="text-xs text-slate-600 truncate">{selectedJob.company} • {selectedJob.location}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 cursor-pointer shrink-0"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 text-slate-700 text-xs leading-relaxed overscroll-contain">
              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg font-bold border border-indigo-100">
                  {selectedJob.workplaceType}
                </span>
                <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg font-bold border border-emerald-100">
                  {selectedJob.employmentType}
                </span>
                <span className="bg-purple-50 text-purple-800 px-2.5 py-1 rounded-lg font-bold border border-purple-100">
                  {selectedJob.experienceLevel}
                </span>
                <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-semibold">
                  Source: {selectedJob.source}
                </span>
              </div>

              {/* Internship Stipend / Compensation Card */}
              {selectedJob.stipend ? (
                <div className="p-3.5 sm:p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-indigo-700">Monthly Internship Stipend</div>
                    <div className="text-base sm:text-lg font-black text-indigo-950">₹{Number(selectedJob.stipend) ? Number(selectedJob.stipend).toLocaleString() : String(selectedJob.stipend)} / month</div>
                  </div>
                  {selectedJob.duration && (
                    <div className="text-right">
                      <div className="text-[10px] sm:text-[11px] font-semibold text-slate-500">Duration</div>
                      <div className="text-xs font-bold text-slate-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200">{selectedJob.duration}</div>
                    </div>
                  )}
                </div>
              ) : selectedJob.salaryMin ? (
                <div className="p-3.5 sm:p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-700">Annual CTC Package</div>
                    <div className="text-base sm:text-lg font-black text-emerald-950">
                      ₹{selectedJob.salaryMin.toLocaleString()} - ₹{selectedJob.salaryMax?.toLocaleString()} / {selectedJob.salaryCurrency}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* PPO and Training Callouts */}
              {selectedJob.ppoOffered && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2.5 text-xs font-bold text-amber-900">
                  <Award className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Pre-Placement Offer (PPO) Opportunity: Top performers convert to full-time engineering roles.</span>
                </div>
              )}

              {selectedJob.trainingIncluded && (
                <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl flex items-center gap-2.5 text-xs font-bold text-teal-900">
                  <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Comprehensive Mentorship & Training program included during initial cohort.</span>
                </div>
              )}

              {/* Overview */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                  Role Overview
                </h4>
                <p className="text-slate-600 leading-relaxed">{selectedJob.description}</p>
              </div>

              {/* Responsibilities */}
              {selectedJob.responsibilities?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5 text-slate-600">
                    {selectedJob.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requirements */}
              {selectedJob.requirements?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Requirements & Qualifications
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5 text-slate-600">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Benefits */}
              {selectedJob.benefits?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Perks & Compensation
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5 text-slate-600">
                    {selectedJob.benefits.map((ben, i) => (
                      <li key={i}>{ben}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="p-3.5 sm:p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
              <span className="text-[11px] text-slate-500 truncate hidden xs:inline">
                {selectedJob.applicantCount} candidates applied • Verified
              </span>
              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-3 sm:px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-white cursor-pointer"
                >
                  Close
                </button>
                {hasApplied(selectedJob.id) ? (
                  <span className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                    Already Applied
                  </span>
                ) : (
                  <button
                    onClick={() => setIsApplying(true)}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition-colors shadow-sm"
                  >
                    Proceed to Apply
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* APPLY CONFIRMATION MODAL */}
      {isApplying && selectedJob && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4">
          <div className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
            {/* Mobile drag handle */}
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-2 sm:hidden" />

            <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <Send className="w-4 h-4 text-indigo-600 shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  Submit Application for {selectedJob.title}
                </h3>
              </div>
              <button
                onClick={() => setIsApplying(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmApplication} className="p-5 sm:p-6 space-y-4">
              {applySuccess ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{applySuccess}</span>
                </div>
              ) : (
                <>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                    <p className="text-slate-500">Applying as:</p>
                    <p className="font-bold text-slate-900">{currentUser?.fullName} ({currentUser?.email})</p>
                    <p className="text-slate-600 text-[11px]">
                      Qualification: {currentUser?.qualification || 'Graduate'} • Experience: {currentUser?.experienceLevel}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Cover Note / Why are you a strong fit? (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={applyNotes}
                      onChange={(e) => setApplyNotes(e.target.value)}
                      placeholder="Briefly highlight your relevant projects, top skills, or availability..."
                      className="w-full p-3 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-[11px] text-blue-800 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      Your student profile credentials and skills will be transmitted directly to the hiring coordinator at {selectedJob.company}.
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsApplying(false)}
                      className="px-4 py-2.5 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingApp}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm disabled:opacity-60 flex items-center gap-1.5"
                    >
                      {submittingApp ? 'Submitting...' : 'Confirm & Submit'}
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
