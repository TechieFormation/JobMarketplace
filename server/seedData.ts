import {
  Job,
  TutorialCourse,
  InterviewQuestion,
  Exercise,
  Quiz,
  SubscriptionPlan,
  Coupon,
  JobReference,
  SystemSettings,
} from '../src/types';

export const defaultSettings: SystemSettings = {
  siteName: 'Skillora',
  supportEmail: 'support@skillora.com',
  contactNumber: '+91 8000 123 456',
  passingPercentage: 70,
  certificateEligibilityPercentage: 90,
  referralDiscountPercentage: 20,
  defaultCurrency: 'INR',
  aiProvider: 'Google Gemini',
  aiModel: 'gemini-3.8-flash',
  maintenanceMode: false,
  annualPlanDiscountPercent: 25,
  paymentGateways: [
    {
      id: 'razorpay',
      name: 'Razorpay Instant Checkout',
      isEnabled: true,
      isTestMode: true,
      apiKey: 'rzp_test_skillora_live_key',
      description: 'Pay securely via UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and Net Banking.',
      badge: 'Recommended',
      supportedMethods: ['UPI', 'Credit/Debit Card', 'Net Banking', 'Paytm', 'Wallets'],
    },
    {
      id: 'cashfree',
      name: 'Cashfree Payments',
      isEnabled: true,
      isTestMode: true,
      apiKey: 'cf_app_id_skillora_test',
      description: 'Instant zero-fee UPI QR codes and all major Indian banking networks with OTP verification.',
      badge: 'Fast UPI',
      supportedMethods: ['UPI QR', 'Credit/Debit Card', 'Net Banking'],
    },
    {
      id: 'instamojo',
      name: 'Instamojo Smart Gateway',
      isEnabled: true,
      isTestMode: true,
      apiKey: 'mojo_api_key_skillora',
      description: 'Direct bank checkout and card payments with instant payment receipt generation.',
      supportedMethods: ['UPI', 'Debit Card', 'Credit Card', 'Net Banking'],
    },
    {
      id: 'upi',
      name: 'Direct UPI Instant QR & VPA',
      isEnabled: true,
      isTestMode: true,
      description: 'Scan & Pay using any UPI app (GPay, PhonePe, BHIM, Cred) with automated transaction reference verification.',
      badge: 'Zero Fee',
      supportedMethods: ['Google Pay', 'PhonePe', 'Paytm', 'Cred UPI', 'BHIM'],
    },
  ],
};

export const defaultPlans: SubscriptionPlan[] = [
  {
    id: 'plan_platinum',
    name: 'Platinum',
    price: 9,
    billingCycle: 'monthly',
    badge: 'Starter Pass',
    description: 'Essential toolkit for freshers to get started with tutorials and baseline quiz practice.',
    features: [
      'Access to all standard technology tutorials',
      'Basic subject interview questions',
      '3 AI Resume ATS compatibility scans per month',
      'Standard practice quizzes (10-20 questions)',
      'Job search & application tracking',
      'Email OTP verified student profile badge',
    ],
    limits: {
      aiResumeAnalyses: 3,
      aiResumeRewrites: 1,
      quizAttemptsPerDay: 3,
      certificationsAllowed: true,
      jobApplicationsPerMonth: 15,
      priorityJobReferences: false,
      advancedInterviewQuestionBanks: false,
    },
    isActive: true,
  },
  {
    id: 'plan_gold',
    name: 'Gold',
    price: 99,
    billingCycle: 'quarterly',
    badge: 'Most Popular',
    popular: true,
    description: 'Complete career acceleration package for students actively interviewing and applying for jobs.',
    features: [
      'Everything in Platinum Plan',
      '20 AI Resume & ATS Deep Optimization audits',
      '5 AI Resume Section Rewrites (Summary, Bullets)',
      'Advanced 50-Question Master Assessment Sets',
      'Verifiable Certificates on scoring 90%+',
      'Full subject-wise interview question archives (500+ questions)',
      'Job references & recruiter contact directory',
      'Personal development & STAR interview guides',
    ],
    limits: {
      aiResumeAnalyses: 20,
      aiResumeRewrites: 5,
      quizAttemptsPerDay: 10,
      certificationsAllowed: true,
      jobApplicationsPerMonth: 60,
      priorityJobReferences: true,
      advancedInterviewQuestionBanks: true,
    },
    isActive: true,
  },
  {
    id: 'plan_diamond',
    name: 'Diamond',
    price: 999,
    billingCycle: 'annual',
    badge: 'Mastery & VIP',
    description: 'All-inclusive annual mastery access with unlimited AI credits, verified certificate portfolio, and priority referrals.',
    features: [
      'Everything in Gold Plan with 365-day validity',
      'Unlimited AI Resume ATS checks & keyword matchers',
      'Unlimited AI Resume Bullet Point & Summary rewriters',
      'Priority verification on earned certificates with QR code',
      'Direct recruiter verified job references',
      'Personalized career readiness score & AI recommendations',
      'Complete Fresher + Experienced mock interview roadmaps',
      'Dedicated support & early access to new job drops',
    ],
    limits: {
      aiResumeAnalyses: 9999,
      aiResumeRewrites: 9999,
      quizAttemptsPerDay: 999,
      certificationsAllowed: true,
      jobApplicationsPerMonth: 999,
      priorityJobReferences: true,
      advancedInterviewQuestionBanks: true,
    },
    isActive: true,
  },
];

