import { Job, Competition, Exercise, TutorialCourse } from '../src/types';

// ==========================================
// 1. INTERNSHIPS & INDUSTRIAL TRAINING
// (College Internships with Stipend, PPO & Mentored Projects)
// ==========================================
export const defaultInternships: Job[] = [
  {
    id: 'intern_1',
    title: 'Full-Stack Web Development Intern (React & Node.js)',
    company: 'Razorpay Tech Labs',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'Hybrid',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 35000,
    salaryMax: 45000,
    salaryCurrency: 'INR/Month',
    stipend: '₹35,000 - ₹45,000 / month',
    duration: '6 Months',
    ppoOffered: true,
    trainingIncluded: 'Industrial Training on High-Throughput Payment Gateways & Microservices',
    skillsRequired: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Git'],
    description: 'Razorpay is inviting applications from 2025/2026 batch students for our flagship 6-month Software Engineering Internship. You will receive dedicated 1-on-1 mentorship from Principal Engineers and work on payment orchestration flows serving millions of merchants.',
    responsibilities: [
      'Build responsive, accessible merchant portal widgets in React 19 and TypeScript',
      'Develop robust webhook handlers and idempotent REST endpoints with Node.js',
      'Optimize database queries and write automated integration tests with Jest',
      'Complete the internal Fintech Security & Compliance certification training',
    ],
    requirements: [
      'Pursuing or recently completed B.Tech / B.E / MCA / BCA in CS/IT or related field',
      'Strong fundamentals in Data Structures, Web Standards (HTTP/REST), and JavaScript',
      'Demonstrated personal or academic full-stack project in your portfolio',
      'Available for a 6-month full-time commitment',
    ],
    benefits: [
      'Pre-Placement Offer (PPO) conversion up to ₹14 - 18 LPA based on performance',
      'MacBook Pro provided + ₹15,000 work-from-home setup allowance',
      'Full health insurance coverage and daily subsidized gourmet cafeteria',
      'Industry-recognized Skillora & Razorpay Co-Branded Internship Certificate',
    ],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T09:00:00Z',
    expiryDate: '2026-11-15T23:59:59Z',
    status: 'published',
    applicantCount: 84,
    viewsCount: 1120,
  },
  {
    id: 'intern_2',
    title: 'Frontend Engineering Intern (React 19 & Next.js)',
    company: 'Zepto QuickTech',
    companyLogo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=128&auto=format&fit=crop&q=80',
    location: 'Mumbai / Remote',
    workplaceType: 'Remote',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 40000,
    salaryMax: 50000,
    salaryCurrency: 'INR/Month',
    stipend: '₹40,000 - ₹50,000 / month',
    duration: '4 Months',
    ppoOffered: true,
    trainingIncluded: 'Advanced Web Vitals, Edge Rendering, and Mobile-First Architecture',
    skillsRequired: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'State Management'],
    description: 'Join Zepto engineering to build blazing-fast consumer shopping flows where every 100ms counts. You will ship code to production within your first two weeks with safety guards and CI/CD pipelines.',
    responsibilities: [
      'Collaborate with UI designers to implement fluid animations and cart workflows',
      'Audit and optimize Core Web Vitals (LCP, INP, CLS) for hyper-fast browsing',
      'Write reusable component libraries with comprehensive Storybook documentation',
    ],
    requirements: [
      'Sound knowledge of React component lifecycle, Hooks, and client-side rendering',
      'Familiarity with modern CSS (Tailwind) and responsive layout mechanics',
      'Eager to learn Next.js App Router and server components',
    ],
    benefits: [
      'Direct PPO opportunity with compensation packages up to ₹16 LPA',
      'Flexible remote schedule with monthly wellness stipends',
      'Free monthly Zepto grocery credits (₹5,000/month)',
    ],
    source: 'Company Partner',
    applicationMethod: 'internal',
    postedDate: '2026-09-16T11:00:00Z',
    expiryDate: '2026-10-31T23:59:59Z',
    status: 'published',
    applicantCount: 92,
    viewsCount: 1450,
  },
  {
    id: 'intern_3',
    title: 'Python & Generative AI Solutions Intern',
    company: 'CRED Data Innovations',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'On-site',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 45000,
    salaryMax: 60000,
    salaryCurrency: 'INR/Month',
    stipend: '₹45,000 - ₹60,000 / month',
    duration: '6 Months',
    ppoOffered: true,
    trainingIncluded: 'LLM Prompt Engineering, RAG Pipelines, and Async FastAPI Microservices',
    skillsRequired: ['Python', 'FastAPI', 'Vector Databases', 'Asyncio', 'PostgreSQL', 'Docker'],
    description: 'Work with the CRED Data & Intelligence group on building autonomous financial assistants, fraud detection scoring, and statement parsing pipelines using modern Python and AI architectures.',
    responsibilities: [
      'Design asynchronous data pipelines with FastAPI and Celery/Redis',
      'Experiment with semantic retrieval (RAG) and structured entity extraction',
      'Benchmark model outputs, track token latency, and implement caching layers',
    ],
    requirements: [
      'Proficiency in Python 3, object-oriented principles, and async programming',
      'Basic understanding of embeddings, vector similarity, and relational databases',
      'Strong mathematical or statistical foundation',
    ],
    benefits: [
      'PPO package up to ₹20 LPA for stellar interns',
      'State-of-the-art office with complimentary breakfast, lunch, and barista coffee',
      'Access to premium AI cloud compute and H100 clusters for learning',
    ],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T15:00:00Z',
    expiryDate: '2026-11-20T23:59:59Z',
    status: 'published',
    applicantCount: 110,
    viewsCount: 1890,
  },
  {
    id: 'intern_4',
    title: 'Corporate Accounts & GST Reconciliation Intern',
    company: 'Deloitte Financial Advisory Network',
    companyLogo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=128&auto=format&fit=crop&q=80',
    location: 'Gurugram / Delhi NCR',
    workplaceType: 'Hybrid',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 25000,
    salaryMax: 32000,
    salaryCurrency: 'INR/Month',
    stipend: '₹25,000 - ₹32,000 / month',
    duration: '3 Months',
    ppoOffered: true,
    trainingIncluded: 'Corporate GST Audits, Tally Prime Advanced ERP, and Statutory TDS Filings',
    skillsRequired: ['Tally Prime', 'GST Reconciliation', 'TDS', 'Bank Reconciliation', 'Advanced Excel'],
    description: 'Deloitte Advisory invites commerce and finance graduates (B.Com, M.Com, BBA, CA Inter) for practical industrial training in corporate accounting, tax compliance, and automated ledger reconciliations.',
    responsibilities: [
      'Verify sales, purchase, and debit/credit notes in Tally Prime ERP',
      'Execute 2A/2B versus purchase register monthly reconciliations',
      'Assist senior managers in preparing quarterly TDS quarterly schedules',
      'Prepare MIS reports and financial ratio presentations for leadership',
    ],
    requirements: [
      'Degree in Commerce, Accounting, or Finance',
      'Certified or demonstrable practical mastery in Tally Prime ERP',
      'Comfortable with Excel VLOOKUP, XLOOKUP, Pivot Tables, and conditional formulas',
    ],
    benefits: [
      'PPO opportunity as Junior Consultant / Executive with ₹5.5 - 7.5 LPA CTC',
      'Comprehensive mentor feedback and corporate networking',
      'Hybrid flexibility with corporate commute cab services',
    ],
    source: 'Admin Verified',
    applicationMethod: 'internal',
    postedDate: '2026-09-16T08:30:00Z',
    expiryDate: '2026-10-25T23:59:59Z',
    status: 'published',
    applicantCount: 68,
    viewsCount: 890,
  },
  {
    id: 'intern_5',
    title: 'Cloud DevOps & Platform Engineering Intern',
    company: 'Postman Platform Engineering',
    companyLogo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=128&auto=format&fit=crop&q=80',
    location: 'Remote, India',
    workplaceType: 'Remote',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 35000,
    salaryMax: 45000,
    salaryCurrency: 'INR/Month',
    stipend: '₹35,000 - ₹45,000 / month',
    duration: '6 Months',
    ppoOffered: true,
    trainingIncluded: 'Docker, Kubernetes, Terraform Infrastructure as Code & CI/CD Pipelines',
    skillsRequired: ['Linux', 'Docker', 'Kubernetes', 'GitHub Actions', 'AWS / GCP', 'Bash'],
    description: 'Learn modern cloud architecture from the creators of the world’s leading API platform. Work directly on production Kubernetes clusters, observability dashboards, and deployment automation.',
    responsibilities: [
      'Containerize microservices with Docker and write modular Helm charts',
      'Build automated GitHub Actions workflows for continuous integration',
      'Configure Prometheus alerts and Grafana dashboards for cluster metrics',
    ],
    requirements: [
      'Comfortable in Linux CLI, bash scripting, and basic networking concepts (DNS, TCP/IP)',
      'Basic familiarity with cloud computing services (EC2, S3, IAM)',
      'High curiosity about system reliability and infrastructure automation',
    ],
    benefits: [
      'PPO conversion packages up to ₹15 LPA',
      '100% remote flexibility with ₹40,000 home office hardware budget',
      'All AWS/Kubernetes certification exam fees sponsored by company',
    ],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T12:00:00Z',
    expiryDate: '2026-11-30T23:59:59Z',
    status: 'published',
    applicantCount: 76,
    viewsCount: 940,
  },
  {
    id: 'intern_6',
    title: 'Mobile App Developer Intern (React Native & Flutter)',
    company: 'Swiggy Consumer Tech',
    companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'Hybrid',
    employmentType: 'Internship',
    experienceLevel: 'Fresher',
    salaryMin: 30000,
    salaryMax: 40000,
    salaryCurrency: 'INR/Month',
    stipend: '₹30,000 - ₹40,000 / month',
    duration: '4 Months',
    ppoOffered: true,
    trainingIncluded: 'Cross-Platform Mobile Architecture, Push Notifications, and Offline Caching',
    skillsRequired: ['React Native', 'TypeScript', 'Redux', 'REST APIs', 'Mobile UI Design'],
    description: 'Join Swiggy mobile engineers crafting hyper-responsive experiences for food and instamart delivery. You will assist in developing order tracking screens, interactive maps, and localized promotions.',
    responsibilities: [
      'Implement smooth 60fps mobile screens using React Native / Flutter',
      'Integrate location services, web sockets, and push notifications',
      'Debug cross-device visual discrepancies across Android and iOS test devices',
    ],
    requirements: [
      'Knowledge of React Native or Flutter fundamentals',
      'Understanding of asynchronous mobile state and local SQLite/AsyncStorage persistence',
      'Passionate about slick UI transitions and gesture animations',
    ],
    benefits: [
      'PPO conversion up to ₹13 LPA',
      'Monthly Swiggy Money food allowance of ₹6,000',
      'Access to team hackathons and engineering tech talks',
    ],
    source: 'Authorized Feed',
    applicationMethod: 'internal',
    postedDate: '2026-09-18T07:00:00Z',
    expiryDate: '2026-11-10T23:59:59Z',
    status: 'published',
    applicantCount: 88,
    viewsCount: 1300,
  },
];

