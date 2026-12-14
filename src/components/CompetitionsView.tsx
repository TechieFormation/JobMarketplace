import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Calendar,
  Users,
  Award,
  Sparkles,
  Search,
  ExternalLink,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Building2,
  Code2,
  FileText,
  X,
  Target,
  Send,
} from 'lucide-react';
import { Competition, CompetitionRegistration, User } from '../types';
import { apiRequest } from '../lib/api';

interface CompetitionsViewProps {
  currentUser: User | null;
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

export const CompetitionsView: React.FC<CompetitionsViewProps> = ({
  currentUser,
  onOpenAuth,
}) => {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [myRegistrations, setMyRegistrations] = useState<CompetitionRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'my'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected for Details modal
  const [detailComp, setDetailComp] = useState<Competition | null>(null);

  // Registration Modal
  const [registerComp, setRegisterComp] = useState<Competition | null>(null);
  const [teamName, setTeamName] = useState('');
  const [teamMembersInput, setTeamMembersInput] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projectRepoUrl, setProjectRepoUrl] = useState('');
  const [submittingReg, setSubmittingReg] = useState(false);
  const [regSuccessMessage, setRegSuccessMessage] = useState<string | null>(null);
  const [regErrorMessage, setRegErrorMessage] = useState<string | null>(null);

  const fetchCompetitions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      if (searchQuery) params.append('search', searchQuery);