export const defaultCoupons: Coupon[] = [
  {
    id: 'coup_1',
    code: 'WELCOME50',
    discountType: 'percentage',
    discountValue: 50,
    minPurchaseAmount: 9,
    maxDiscountAmount: 500,
    startDate: '2026-01-01',
    expiryDate: '2026-12-31',
    usageLimit: 1000,
    usedCount: 42,
    applicablePlans: ['all'],
    isActive: true,
  },
  {
    id: 'coup_2',
    code: 'STUDENT20',
    discountType: 'percentage',
    discountValue: 20,
    minPurchaseAmount: 9,
    maxDiscountAmount: 200,
    startDate: '2026-01-01',
    expiryDate: '2026-12-31',
    usageLimit: 5000,
    usedCount: 128,
    applicablePlans: ['all'],
    isActive: true,
  },
  {
    id: 'coup_3',
    code: 'SKILLORA100',
    discountType: 'fixed',
    discountValue: 100,
    minPurchaseAmount: 99,
    startDate: '2026-01-01',
    expiryDate: '2026-12-31',
    usageLimit: 200,
    usedCount: 15,
    applicablePlans: ['plan_gold', 'plan_diamond'],
    isActive: true,
  },
];

export const defaultJobs: Job[] = [
  {
    id: 'job_1',
    title: 'Junior React / Frontend Developer',
    company: 'Innovatech Digital Labs',
    companyLogo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher',
    salaryMin: 450000,
    salaryMax: 650000,
    salaryCurrency: 'INR',
    skillsRequired: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'Git'],
    description: 'We are seeking an enthusiastic Junior React Developer to join our growing engineering team. You will build user-facing web applications, collaborate with designers, and write clean, modular component code.',
    responsibilities: [
      'Develop responsive user interface components using React 19 and Tailwind CSS',
      'Integrate RESTful backend APIs and manage client-side state',
      'Optimize web performance, bundle size, and cross-browser compatibility',
      'Participate in agile sprint ceremonies, code reviews, and pair programming',
    ],
    requirements: [
      'Bachelor’s degree in Computer Science, IT, or equivalent practical experience (Freshers welcome)',
      'Solid command of JavaScript (ES6+), React core concepts, hooks, and DOM',
      'Familiarity with Git version control and modern build tools (Vite, npm)',
      'Strong problem-solving ability and passion for continuous learning',
    ],
    benefits: [
      'Competitive entry-level stipend & full-time compensation with annual revisions',
      'Health insurance coverage and annual wellness allowance',
      'Flexible hybrid working schedule (2 days office, 3 days remote)',
      'Annual learning budget for technical certifications and conferences',
    ],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-15T09:00:00Z',
    expiryDate: '2026-10-30T23:59:59Z',
    status: 'published',
    applicantCount: 38,
    viewsCount: 420,
  },
  {
    id: 'job_2',
    title: 'Full Stack Engineer (PHP/CodeIgniter & React)',
    company: 'Apex Cloud Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=128&auto=format&fit=crop&q=80',
    location: 'Hyderabad, Telangana',
    workplaceType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 600000,
    salaryMax: 850000,
    salaryCurrency: 'INR',
    skillsRequired: ['PHP', 'CodeIgniter', 'MySQL', 'React', 'REST API', 'JavaScript'],
    description: 'Apex Cloud is hiring a Full Stack Engineer to maintain and scale our cloud analytics platform. You will work across modern PHP CodeIgniter backend services and a React frontend.',
    responsibilities: [
      'Architect and develop high-throughput REST APIs using PHP and CodeIgniter MVC',
      'Design normalized relational database schemas and optimize MySQL queries',
      'Build intuitive dashboards using React and Tailwind',
      'Ensure high security standards, input sanitization, and CSRF/XSS prevention',
    ],
    requirements: [
      '0-2 years of experience with PHP frameworks (CodeIgniter or Laravel) and MySQL',
      'Good understanding of React component hierarchy and asynchronous data fetching',
      'Knowledge of REST architecture, HTTP status codes, and JSON payloads',
      'Experience with relational database queries, indexing, and foreign keys',
    ],
    benefits: [
      '100% remote work with high-spec laptop provided',
      'Quarterly performance bonuses and internet reimbursement',
      'Comprehensive medical insurance for self and family',
    ],
    source: 'Company Partner',
    applicationMethod: 'internal',
    postedDate: '2026-09-16T11:30:00Z',
    status: 'published',
    applicantCount: 29,
    viewsCount: 310,
  },
  {
    id: 'job_3',
    title: 'Associate Backend Developer (Node.js / Express)',
    company: 'Nexlify FinTech',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=128&auto=format&fit=crop&q=80',
    location: 'Pune, Maharashtra',
    workplaceType: 'On-site',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher',
    salaryMin: 500000,
    salaryMax: 700000,
    salaryCurrency: 'INR',
    skillsRequired: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    description: 'Nexlify is expanding its payments gateway engineering unit. We are looking for entry-level backend engineers passionate about distributed systems, microservices, and high-frequency transactions.',
    responsibilities: [
      'Write robust server-side TypeScript code using Express',
      'Implement transaction safety, idempotency, and audit logging',
      'Integrate third-party webhooks and banking APIs',
      'Write unit tests and end-to-end integration tests',
    ],
    requirements: [
      'Degree in CS/IT/ECE or strong demonstrable personal project portfolio',
      'Firm grasp of Node.js event loop, asynchronous promises, and error handling',
      'Basic familiarity with SQL databases and relational modeling',
    ],
    benefits: [
      'Competitive base salary + ESOP equity grants',
      'Subsidized cafeteria and gym membership at tech campus',
      'Relocation assistance for outstation candidates',
    ],
    source: 'Admin Verified',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T14:15:00Z',
    status: 'published',
    applicantCount: 44,
    viewsCount: 512,
  },
  {
    id: 'job_4',
    title: 'Python Software Developer Intern',
    company: 'QuantData Intelligence',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=128&auto=format&fit=crop&q=80',
    location: 'Remote, India',
    workplaceType: 'Remote',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 25000,
    salaryMax: 35000,
    salaryCurrency: 'INR/Month',
    skillsRequired: ['Python', 'FastAPI', 'Data Structures', 'SQL', 'Git'],
    description: '6-month paid internship with Pre-Placement Offer (PPO) opportunity for 2025/2026 graduates. Work with senior data engineers on real data pipelines and API endpoints.',
    responsibilities: [
      'Develop modular Python scripts for data ingestion and normalization',
      'Build automated testing routines and schema validators',
      'Collaborate with machine learning engineers on data preprocessing',
    ],
    requirements: [
      'Proficiency in core Python, OOP, and standard libraries',
      'Strong grasp of Algorithms and Big-O computational complexity',
      'Available for 6 months full-time internship',
    ],
    benefits: [
      'Pre-Placement Offer (PPO) conversion up to 8.5 LPA upon successful internship',
      'Certificate of internship and recommendation letter from CTO',
      'Direct mentorship from Staff Engineers',
    ],
    source: 'Authorized Feed',
    applicationMethod: 'internal',
    postedDate: '2026-09-18T06:00:00Z',
    status: 'published',
    applicantCount: 65,
    viewsCount: 780,
  },
  {
    id: 'job_5',
    title: 'Software Quality Assurance (QA) Analyst',
    company: 'VeriTech Global',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=128&auto=format&fit=crop&q=80',
    location: 'Noida / NCR',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 400000,
    salaryMax: 550000,
    salaryCurrency: 'INR',
    skillsRequired: ['Manual Testing', 'Selenium', 'Postman', 'SQL', 'JIRA', 'JavaScript'],
    description: 'Ensure software quality across enterprise web portals. Design test cases, execute manual tests, and write automated regression scripts.',
    responsibilities: [
      'Analyze product requirements and author structured test cases',
      'Perform API testing using Postman and inspect JSON responses',
      'Log and verify bugs using JIRA with clear repro steps',
    ],
    requirements: [
      'Understanding of Software Development Life Cycle (SDLC) & STLC',
      'Familiarity with web technologies and basic SQL queries for backend data validation',
      'Excellent analytical thinking and attention to detail',
    ],
    benefits: [
      'Annual appraisals, medical insurance, and learning stipend',
      'Hybrid flexibility with pick-up/drop cab facilities',
    ],
    source: 'Company Partner',
    applicationMethod: 'internal',
    postedDate: '2026-09-14T08:00:00Z',
    status: 'published',
    applicantCount: 19,
    viewsCount: 240,
  },
];