// ==========================================
// 2. VERIFIED FULL-TIME CAREER JOBS
// (Corporate Recruitment from Entry to Mid-Level)
// ==========================================
export const defaultFulltimeJobs: Job[] = [
  {
    id: 'ft_1',
    title: 'Software Development Engineer 1 (Frontend SDE-1)',
    company: 'PhonePe',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 1200000,
    salaryMax: 1800000,
    salaryCurrency: 'INR',
    skillsRequired: ['React 19', 'TypeScript', 'State Management', 'Web Vitals', 'REST APIs', 'Jest'],
    description: 'PhonePe is seeking high-performing Frontend Engineers to join our core consumer applications group. You will architect robust, fault-tolerant web interfaces handling over 150 million daily transactions.',
    responsibilities: [
      'Author scalable and accessible React UI components with TypeScript',
      'Benchmark and minimize bundle sizes, utilizing modern code splitting and tree shaking',
      'Partner with product managers and UX researchers to create delightful checkout journeys',
      'Participate in comprehensive code reviews and mentor junior interns',
    ],
    requirements: [
      '0-2 years of software engineering experience or exemplary open-source contributions',
      'Deep fluency with JavaScript (ES2023+), asynchronous programming, and DOM APIs',
      'Solid problem solving and knowledge of basic algorithms and data structures',
    ],
    benefits: [
      'High base pay + generous stock options (ESOPs)',
      'Full family medical coverage including dependent parents',
      'Annual tech gear reimbursement ₹60,000',
      'Continuous learning budget for conferences and certifications',
    ],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T10:00:00Z',
    expiryDate: '2026-12-01T23:59:59Z',
    status: 'published',
    applicantCount: 142,
    viewsCount: 2200,
  },
  {
    id: 'ft_2',
    title: 'Backend Systems Engineer (Node.js & Go)',
    company: 'Razorpay Engineering',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 1400000,
    salaryMax: 2200000,
    salaryCurrency: 'INR',
    skillsRequired: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'Kafka', 'Docker'],
    description: 'Build mission-critical payment settlement and reconciliation engines. You will design distributed services that process high-concurrency transactions with strict zero-loss consistency.',
    responsibilities: [
      'Design and deploy microservices with Node.js and Go',
      'Ensure 99.99% system availability through automated failover and health checks',
      'Write optimized SQL queries and manage distributed caching with Redis',
    ],
    requirements: [
      'B.Tech / MCA in Computer Science with 0-2 years experience',
      'Clear understanding of ACID properties, database isolation levels, and concurrency control',
      'Hands-on experience building REST or gRPC backend services',
    ],
    benefits: ['Competitive compensation + ESOPs', 'Flexible hybrid policy', 'Health and wellness allowances'],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-16T14:00:00Z',
    expiryDate: '2026-11-30T23:59:59Z',
    status: 'published',
    applicantCount: 98,
    viewsCount: 1650,
  },
  {
    id: 'ft_3',
    title: 'Senior Accounts Executive & Tally ERP Lead',
    company: 'Tata Consultancy Services (TCS)',
    companyLogo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=128&auto=format&fit=crop&q=80',
    location: 'Mumbai, Maharashtra',
    workplaceType: 'On-site',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 450000,
    salaryMax: 650000,
    salaryCurrency: 'INR',
    skillsRequired: ['Tally Prime ERP', 'GST Filing (GSTR-1/3B)', 'TDS Compliance', 'BRS', 'Corporate Audit'],
    description: 'TCS Corporate Finance is hiring Accounts Executives to supervise statutory compliance, voucher posting, and ledger reconciliation across enterprise subsidiaries.',
    responsibilities: [
      'Oversee day-to-day voucher entries and verify internal invoices against purchase orders',
      'Lead monthly GST return preparation (GSTR-1, GSTR-3B) and electronic way bills (E-Way)',
      'Prepare statutory audit documentation, balance sheet schedules, and depreciation registers',
    ],
    requirements: [
      'B.Com / M.Com / BBA Finance or CA Intermediate',
      'Proficiency in Tally Prime ERP with practical mastery of GST accounting',
      'Strong grasp of TDS sections, quarterly challans, and Form 16/16A generation',
    ],
    benefits: [
      'Annual performance bonus + gratuity benefits',
      'Comprehensive hospital insurance and corporate pension plan',
      'Clear career advancement roadmap to Senior Financial Analyst',
    ],
    source: 'Company Partner',
    applicationMethod: 'internal',
    postedDate: '2026-09-15T11:00:00Z',
    expiryDate: '2026-11-20T23:59:59Z',
    status: 'published',
    applicantCount: 54,
    viewsCount: 910,
  },
  {
    id: 'ft_4',
    title: 'Associate Cloud DevOps Engineer (AWS & Terraform)',
    company: 'Apex Cloud Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=128&auto=format&fit=crop&q=80',
    location: 'Hyderabad / Remote',
    workplaceType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 700000,
    salaryMax: 1050000,
    salaryCurrency: 'INR',
    skillsRequired: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    description: 'Apex Cloud is looking for an Associate DevOps Engineer to automate cloud infrastructure and streamline deployment pipelines for high-growth SaaS applications.',
    responsibilities: [
      'Provision AWS resources (VPC, EKS, RDS, S3) using declarative Terraform configurations',
      'Maintain automated GitHub Actions and GitLab CI deployment workflows',
      'Monitor application latency and error rates using CloudWatch and Datadog',
    ],
    requirements: [
      'Hands-on experience deploying containerized services with Docker',
      'Understanding of cloud security groups, IAM roles, and least privilege access',
      'Familiarity with bash scripting and Linux system administration',
    ],
    benefits: ['100% remote work flexibility', 'High-end developer laptop', 'Annual home office upgrade grant'],
    source: 'Admin Verified',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T08:00:00Z',
    expiryDate: '2026-11-25T23:59:59Z',
    status: 'published',
    applicantCount: 77,
    viewsCount: 1220,
  },
  {
    id: 'ft_5',
    title: 'QA Automation Engineer (Playwright & TypeScript)',
    company: 'Innovatech Digital Labs',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=128&auto=format&fit=crop&q=80',
    location: 'Pune / Hybrid',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 600000,
    salaryMax: 900000,
    salaryCurrency: 'INR',
    skillsRequired: ['Playwright', 'TypeScript', 'API Testing', 'Postman', 'CI/CD', 'JIRA'],
    description: 'Help build a culture of continuous quality by writing modern end-to-end automation test suites for enterprise web applications using Playwright and TypeScript.',
    responsibilities: [
      'Design, write, and maintain automated UI and API test cases with Playwright',
      'Integrate test runs into GitHub Actions pipelines to block regressions before production',
      'Collaborate with developers to improve application testability and accessibility selectors',
    ],
    requirements: [
      'Solid command over TypeScript/JavaScript and asynchronous code',
      'Familiarity with test frameworks (Playwright, Cypress, or Jest)',
      'Analytical mindset with strong bug tracking and diagnostic skills',
    ],
    benefits: ['Competitive compensation', 'Hybrid work policy', 'Learning budget and paid certifications'],
    source: 'Skillora Direct',
    applicationMethod: 'internal',
    postedDate: '2026-09-16T15:30:00Z',
    expiryDate: '2026-11-18T23:59:59Z',
    status: 'published',
    applicantCount: 46,
    viewsCount: 780,
  },
];