      const res = await apiRequest(`/api/competitions?${params.toString()}`);
      if (res.success && Array.isArray(res.competitions)) {
        setCompetitions(res.competitions);
      }
    } catch (err) {
      console.error('Failed to fetch competitions', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRegistrations = async () => {
    if (!currentUser) return;
    try {
      const res = await apiRequest('/api/competitions-user/my-registrations');
      if (res.success && Array.isArray(res.registrations)) {
        setMyRegistrations(res.registrations);
      }
    } catch (err) {
      console.error('Failed to fetch registrations', err);
    }
  };

  useEffect(() => {
    fetchCompetitions();
  }, [selectedCategory]);

  useEffect(() => {
    if (currentUser) {
      fetchMyRegistrations();
    } else {
      setMyRegistrations([]);
    }
  }, [currentUser]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCompetitions();
  };

  const handleOpenRegister = (comp: Competition) => {
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }
    setRegisterComp(comp);
    setTeamName(`${currentUser.fullName}'s Team`);
    setTeamMembersInput(currentUser.fullName);
    setProjectTitle('');
    setProjectRepoUrl('');
    setRegSuccessMessage(null);
    setRegErrorMessage(null);
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerComp || !currentUser) return;

    setSubmittingReg(true);
    setRegErrorMessage(null);
    setRegSuccessMessage(null);

    const members = teamMembersInput
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);

    try {
      const res = await apiRequest('/api/competitions/register', {
        method: 'POST',
        body: JSON.stringify({
          competitionId: registerComp.id,
          teamName: teamName || currentUser.fullName,
          teamMembers: members.length > 0 ? members : [currentUser.fullName],
          projectTitle: projectTitle || undefined,
          projectRepoUrl: projectRepoUrl || undefined,
        }),
      });

      if (res.success) {
        setRegSuccessMessage(res.message || 'Registration successful!');
        fetchMyRegistrations();
        fetchCompetitions();
        setTimeout(() => {
          setRegisterComp(null);
        }, 1800);
      } else {
        setRegErrorMessage(res.message || 'Failed to submit registration');
      }
    } catch (err: any) {
      setRegErrorMessage(err.message || 'Network error occurred during registration');
    } finally {
      setSubmittingReg(false);
    }
  };

  const isUserRegistered = (compId: string) => {
    return myRegistrations.some((r) => r.competitionId === compId);
  };

  const categories = [
    { id: 'all', label: 'All Challenges' },
    { id: 'Hackathon', label: 'Hackathons & Dev Sprints' },
    { id: 'Coding Challenge', label: 'Algorithm Sprints' },
    { id: 'Case Competition', label: 'Case & Product Challenges' },
    { id: 'Hiring Challenge', label: 'PPO & Direct Hiring' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold mb-4 border border-indigo-500/30">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Campus Innovation, Hiring Challenges & Hackathons</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Skillora Competitions Arena
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
            Compete in national-level student hackathons, algorithmic sprints, and engineering case challenges. Win cash prizes, certificates of merit, and direct Pre-Placement Offers (PPOs) with leading tech enterprises.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>₹18,50,000+ Total Prize Pool</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Direct PPO & Interview Fast-Tracks</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Verified Certificate of Participation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* View Switcher */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Explore Competitions ({competitions.length})
          </button>
          <button
            onClick={() => {
              if (!currentUser) {
                onOpenAuth('login');
                return;
              }
              setActiveTab('my');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'my'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>My Registered Challenges</span>
            {myRegistrations.length > 0 && (
              <span className="bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded-full text-[10px] font-black">
                {myRegistrations.length}
              </span>
            )}
          </button>
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-72">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search hackathons, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs font-medium focus:bg-white focus:border-indigo-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 cursor-pointer shrink-0"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Category Pills (if viewing all) */}
      {activeTab === 'all' && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Main List */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-semibold text-slate-600">Loading student competitions & hackathons...</p>
        </div>
      ) : activeTab === 'my' ? (
        /* My Registrations View */
        myRegistrations.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
            <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No registered competitions yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
              Explore national hackathons and challenges to showcase your projects and gain direct interview opportunities.
            </p>
            <button
              onClick={() => setActiveTab('all')}
              className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-indigo-700"
            >
              Browse Active Competitions
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {myRegistrations.map((reg) => {
              const comp = reg.competition;
              return (
                <div
                  key={reg.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-1">
                          Registration Confirmed
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{comp?.title || 'Competition'}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{comp?.organizer}</p>
                      </div>
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                        {comp?.prizes}
                      </span>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5 text-xs text-slate-700 mb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Team Name:</span>
                        <span className="font-semibold">{reg.teamName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Team Members:</span>
                        <span className="font-semibold">{reg.teamMembers.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Registered On:</span>
                        <span>{new Date(reg.registeredAt).toLocaleDateString()}</span>
                      </div>
                      {reg.projectTitle && (
                        <div className="flex justify-between">
                          <span className="text-slate-500">Project:</span>
                          <span className="font-medium text-slate-900">{reg.projectTitle}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs text-slate-500">
                      Deadline: <strong>{comp?.deadline}</strong>
                    </span>
                    {comp && (
                      <button
                        onClick={() => setDetailComp(comp)}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                      >
                        View Timeline & Guidelines →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* All Competitions Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((comp) => {
            const registered = isUserRegistered(comp.id);

            return (
              <div
                key={comp.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Category & Mode */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-indigo-50 text-indigo-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-100">
                      {comp.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {comp.deadline}
                    </span>
                  </div>

                  {/* Header: Logo & Title */}
                  <div className="flex items-start gap-3 mb-3">
                    <img
                      src={comp.logoUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=128&auto=format&fit=crop&q=80'}
                      alt={comp.organizer}
                      className="w-11 h-11 rounded-xl object-cover border border-slate-100 shrink-0 shadow-2xs"
                    />
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                        {comp.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">{comp.organizer}</p>
                    </div>
                  </div>

                  {/* Subtitle / Description */}
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                    {comp.subtitle}
                  </p>

                  {/* Prize Banner */}
                  <div className="bg-amber-50/70 border border-amber-200/60 rounded-xl p-2.5 mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span>{comp.prizes}</span>
                    </div>
                    {comp.ppoOffered && (
                      <span className="bg-emerald-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                        PPO Opportunity
                      </span>
                    )}
                  </div>

                  {/* Metadata Chips */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>{comp.teamSize}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>{comp.mode}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 text-slate-500 text-[11px]">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{comp.registeredCount.toLocaleString()} Students Enrolled</span>
                    </div>
                  </div>

                  {/* Tags */}
                  {comp.tags && comp.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {comp.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setDetailComp(comp)}
                    className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Details & Timeline
                  </button>

                  {registered ? (
                    <span className="px-3 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Registered
                    </span>
                  ) : (
                    <button
                      onClick={() => handleOpenRegister(comp)}
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-1"
                    >
                      <span>Register Free</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Competition Details Modal */}
      {detailComp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setDetailComp(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-4 mb-6">
              <img
                src={detailComp.logoUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=128&auto=format&fit=crop&q=80'}
                alt={detailComp.organizer}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shadow-xs shrink-0"
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-200">
                    {detailComp.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{detailComp.mode}</span>
                </div>
                <h2 className="text-xl font-black text-slate-950">{detailComp.title}</h2>
                <p className="text-xs text-slate-500 mt-0.5">Organized by {detailComp.organizer}</p>
              </div>
            </div>

            {/* Prize Callout */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-amber-800">Total Rewards & Prizes</div>
                <div className="text-xl font-black text-amber-950">{detailComp.prizes}</div>
              </div>
              {detailComp.ppoOffered && (
                <div className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-2xs">
                  Pre-Placement Offer (PPO) Guaranteed
                </div>
              )}
            </div>

            {/* Overview */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Challenge Overview
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">{detailComp.description}</p>
            </div>

            {/* Timeline Stages */}
            {detailComp.timeline && detailComp.timeline.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Rounds & Competition Timeline
                </h4>
                <div className="space-y-3">
                  {detailComp.timeline.map((stage, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{stage.stage}</span>
                          <span className="text-[11px] text-indigo-600 font-semibold bg-indigo-50 px-2 py-0.2 rounded-md">
                            {stage.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{stage.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Eligibility */}
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Who Can Apply?
              </h4>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700">
                <p><strong>Eligibility:</strong> {detailComp.eligibility}</p>
                <p className="mt-1"><strong>Team Format:</strong> {detailComp.teamSize}</p>
                <p className="mt-1"><strong>Registration Fee:</strong> Free (Skillora Sponsored)</p>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => setDetailComp(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              {isUserRegistered(detailComp.id) ? (
                <div className="px-5 py-2.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Team Registered</span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    const c = detailComp;
                    setDetailComp(null);
                    handleOpenRegister(c);
                  }}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs"
                >
                  Register Team Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {registerComp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setRegisterComp(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5">
              <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-200 uppercase tracking-wider">
                Challenge Registration
              </span>
              <h2 className="text-xl font-black text-slate-950 mt-1">{registerComp.title}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{registerComp.organizer} • {registerComp.teamSize}</p>
            </div>

            {regSuccessMessage ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                <h3 className="text-base font-bold text-slate-900">{regSuccessMessage}</h3>
                <p className="text-xs text-slate-500 mt-1">Your team is confirmed. Check the timeline for round deadlines.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitRegistration} className="space-y-4">
                {regErrorMessage && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
                    {regErrorMessage}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Team Name</label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. CodeForge Innovators"
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs focus:bg-white focus:border-indigo-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Team Members (Names or Emails, comma-separated)
                  </label>
                  <input
                    type="text"
                    required
                    value={teamMembersInput}
                    onChange={(e) => setTeamMembersInput(e.target.value)}
                    placeholder="e.g. Rahul Sharma, Ananya Verma"
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs focus:bg-white focus:border-indigo-500 outline-none"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Maximum team size for this competition: {registerComp.teamSize}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Proposed Project Title / Theme (Optional)
                  </label>
                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="e.g. Real-Time Distributed Banking Gateway"
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs focus:bg-white focus:border-indigo-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Project Repository / Showcase URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={projectRepoUrl}
                    onChange={(e) => setProjectRepoUrl(e.target.value)}
                    placeholder="https://github.com/your-team/project"
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs focus:bg-white focus:border-indigo-500 outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setRegisterComp(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingReg}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {submittingReg ? 'Submitting...' : 'Confirm Registration'}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