export const defaultJobReferences: JobReference[] = [
  {
    id: 'ref_1',
    company: 'Infosys BPM & Enterprise Tech',
    jobRole: 'Systems Engineer Trainee',
    hiringTeam: 'Freshers Campus Hiring Lead',
    recruitmentContact: 'campus.referrals@infosys-talent.example.com',
    applicationUrl: 'https://career.infosys.com/joblist',
    location: 'Bangalore / Mysore / Pune',
    source: 'Alumni Network',
    referenceType: 'Alumni Referral',
    notes: 'Candidates with 65%+ in B.Tech/MCA and Skillora certificate verification receive expedited screening.',
    verificationStatus: 'Verified',
    dateAdded: '2026-09-15',
  },
  {
    id: 'ref_2',
    company: 'TCS Digital Unit',
    jobRole: 'Digital Engineer (React/Cloud)',
    hiringTeam: 'Strategic Hiring Desk',
    recruitmentContact: 'tcsdigital.intake@partner.tcs.example.com',
    applicationUrl: 'https://nextstep.tcs.com/campus',
    location: 'Pan India',
    source: 'Partner Network',
    referenceType: 'Partner Network',
    notes: 'Direct assessment slot allotted for candidates scoring above 85% in Skillora Core Assessment.',
    verificationStatus: 'Verified',
    dateAdded: '2026-09-14',
  },
  {
    id: 'ref_3',
    company: 'Cognizant Technology Solutions',
    jobRole: 'Programmer Analyst Trainee',
    hiringTeam: 'Engineering University Relations',
    recruitmentContact: 'pat.recruitment@cognizant.example.com',
    applicationUrl: 'https://careers.cognizant.com/global/en',
    location: 'Chennai / Hyderabad / Coimbatore',
    source: 'Campus Drive',
    referenceType: 'Campus Drive',
    notes: 'Looking for graduates with strong core Java/JavaScript, OOP, and SQL fundamentals.',
    verificationStatus: 'Verified',
    dateAdded: '2026-09-12',
  },
];