// ==========================================
// 3. STUDENT COMPETITIONS & HACKATHONS
// (Skillora Arena: National Hackathons, Case Competitions & PPO Tracks)
// ==========================================
export const defaultCompetitions: Competition[] = [
  {
    id: 'comp_1',
    title: 'National Full-Stack Innovation Hackathon 2026',
    subtitle: 'Build Scalable Digital Solutions for Indian Enterprise & Consumer Tech',
    category: 'Hackathon',
    organizer: 'Skillora Enterprise Tech Guild & Partner Unicorns',
    organizerLogo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=128&auto=format&fit=crop&q=80',
    bannerGradient: 'from-indigo-600 via-purple-600 to-pink-600',
    prizePool: '₹3,00,000 Cash Pool + PPO',
    stipendOrPPO: 'Fast-Track PPO Interviews for Top 10 Teams',
    registrationDeadline: '2026-10-25T23:59:59Z',
    startDate: '2026-10-28T09:00:00Z',
    endDate: '2026-10-30T18:00:00Z',
    teamSize: '1 - 4 Members',
    eligibility: 'All Engineering & Degree Students (Batches 2024, 2025, 2026, 2027)',
    registeredCount: 1420,
    mode: 'Online',
    description: 'The National Full-Stack Innovation Hackathon is a premier 48-hour online sprint inviting student innovators to architect production-ready web solutions. Problem statements span FinTech payments, AI productivity, and automated logistics. Top finalists present live to engineering leaders.',
    rounds: [
      {
        roundNumber: 1,
        name: 'Idea Submission & System Architecture Deck',
        type: 'Online Submission',
        description: 'Submit a 5-slide PDF outlining your project problem statement, proposed tech stack (React/Node/Python), database schema, and wireframe.',
        timeline: 'Deadline: Oct 25, 2026',
      },
      {
        roundNumber: 2,
        name: '48-Hour Live Build & GitHub Evaluation',
        type: 'Hackathon Sprint',
        description: 'Shortlisted teams build functional working prototypes. Code repositories are evaluated on clean architecture, commit velocity, and test coverage.',
        timeline: 'Oct 28 - Oct 30, 2026',
      },
      {
        roundNumber: 3,
        name: 'Grand Finale & Live Jury Pitch',
        type: 'Live Virtual Demo',
        description: 'Top 10 teams pitch 7-minute live product demos to CTOs and Senior Engineering Directors followed by Q&A.',
        timeline: 'Nov 02, 2026',
      },
    ],
    perks: [
      '1st Place: ₹1,50,000 Cash + Guaranteed SDE-1 Interview Slots',
      '2nd Place: ₹90,000 Cash + Priority Referral Badges',
      '3rd Place: ₹60,000 Cash + Skillora Diamond Lifetime Access',
      'All Participants: Official Verified Certificate of Participation',
    ],
    skills: ['React', 'Node.js', 'Python', 'System Architecture', 'UI/UX', 'Cloud APIs'],
    isLive: true,
    featured: true,
  },
  {
    id: 'comp_2',
    title: 'Algorithmic Speed Sprint & DSA Battle Arena',
    subtitle: 'Pure Problem Solving, Speed Optimization & Clean Code Challenge',
    category: 'Coding Sprint',
    organizer: 'Skillora Competitive Programming Council',
    organizerLogo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=128&auto=format&fit=crop&q=80',
    bannerGradient: 'from-blue-600 via-cyan-600 to-teal-500',
    prizePool: '₹1,50,000 Cash + Direct SDE Interviews',
    stipendOrPPO: 'Direct Technical Interview Referrals at Top Tech Firms',
    registrationDeadline: '2026-10-15T23:59:59Z',
    startDate: '2026-10-18T14:00:00Z',
    endDate: '2026-10-18T17:00:00Z',
    teamSize: 'Individual (1 Member)',
    eligibility: 'Open to all college students and early-career engineers',
    registeredCount: 2850,
    mode: 'Online',
    description: 'A 3-hour high-octane coding contest featuring 5 algorithmic challenges ranging from medium graph traversals to dynamic programming and string algorithms. Solutions are evaluated on runtime complexity, memory consumption, and edge case resilience.',
    rounds: [
      {
        roundNumber: 1,
        name: '3-Hour Algorithmic Assessment',
        type: 'Online Code Arena',
        description: 'Solve 5 algorithmic problems on our test-runner. Plagiarism checks and automated timing enforce fair competition.',
        timeline: 'Oct 18, 2026 (2:00 PM - 5:00 PM IST)',
      },
    ],
    perks: [
      'Rank 1: ₹75,000 Cash Prize + Trophy',
      'Rank 2: ₹45,000 Cash Prize',
      'Rank 3: ₹30,000 Cash Prize',
      'Top 50: Direct Placement Referral Recommendations to Partner Companies',
    ],
    skills: ['Data Structures', 'Algorithms', 'Time & Space Complexity', 'C++', 'Java', 'Python'],
    isLive: true,
    featured: true,
  },
  {
    id: 'comp_3',
    title: 'Fintech & Corporate Ledger Analytics Case Challenge',
    subtitle: 'Solve Real Corporate Accounting, GST Reconciliation & Audit Roadblocks',
    category: 'Case Challenge',
    organizer: 'National Accounting & Financial Analytics Guild',
    organizerLogo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=128&auto=format&fit=crop&q=80',
    bannerGradient: 'from-amber-600 via-orange-600 to-rose-600',
    prizePool: '₹1,00,000 Cash + Corporate Internship',
    stipendOrPPO: 'Paid Internship at Big 4 & Consulting Firms',
    registrationDeadline: '2026-11-05T23:59:59Z',
    startDate: '2026-11-08T10:00:00Z',
    endDate: '2026-11-12T18:00:00Z',
    teamSize: '1 - 3 Members',
    eligibility: 'B.Com, M.Com, BBA Finance, CA/CMA Aspirants & MBA Students',
    registeredCount: 780,
    mode: 'Online',
    description: 'Analyze real-world balance sheet discrepancies, identify tax leakage in multi-branch retail GST datasets, and build an automated Tally reconciliation model to impress corporate audit juries.',
    rounds: [
      {
        roundNumber: 1,
        name: 'Financial Ledger & Statutory Quiz Prelims',
        type: 'Timed MCQ & Calculations',
        description: '25 high-yield accounting scenario questions testing GST input tax credit, TDS sections, and voucher rectifications.',
        timeline: 'Nov 08, 2026',
      },
      {
        roundNumber: 2,
        name: 'Case Study Deck & Tally Solution',
        type: 'Case Presentation',
        description: 'Download the comprehensive case study and submit an executive financial recovery plan with Excel & Tally Prime schedules.',
        timeline: 'Nov 12, 2026',
      },
    ],
    perks: [
      'Winner Team: ₹50,000 Cash + Paid Corporate Internship',
      'Runner Up: ₹30,000 Cash',
      '2nd Runner Up: ₹20,000 Cash',
      'All Finalists: Corporate Accounting Certificate of Excellence',
    ],
    skills: ['Tally Prime', 'GST Law', 'TDS Filings', 'Financial Modeling', 'Corporate Audit'],
    isLive: true,
  },
  {
    id: 'comp_4',
    title: 'AI Productivity & Autonomous Agent Sprint',
    subtitle: 'Build Next-Gen Developer Tools, Code Assistants & Knowledge Bots',
    category: 'Innovation Contest',
    organizer: 'Skillora AI Research Lab',
    organizerLogo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=128&auto=format&fit=crop&q=80',
    bannerGradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    prizePool: '₹2,50,000 Prize Pool + $5,000 Cloud Compute',
    stipendOrPPO: 'AI Research Fellowship & SDE-1 Offers',
    registrationDeadline: '2026-11-15T23:59:59Z',
    startDate: '2026-11-18T09:00:00Z',
    endDate: '2026-11-20T21:00:00Z',
    teamSize: '1 - 3 Members',
    eligibility: 'All college students with enthusiasm for AI and Web technologies',
    registeredCount: 1640,
    mode: 'Hybrid',
    description: 'Harness modern AI models to build functional applications that automate complex human workflows, such as smart resume analyzers, interactive coding tutors, and database query translators.',
    rounds: [
      {
        roundNumber: 1,
        name: 'Proposal & Wireframe Review',
        type: 'Online Submission',
        description: 'Submit your solution concept, prompt engineering strategy, and API design.',
        timeline: 'Nov 15, 2026',
      },
      {
        roundNumber: 2,
        name: '48-Hour Live Prototype Build',
        type: 'Hybrid Hackathon',
        description: 'Build your working demo with live public URL and GitHub repository.',
        timeline: 'Nov 18 - 20, 2026',
      },
    ],
    perks: [
      'Champion Team: ₹1,25,000 Cash + Cloud Credits',
      'Runner-Up: ₹75,000 Cash',
      'Best UI/UX Award: ₹50,000 Cash',
      'Direct interview calls for AI Software Engineer roles',
    ],
    skills: ['Python', 'FastAPI', 'React', 'RAG Pipelines', 'Prompt Architecture', 'APIs'],
    isLive: true,
  },
];

