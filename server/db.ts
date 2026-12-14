import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {
  User,
  Job,
  JobApplication,
  JobReference,
  TutorialCourse,
  InterviewQuestion,
  Exercise,
  Quiz,
  QuizAttempt,
  Certificate,
  ResumeRecord,
  ResumeAnalysis,
  SubscriptionPlan,
  Coupon,
  PaymentTransaction,
  AuditLog,
  SystemSettings,
  Category,
  StaticPage,
  ContactInquiry,
  ReferralRequest,
  Competition,
  CompetitionRegistration,
} from '../src/types';
import {
  defaultSettings,
  defaultPlans,
  defaultCoupons,
  defaultJobs,
  defaultJobReferences,
  defaultTutorials,
  defaultInterviewQuestions,
  defaultExercises,
  defaultQuizzes,
} from './seedData';
import {
  defaultCategories,
  defaultStaticPages,
  defaultReferralRequests,
  tallyTutorial,
  nextjsTutorial,
  pythonFastApiTutorial,
  accountingInterviewQuestions,
  tallyMasterQuiz,
  defaultPaymentGateways,
} from './extendedData';
import {
  defaultInternships,
  defaultFulltimeJobs,
  defaultCompetitions,
  defaultAlgorithmicExercises,
  defaultConceptExercises,
} from './placementData';

export interface EmailOtp {
  email: string;
  otp: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
}