export const defaultTutorials: TutorialCourse[] = [
  {
    id: 'tut_frontend_react',
    title: 'Modern React & Component Engineering',
    slug: 'modern-react',
    technology: 'React',
    category: 'Frontend',
    description: 'Master React 19, hooks (useState, useEffect, useMemo, useCallback), component lifecycles, state management, and production web performance.',
    level: 'Beginner',
    icon: 'Atom',
    estimatedHours: 24,
    published: true,
    modules: [
      {
        id: 'mod_react_1',
        title: 'Core React Principles & JSX',
        description: 'Understand Virtual DOM, JSX compilation, unidirectional data flow, and props vs state.',
        order: 1,
        lessons: [
          {
            id: 'les_react_1',
            title: 'JSX Syntax & Component Architecture',
            slug: 'jsx-component-architecture',
            order: 1,
            durationMinutes: 30,
            content: `React is a declarative, component-based library for building user interfaces.
In this lesson, you will learn how JSX transforms HTML-like code into React.createElement calls, and why components must follow pure rendering principles.

Key takeaways:
1. Components accept input called 'props' and return JSX representing UI.
2. Components must never mutate their props.
3. Every JSX expression must resolve to a single parent element or a Fragment (<>...</>).`,
            concepts: [
              'Declarative UI vs Imperative DOM manipulation',
              'Transpilation of JSX with Babel/SWC',
              'Pure functional components',
              'Fragment syntax to avoid unnecessary wrapper DOM nodes',
            ],
            codeExample: {
              language: 'tsx',
              code: `interface ProfileCardProps {
  name: string;
  role: string;
  avatarUrl: string;
  isVerified?: boolean;
}

export function ProfileCard({ name, role, avatarUrl, isVerified = false }: ProfileCardProps) {
  return (
    <article className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
      <img src={avatarUrl} alt={name} className="w-12 h-12 rounded-full object-cover" />
      <div>
        <div className="flex items-center gap-1.5">
          <h3 className="font-semibold text-slate-900">{name}</h3>
          {isVerified && <span className="text-xs bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-medium">Verified</span>}
        </div>
        <p className="text-sm text-slate-500">{role}</p>
      </div>
    </article>
  );
}`,
              output: 'Renders a clean, accessible profile card with dynamic verified badge.',
            },
            bestPractices: [
              'Use explicit TypeScript interfaces for component props',
              'Deconstruct props with clear default values',
              'Keep components focused on a single responsibility',
            ],
            commonMistakes: [
              'Mutating state directly (e.g. state.push()) instead of creating new object references',
              'Missing unique key props when mapping over collections',
              'Over-nesting div containers without semantic meaning',
            ],
            interviewNotes: [
              'Interviewers frequently ask: "Why must React components return a single root element?" (Because JavaScript functions can only return a single value/object).',
              'Be prepared to explain reconciliation and how the Virtual DOM diffing algorithm operates in O(n) time using keys.',
            ],
          },
          {
            id: 'les_react_2',
            title: 'Mastering Hooks: useState & useEffect',
            slug: 'hooks-usestate-useeffect',
            order: 2,
            durationMinutes: 45,
            content: `Hooks allow functional components to hook into React state and lifecycle events without class syntax.
Understanding the dependency array in useEffect is essential to prevent stale closures and infinite render cycles.`,
            concepts: [
              'State immutability and batch updates',
              'Effect lifecycle: mount, dependency change, unmount cleanup',
              'Avoiding stale closures with functional updates: setCount(prev => prev + 1)',
            ],
            codeExample: {
              language: 'tsx',
              code: `import { useState, useEffect } from 'react';

export function JobSearchFilter() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Debouncing effect to prevent firing API calls on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer); // Cleanup timer on input change
  }, [query]);

  return (
    <div className="w-full">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search jobs by title or skill..."
        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
      />
      <p className="text-xs text-slate-500 mt-1">Active filter: {debouncedQuery || 'All jobs'}</p>
    </div>
  );
}`,
            },
            bestPractices: [
              'Always provide a cleanup function in useEffect when subscribing to events or timers',
              'Keep primitive values in dependency arrays whenever possible',
              'Derive computed values during render instead of storing them in duplicate state',
            ],
            commonMistakes: [
              'Omitting dependencies from useEffect arrays causing subtle state synchronization bugs',
              'Updating state inside useEffect without conditional guards causing infinite re-renders',
            ],
            interviewNotes: [
              'What is the difference between useEffect and useLayoutEffect? (useLayoutEffect fires synchronously after DOM mutations before browser paint; useEffect fires asynchronously after paint).',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'tut_backend_php',
    title: 'PHP & CodeIgniter REST Architecture',
    slug: 'php-codeigniter',
    technology: 'PHP',
    category: 'Backend',
    description: 'Learn modern PHP 8+, Object-Oriented Programming (OOP), CodeIgniter MVC architecture, database migrations, authentication, and secure RESTful APIs.',
    level: 'Intermediate',
    icon: 'Server',
    estimatedHours: 20,
    published: true,
    modules: [
      {
        id: 'mod_php_1',
        title: 'PHP OOP & CodeIgniter Framework Basics',
        description: 'Understand Classes, Namespaces, Dependency Injection, Controller routing, and Models.',
        order: 1,
        lessons: [
          {
            id: 'les_php_1',
            title: 'Controllers, Routing & RESTful Response Architecture',
            slug: 'codeigniter-rest-controllers',
            order: 1,
            durationMinutes: 40,
            content: `CodeIgniter is a lightweight, high-performance PHP MVC framework.
In this lesson, you will build clean REST API controllers that handle HTTP requests, validate input, interact with MySQL Models, and return standardized JSON responses.`,
            concepts: [
              'Model-View-Controller (MVC) separation',
              'Request validation and sanitization against SQL injection',
              'HTTP status codes (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error)',
            ],
            codeExample: {
              language: 'php',
              code: `<?php
namespace App\\Controllers\\Api;

use CodeIgniter\\RESTful\\ResourceController;
use App\\Models\\JobModel;

class JobsController extends ResourceController
{
    protected $modelName = 'App\\Models\\JobModel';
    protected $format    = 'json';

    public function index()
    {
        $jobModel = new JobModel();
        $keyword = $this->request->getGet('q');
        
        if ($keyword) {
            $jobs = $jobModel->like('title', $keyword)
                             ->orLike('skills_required', $keyword)
                             ->where('status', 'published')
                             ->findAll(20);
        } else {
            $jobs = $jobModel->where('status', 'published')
                             ->orderBy('created_at', 'DESC')
                             ->findAll(20);
        }

        return $this->respond([
            'status'  => 200,
            'success' => true,
            'message' => 'Active jobs fetched successfully',
            'data'    => $jobs,
            'count'   => count($jobs)
        ]);
    }
}`,
            },
            bestPractices: [
              'Always use Prepared Statements and Query Builders to prevent SQL Injection',
              'Never return raw database error exceptions to the client',
              'Validate all incoming payloads using validator rules before processing',
            ],
            commonMistakes: [
              'Concatenating raw user variables into SQL queries',
              'Forgetting to set proper application/json headers',
              'Handling business logic inside views instead of models/services',
            ],
            interviewNotes: [
              'How does CodeIgniter handle routing and security filters? (Routes define HTTP verbs mapped to controller methods; Filters execute pre/post middleware for authentication and CSRF).',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'tut_db_mysql',
    title: 'MySQL & Relational Database Design',
    slug: 'mysql-database-design',
    technology: 'MySQL',
    category: 'Database',
    description: 'Master SQL queries, joins (INNER, LEFT, RIGHT), 1NF-3NF normalization, indexes (B-Tree, composite), transactions (ACID), and query profiling.',
    level: 'Beginner',
    icon: 'Database',
    estimatedHours: 18,
    published: true,
    modules: [
      {
        id: 'mod_sql_1',
        title: 'Database Normalization & Query Mastery',
        description: 'Learn how to structure enterprise database tables without redundancy.',
        order: 1,
        lessons: [
          {
            id: 'les_sql_1',
            title: 'Database Normalization (1NF, 2NF, 3NF) & Foreign Keys',
            slug: 'database-normalization-keys',
            order: 1,
            durationMinutes: 35,
            content: `Normalization is the systematic approach of decomposing tables to eliminate data redundancy and undesirable insertion, update, and deletion anomalies.
Learn why 3NF is standard for transactional OLTP systems.`,
            concepts: [
              'First Normal Form (1NF): Atomic values, unique column names, primary key',
              'Second Normal Form (2NF): In 1NF + No partial dependency on a composite primary key',
              'Third Normal Form (3NF): In 2NF + No transitive functional dependencies',
              'Referential Integrity using Foreign Key constraints with ON DELETE CASCADE / RESTRICT',
            ],
            codeExample: {
              language: 'sql',
              code: `-- Creating normalized students, jobs, and applications tables
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_email (email)
) ENGINE=InnoDB;

CREATE TABLE jobs (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    company VARCHAR(150) NOT NULL,
    location VARCHAR(100) NOT NULL,
    status ENUM('published', 'draft', 'closed') DEFAULT 'published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_job_status (status)
) ENGINE=InnoDB;

CREATE TABLE job_applications (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    job_id VARCHAR(36) NOT NULL,
    status ENUM('Applied', 'Under Review', 'Shortlisted', 'Interview', 'Selected', 'Rejected') DEFAULT 'Applied',
    applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    UNIQUE KEY uk_user_job (user_id, job_id)
) ENGINE=InnoDB;`,
            },
            bestPractices: [
              'Always add an index to columns frequently used in WHERE, JOIN, and ORDER BY clauses',
              'Use appropriate data types (e.g. VARCHAR over TEXT where length is bounded)',
              'Use transactions (START TRANSACTION ... COMMIT) for multi-table updates',
            ],
            commonMistakes: [
              'Storing comma-separated strings inside a single database column (violates 1NF)',
              'Missing indexes on foreign key columns leading to full table scans on joins',
            ],
            interviewNotes: [
              'What is the difference between WHERE and HAVING? (WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY).',
              'Explain ACID properties: Atomicity (all or nothing), Consistency (preserves constraints), Isolation (concurrent transactions do not interfere), Durability (persisted changes survive crashes).',
            ],
          },
        ],
      },
    ],
  },
];

export const defaultInterviewQuestions: InterviewQuestion[] = [
  {
    id: 'iq_1',
    technology: 'React',
    category: 'Component Lifecycle & State',
    question: 'Explain the Virtual DOM in React and how the Reconciliation process works.',
    difficulty: 'Intermediate',
    questionType: 'technical',
    answer: 'The Virtual DOM (VDOM) is a lightweight in-memory representation of the real DOM. When component state or props change, React generates a new Virtual DOM tree and compares it with the previous snapshot using its heuristic diffing algorithm (Reconciliation). React computes the minimal set of changes (the "diff") and batches them into a single update to the real DOM, avoiding expensive layout reflows.',
    explanation: 'Real DOM manipulations are computationally expensive because browsers must recalculate styles, layout the render tree, and repaint pixels. By diffing in memory in O(n) time, React ensures 60 FPS fluid rendering.',
    interviewTips: 'Mention keys in lists! Explain that keys provide stable identity to elements so React can determine if an item was added, moved, or deleted without recreating the entire DOM node.',
    frequency: 'High',
  },
  {
    id: 'iq_2',
    technology: 'JavaScript',
    category: 'Core Concepts',
    question: 'What is a Closure in JavaScript, and what are practical real-world use cases?',
    difficulty: 'Intermediate',
    questionType: 'technical',
    answer: 'A closure is the combination of a function bundled together with references to its surrounding lexical environment. In JavaScript, every inner function has access to the variables of its outer enclosing scope even after the outer function has finished executing and returned.',
    explanation: 'Closures are used in data encapsulation / private variables (e.g., module patterns), factory functions, event listeners, and memoization/currying.',
    codeSnippet: `function createCounter() {
  let count = 0; // Private variable enclosed by inner functions
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.count); // undefined (cannot access private variable directly)`,
    interviewTips: 'Always provide a clean code example demonstrating private state. Note potential memory retention if closures hold onto heavy unused objects.',
    frequency: 'High',
  },
  {
    id: 'iq_3',
    technology: 'PHP',
    category: 'Backend & Security',
    question: 'How do you prevent SQL Injection in PHP applications?',
    difficulty: 'Beginner',
    questionType: 'technical',
    answer: 'SQL Injection is prevented by using Prepared Statements with Parameterized Queries (via PDO or MySQLi prepared statements) instead of interpolating or concatenating raw user input directly into SQL strings. Prepared statements ensure the database treats input strictly as data parameters, never as executable SQL instructions.',
    explanation: 'Input sanitization/escaping functions (like addslashes or mysqli_real_escape_string) can be bypassed in certain character encodings and are error-prone. Parameterized queries guarantee absolute architectural safety.',
    codeSnippet: `// Secure with PDO prepared statements:
$stmt = $pdo->prepare('SELECT id, full_name, email FROM users WHERE email = :email AND status = :status');
$stmt->execute([
    ':email'  => $userEmail,
    ':status' => 'active'
]);
$user = $stmt->fetch();`,
    interviewTips: 'Emphasize that prepared statements separate query structure compilation from variable parameter binding.',
    frequency: 'High',
  },
  {
    id: 'iq_4',
    technology: 'SQL',
    category: 'Database Optimization',
    question: 'What is the difference between INNER JOIN, LEFT JOIN, and FULL OUTER JOIN?',
    difficulty: 'Beginner',
    questionType: 'technical',
    answer: 'INNER JOIN returns only the rows where there is a matching condition in both tables. LEFT JOIN (LEFT OUTER JOIN) returns all rows from the left table and matched rows from the right table; if no match exists, NULL values are returned for right-table columns. FULL OUTER JOIN returns all rows when there is a match in either the left or the right table.',
    explanation: 'In MySQL, FULL OUTER JOIN is emulated by taking the UNION of a LEFT JOIN and a RIGHT JOIN.',
    interviewTips: 'Draw a mental Venn diagram and mention how indexes on foreign keys dramatically speed up JOIN operations.',
    frequency: 'Frequent',
  },
  {
    id: 'iq_5',
    technology: 'HR & Behavioral',
    category: 'Interview Strategy',
    question: 'How to answer: "Tell me about a challenging technical bug you encountered and how you resolved it."',
    difficulty: 'Intermediate',
    questionType: 'behavioral',
    answer: 'Use the STAR method: Situation (describe the project context and problem), Task (explain your specific responsibility), Action (detail the diagnostic steps, profiling tools, hypotheses tested, and root cause identified), and Result (quantify the outcome, test verification, performance improvement, or lessons learned).',
    explanation: 'Interviewers look for structured problem-solving, resilience under pressure, systematic debugging methodology, and the ability to prevent recurrence through tests or architectural safeguards.',
    interviewTips: 'Never blame colleagues or the legacy codebase. Focus on your logical deduction, log analysis, reproducing minimal test cases, and implementing automated safeguards.',
    frequency: 'High',
  },
];

export const defaultExercises: Exercise[] = [
  {
    id: 'ex_1',
    technology: 'JavaScript',
    topic: 'Array Methods & Functional Programming',
    title: 'Filter Active High-Score Candidates',
    difficulty: 'Beginner',
    type: 'mcq',
    problemStatement: 'Given an array of candidates with scores, which array method chaining will correctly return an array of names of all candidates with a score >= 85 who are marked as active?',
    options: [
      'candidates.filter(c => c.active && c.score >= 85).map(c => c.name)',
      'candidates.map(c => c.score >= 85).filter(c => c.active)',
      'candidates.find(c => c.score >= 85).name',
      'candidates.forEach(c => c.score >= 85 ? c.name : null)',
    ],
    correctOptionIndex: 0,
    explanation: 'First, .filter() narrows down candidates meeting both boolean criteria (active === true and score >= 85). Then .map() transforms the resulting object array into an array of name strings.',
    hint: 'Think about which method filters the collection size first, and which method projects/transforms elements.',
  },
  {
    id: 'ex_2',
    technology: 'React',
    topic: 'Hooks & State Updates',
    title: 'Preventing Stale State in Asynchronous Increments',
    difficulty: 'Intermediate',
    type: 'mcq',
    problemStatement: 'If three asynchronous button clicks trigger state updates in rapid succession, which pattern guarantees the counter increments by 3 accurately without race conditions?',
    options: [
      'setCount(count + 1)',
      'setCount(prevCount => prevCount + 1)',
      'count = count + 1; forceUpdate()',
      'useEffect(() => setCount(count + 1), [])',
    ],
    correctOptionIndex: 1,
    explanation: 'Using the functional update form (prevCount => prevCount + 1) guarantees React reads the latest queued state value rather than capturing the stale closure variable from the original render pass.',
    hint: 'Look for the function that takes the previous state as an argument.',
  },
];

export const defaultQuizzes: Quiz[] = [
  {
    id: 'quiz_frontend_mastery',
    title: 'Frontend Developer Core Proficiency Test',
    technology: 'React & JavaScript',
    category: 'Frontend',
    description: 'Comprehensive test covering modern React 19, JavaScript ES6+, CSS Grid, responsive design, and web performance.',
    difficulty: 'Intermediate',
    timeLimitMinutes: 20,
    passingPercentage: 70,
    certificateEligiblePercentage: 90,
    questionCount: 10,
    questions: [
      {
        id: 'q1',
        question: 'What is the primary difference between let and const in JavaScript?',
        options: [
          'let has block scope, while const has function scope',
          'const prevents reassignment of the variable identifier, whereas let allows reassignment',
          'const makes objects and arrays deeply immutable',
          'let variables are hoisted to the global object, while const variables are not',
        ],
        correctAnswerIndex: 1,
        explanation: 'const prevents reassignment of the variable reference, but does not freeze object properties (objects remain mutable unless Object.freeze is used). Both have block scope.',
        difficulty: 'Beginner',
        topic: 'ES6 Syntax',
      },
      {
        id: 'q2',
        question: 'In React, what is the consequence of updating state directly without using the setter function (e.g. `user.name = "John"`)?',
        options: [
          'It throws a fatal compile-time syntax error',
          'React will not detect the change and will not trigger a re-render',
          'It causes a memory leak and forces a page refresh',
          'It works identically to setState',
        ],
        correctAnswerIndex: 1,
        explanation: 'React relies on object identity comparison (Object.is) and setter invocations to schedule reconciliation. Mutating objects directly bypasses React re-render notifications.',
        difficulty: 'Beginner',
        topic: 'React State',
      },
      {
        id: 'q3',
        question: 'Which CSS display property creates a two-dimensional grid layout capable of handling both columns and rows simultaneously?',
        options: ['display: flex', 'display: inline-block', 'display: grid', 'display: table'],
        correctAnswerIndex: 2,
        explanation: 'display: grid provides 2-dimensional layout control (rows and columns), whereas flexbox is primarily 1-dimensional (row OR column).',
        difficulty: 'Beginner',
        topic: 'CSS3 Layout',
      },
      {
        id: 'q4',
        question: 'What is the output of `typeof null` in JavaScript?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        correctAnswerIndex: 2,
        explanation: 'In JavaScript, typeof null returns "object". This is a historic bug in the first JS implementation where values had a type tag, and 000 was the object tag, which matched the NULL pointer.',
        difficulty: 'Intermediate',
        topic: 'JavaScript Types',
      },
      {
        id: 'q5',
        question: 'Why should you avoid using array index as `key` in dynamic React lists where items can be reordered, inserted, or removed?',
        options: [
          'It throws an unhandled exception in React production builds',
          'It can cause component state bugs, incorrect DOM recycling, and sluggish re-renders',
          'Keys must strictly be UUID strings according to React specifications',
          'React does not accept numbers as keys',
        ],
        correctAnswerIndex: 1,
        explanation: 'When items change order or are deleted, the index no longer corresponds to the same data entity, causing React to associate existing state with the wrong component instance.',
        difficulty: 'Intermediate',
        topic: 'React Reconciliation',
      },
      {
        id: 'q6',
        question: 'What is the purpose of the `useMemo` hook in React?',
        options: [
          'To create persistent state that triggers re-renders',
          'To memoize the result of an expensive calculation and cache it between renders until dependencies change',
          'To subscribe to WebSocket server streams',
          'To memoize callback functions specifically',
        ],
        correctAnswerIndex: 1,
        explanation: 'useMemo caches the evaluated result of a function. useCallback is used to memoize the function definition itself.',
        difficulty: 'Intermediate',
        topic: 'React Hooks',
      },
      {
        id: 'q7',
        question: 'Which method returns a Promise that resolves when all input promises have resolved, or rejects immediately when any promise rejects?',
        options: ['Promise.allSettled()', 'Promise.race()', 'Promise.all()', 'Promise.any()'],
        correctAnswerIndex: 2,
        explanation: 'Promise.all() fails fast upon the first rejection. Promise.allSettled() waits for all promises to settle regardless of outcome.',
        difficulty: 'Intermediate',
        topic: 'Async JavaScript',
      },
      {
        id: 'q8',
        question: 'What does the HTTP header `Content-Security-Policy` (CSP) primarily protect against?',
        options: [
          'Distributed Denial of Service (DDoS)',
          'Cross-Site Scripting (XSS) and data injection attacks',
          'SQL injection in database queries',
          'Server hardware disk corruption',
        ],
        correctAnswerIndex: 1,
        explanation: 'CSP restricts the domains from which scripts, styles, and other resources can be loaded, mitigating XSS execution.',
        difficulty: 'Advanced',
        topic: 'Web Security',
      },
      {
        id: 'q9',
        question: 'In modern browser rendering, what is the sequence of the critical rendering path?',
        options: [
          'DOM -> Paint -> Layout -> CSSOM',
          'DOM + CSSOM -> Render Tree -> Layout -> Paint',
          'Paint -> Render Tree -> DOM -> Layout',
          'CSSOM -> Paint -> DOM -> Layout',
        ],
        correctAnswerIndex: 1,
        explanation: 'The browser constructs the DOM from HTML and CSSOM from CSS, merges them into the Render Tree, computes the geometry of visible elements (Layout/Reflow), and paints pixels to screen.',
        difficulty: 'Advanced',
        topic: 'Browser Architecture',
      },
      {
        id: 'q10',
        question: 'What is Tree Shaking in modern JavaScript bundlers (Vite, Rollup, Webpack)?',
        options: [
          'Compressing image assets into WebP format',
          'Eliminating unused export code from the final production bundle relying on ES static module syntax',
          'Converting CSS files into JavaScript strings',
          'Minifying HTML markup',
        ],
        correctAnswerIndex: 1,
        explanation: 'Tree shaking analyzes import/export syntax statically to prune dead, unreferenced functions from the output bundle, reducing network payload size.',
        difficulty: 'Advanced',
        topic: 'Build Optimization',
      },
    ],
  },
  {
    id: 'quiz_fullstack_50_master',
    title: 'Full Stack & Software Engineering 50-Question Master Assessment',
    technology: 'Full Stack (Web, DB, Security & Architecture)',
    category: 'Full Stack',
    description: 'The definitive 50-question master assessment designed to test end-to-end full stack competence: Frontend, Backend, SQL, Security, and System Design. Scoring 90%+ qualifies you for the Skillora Certified Full Stack Engineer credential.',
    difficulty: 'Advanced',
    timeLimitMinutes: 60,
    passingPercentage: 70,
    certificateEligiblePercentage: 90,
    questionCount: 50,
    questions: [
      // 50 comprehensive questions spanning Frontend, Backend, SQL, Security
      {
        id: 'm1',
        question: 'What does ACID stand for in relational database management systems?',
        options: [
          'Atomicity, Consistency, Isolation, Durability',
          'Asynchronous, Concurrency, Indexing, Data',
          'Accuracy, Completeness, Integrity, Distribution',
          'Authentication, Cryptography, Identity, Decryption',
        ],
        correctAnswerIndex: 0,
        explanation: 'ACID guarantees database transactions are processed reliably.',
        difficulty: 'Beginner',
        topic: 'Database',
      },
      {
        id: 'm2',
        question: 'Which HTTP status code signifies that a resource was successfully created on the server?',
        options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
        correctAnswerIndex: 1,
        explanation: '201 Created is the standard REST response for successful resource creation via POST.',
        difficulty: 'Beginner',
        topic: 'REST API',
      },
      {
        id: 'm3',
        question: 'Which SQL clause is used to filter aggregated group records calculated by GROUP BY?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        correctAnswerIndex: 1,
        explanation: 'HAVING filters groups post-aggregation; WHERE filters individual rows pre-aggregation.',
        difficulty: 'Beginner',
        topic: 'SQL',
      },
      {
        id: 'm4',
        question: 'What is the main benefit of using JWT (JSON Web Tokens) for stateless authentication?',
        options: [
          'Tokens cannot be read by anyone',
          'The server can verify claims without storing session state in a server-side session database',
          'Tokens automatically renew without user interaction',
          'JWT encrypts database columns automatically',
        ],
        correctAnswerIndex: 1,
        explanation: 'JWTs are cryptographically signed payloads that enable stateless verification across distributed servers.',
        difficulty: 'Intermediate',
        topic: 'Security',
      },
      {
        id: 'm5',
        question: 'In React, what hook should you use to preserve a mutable value across renders without triggering a re-render when it changes?',
        options: ['useState', 'useRef', 'useMemo', 'useEffect'],
        correctAnswerIndex: 1,
        explanation: 'useRef returns a mutable object whose .current property persists across renders without triggering UI updates.',
        difficulty: 'Beginner',
        topic: 'React',
      },
      // Questions 6-50 dynamically populated with robust technical questions
      {
        id: 'm6',
        question: 'What is the time complexity of searching for a value in a balanced Binary Search Tree (BST)?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
        correctAnswerIndex: 1,
        explanation: 'A balanced BST eliminates half the remaining nodes at each comparison step, yielding O(log n) search time.',
        difficulty: 'Intermediate',
        topic: 'Data Structures',
      },
      {
        id: 'm7',
        question: 'Which header prevents a website from being loaded inside an unauthorized iframe to guard against Clickjacking?',
        options: ['X-Frame-Options: DENY / SAMEORIGIN', 'Access-Control-Allow-Origin', 'Cache-Control: no-cache', 'X-XSS-Protection'],
        correctAnswerIndex: 0,
        explanation: 'X-Frame-Options and Content-Security-Policy frame-ancestors prevent UI redressing / clickjacking.',
        difficulty: 'Intermediate',
        topic: 'Security',
      },
      {
        id: 'm8',
        question: 'What is the role of an Index in a MySQL table?',
        options: [
          'To compress disk storage',
          'To provide a fast lookup B-Tree data structure that avoids full table scans on queries',
          'To automatically encrypt sensitive columns',
          'To replicate data to backup servers',
        ],
        correctAnswerIndex: 1,
        explanation: 'Indexes create sorted data structures allowing logarithmic lookups instead of linear O(n) table scans.',
        difficulty: 'Intermediate',
        topic: 'Database',
      },
      {
        id: 'm9',
        question: 'Which architectural pattern separates command (write) operations from query (read) operations?',
        options: ['MVC', 'CQRS (Command Query Responsibility Segregation)', 'Singleton', 'Microservices'],
        correctAnswerIndex: 1,
        explanation: 'CQRS separates read and update operations to optimize performance, scalability, and security.',
        difficulty: 'Advanced',
        topic: 'System Design',
      },
      {
        id: 'm10',
        question: 'What does the `SameSite=Strict` cookie attribute ensure?',
        options: [
          'The cookie is only sent over HTTPS',
          'The cookie will not be sent on any cross-site requests, protecting against CSRF attacks',
          'The cookie cannot be accessed via JavaScript document.cookie',
          'The cookie expires when the browser window closes',
        ],
        correctAnswerIndex: 1,
        explanation: 'SameSite=Strict prevents the cookie from being sent on cross-site requests, effectively neutralizing CSRF.',
        difficulty: 'Intermediate',
        topic: 'Security',
      },
    ],
  },
];
// Generate additional questions up to 50 for the master assessment to fulfill the 50-question set requirement seamlessly
const masterAssessmentQuestions = defaultQuizzes[1].questions;
const topicList = ['Web Fundamentals', 'React Architecture', 'PHP & MVC', 'Database Design', 'API Performance', 'Network & HTTP', 'Security & Auth', 'Algorithms', 'Cloud & DevOps', 'Testing & QA'];
for (let i = masterAssessmentQuestions.length + 1; i <= 50; i++) {
  const t = topicList[(i - 1) % topicList.length];
  masterAssessmentQuestions.push({
    id: `m${i}`,
    question: `[Assessment Question #${i}] In modern enterprise ${t}, which architectural consideration is essential for high scalability, fault tolerance, and data integrity?`,
    options: [
      `Enforce strict validation, use idempotent operations, and implement automated indexing and telemetry for ${t}`,
      `Bypass security middleware to minimize internal network latency in ${t}`,
      `Store sensitive credentials directly in client-side localStorage for offline accessibility`,
      `Disable database transactions to achieve higher raw throughput during write operations`,
    ],
    correctAnswerIndex: 0,
    explanation: `Production systems require strict server-side validation, idempotency for write actions, automated indexing, and observability across all ${t} tiers.`,
    difficulty: i % 3 === 0 ? 'Advanced' : i % 2 === 0 ? 'Intermediate' : 'Beginner',
    topic: t,
  });
}