// ==========================================
// 4. CODING ARENA & ALGORITHMIC CHALLENGES
// (Interactive Sandbox with Test Cases, Constraints & Stubs)
// ==========================================
export const defaultAlgorithmicExercises: Exercise[] = [
  {
    id: 'algo_1',
    technology: 'JavaScript / Python',
    topic: 'Arrays & Hash Maps',
    title: 'Two Sum - Target Index Finder',
    difficulty: 'Beginner',
    type: 'code',
    acceptanceRate: '84.2%',
    tags: ['Array', 'Hash Table', 'Time Complexity O(N)'],
    problemStatement: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.
You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
      'Optimal Solution: O(N) time complexity using a Hash Map.',
    ],
    initialCode: `function twoSum(nums, target) {
  // Write your code here
  // Return an array of two indices [i, j]
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
    testCases: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'nums[1] + nums[2] == 2 + 4 = 6.',
      },
      {
        input: 'nums = [3, 3], target = 6',
        output: '[0, 1]',
        explanation: 'nums[0] + nums[1] == 3 + 3 = 6.',
      },
    ],
    explanation: 'By using a Hash Map to store previously visited values and their indices, we can check in O(1) time if the required complement (target - current) has already been seen. This achieves linear O(N) time and O(N) space, vastly superior to the O(N^2) brute-force nested loop.',
    hint: 'As you iterate through the array, calculate complement = target - nums[i]. Check if this complement exists in a hash table.',
  },
  {
    id: 'algo_2',
    technology: 'JavaScript / Python',
    topic: 'Stacks & String Processing',
    title: 'Valid Parentheses & Bracket Matching',
    difficulty: 'Beginner',
    type: 'code',
    acceptanceRate: '79.5%',
    tags: ['Stack', 'String', 'Core Data Structures'],
    problemStatement: `Given a string \`s\` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only: ()[]{}',
    ],
    initialCode: `function isValid(s) {
  // Write your code here
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.length === 0 || stack.pop() !== map[char]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}`,
    testCases: [
      {
        input: 's = "()"',
        output: 'true',
        explanation: 'The parentheses match correctly.',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
        explanation: 'All three pairs close in correct order.',
      },
      {
        input: 's = "(]"',
        output: 'false',
        explanation: 'Mismatched closing bracket.',
      },
      {
        input: 's = "([)]"',
        output: 'false',
        explanation: 'Interleaved invalid closing order.',
      },
    ],
    explanation: 'A Last-In, First-Out (LIFO) stack is the textbook data structure for bracket matching. We push opening brackets and pop them when matching closing brackets appear. If the stack is empty at the end and no mismatch occurs, the string is valid.',
    hint: 'Use a stack. Whenever you encounter a closing bracket, the top element of the stack MUST be its corresponding opening bracket.',
  },
  {
    id: 'algo_3',
    technology: 'JavaScript / Python',
    topic: 'Sliding Window',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Intermediate',
    type: 'code',
    acceptanceRate: '67.8%',
    tags: ['Sliding Window', 'Hash Table', 'String'],
    problemStatement: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.',
      'Optimal Solution: O(N) using a two-pointer sliding window.',
    ],
    initialCode: `function lengthOfLongestSubstring(s) {
  let maxLength = 0;
  let left = 0;
  const seen = new Map();
  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (seen.has(char) && seen.get(char) >= left) {
      left = seen.get(char) + 1;
    }
    seen.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
}`,
    testCases: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.',
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3. Notice that "pwke" is a subsequence and not a substring.',
      },
    ],
    explanation: 'A sliding window with left and right pointers maintains the current substring. A hash map stores the most recent index of each character. When a duplicate is encountered inside the active window, the left pointer jumps past the duplicate index.',
    hint: 'Use a dynamic sliding window. Expand the right boundary until you see a duplicate, then contract the left boundary.',
  },
  {
    id: 'algo_4',
    technology: 'JavaScript / Python',
    topic: 'Dynamic Programming',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Beginner',
    type: 'code',
    acceptanceRate: '81.4%',
    tags: ['Array', 'Dynamic Programming', 'Greedy'],
    problemStatement: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i-th\` day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.`,
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^4',
      'Time complexity must be O(N) with O(1) space.',
    ],
    initialCode: `function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (let price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else if (price - minPrice > maxProfit) {
      maxProfit = price - minPrice;
    }
  }
  return maxProfit;
}`,
    testCases: [
      {
        input: 'prices = [7, 1, 5, 3, 6, 4]',
        output: '5',
        explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.',
      },
      {
        input: 'prices = [7, 6, 4, 3, 1]',
        output: '0',
        explanation: 'In this case, no transactions are done and the max profit = 0.',
      },
    ],
    explanation: 'Track the minimum buy price seen so far as you iterate through the list. On each day, compute the profit if sold today (current_price - min_price) and update the maximum profit recorded.',
    hint: 'You cannot sell before you buy. Track the lowest historical price as you scan left-to-right.',
  },
  {
    id: 'algo_5',
    technology: 'JavaScript / Python',
    topic: 'Two Pointers',
    title: 'Container With Most Water',
    difficulty: 'Intermediate',
    type: 'code',
    acceptanceRate: '72.1%',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    problemStatement: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i-th\` line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.`,
    constraints: [
      'n == height.length',
      '2 <= n <= 10^5',
      '0 <= height[i] <= 10^4',
    ],
    initialCode: `function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let maxWater = 0;
  while (left < right) {
    const width = right - left;
    const currentHeight = Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, width * currentHeight);
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return maxWater;
}`,
    testCases: [
      {
        input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
        output: '49',
        explanation: 'The max area is between index 1 (height 8) and index 8 (height 7). Area = min(8, 7) * (8 - 1) = 7 * 7 = 49.',
      },
      {
        input: 'height = [1, 1]',
        output: '1',
        explanation: 'Area = min(1, 1) * 1 = 1.',
      },
    ],
    explanation: 'Two pointers start at the leftmost and rightmost boundaries. The area is constrained by the shorter wall. Moving the pointer with the shorter wall inwards provides the only possibility of finding a taller wall to offset the reduced width.',
    hint: 'Start with the widest container (pointers at extremes) and greedily advance the pointer with the shorter height.',
  },
  {
    id: 'algo_6',
    technology: 'JavaScript / TypeScript',
    topic: 'Frontend Engineering',
    title: 'Custom Debounce Function Implementation',
    difficulty: 'Intermediate',
    type: 'code',
    acceptanceRate: '75.0%',
    tags: ['JavaScript', 'Closures', 'Async / Timers', 'Frontend System Design'],
    problemStatement: `Implement a \`debounce(fn, delay)\` utility function.

When the returned debounced function is invoked multiple times in rapid succession, it should cancel prior pending executions and only execute the original function \`fn\` after \`delay\` milliseconds have elapsed since the last invocation.`,
    constraints: [
      'Must preserve function arguments and `this` context',
      'Must return a cleanup / cancel mechanism or cancel prior timeouts',
    ],
    initialCode: `function debounce(fn, delay) {
  let timerId = null;
  return function(...args) {
    if (timerId) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}`,
    testCases: [
      {
        input: 'Calls at 0ms, 50ms, 100ms with delay = 200ms',
        output: 'Single execution at 300ms with latest arguments',
        explanation: 'Only the invocation after 100ms fires after the 200ms quiet period.',
      },
    ],
    explanation: 'Debouncing uses closure state to retain the active `timerId`. Each call clears the previous timer with `clearTimeout` before launching a new `setTimeout`.',
    hint: 'Use a closure to hold the timeout ID. Clear it each time the debounced function is called.',
  },
];

