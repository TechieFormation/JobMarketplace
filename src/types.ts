export type UserRole = 'student' | 'admin' | 'super_admin' | 'content_admin' | 'job_admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile?: string;
  role: UserRole;
  isEmailVerified: boolean;
  education?: string;
  qualification?: string;
  graduationYear?: string;
  skills: string[];
  experienceLevel?: 'Fresher' | '1-2 Years' | '3-5 Years' | '5+ Years';
  location?: string;
  preferredJobRole?: string;
  preferredTechnologies?: string[];
  avatarUrl?: string;
  bio?: string;
  referralCode: string;
  referredBy?: string;
  subscriptionPlanId?: string;
  subscriptionExpiresAt?: string;
  aiCreditsRemaining: number;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'suspended' | 'pending';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  workplaceType: 'Remote' | 'On-site' | 'Hybrid';
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experienceLevel: 'Fresher' | 'Entry Level' | 'Mid Level' | 'Senior Level';
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  skillsRequired: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  source: 'Skillora Direct' | 'Company Partner' | 'Admin Verified' | 'Authorized Feed';
  sourceUrl?: string;
  externalJobId?: string;
  applicationMethod: 'internal' | 'external';
  externalApplyUrl?: string;
  postedDate: string;
  expiryDate?: string;
  status: 'published' | 'draft' | 'under_review' | 'closed';
  applicantCount: number;
  viewsCount: number;
  stipend?: number | string;
  duration?: string;
  ppoOffered?: boolean;
  trainingIncluded?: boolean | string;
}

export type ApplicationStatus =
  | 'Applied'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview'
  | 'Selected'
  | 'Rejected'
  | 'Withdrawn';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  userId: string;
  userFullName: string;
  userEmail: string;
  resumeId?: string;
  resumeName?: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes?: string;
  interviewDate?: string;
  followUpDate?: string;
  statusHistory: {
    status: ApplicationStatus;
    changedAt: string;
    note?: string;
  }[];
}

export interface JobReference {
  id: string;
  company: string;
  jobRole: string;
  jobTitle?: string;
  referrerName?: string;
  referrerRole?: string;
  referrerEmail?: string;
  referrerPhone?: string;
  skillsRequired?: string[];
  referenceSource?: string;
  hiringTeam: string;
  recruitmentContact?: string;
  applicationUrl: string;
  location: string;
  source: string;
  referenceType: 'Direct Referral' | 'Partner Network' | 'Campus Drive' | 'Alumni Referral';
  notes: string;
  verificationStatus: 'Verified' | 'Pending Verification';
  dateAdded: string;
}