export interface DatabaseSchema {
  users: User[];
  userPasswords: Record<string, string>; // userId -> passwordHash (SHA-256 + salt)
  emailOtps: Record<string, EmailOtp>; // email -> otp details
  tokens: Record<string, string>; // token -> userId
  jobs: Job[];
  jobApplications: JobApplication[];
  savedJobs: { userId: string; jobId: string; savedAt: string }[];
  jobReferences: JobReference[];
  tutorials: TutorialCourse[];
  interviewQuestions: InterviewQuestion[];
  exercises: Exercise[];
  quizzes: Quiz[];
  quizAttempts: QuizAttempt[];
  certificates: Certificate[];
  resumes: ResumeRecord[];
  resumeAnalyses: ResumeAnalysis[];
  plans: SubscriptionPlan[];
  coupons: Coupon[];
  payments: PaymentTransaction[];
  auditLogs: AuditLog[];
  settings: SystemSettings;
  categories: Category[];
  staticPages: StaticPage[];
  contactInquiries: ContactInquiry[];
  referralRequests: ReferralRequest[];
  competitions: Competition[];
  competitionRegistrations: CompetitionRegistration[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(`skillora_salt_${password}`).digest('hex');
}

class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadOrInitialize();
  }

  private loadOrInitialize(): DatabaseSchema {
    if (!fs.existsSync(DATA_DIR)) {
      try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      } catch (err) {
        console.error('Failed to create data directory', err);
      }
    }

    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        console.log('Loaded database from persistent disk storage.');

        // Schema auto-migration & enrichment
        let migrated = false;
        if (!parsed.categories || parsed.categories.length === 0) {
          parsed.categories = [...defaultCategories];
          migrated = true;
        }
        if (!parsed.staticPages || parsed.staticPages.length === 0) {
          parsed.staticPages = [...defaultStaticPages];
          migrated = true;
        }
        if (!parsed.contactInquiries) {
          parsed.contactInquiries = [];
          migrated = true;
        }
        if (!parsed.referralRequests || parsed.referralRequests.length === 0) {
          parsed.referralRequests = [...defaultReferralRequests];
          migrated = true;
        }
        if (!parsed.tutorials.some((t: any) => t.id === 'tut_tally_accounting')) {
          parsed.tutorials.push(tallyTutorial, nextjsTutorial, pythonFastApiTutorial);
          migrated = true;
        }
        if (!parsed.interviewQuestions.some((q: any) => q.id === 'q_acc_1')) {
          parsed.interviewQuestions.push(...accountingInterviewQuestions);
          migrated = true;
        }
        if (!parsed.quizzes.some((q: any) => q.id === 'quiz_tally_accounting_master')) {
          parsed.quizzes.push(tallyMasterQuiz);
          migrated = true;
        }
        if (!parsed.settings.paymentGateways || parsed.settings.paymentGateways.length === 0) {
          parsed.settings.paymentGateways = defaultPaymentGateways;
          migrated = true;
        }
        if (!parsed.settings.annualPlanDiscountPercent) {
          parsed.settings.annualPlanDiscountPercent = 25;
          migrated = true;
        }

        // Competitions migration
        if (!parsed.competitions || parsed.competitions.length === 0) {
          parsed.competitions = [...defaultCompetitions];
          migrated = true;
        }
        if (!parsed.competitionRegistrations) {
          parsed.competitionRegistrations = [];
          migrated = true;
        }

        // Internships and Fulltime jobs enrichment
        if (!parsed.jobs.some((j: any) => j.id === 'intern_1')) {
          parsed.jobs.push(...defaultInternships, ...defaultFulltimeJobs);
          migrated = true;
        }

        // Coding arena and concept exercises enrichment
        if (!parsed.exercises.some((e: any) => e.id === 'algo_1')) {
          parsed.exercises.push(...defaultAlgorithmicExercises, ...defaultConceptExercises);
          migrated = true;
        }

        if (migrated) {
          this.persist(parsed);
          console.log('Database migrated with expanded internships, corporate jobs, competitions, coding arena, and accounting tracks.');
        }

        return parsed;
      } catch (err) {
        console.error('Error reading database file, re-initializing from seeds', err);
      }
    }

    const initialData = this.createSeedDatabase();
    this.persist(initialData);
    return initialData;
  }

  private createSeedDatabase(): DatabaseSchema {
    const adminId = 'usr_admin_master';
    const studentId = 'usr_student_aarav';

    const adminUser: User = {
      id: adminId,
      fullName: 'Skillora System Administrator',
      email: 'admin@skillora.com',
      mobile: '+91 98765 00001',
      role: 'super_admin',
      isEmailVerified: true,
      education: 'Master of Technology in Information Systems',
      qualification: 'M.Tech / Executive MBA',
      graduationYear: '2020',
      skills: ['System Architecture', 'Database Optimization', 'Node.js', 'PHP', 'Security Audit'],
      experienceLevel: '5+ Years',
      location: 'Bengaluru, India',
      preferredJobRole: 'Engineering Leadership / Platform Administrator',
      referralCode: 'SKILLADMIN',
      aiCreditsRemaining: 9999,
      createdAt: new Date('2026-01-01T00:00:00Z').toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'active',
    };

    const studentUser: User = {
      id: studentId,
      fullName: 'Aarav Sharma',
      email: 'student@skillora.com',
      mobile: '+91 98765 43210',
      role: 'student',
      isEmailVerified: true,
      education: 'Bachelor of Technology in Computer Science & Engineering',
      qualification: 'B.Tech CSE',
      graduationYear: '2025',
      skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Node.js', 'SQL', 'Git'],
      experienceLevel: 'Fresher',
      location: 'Bengaluru, Karnataka',
      preferredJobRole: 'Frontend Developer / Junior Full Stack Engineer',
      preferredTechnologies: ['React', 'TypeScript', 'Node.js', 'MySQL'],
      referralCode: 'AARAV2026',
      subscriptionPlanId: 'plan_gold',
      subscriptionExpiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      aiCreditsRemaining: 18,
      createdAt: new Date('2026-09-01T10:00:00Z').toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'active',
    };

    const userPasswords: Record<string, string> = {
      [adminId]: hashPassword('AdminPassword123!'),
      [studentId]: hashPassword('Student123!'),
    };

    // Pre-seed sample certificate for Aarav
    const sampleCert: Certificate = {
      id: 'cert_sample_001',
      certificateNumber: 'SKILLORA-2026-CERT-8849',
      studentId: studentId,
      studentName: 'Aarav Sharma',
      courseOrQuizTitle: 'Frontend Developer Core Proficiency Test',
      technology: 'React & JavaScript',
      score: 10,
      percentage: 100,
      issueDate: '2026-09-10T14:30:00Z',
      verificationUrl: '/certificate/verify/SKILLORA-2026-CERT-8849',
      status: 'valid',
      organization: 'Skillora Technical Assessment Board',
      signatoryName: 'Dr. Radhika Sen',
      signatoryRole: 'Head of Academic & Career Certifications',
    };

    // Pre-seed sample applications
    const sampleApp: JobApplication = {
      id: 'app_001',
      jobId: 'job_1',
      jobTitle: 'Junior React / Frontend Developer',
      company: 'Innovatech Digital Labs',
      userId: studentId,
      userFullName: 'Aarav Sharma',
      userEmail: 'student@skillora.com',
      appliedDate: '2026-09-16T10:30:00Z',
      status: 'Under Review',
      notes: 'Applied with updated resume v2 highlighting React 19 and Tailwind project experience.',
      statusHistory: [
        { status: 'Applied', changedAt: '2026-09-16T10:30:00Z', note: 'Application submitted successfully' },
        { status: 'Under Review', changedAt: '2026-09-17T09:15:00Z', note: 'Resume screened by hiring manager' },
      ],
    };

    // Pre-seed sample resume for student
    const sampleResume: ResumeRecord = {
      id: 'res_001',
      userId: studentId,
      versionName: 'Frontend Engineer Resume - v2',
      targetRole: 'Junior Frontend Developer',
      resumeContent: {
        personalInfo: {
          fullName: 'Aarav Sharma',
          email: 'student@skillora.com',
          phone: '+91 98765 43210',
          location: 'Bengaluru, India',
          linkedin: 'https://careerprofile.me/in/aarav-sharma-tech',
          github: 'https://github.com/aaravsharma-dev',
          portfolio: 'https://aaravsharma.dev',
        },
        summary: 'Proactive Computer Science graduate with hands-on proficiency in React 19, TypeScript, and modern component architecture. Demonstrated experience delivering performant, responsive web applications through academic and personal software projects.',
        skills: {
          technical: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'SQL'],
          tools: ['Vite', 'Git', 'GitHub', 'Postman', 'VS Code', 'Chrome DevTools'],
          soft: ['Problem Solving', 'Agile Collaboration', 'Technical Communication', 'Rapid Learning'],
        },
        experience: [
          {
            id: 'exp_1',
            company: 'CodeCraft Solutions',
            role: 'Web Development Trainee',
            location: 'Bengaluru, India',
            startDate: 'Jan 2025',
            endDate: 'Jun 2025',
            current: false,
            bulletPoints: [
              'Built reusable React components adhering to accessible WAI-ARIA guidelines, reducing UI inconsistency across 4 client portals.',
              'Integrated backend REST APIs with Axios and handled client-side caching, cutting redundant network requests by 35%.',
              'Participated in code reviews and resolved responsive layout discrepancies across mobile and desktop breakpoints.',
            ],
          },
        ],
        education: [
          {
            id: 'edu_1',
            institution: 'National Institute of Technology',
            degree: 'Bachelor of Technology',
            fieldOfStudy: 'Computer Science and Engineering',
            graduationYear: '2025',
            scoreOrGpa: '8.7 / 10 CGPA',
          },
        ],
        projects: [
          {
            id: 'proj_1',
            title: 'Skillora Career Platform Prototype',
            techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
            description: 'Designed an interactive assessment portal with real-time quiz evaluation, certificate rendering, and job bookmarking.',
            link: 'https://github.com/aaravsharma-dev/skillora-prototype',
          },
          {
            id: 'proj_2',
            title: 'DevMetrics - GitHub Profile Analyzer',
            techStack: ['React', 'REST API', 'Chart.js'],
            description: 'Created a developer portfolio dashboard that fetches GitHub GraphQL analytics and plots commit frequencies.',
          },
        ],
        certifications: [
          'Skillora Certified Frontend Developer (Score: 100%)',
          'Meta Frontend Developer Professional Certificate',
        ],
      },
      overallScore: 88,
      atsScore: 92,
      createdAt: '2026-09-10T12:00:00Z',
      updatedAt: '2026-09-16T08:30:00Z',
    };

    return {
      users: [adminUser, studentUser],
      userPasswords,
      emailOtps: {},
      tokens: {
        'token_admin_dev': adminId,
        'token_student_dev': studentId,
      },
      jobs: [...defaultJobs, ...defaultInternships, ...defaultFulltimeJobs],
      jobApplications: [sampleApp],
      savedJobs: [{ userId: studentId, jobId: 'job_1', savedAt: '2026-09-15T12:00:00Z' }],
      jobReferences: defaultJobReferences,
      tutorials: defaultTutorials,
      interviewQuestions: defaultInterviewQuestions,
      exercises: [...defaultExercises, ...defaultAlgorithmicExercises, ...defaultConceptExercises],
      quizzes: defaultQuizzes,
      quizAttempts: [],
      certificates: [sampleCert],
      resumes: [sampleResume],
      resumeAnalyses: [],
      plans: defaultPlans,
      coupons: defaultCoupons,
      payments: [
        {
          id: 'pay_001',
          orderId: 'ORD_2026_9941',
          userId: studentId,
          userEmail: 'student@skillora.com',
          planId: 'plan_gold',
          planName: 'Gold',
          amount: 79,
          originalAmount: 99,
          discountAmount: 20,
          couponCode: 'STUDENT20',
          currency: 'INR',
          paymentMethod: 'UPI',
          status: 'completed',
          transactionReference: 'TXN_UPI_9941824792',
          invoiceNumber: 'INV-SKILLORA-2026-0042',
          createdAt: '2026-09-01T10:05:00Z',
        },
      ],
      auditLogs: [
        {
          id: 'log_001',
          adminId: adminId,
          adminEmail: 'admin@skillora.com',
          action: 'SYSTEM_BOOTSTRAP',
          module: 'CORE',
          details: 'Initialized Skillora core database schemas, seed jobs, courses, and subscription tiers.',
          timestamp: '2026-09-01T00:00:00Z',
        },
      ],
      settings: defaultSettings,
      categories: defaultCategories,
      staticPages: defaultStaticPages,
      contactInquiries: [],
      referralRequests: defaultReferralRequests,
      competitions: [...defaultCompetitions],
      competitionRegistrations: [],
    };
  }

  private persist(dataToPersist = this.data) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToPersist, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write database file', err);
    }
  }

  public getRaw(): DatabaseSchema {
    return this.data;
  }

  public save() {
    this.persist(this.data);
  }

  // User methods
  public findUserById(id: string): User | undefined {
    return this.data.users.find((u) => u.id === id);
  }

  public findUserByEmail(email: string): User | undefined {
    return this.data.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  public findUserByReferralCode(code: string): User | undefined {
    return this.data.users.find((u) => u.referralCode.toUpperCase() === code.toUpperCase());
  }

  public addUser(user: User, passwordHash: string): User {
    this.data.users.push(user);
    this.data.userPasswords[user.id] = passwordHash;
    this.save();
    return user;
  }

  public updateUser(id: string, updates: Partial<User>): User | undefined {
    const userIndex = this.data.users.findIndex((u) => u.id === id);
    if (userIndex === -1) return undefined;
    this.data.users[userIndex] = {
      ...this.data.users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.data.users[userIndex];
  }

  public verifyPassword(userId: string, plainTextPassword: string): boolean {
    const storedHash = this.data.userPasswords[userId];
    if (!storedHash) return false;
    return storedHash === hashPassword(plainTextPassword);
  }

  public setPassword(userId: string, newPlainTextPassword: string) {
    this.data.userPasswords[userId] = hashPassword(newPlainTextPassword);
    this.save();
  }

  public createSession(userId: string): string {
    const token = `sk_${crypto.randomBytes(24).toString('hex')}`;
    this.data.tokens[token] = userId;
    this.save();
    return token;
  }

  public getUserIdByToken(token: string): string | undefined {
    return this.data.tokens[token];
  }

  public deleteSession(token: string) {
    delete this.data.tokens[token];
    this.save();
  }

  // OTP methods
  public setOtp(email: string, otp: string): EmailOtp {
    const entry: EmailOtp = {
      email: email.toLowerCase(),
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
      attempts: 0,
      lastSentAt: Date.now(),
    };
    this.data.emailOtps[email.toLowerCase()] = entry;
    this.save();
    return entry;
  }

  public getOtp(email: string): EmailOtp | undefined {
    return this.data.emailOtps[email.toLowerCase()];
  }

  public verifyOtp(email: string, inputOtp: string): { success: boolean; message: string } {
    const record = this.data.emailOtps[email.toLowerCase()];
    if (!record) {
      return { success: false, message: 'No OTP requested for this email. Please request a new code.' };
    }
    if (Date.now() > record.expiresAt) {
      delete this.data.emailOtps[email.toLowerCase()];
      this.save();
      return { success: false, message: 'OTP has expired. Please request a new code.' };
    }
    if (record.attempts >= 5) {
      delete this.data.emailOtps[email.toLowerCase()];
      this.save();
      return { success: false, message: 'Maximum verification attempts exceeded. Please generate a new OTP.' };
    }

    record.attempts++;
    if (record.otp !== inputOtp.trim()) {
      this.save();
      return { success: false, message: 'Invalid OTP code entered. Please verify and try again.' };
    }

    delete this.data.emailOtps[email.toLowerCase()];
    this.save();
    return { success: true, message: 'OTP verified successfully.' };
  }

  // Competitions & Hackathons
  public getCompetitions(): Competition[] {
    if (!this.data.competitions) this.data.competitions = [];
    return this.data.competitions;
  }

  public getCompetitionById(id: string): Competition | undefined {
    return this.getCompetitions().find((c) => c.id === id);
  }

  public registerCompetition(reg: CompetitionRegistration): CompetitionRegistration {
    if (!this.data.competitionRegistrations) this.data.competitionRegistrations = [];
    this.data.competitionRegistrations.unshift(reg);
    // increment registeredCount on competition
    const comp = this.getCompetitionById(reg.competitionId);
    if (comp) {
      comp.registeredCount = (comp.registeredCount || 0) + 1;
    }
    this.save();
    return reg;
  }

  public getCompetitionRegistrations(userId: string): CompetitionRegistration[] {
    if (!this.data.competitionRegistrations) return [];
    return this.data.competitionRegistrations.filter((r) => r.userId === userId);
  }

  public getAllCompetitionRegistrations(): CompetitionRegistration[] {
    return this.data.competitionRegistrations || [];
  }

  public updateCompetitionRegistrationStatus(id: string, status: CompetitionRegistration['status']): CompetitionRegistration | undefined {
    if (!this.data.competitionRegistrations) return undefined;
    const reg = this.data.competitionRegistrations.find((r) => r.id === id);
    if (reg) {
      reg.status = status;
      this.save();
    }
    return reg;
  }

  public addCompetition(comp: Competition): Competition {
    if (!this.data.competitions) this.data.competitions = [];
    this.data.competitions.unshift(comp);
    this.save();
    return comp;
  }

  public updateCompetition(id: string, updates: Partial<Competition>): Competition | undefined {
    const compIndex = this.getCompetitions().findIndex((c) => c.id === id);
    if (compIndex === -1) return undefined;
    this.data.competitions[compIndex] = {
      ...this.data.competitions[compIndex],
      ...updates,
    };
    this.save();
    return this.data.competitions[compIndex];
  }

  public deleteCompetition(id: string): boolean {
    const initialLen = this.getCompetitions().length;
    this.data.competitions = this.getCompetitions().filter((c) => c.id !== id);
    const deleted = this.data.competitions.length < initialLen;
    if (deleted) this.save();
    return deleted;
  }

  // Audit Logging
  public logAudit(adminId: string, adminEmail: string, action: string, module: string, details: string, targetId?: string) {
    const log: AuditLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      adminId,
      adminEmail,
      action,
      module,
      details,
      targetId,
      timestamp: new Date().toISOString(),
    };
    this.data.auditLogs.unshift(log);
    // Keep max 500 audit logs in file
    if (this.data.auditLogs.length > 500) {
      this.data.auditLogs = this.data.auditLogs.slice(0, 500);
    }
    this.save();
  }
}

export const db = new Database();