// ==========================================
// 5. CONCEPT & OUTPUT EVALUATOR EXERCISES
// (Code Analysis & Technical Reasoning with In-Depth Explanations)
// ==========================================
export const defaultConceptExercises: Exercise[] = [
  {
    id: 'conc_1',
    technology: 'JavaScript',
    topic: 'Event Loop & Microtasks',
    title: 'Event Loop Execution Order: Promise vs setTimeout',
    difficulty: 'Intermediate',
    type: 'mcq',
    problemStatement: `What is the logged output sequence of the following JavaScript code snippet?

\`\`\`javascript
console.log('1');

setTimeout(() => {
  console.log('2');
}, 0);

Promise.resolve().then(() => {
  console.log('3');
}).then(() => {
  console.log('4');
});

console.log('5');
\`\`\``,
    options: [
      '1, 5, 3, 4, 2',
      '1, 2, 3, 4, 5',
      '1, 5, 2, 3, 4',
      '1, 3, 4, 5, 2',
    ],
    correctOptionIndex: 0,
    explanation: `Detailed Event Loop Execution Flow:
1. Synchronous code executes first: '1' is logged, then '5' is logged.
2. The \`setTimeout\` callback is dispatched to the Macrotask (Task) queue.
3. The \`Promise.resolve().then()\` callbacks enter the Microtask queue.
4. After synchronous execution completes, the engine exhausts ALL microtasks before touching macrotasks. Thus '3' and '4' execute.
5. Finally, the next macrotask runs, logging '2'.
Result: 1, 5, 3, 4, 2.`,
    hint: 'Remember that microtasks (Promises, queueMicrotask) have strict priority over macrotasks (setTimeout, setInterval).',
  },
  {
    id: 'conc_2',
    technology: 'JavaScript',
    topic: 'Closures & Scoping',
    title: 'Loop Variable Capture in Asynchronous Callbacks',
    difficulty: 'Beginner',
    type: 'mcq',
    problemStatement: `What will be printed to the console when the following code executes?

\`\`\`javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 100);
}
\`\`\``,
    options: [
      '3, 3, 3 followed by 0, 1, 2',
      '0, 1, 2 followed by 0, 1, 2',
      '3, 3, 3 followed by 3, 3, 3',
      'Undefined, undefined, undefined',
    ],
    correctOptionIndex: 0,
    explanation: `Key Difference between 'var' and 'let':
- \`var\` is function-scoped (or globally scoped). All three timeout callbacks share the identical reference to \`i\`. By the time 100ms elapses, the loop has completed and \`i === 3\`. So it logs '3, 3, 3'.
- \`let\` is block-scoped. Each iteration creates a distinct binding and closure for \`j\`. The callbacks capture 0, 1, and 2 respectively.`,
    hint: 'Consider how `var` shares one binding across all loop iterations, whereas `let` creates a fresh lexical binding per iteration.',
  },
  {
    id: 'conc_3',
    technology: 'React',
    topic: 'Hooks & Dependency Tracking',
    title: 'Preventing Infinite Render Loops in useEffect',
    difficulty: 'Intermediate',
    type: 'mcq',
    problemStatement: `Why does the following React component trigger an infinite re-render loop?

\`\`\`javascript
function UserProfile({ userId }) {
  const [data, setData] = useState(null);
  const options = { timeout: 5000, cache: true };

  useEffect(() => {
    fetchUserData(userId, options).then(res => setData(res));
  }, [options, userId]);

  return <div>{data?.name}</div>;
}
\`\`\``,
    options: [
      'Object literal `options` creates a new memory reference on every render, failing Object.is equality in useEffect.',
      'fetchUserData is an asynchronous call which is disallowed inside useEffect without useMemo.',
      'useState cannot hold object states received from promises.',
      'userId must be passed through useRef to avoid memory leaks.',
    ],
    correctOptionIndex: 0,
    explanation: 'In JavaScript, object literals `{ ... }` instantiate a brand new memory reference on every render pass. When React checks `[options, userId]`, `Object.is(prevOptions, nextOptions)` returns false every time. This re-triggers the effect, calling `setData`, which triggers a new render, creating a fresh `options` object, repeating infinitely. Solution: wrap `options` in `useMemo` or hoist it outside the component.',
    hint: 'Look at how object literals are evaluated in JavaScript and how React tests dependency arrays with Object.is equality.',
  },
  {
    id: 'conc_4',
    technology: 'Python',
    topic: 'Functions & Default Arguments',
    title: 'The Mutable Default Argument Trap in Python',
    difficulty: 'Intermediate',
    type: 'mcq',
    problemStatement: `What will be the output of running this Python script?

\`\`\`python
def append_to_list(val, my_list=[]):
    my_list.append(val)
    return my_list

print(append_to_list(1))
print(append_to_list(2))
print(append_to_list(3, []))
print(append_to_list(4))
\`\`\``,
    options: [
      '[1], [1, 2], [3], [1, 2, 4]',
      '[1], [2], [3], [4]',
      '[1], [1, 2], [1, 2, 3], [1, 2, 3, 4]',
      'TypeError: default value cannot be modified',
    ],
    correctOptionIndex: 0,
    explanation: 'In Python, default parameter expressions are evaluated ONCE at function definition time, NOT at invocation time. Because lists are mutable, all calls that do not provide their own `my_list` mutate the exact same list instance in memory. In call 3, an explicit `[]` is passed, leaving the default list intact. Call 4 appends to the original shared list `[1, 2]`, resulting in `[1, 2, 4]`. Idiomatic fix: `def fn(val, my_list=None): if my_list is None: my_list = []`.',
    hint: 'When does Python evaluate default parameter expressions: at definition time or at call time?',
  },
  {
    id: 'conc_5',
    technology: 'SQL',
    topic: 'Joins & Null Handling',
    title: 'LEFT JOIN with WHERE Filter vs ON Predicate',
    difficulty: 'Intermediate',
    type: 'mcq',
    problemStatement: `Given tables \`departments\` and \`employees\`, how does Query A differ in behavior from Query B?

\`\`\`sql
-- Query A
SELECT d.name, e.salary 
FROM departments d
LEFT JOIN employees e ON d.id = e.dept_id AND e.salary > 50000;

-- Query B
SELECT d.name, e.salary 
FROM departments d
LEFT JOIN employees e ON d.id = e.dept_id
WHERE e.salary > 50000;
\`\`\``,
    options: [
      'Query A returns all departments (with NULL for employees with salary <= 50000); Query B excludes departments with no qualifying employees, converting the LEFT JOIN into an INNER JOIN.',
      'Query A will fail with a syntax error because WHERE clauses are mandatory for filtering.',
      'Both queries produce identical results in modern SQL engines.',
      'Query B will duplicate departments for every salary row.',
    ],
    correctOptionIndex: 0,
    explanation: 'In a LEFT JOIN, placing a condition in the `ON` clause filters the rows from the right table BEFORE joining; unmatched left table rows still appear with NULLs. In contrast, placing a condition on the right table in the `WHERE` clause (`WHERE e.salary > 50000`) filters rows AFTER the join, which discards any row where `e.salary IS NULL`, effectively downgrading the LEFT JOIN to an INNER JOIN.',
    hint: 'Notice that if a department has no employees, `e.salary` is NULL. What does `NULL > 50000` evaluate to in a WHERE clause?',
  },
];