export interface Lesson {
  id: string;
  title: string;
  slug: string;
  order: number;
  durationMinutes: number;
  content: string;
  concepts: string[];
  codeExample?: {
    language: string;
    code: string;
    output?: string;
  };
  bestPractices: string[];
  commonMistakes: string[];
  interviewNotes: string[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface TutorialCourse {
  id: string;
  title: string;
  slug: string;
  technology: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Core CS';
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  difficulty?: string;
  icon: string;
  modules: Module[];
  estimatedHours: number;
  published: boolean;
}

export type QuestionDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Easy' | 'Medium' | 'Hard';

export interface InterviewQuestion {
  id: string;
  technology: string;
  category: string;
  question: string;
  difficulty: QuestionDifficulty;
  questionType: 'technical' | 'scenario' | 'hr' | 'behavioral' | 'coding';
  answer: string;
  explanation: string;
  codeSnippet?: string;
  interviewTips?: string;
  tips?: string;
  relatedTopic?: string;
  frequency: 'High' | 'Medium' | 'Frequent' | 'Frequently Asked' | string;
}

export type Tutorial = TutorialCourse;
export type PracticeExercise = Exercise;

export interface Exercise {
  id: string;
  technology: string;
  topic: string;
  title: string;
  difficulty: QuestionDifficulty;
  problemStatement: string;
  description?: string;
  initialCode?: string;
  codeSnippet?: string;
  expectedOutput?: string;
  options?: string[];
  correctOptionIndex?: number;
  type: 'mcq' | 'code';
  explanation: string;
  hint: string;
  testCases?: { input: string; output: string; explanation?: string }[];
  constraints?: string[];
  tags?: string[];
  acceptanceRate?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: QuestionDifficulty;
  topic: string;
}

export interface Quiz {
  id: string;
  title: string;
  technology: string;
  category: string;
  description: string;
  difficulty: QuestionDifficulty;
  timeLimitMinutes: number; // 0 for untimed
  passingPercentage: number;
  certificateEligiblePercentage: number; // default 90%
  questionCount: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  technology: string;
  userId: string;
  userFullName: string;
  startedAt: string;
  completedAt: string;
  totalQuestions: number;
  attempted: number;
  correctAnswers: number;
  incorrectAnswers: number;
  skipped: number;
  score: number;
  percentage: number;
  timeSpentSeconds: number;
  passed: boolean;
  certificateIssued: boolean;
  certificateId?: string;
  answers: {
    questionId: string;
    questionText: string;
    selectedOptionIndex: number;
    correctOptionIndex: number;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  studentId: string;
  studentName: string;
  courseOrQuizTitle: string;
  technology: string;
  score: number;
  percentage: number;
  issueDate: string;
  verificationUrl: string;
  status: 'valid' | 'revoked';
  organization: string;
  signatoryName: string;
  signatoryRole: string;
}

export interface ResumeRecord {
  id: string;
  userId: string;
  versionName: string;
  targetRole?: string;
  resumeContent: {
    personalInfo: {
      fullName: string;
      email: string;
      phone: string;
      location: string;
      linkedin?: string;
      github?: string;
      portfolio?: string;
    };
    summary: string;
    skills: {
      technical: string[];
      tools: string[];
      soft: string[];
    };
    experience: {
      id: string;
      company: string;
      role: string;
      location: string;
      startDate: string;
      endDate: string;
      current: boolean;
      bulletPoints: string[];
    }[];
    education: {
      id: string;
      institution: string;
      degree: string;
      fieldOfStudy: string;
      graduationYear: string;
      scoreOrGpa?: string;
    }[];
    projects: {
      id: string;
      title: string;
      techStack: string[];
      description: string;
      link?: string;
    }[];
    certifications?: string[];
  };
  overallScore?: number;
  atsScore?: number;
  latestAnalysisId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AtsCategoryScore {
  name: string;
  score: number;
  maxScore: number;
  status: 'excellent' | 'good' | 'needs_improvement';
  feedback: string;
}

export interface ResumeAnalysis {
  id: string;
  resumeId: string;
  userId: string;
  overallScore: number;
  atsScore: number;
  keywordMatchScore: number;
  targetJobTitle?: string;
  categoryScores: AtsCategoryScore[];
  identifiedSkills: string[];
  missingKeywords: string[];
  strengths: string[];
  actionableSuggestions: {
    category: 'Keywords' | 'Summary' | 'Experience' | 'Formatting' | 'Action Verbs';
    issue: string;
    recommendation: string;
    priority: 'high' | 'medium' | 'low';
  }[];
  executiveSummary: string;
  analyzedAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: 'Platinum' | 'Gold' | 'Diamond';
  price: number; // in INR e.g. 9, 99, 999
  billingCycle: 'monthly' | 'quarterly' | 'annual';
  badge: string;
  popular?: boolean;
  description: string;
  features: string[];
  limits: {
    aiResumeAnalyses: number; // e.g. 3, 20, 9999 (unlimited)
    aiResumeRewrites: number;
    quizAttemptsPerDay: number;
    certificationsAllowed: boolean;
    jobApplicationsPerMonth: number;
    priorityJobReferences: boolean;
    advancedInterviewQuestionBanks: boolean;
  };
  isActive: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // e.g. 20 (for 20%) or 50 (for 50 INR)
  minPurchaseAmount: number;
  maxDiscountAmount?: number;
  startDate: string;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  applicablePlans: string[]; // plan IDs or 'all'
  isActive: boolean;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  userId: string;
  userEmail: string;
  planId: string;
  planName: string;
  amount: number;
  originalAmount: number;
  discountAmount: number;
  couponCode?: string;
  referralCodeUsed?: string;
  currency: string;
  paymentMethod: 'Credit/Debit Card' | 'UPI' | 'Net Banking' | 'Digital Wallet';
  gateway?: 'razorpay' | 'cashfree' | 'instamojo' | 'upi';
  billingCycle?: 'monthly' | 'annual';
  status: 'completed' | 'failed' | 'pending' | 'refunded';
  transactionReference: string;
  invoiceNumber: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  color?: string;
  itemCount?: {
    jobs?: number;
    tutorials?: number;
    questions?: number;
    quizzes?: number;
  };
  isActive: boolean;
}

export interface StaticPage {
  id: string;
  slug: string; // 'about' | 'contact' | 'privacy' | 'terms' | 'faq'
  title: string;
  summary: string;
  content: string;
  metaDescription?: string;
  lastUpdated: string;
  isPublished: boolean;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  category: 'General Support' | 'Corporate Hiring' | 'Technical Bug' | 'Course Feedback' | 'Billing & Refund';
  message: string;
  createdAt: string;
  status: 'new' | 'in_review' | 'resolved';
  adminReply?: string;
}

export interface ReferralRequest {
  id: string;
  userId: string;
  userFullName: string;
  userEmail: string;
  referenceId: string;
  company: string;
  jobRole: string;
  resumeUrl?: string;
  professionalProfileUrl?: string;
  portfolioUrl?: string;
  linkedinUrl?: string; // backwards compatibility
  notes: string;
  status: 'Pending Review' | 'Referral Submitted' | 'Interview Scheduled' | 'Declined';
  submittedAt: string;
  adminNotes?: string;
}

export interface CompetitionRound {
  roundNumber: number;
  name: string;
  type: string;
  description: string;
  timeline: string;
}

export interface Competition {
  id: string;
  title: string;
  subtitle: string;
  category: 'Hackathon' | 'Coding Sprint' | 'Case Challenge' | 'Innovation Contest' | 'Hiring Challenge' | 'Coding Challenge' | string;
  organizer: string;
  organizerLogo?: string;
  logoUrl?: string;
  bannerGradient?: string;
  prizePool?: string;
  prizes?: string;
  stipendOrPPO?: string;
  ppoOffered?: boolean;
  registrationDeadline?: string;
  deadline?: string;
  startDate?: string;
  endDate?: string;
  teamSize: string;
  eligibility: string;
  registeredCount: number;
  mode: 'Online' | 'Hybrid' | 'Onsite' | string;
  location?: string;
  description: string;
  rounds?: CompetitionRound[];
  timeline?: { stage: string; date: string; description: string }[];
  perks?: string[];
  skills?: string[];
  tags?: string[];
  isLive?: boolean;
  featured?: boolean;
}

export interface CompetitionRegistration {
  id: string;
  competitionId: string;
  competitionTitle?: string;
  userId: string;
  userFullName: string;
  userEmail?: string;
  teamName: string;
  teamMembers: string[] | { name: string; email: string; college?: string }[];
  projectPitch?: string;
  projectTitle?: string;
  projectRepoUrl?: string;
  registeredAt: string;
  status: 'Registered' | 'Shortlisted' | 'Finalist' | 'Winner';
  competition?: Competition;
}

export interface PaymentGatewayConfig {
  id: 'razorpay' | 'cashfree' | 'instamojo' | 'upi';
  name: string;
  isEnabled: boolean;
  isTestMode: boolean;
  apiKey?: string;
  description: string;
  badge?: string;
  supportedMethods: string[];
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminEmail: string;
  action: string;
  module: string;
  targetId?: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}

export interface SystemSettings {
  siteName: string;
  supportEmail: string;
  contactNumber: string;
  passingPercentage: number;
  certificateEligibilityPercentage: number;
  referralDiscountPercentage: number;
  defaultCurrency: string;
  aiProvider: string;
  aiModel: string;
  maintenanceMode: boolean;
  paymentGateways: PaymentGatewayConfig[];
  annualPlanDiscountPercent: number;
}