// ==========================================
// 6. ATS RESUME TEMPLATES
// (Pre-Formatted, Keyword-Optimized ATS Standard Blueprints)
// ==========================================
export const defaultAtsResumeTemplates = [
  {
    id: 'ats_tmpl_sde',
    title: 'Full-Stack Software Engineer (ATS Standard)',
    targetRole: 'Junior / Mid-Level Software Engineer',
    matchScore: 94,
    description: 'Clean, chronological single-column template optimized for automated ATS parsers (Taleo, Workday, Greenhouse). Zero graphical bars or multi-column traps.',
    content: `# ALEX R. SHARMA
Bengaluru, Karnataka | +91 98765 43210 | student@skillora.com | github.com/alex-sharma | alexsharma.dev

## PROFESSIONAL SUMMARY
Results-driven Full-Stack Engineer with demonstrable proficiency in React 19, TypeScript, and Node.js microservices. Proven track record architecting high-throughput REST APIs and optimizing frontend Core Web Vitals to deliver sub-second page loads. Certified Skillora Core Software Developer.

## TECHNICAL SKILLS
- Languages: TypeScript, JavaScript (ES6+), Python, SQL, HTML5, CSS3
- Frontend: React.js, Next.js, Tailwind CSS, Redux Toolkit, React Query, Webpack/Vite
- Backend & Database: Node.js, Express, FastAPI, PostgreSQL, Redis, MongoDB
- Cloud & DevOps: Docker, Git, GitHub Actions, AWS (S3, EC2), Postman, Linux

## PROFESSIONAL EXPERIENCE & INTERNSHIPS
Software Engineering Intern | Razorpay Tech Labs | Feb 2026 - Present
- Engineered responsive payment checkout widgets in React 19 used by 50,000+ active merchants, reducing checkout abandonment by 14%.
- Developed idempotent webhook processing handlers in Node.js, decreasing transaction verification latency from 850ms to 240ms.
- Authored comprehensive unit and integration test suites using Jest, increasing code test coverage from 68% to 92%.

Junior Developer Intern | Apex Cloud Solutions | Aug 2025 - Dec 2025
- Architected RESTful microservices using Node.js and PostgreSQL to process multi-tenant audit events.
- Optimized database query execution plans and implemented Redis caching, reducing API response times by 38%.

## KEY TECHNICAL PROJECTS
Enterprise Job Application & Career Portal (React, TypeScript, Express, PostgreSQL)
- Developed a full-featured placement and career portal featuring AI resume optimization, live quiz assessments, and referral tracking.
- Implemented JWT authentication with refresh tokens and role-based access control (RBAC).

High-Performance Real-Time Code Execution Arena (JavaScript, Docker, WebSockets)
- Built an interactive browser coding sandbox evaluating JavaScript and Python algorithmic solutions with automated test case validation.

## EDUCATION & CERTIFICATIONS
- Bachelor of Technology (B.Tech) in Computer Science & Engineering | CGPA: 8.8/10.0 (2022 - 2026)
- Certified Skillora Full-Stack Software Engineer (Score: 96%)
- AWS Certified Cloud Practitioner`,
  },
  {
    id: 'ats_tmpl_fresher',
    title: 'College Graduate / Fresher Placement Standard',
    targetRole: 'Graduate Trainee / Junior Developer',
    matchScore: 91,
    description: 'Perfect for campus recruitment drives, off-campus hiring, and entry-level engineering applications. Emphasizes projects, technical coursework, and hackathons.',
    content: `# PRIYA PATEL
Pune, Maharashtra | +91 98765 12345 | priya.patel@example.com | github.com/priyapatel-tech

## CAREER OBJECTIVE
Enthusiastic Computer Science graduate seeking an entry-level Software Development role. Strong foundation in Data Structures, Object-Oriented Programming, and Modern JavaScript. Passionate about building reliable web applications and contributing to high-velocity engineering teams.

## TECHNICAL PROFICIENCIES
- Core CS: Data Structures & Algorithms, Object-Oriented Programming (OOP), Operating Systems, DBMS, Computer Networks
- Programming: C++, Java, JavaScript, Python, SQL
- Web Development: React, HTML5, CSS3, Tailwind CSS, Express.js
- Developer Tools: Git, GitHub, VS Code, Postman

## ACADEMIC PROJECTS
Collaborative Code Review & Snippet Sharing Hub (MERN Stack)
- Built a web portal allowing students to share and review code snippets with syntax highlighting and comment threads.
- Implemented real-time updates using WebSockets and designed normalized MongoDB schemas.

Automated Quiz & Certificate Generation System (React & TypeScript)
- Created a 50-question technical assessment engine with timer countdown, negative marking, and instant PDF certificate generation.
- Achieved 100% responsive layout across mobile and desktop devices.

## ACHIEVEMENTS & COMPETITIONS
- Winner, National Full-Stack Innovation Hackathon 2026 (1st place among 350+ competing teams).
- Solved 250+ Algorithmic Challenges on Coding Arena (Arrays, Dynamic Programming, Two Pointers).
- Top 5% in Skillora National Engineering Assessment.

## EDUCATION
- B.E. in Information Technology | Pune University | 2022 - 2026 | CGPA: 8.6/10.0
- Higher Secondary School Certificate (12th Standard) | CBSE Board | 92.4%`,
  },
  {
    id: 'ats_tmpl_finance',
    title: 'Corporate Accounts & Tally ERP Executive',
    targetRole: 'Accounts Executive / Junior Financial Analyst',
    matchScore: 95,
    description: 'Tailored for Commerce graduates (B.Com/M.Com/BBA) applying for corporate accounting, GST compliance, and audit assistant roles.',
    content: `# ROHAN G. VERMA
Mumbai, Maharashtra | +91 98765 98765 | rohan.verma@example.com

## PROFESSIONAL SUMMARY
Detail-oriented Accounts Executive with certified mastery in Tally Prime ERP, GST reconciliations, and statutory TDS compliance. Hands-on experience recording multi-currency voucher transactions, performing monthly Bank Reconciliation Statements (BRS), and preparing audit schedules.

## CORE COMPETENCIES
- Accounting & ERP: Tally Prime ERP, Double-Entry Bookkeeping, Ledger Creation, Cost Centers
- Taxation & Compliance: GSTR-1, GSTR-3B, TDS Sections (194C, 194J, 194Q), E-Way Bills
- Financial Operations: Bank Reconciliation (BRS), Accounts Receivable / Payable (AR/AP), Payroll
- Tools: Microsoft Excel (VLOOKUP, XLOOKUP, Pivot Tables, Macros), Google Sheets

## PRACTICAL EXPERIENCE & INTERNSHIPS
Accounts Trainee | Deloitte Advisory Network | Jan 2026 - Present
- Processed 400+ monthly purchase and sales invoices in Tally Prime, verifying supplier GSTIN numbers and input tax credits.
- Reconciled monthly GSTR-2B against Purchase Register, identifying ₹1.2 Lakhs in vendor tax mismatches.
- Prepared weekly Bank Reconciliation Statements across 4 corporate bank accounts with zero discrepancies.

Junior Accounting Assistant | Verma & Associates (Chartered Accountants) | Jun 2025 - Dec 2025
- Managed petty cash registers and voucher postings for 15+ small-business retail clients.
- Assisted audit team in preparing balance sheet schedules and depreciation calculations for statutory tax filing.

## EDUCATION & CERTIFICATIONS
- Bachelor of Commerce (B.Com) - Financial Accounting & Auditing | Mumbai University | 2022 - 2025
- Certified Tally Prime Professional - Grade A+ (Skillora Certified)
- Advanced Corporate Financial Modeling in MS Excel`,
  },
];
