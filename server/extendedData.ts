import {
  Category,
  StaticPage,
  ReferralRequest,
  TutorialCourse,
  InterviewQuestion,
  Quiz,
  Job,
  PaymentGatewayConfig,
} from '../src/types';

export const defaultPaymentGateways: PaymentGatewayConfig[] = [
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
];

export const defaultCategories: Category[] = [
  {
    id: 'cat_frontend',
    name: 'Frontend Development',
    slug: 'frontend',
    icon: 'Layout',
    description: 'React, Next.js, TypeScript, Tailwind CSS, and modern web application interfaces.',
    color: 'from-blue-600 to-indigo-600',
    itemCount: { jobs: 18, tutorials: 3, questions: 45, quizzes: 4 },
    isActive: true,
  },
  {
    id: 'cat_backend',
    name: 'Backend Architecture',
    slug: 'backend',
    icon: 'Server',
    description: 'Node.js, Express, Python FastAPI, Java Spring Boot, and scalable API microservices.',
    color: 'from-emerald-600 to-teal-600',
    itemCount: { jobs: 24, tutorials: 4, questions: 50, quizzes: 4 },
    isActive: true,
  },
  {
    id: 'cat_database',
    name: 'Database Engineering',
    slug: 'database',
    icon: 'Database',
    description: 'PostgreSQL, MySQL, Redis, query optimization, indexing, and transactional integrity.',
    color: 'from-amber-600 to-orange-600',
    itemCount: { jobs: 12, tutorials: 2, questions: 35, quizzes: 3 },
    isActive: true,
  },
  {
    id: 'cat_accounting',
    name: 'Accounting & Tally Prime',
    slug: 'accounting',
    icon: 'Calculator',
    description: 'Double-entry bookkeeping, Tally Prime vouchers, GST taxation, TDS, and corporate financial statements.',
    color: 'from-violet-600 to-purple-600',
    itemCount: { jobs: 16, tutorials: 2, questions: 40, quizzes: 3 },
    isActive: true,
  },
  {
    id: 'cat_devops',
    name: 'Cloud & DevOps',
    slug: 'devops',
    icon: 'Cloud',
    description: 'Docker, CI/CD pipelines, Git collaboration, Linux server administration, and container orchestration.',
    color: 'from-sky-600 to-blue-700',
    itemCount: { jobs: 15, tutorials: 2, questions: 30, quizzes: 2 },
    isActive: true,
  },
  {
    id: 'cat_core_cs',
    name: 'Core CS & Data Structures',
    slug: 'core-cs',
    icon: 'Cpu',
    description: 'Algorithms, complexity analysis, system design, object-oriented design, and design patterns.',
    color: 'from-rose-600 to-pink-600',
    itemCount: { jobs: 20, tutorials: 2, questions: 45, quizzes: 3 },
    isActive: true,
  },
];

export const defaultStaticPages: StaticPage[] = [
  {
    id: 'page_contact',
    slug: 'contact',
    title: 'Contact Us & Student Support',
    summary: 'Reach out to the Skillora academic, placement, and technical assistance teams.',
    content: `## How We Can Assist You

Whether you have inquiries regarding assessment certificates, enterprise hiring partnerships, tutorial curriculum, or subscription billing, our dedicated support engineering desk is here to help.

### Campus & Technology Headquarters
- **Corporate Office**: Skillora Learning Technologies Private Limited, Level 4, Tech Park Boulevard, Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103, India
- **Email Contact**: support@skillora.com / admissions@skillora.com
- **Phone Assistance**: +91 (080) 4567 8900 / +91 8000 123 456 (Monday to Saturday, 9:00 AM – 7:00 PM IST)
- **Response Commitment**: Support requests are typically addressed within 2 to 4 business hours.`,
    metaDescription: 'Get in touch with Skillora for student support, recruiter hiring partnerships, technical queries, and certificate verification assistance.',
    lastUpdated: '2026-09-18T10:00:00.000Z',
    isPublished: true,
  },
  {
    id: 'page_about',
    slug: 'about',
    title: 'About Skillora Career & Skill Platform',
    summary: 'Bridging higher education and enterprise engineering standards through verified assessments.',
    content: `## Our Mission

Skillora was established to solve the critical gap between academic curriculum and production engineering requirements. We provide verified competency tracking, rigorous 50-question master evaluations with tamper-evident digital certificates, and direct industry referrals from alumni working at premier global companies.

### The Skillora Standard
1. **No Rote Memorization**: All tutorials and interview questions are grounded in production architecture, code snippets, and real failure post-mortems.
2. **Authenticated Credentials**: Only candidates scoring 90%+ on our comprehensive timed master assessments receive verifiable credential numbers and QR certificates.
3. **Equitable Placement**: We connect students from tier-1, tier-2, and tier-3 colleges directly with verified alumni referrers at top software firms and accounting enterprises.`,
    metaDescription: 'Learn about Skillora, our curriculum philosophy, verifiable credential system, and student career empowerment framework.',
    lastUpdated: '2026-09-18T10:00:00.000Z',
    isPublished: true,
  },
  {
    id: 'page_privacy',
    slug: 'privacy',
    title: 'Privacy Policy & Student Data Protection',
    summary: 'How Skillora collects, secures, and safeguards student learning records and resume submissions.',
    content: `## Data Privacy & Encryption

At Skillora, your career data, resumes, and test scores belong to you. We implement industry-grade AES-256 encryption at rest and TLS 1.3 in transit.

### Data Usage Principles
- **Resumes**: Resumes submitted to our AI ATS scanner are processed server-side through Google Gemini APIs and are never sold or distributed to third-party data brokers.
- **Payment Information**: All transactions are securely routed through certified RBI-compliant payment gateways (Razorpay, Cashfree, Instamojo) with end-to-end tokenization.
- **Certificate Verification**: Only verification credential codes and certificate validity states are made publicly discoverable to prospective employers.`,
    metaDescription: 'Skillora privacy policy and student data security disclosures.',
    lastUpdated: '2026-09-18T10:00:00.000Z',
    isPublished: true,
  },
  {
    id: 'page_terms',
    slug: 'terms',
    title: 'Terms of Service & Assessment Integrity',
    summary: 'Rules and conditions governing platform usage, assessments, and verifiable certificates.',
    content: `## Platform Terms & Integrity

By accessing Skillora, users agree to maintain strict testing integrity during timed assessments:
1. Candidate must complete master tests without automated bot assistance or unauthorized multi-accounting.
2. Tampering with digital certificates or fabricating credential IDs will result in permanent account suspension and revocation of all issued verification records.
3. Subscriptions provide immediate access to digital learning tools and resume scanners.`,
    metaDescription: 'Skillora terms of service and academic integrity policies.',
    lastUpdated: '2026-09-18T10:00:00.000Z',
    isPublished: true,
  },
];

export const defaultReferralRequests: ReferralRequest[] = [
  {
    id: 'ref_req_101',
    userId: 'usr_student_aarav',
    userFullName: 'Aarav Sharma',
    userEmail: 'student@skillora.com',
    referenceId: 'ref_1',
    company: 'Razorpay',
    jobRole: 'Associate Software Engineer (Frontend)',
    resumeUrl: 'https://skillora.internal/resumes/aarav_frontend_2026.pdf',
    linkedinUrl: 'https://skillora.internal/profiles/aarav-sharma-dev',
    notes: 'Hi Rahul, I recently built a full-stack React application with real-time state management and scored 96% on the Skillora Frontend Master Assessment. I would deeply appreciate a referral for the Associate Frontend Engineer opening.',
    status: 'Referral Submitted',
    submittedAt: '2026-09-15T09:30:00.000Z',
    adminNotes: 'Verified portfolio and certificate score (96%). Referred to Razorpay HR portal on Sept 16.',
  },
  {
    id: 'ref_req_102',
    userId: 'usr_student_aarav',
    userFullName: 'Aarav Sharma',
    userEmail: 'student@skillora.com',
    referenceId: 'ref_2',
    company: 'Swiggy',
    jobRole: 'Junior Backend Developer',
    resumeUrl: 'https://skillora.internal/resumes/aarav_backend.pdf',
    linkedinUrl: 'https://skillora.internal/profiles/aarav-sharma-dev',
    notes: 'Excited about high-scale distributed systems and order routing pipelines. Scored 92% on the Node.js/PostgreSQL test.',
    status: 'Pending Review',
    submittedAt: '2026-09-17T14:15:00.000Z',
  },
];

export const tallyTutorial: TutorialCourse = {
  id: 'tut_tally_accounting',
  title: 'Tally Prime & Corporate Accounting Complete Course',
  slug: 'tally-prime-corporate-accounting',
  technology: 'Tally Prime & Accounting',
  category: 'Core CS',
  description: 'Complete hands-on masterclass in corporate double-entry accounting, Tally Prime shortcut navigation, ledger groupings, voucher creation, GST taxation (CGST, SGST, IGST), TDS deductions, and financial statement generation.',
  level: 'Beginner',
  icon: 'Calculator',
  estimatedHours: 18,
  published: true,
  modules: [
    {
      id: 'mod_tally_1',
      title: 'Module 1: Principles of Accounting & Double-Entry System',
      description: 'Understanding the fundamentals of commercial bookkeeping, debit and credit mechanics, and the three golden rules of accounting.',
      order: 1,
      lessons: [
        {
          id: 'les_tally_1_1',
          title: 'The 3 Golden Rules of Accounting & Journal Entries',
          slug: 'golden-rules-accounting-journal-entries',
          order: 1,
          durationMinutes: 40,
          content: `Accounting is the language of business. Every financial transaction has a dual effect: one debit and one corresponding credit of equal value.

The 3 Golden Rules of Accounting:
1. Personal Accounts (Persons, Firms, Companies, Bank Accounts):
   - Rule: Debit the Receiver, Credit the Giver.
   - Example: Paid ₹25,000 to Sharma Suppliers by Bank Transfer.
     Debit: Sharma Suppliers A/c (Receiver)
     Credit: HDFC Bank A/c (Giver)

2. Real Accounts (Tangible & Intangible Assets: Cash, Machinery, Building, Goodwill, Patents):
   - Rule: Debit what comes in, Credit what goes out.
   - Example: Purchased Office Furniture for Cash ₹15,000.
     Debit: Furniture A/c (What comes in)
     Credit: Cash A/c (What goes out)

3. Nominal Accounts (Expenses, Losses, Incomes, Gains):
   - Rule: Debit all Expenses and Losses, Credit all Incomes and Gains.
   - Example: Paid Office Rent ₹30,000 via Cheque; Received Interest ₹4,500.
     Debit: Rent Expense A/c (Expense)
     Credit: Bank A/c (Giver)
     Debit: Bank A/c (Receiver)
     Credit: Interest Income A/c (Income)`,
          concepts: [
            'Dual Aspect Principle: Assets = Liabilities + Capital (Equity)',
            'Distinction between Personal, Real, and Nominal Accounts',
            'Drafting compound journal entries with GST components',
            'Chronological recording in the General Journal',
          ],
          codeExample: {
            language: 'text',
            code: `// Practical Journal Voucher Representation
Date: 01-April-2026 | Voucher No: JV/2026/001

Particulars                                Debit (₹)     Credit (₹)
-------------------------------------------------------------------
Office Computers & Equipment A/c   Dr.     1,50,000
Input CGST @ 9% A/c                Dr.       13,500
Input SGST @ 9% A/c                Dr.       13,500
   To Dell Technologies India Pvt Ltd               1,77,000
(Being purchase of 2 Dell Latitude laptops with 18% GST vide Tax Invoice #DEL-8821)
-------------------------------------------------------------------`,
            output: 'Verified balanced entry: Total Debits (₹1,77,000) = Total Credits (₹1,77,000).',
          },
          bestPractices: [
            'Always write a clear and concise narration explaining the transaction and invoice reference',
            'Verify that tax ledgers (Input GST vs Output GST) are correctly separated',
            'Ensure asset capitalization entries include freight and installation expenses directly in asset cost',
          ],
          commonMistakes: [
            'Treating purchase of fixed assets as nominal Purchase Account instead of the specific Asset Account',
            'Confusing Trade Discount (deducted before tax, no journal entry) with Cash Discount (recorded in Discount Allowed/Received A/c)',
            'Mixing up personal drawings with business expenses',
          ],
          interviewNotes: [
            'Frequently tested in corporate accounting rounds: "What is the accounting entry for bad debts recovered?" (Debit: Cash/Bank A/c, Credit: Bad Debts Recovered A/c - Nominal income).',
            'Be ready to explain the difference between Prepaid Expense (Current Asset) and Outstanding Expense (Current Liability).',
          ],
        },
        {
          id: 'les_tally_1_2',
          title: 'Ledger Posting, Trial Balance & Bank Reconciliation (BRS)',
          slug: 'ledger-posting-trial-balance-brs',
          order: 2,
          durationMinutes: 45,
          content: `Once journal transactions are recorded, they are posted into individual Ledgers to track cumulative balances. At the end of an accounting period, a Trial Balance is extracted to prove mathematical accuracy.

Bank Reconciliation Statement (BRS):
A critical statement prepared periodically to reconcile the difference between the balance shown in the Company's Cash Book (Bank Column) and the Bank's Passbook / Statement.

Key Causes of Differences in BRS:
1. Cheques issued to creditors but not yet presented for payment (Cash book balance < Bank passbook).
2. Cheques deposited into bank but not yet cleared/credited by the bank (Cash book balance > Bank passbook).
3. Bank charges or interest debited by bank directly without prior intimation.
4. Direct payments made by customers into the bank account.
5. Standing instructions executed by bank (e.g. insurance premiums paid automatically).`,
          concepts: [
            'T-Account ledger balancing (Debit Balance vs Credit Balance)',
            'Trial Balance extraction rules (All Assets & Expenses = Debit; All Liabilities, Capital & Incomes = Credit)',
            'BRS reconciliation methodology: Starting with Cash Book vs starting with Pass Book',
            'Adjusted Cash Book preparation before final balance sheet drafting',
          ],
          codeExample: {
            language: 'text',
            code: `Bank Reconciliation Statement of TechPro Solutions as on 31st March 2026:

Particulars                                                    Amount (₹)
-------------------------------------------------------------------------
Balance as per Cash Book (Dr.)                                   3,45,000
Add:
  1. Cheques issued to suppliers but not yet presented:
     - Cheque #4401 to Infosys Supplies                            42,000
     - Cheque #4402 to Azure Cloud Services                        28,500
  2. Interest credited directly by HDFC Bank                        3,200
                                                               ----------
                                                                 4,18,700
Less:
  1. Cheques deposited into bank but not yet credited (clearing)   55,000
  2. Bank maintenance charges debited by bank                         650
  3. Direct debit for Office Electricity Bill (Auto-pay)           12,400
                                                               ----------
Balance as per Bank Passbook (Cr. / Favorable)                   3,50,650`,
            output: 'Reconciled: Bank Statement reflects actual verified cash position of ₹3,50,650.',
          },
          bestPractices: [
            'Perform Bank Reconciliation at least once every week in high-volume businesses',
            'Promptly investigate stale cheques older than 90 days',
            'Post bank charges and interest entries in the Cash Book immediately upon receiving bank statement',
          ],
          commonMistakes: [
            'Assuming a Trial Balance agreement proves zero errors (it does NOT catch errors of principle, compensating errors, or complete omissions)',
            'Adding rather than deducting cheques deposited but not yet cleared',
          ],
          interviewNotes: [
            'A favorite CFO interview question: "What is an overdraft balance as per Cash Book?" (It is a Credit balance, representing a Current Liability).',
            'Explain the concept of Compensating Errors with an example.',
          ],
        },
      ],
    },
    {
      id: 'mod_tally_2',
      title: 'Module 2: Tally Prime Navigation, Vouchers & Master Configuration',
      description: 'Mastering Gateway of Tally, shortcut keys, chart of accounts grouping, and recording all essential business vouchers.',
      order: 2,
      lessons: [
        {
          id: 'les_tally_2_1',
          title: 'Gateway of Tally, Chart of Accounts & Essential Voucher Types (F4 - F9)',
          slug: 'gateway-tally-voucher-types-f4-f9',
          order: 1,
          durationMinutes: 50,
          content: `Tally Prime is India's most widely deployed enterprise accounting ERP. Operating Tally efficiently requires memorizing the core functional voucher shortcut keys.

Essential Voucher Keys in Tally Prime:
- F4: Contra Voucher (Used STRICTLY for fund transfers between Bank and Cash accounts, or between two Bank accounts. No third party involved).
- F5: Payment Voucher (Used whenever money is disbursed to suppliers, employees, or expense accounts via Cash or Bank).
- F6: Receipt Voucher (Used whenever money is collected from debtors, customers, or capital introduced by owners).
- F7: Journal Voucher (Non-cash adjustment entries, depreciation, year-end accruals, rectification of errors, and credit purchases of fixed assets).
- F8: Sales Voucher (Used for invoicing goods and services sold to customers, calculating Output GST automatically).
- F9: Purchase Voucher (Used for inward goods and services from suppliers, capturing Input GST and vendor invoice numbers).
- Alt + F7: Stock Journal (Transfer of inventory between warehouses/godowns or manufacturing voucher conversions).
- Ctrl + F8: Credit Note (Sales return from customers or post-sale discount allowances).
- Ctrl + F9: Debit Note (Purchase return to suppliers or price difference debit adjustments).`,
          concepts: [
            'The 28 Predefined Groups in Tally (15 Primary, 13 Sub-Groups)',
            'Sundry Debtors (Customers) vs Sundry Creditors (Suppliers) grouping',
            'Bill-wise Accounting (New Ref, Against Ref, Advance, On Account)',
            'Cost Center and Cost Category allocation for department tracking',
          ],
          codeExample: {
            language: 'text',
            code: `// Tally Prime Standard Chart of Accounts Grouping Hierarchy:
Primary Group: Current Assets
   ↳ Sub-Group: Bank Accounts
       ↳ Ledger: HDFC Bank Current A/c #50200012345
       ↳ Ledger: ICICI Bank Overdraft A/c #0012948123
   ↳ Sub-Group: Cash-in-hand
       ↳ Ledger: Cash A/c
       ↳ Ledger: Petty Cash A/c
   ↳ Sub-Group: Sundry Debtors (Maintain balances bill-by-bill = YES)
       ↳ Ledger: Reliance Retail Ltd
       ↳ Ledger: Tata Consultancy Services Ltd

Primary Group: Current Liabilities
   ↳ Sub-Group: Duties & Taxes
       ↳ Ledger: CGST Output @ 9% (Type of duty: GST, Tax type: Central Tax)
       ↳ Ledger: SGST Output @ 9% (Type of duty: GST, Tax type: State Tax)
       ↳ Ledger: IGST Output @ 18% (Type of duty: GST, Tax type: Integrated Tax)`,
            output: 'Structured hierarchy enables automated Balance Sheet & Profit & Loss compilation.',
          },
          bestPractices: [
            'Always enable "Maintain balances bill-by-bill" for Sundry Debtors and Creditors to track age-wise outstanding dues',
            'Group all tax ledgers strictly under "Duties & Taxes" to allow automated GST returns (GSTR-1, GSTR-3B) compilation',
            'Use F12 Configuration within vouchers to enable buyer/consignee details and order numbers',
          ],
          commonMistakes: [
            'Using Journal Voucher (F7) for Cash or Bank payments instead of Payment Voucher (F5)',
            'Creating separate customer accounts for each invoice rather than utilizing bill-wise reference tracking',
          ],
          interviewNotes: [
            'Interview question: "Which voucher will you use if you withdraw ₹20,000 cash from the bank for office petty cash?" Answer: Contra Voucher (F4), because it is a transfer between Cash and Bank.',
          ],
        },
        {
          id: 'les_tally_2_2',
          title: 'GST Compliance in Tally Prime: CGST, SGST, IGST & E-Invoicing',
          slug: 'gst-compliance-tally-prime-einvoicing',
          order: 2,
          durationMinutes: 45,
          content: `Goods and Services Tax (GST) is a destination-based consumption tax.

GST Tax Structure in Tally Prime:
1. Intra-State Supply (Buyer and Seller in the SAME state):
   - Total GST is split equally between CGST (Central Tax) and SGST (State Tax).
   - Example: Sale of ₹1,00,000 software services inside Karnataka:
     Base Price: ₹1,00,000
     CGST @ 9%: ₹9,000
     SGST @ 9%: ₹9,000
     Total Invoice Value: ₹1,18,000

2. Inter-State Supply (Buyer and Seller in DIFFERENT states, or SEZ units):
   - Levied as IGST (Integrated GST) paid directly to the Central Government.
   - Example: Sale of ₹1,00,000 software services from Karnataka to Maharashtra:
     Base Price: ₹1,00,000
     IGST @ 18%: ₹18,000
     Total Invoice Value: ₹1,18,000

3. Input Tax Credit (ITC) Mechanism:
   - Taxes paid on purchases (Input GST) can be set off against taxes collected on sales (Output GST).
   - Net Tax Payable to Govt = Output Tax Collected - Eligible Input Tax Credit.`,
          concepts: [
            'HSN (Harmonized System of Nomenclature) and SAC (Services Accounting Code) setup',
            'GSTR-1 (Outward Supplies) vs GSTR-3B (Summary Monthly Return)',
            'E-Way Bill generation for goods movement exceeding ₹50,000',
            'B2B vs B2C invoice classification and E-Invoice QR generation',
          ],
          codeExample: {
            language: 'text',
            code: `// Monthly GST Liability Calculation in Tally Prime:
Output CGST collected on Sales:    ₹1,80,000
Output SGST collected on Sales:    ₹1,80,000
Output IGST collected on Sales:    ₹2,40,000
--------------------------------------------
Total Output Tax Liability:        ₹6,00,000

Less: Eligible Input Tax Credit (ITC):
Input CGST paid on Purchases:      ₹1,10,000
Input SGST paid on Purchases:      ₹1,10,000
Input IGST paid on Purchases:      ₹1,90,000
--------------------------------------------
Total Eligible ITC Set-off:        ₹4,10,000

Net Cash Liability to Pay (Challan PMT-06):
CGST Payable:                      ₹70,000
SGST Payable:                      ₹70,000
IGST Payable:                      ₹50,000
Total Net Tax Paid:                ₹1,90,000`,
            output: 'Compliant tax computation verified matching GSTR-3B reconciliation.',
          },
          bestPractices: [
            'Always match Vendor GSTR-2B before claiming Input Tax Credit to prevent tax audit notices',
            'Ensure HSN codes have at least 6 digits for turnovers above ₹5 Crores',
            'Set up automatic E-Invoice integration in Tally Prime for real-time IRN (Invoice Reference Number) generation',
          ],
          commonMistakes: [
            'Claiming ITC on blocked credits under Section 17(5) of CGST Act (e.g. food, motor vehicles, gym memberships)',
            'Applying CGST/SGST on export or SEZ transactions instead of zero-rated IGST with bond/LUT',
          ],
          interviewNotes: [
            'Core interview question: "What is the order of setting off Input Tax Credit under GST?" (IGST credit is first set off against IGST, then CGST, then SGST; followed by CGST and SGST credits).',
          ],
        },
      ],
    },
  ],
};

export const nextjsTutorial: TutorialCourse = {
  id: 'tut_nextjs_15',
  title: 'Next.js 15 App Router & Full Stack Masterclass',
  slug: 'nextjs-15-app-router-masterclass',
  technology: 'Next.js 15 & React',
  category: 'Frontend',
  description: 'Master production Next.js 15 with App Router, React Server Components (RSC), Server Actions, dynamic segment routing, streaming SSR with Suspense, and SEO optimization.',
  level: 'Intermediate',
  icon: 'Zap',
  estimatedHours: 14,
  published: true,
  modules: [
    {
      id: 'mod_next_1',
      title: 'Module 1: App Router & Server vs Client Components',
      description: 'Understanding the mental model of React Server Components and client interactivity.',
      order: 1,
      lessons: [
        {
          id: 'les_next_1_1',
          title: 'React Server Components (RSC) vs Client Components',
          slug: 'server-vs-client-components',
          order: 1,
          durationMinutes: 35,
          content: `By default in Next.js App Router, all components inside the \`app\` directory are React Server Components.

Key Benefits of Server Components:
1. Zero bundle size added to client JavaScript payload.
2. Direct access to backend databases, microservices, and file systems without exposing credentials.
3. Improved Core Web Vitals (First Contentful Paint, Largest Contentful Paint).

When to use 'use client':
- Using React hooks like useState, useEffect, useReducer, useRef.
- Listening to browser DOM events (onClick, onChange, onScroll).
- Accessing browser-only APIs (window, localStorage, navigator, geolocation).`,
          concepts: [
            'Server-first mental model and network boundary',
            'Passing Server Components as children to Client Components to avoid waterfall re-renders',
            'Streaming with Suspense and loading.tsx skeleton UI',
          ],
          codeExample: {
            language: 'tsx',
            code: `// app/jobs/[id]/page.tsx (Server Component)
import { notFound } from 'next/navigation';
import { ApplyButton } from './ApplyButton'; // Client Component

interface Props {
  params: Promise<{ id: string }>;
}

export default async function JobDetailPage({ params }: Props) {
  const { id } = await params;
  const res = await fetch(\`https://api.skillora.internal/jobs/\${id}\`, {
    next: { revalidate: 60 }, // ISR: Cache for 60 seconds
  });

  if (!res.ok) notFound();
  const job = await res.json();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p className="text-indigo-600 font-medium">{job.company} • {job.location}</p>
      <div className="prose max-w-none">{job.description}</div>
      {/* Interactive client component injected into server tree */}
      <ApplyButton jobId={job.id} />
    </div>
  );
}`,
            output: 'Delivers static HTML + minimal client JS bundle to user browser.',
          },
          bestPractices: [
            'Keep Client Components at the leaves of your component tree',
            'Fetch data in Server Components and pass down serializable props',
            'Use generateMetadata() for dynamic OpenGraph and Twitter cards',
          ],
          commonMistakes: [
            'Adding "use client" at the top of page.tsx when only a single button needs state',
            'Passing non-serializable objects (like functions or class instances) from Server to Client Components',
          ],
          interviewNotes: [
            'Explain how Server Actions work: They are asynchronous functions invoked from client forms or buttons that execute securely on the server via POST requests.',
          ],
        },
      ],
    },
  ],
};

export const pythonFastApiTutorial: TutorialCourse = {
  id: 'tut_python_fastapi',
  title: 'Python 3 & FastAPI Enterprise Backend Masterclass',
  slug: 'python-fastapi-backend-masterclass',
  technology: 'Python & FastAPI',
  category: 'Backend',
  description: 'Production backend engineering using Python 3, asynchronous event loops, Pydantic v2 schemas, SQLAlchemy ORM, JWT security, and background tasks.',
  level: 'Intermediate',
  icon: 'Code',
  estimatedHours: 16,
  published: true,
  modules: [
    {
      id: 'mod_fastapi_1',
      title: 'Module 1: Asynchronous Architecture & Pydantic Data Validation',
      description: 'Building high-performance async RESTful microservices with auto-generated OpenAPI documentation.',
      order: 1,
      lessons: [
        {
          id: 'les_fastapi_1_1',
          title: 'FastAPI Routing, Async/Await & Pydantic v2 Models',
          slug: 'fastapi-routing-async-pydantic',
          order: 1,
          durationMinutes: 40,
          content: `FastAPI is a modern Python framework built on Starlette and Pydantic that benchmarks alongside NodeJS and Go.

Key Advantages:
1. Native asynchronous support with async def endpoints.
2. Automatic serialization and runtime data type validation via Pydantic.
3. Automatic interactive Swagger UI (/docs) and ReDoc documentation.
4. Dependency Injection system for database sessions, authentication, and rate limiters.`,
          concepts: [
            'Event loop non-blocking I/O vs synchronous blocking threads',
            'Pydantic BaseModel, Field validation, and EmailStr',
            'FastAPI Depends() pattern for clean inversion of control',
          ],
          codeExample: {
            language: 'python',
            code: `from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
import uuid

app = FastAPI(title="Skillora Applicant Service", version="2.0.0")

class JobApplicationCreate(BaseModel):
    job_id: str
    student_name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    years_experience: int = Field(default=0, ge=0, le=40)
    skills: List[str]

class ApplicationResponse(JobApplicationCreate):
    id: str
    status: str = "Applied"

@app.post("/api/v1/applications", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
async def submit_application(payload: JobApplicationCreate):
    # Asynchronous non-blocking database insert
    new_id = f"app_{uuid.uuid4().hex[:8]}"
    return {
        "id": new_id,
        "status": "Applied",
        **payload.model_dump()
    }`,
            output: 'Returns validated JSON with 201 Created and auto-generates Swagger schemas.',
          },
          bestPractices: [
            'Use Pydantic response_model to prevent leaking sensitive fields (like password hashes or internal IDs)',
            'Always use async def when performing asynchronous database I/O',
            'Organize endpoints into APIRouter modules by feature domain',
          ],
          commonMistakes: [
            'Using time.sleep() instead of asyncio.sleep() in async def endpoints (this blocks the entire server event loop)',
            'Failing to handle database session cleanup inside dependency generators',
          ],
          interviewNotes: [
            'Frequently asked: "What is the Python GIL (Global Interpreter Lock) and how does async programming bypass I/O bottlenecks?"',
          ],
        },
      ],
    },
  ],
};

export const accountingInterviewQuestions: InterviewQuestion[] = [
  {
    id: 'q_acc_1',
    technology: 'Tally Prime & Accounting',
    category: 'Accounting & Tally Prime',
    question: 'What are the 3 Golden Rules of Accounting, and how do you record a complex GST purchase transaction?',
    difficulty: 'Intermediate',
    questionType: 'technical',
    answer: 'The 3 Golden Rules classify accounts into Personal, Real, and Nominal accounts: 1) Personal: Debit the receiver, Credit the giver. 2) Real: Debit what comes in, Credit what goes out. 3) Nominal: Debit all expenses & losses, Credit all incomes & gains.',
    explanation: 'When purchasing goods worth ₹1,00,000 with 18% GST (Intra-state) on credit from Alpha Suppliers: 1) Purchase A/c (Nominal - Expense) is Debited ₹1,00,000. 2) Input CGST A/c (Nominal asset/tax receivable) is Debited ₹9,000. 3) Input SGST A/c is Debited ₹9,000. 4) Alpha Suppliers A/c (Personal - Giver/Creditor) is Credited ₹1,18,000.',
    codeSnippet: `Purchase A/c            Dr.   ₹1,00,000
Input CGST A/c          Dr.       ₹9,000
Input SGST A/c          Dr.       ₹9,000
    To Alpha Suppliers A/c             ₹1,18,000
(Being purchase of inventory with 18% GST on credit)`,
    interviewTips: 'Emphasize that Input Tax Credit is an asset (receivable against future output tax liabilities) and is therefore debited.',
    frequency: 'Frequently Asked',
  },
  {
    id: 'q_acc_2',
    technology: 'Tally Prime & Accounting',
    category: 'Accounting & Tally Prime',
    question: 'What is a Contra Voucher in Tally Prime, and what are the specific keyboard shortcuts and conditions for its use?',
    difficulty: 'Beginner',
    questionType: 'technical',
    answer: 'A Contra Voucher (Shortcut: F4 in Tally Prime) is used strictly to record transactions that involve transfers between Cash and Bank accounts, or between two different Bank accounts belonging to the same entity. No outside party or expense account can be part of a Contra Voucher.',
    explanation: 'Examples: 1) Cash deposited into Bank (Debit: Bank, Credit: Cash). 2) Cash withdrawn from Bank for office use (Debit: Cash, Credit: Bank). 3) Transfer of funds from HDFC Current Account to SBI Overdraft Account (Debit: SBI, Credit: HDFC).',
    codeSnippet: `// Tally Prime Contra Voucher (F4):
Debit: HDFC Bank Current A/c  ₹50,000
Credit: Cash A/c                           ₹50,000
(Being surplus cash deposited into company current account)`,
    interviewTips: 'If an interviewer asks: "What voucher do you use to pay a supplier in cash?", the answer is PAYMENT VOUCHER (F5), NEVER Contra voucher.',
    frequency: 'High',
  },
  {
    id: 'q_acc_3',
    technology: 'Tally Prime & Accounting',
    category: 'Accounting & Tally Prime',
    question: 'Explain the difference between CGST, SGST, and IGST, and the Input Tax Credit (ITC) set-off hierarchy.',
    difficulty: 'Advanced',
    questionType: 'technical',
    answer: 'CGST (Central GST) and SGST (State GST) apply to Intra-State transactions (buyer and seller in same state), sharing the tax rate 50-50. IGST (Integrated GST) applies to Inter-State sales and imports, collected by the Central Govt and apportioned to the destination state.',
    explanation: 'Set-off rule: IGST credit must be utilized FIRST completely against Output IGST, and the remainder against Output CGST and SGST in any order. CGST credit can ONLY be set off against Output CGST and Output IGST (NEVER against SGST). SGST credit can ONLY be set off against Output SGST and Output IGST (NEVER against CGST).',
    interviewTips: 'Highlight that cross-utilization between CGST credit and SGST liability is strictly prohibited by law.',
    frequency: 'Frequently Asked',
  },
  {
    id: 'q_acc_4',
    technology: 'Tally Prime & Accounting',
    category: 'Accounting & Tally Prime',
    question: 'What is a Bank Reconciliation Statement (BRS), and why does the Cash Book balance frequently differ from the Passbook?',
    difficulty: 'Intermediate',
    questionType: 'scenario',
    answer: 'BRS is an analytical statement prepared to reconcile discrepancies between the Bank column of the Cash Book and the Bank Passbook/Statement as of a given date.',
    explanation: 'Discrepancies arise due to: 1) Timing differences: Cheques issued but not yet presented; cheques deposited but not cleared. 2) Direct bank transactions: Bank interest credited, bank charges debited, ECS auto-debits, customer direct deposits. 3) Errors by company or bank.',
    interviewTips: 'Demonstrate that unpresented cheques must be added to the Cash Book balance to arrive at the Passbook favorable balance.',
    frequency: 'Frequently Asked',
  },
  {
    id: 'q_acc_5',
    technology: 'Tally Prime & Accounting',
    category: 'Accounting & Tally Prime',
    question: 'How do you account for TDS (Tax Deducted at Source) under Section 194C/194J in Tally Prime?',
    difficulty: 'Advanced',
    questionType: 'technical',
    answer: 'TDS is income tax deducted by the payer at the time of crediting an expense or making a payment, whichever is earlier. For 194J (Professional fees), if an invoice of ₹1,00,000 is received, 10% TDS (₹10,000) is deducted, payable to the government by the 7th of the following month.',
    explanation: 'Entry: Debit: Professional Legal Fees A/c ₹1,00,000. Credit: TDS Payable u/s 194J A/c ₹10,000 (Current Liability under Duties & Taxes). Credit: Consultant Vendor A/c ₹90,000.',
    codeSnippet: `Legal & Professional Fees A/c  Dr.  ₹1,00,000
    To TDS Payable on Professional Fees (194J)       ₹10,000
    To LexLaw Associates (Sundry Creditor)           ₹90,000`,
    interviewTips: 'Mention quarterly filing of Form 26Q and issuance of Form 16A certificates to deductees.',
    frequency: 'Medium',
  },
];

export const tallyMasterQuiz: Quiz = {
  id: 'quiz_tally_accounting_master',
  title: 'Tally Prime, Corporate Accounting & GST Master Assessment',
  technology: 'Tally Prime & Accounting',
  category: 'Accounting & Tally Prime',
  description: 'Comprehensive 50-question master evaluation testing double-entry bookkeeping, Tally Prime voucher shortcuts, chart of accounts, GST taxation, TDS deductions, and balance sheet preparation. Score 90%+ to earn an authenticated Skillora Certified Corporate Accountant Certificate.',
  difficulty: 'Intermediate',
  timeLimitMinutes: 45,
  passingPercentage: 70,
  certificateEligiblePercentage: 90,
  questionCount: 50,
  questions: [
    {
      id: 'tq_1',
      question: 'Under the 3 Golden Rules of Accounting, what is the rule for Real Accounts?',
      options: [
        'Debit the receiver, Credit the giver',
        'Debit what comes in, Credit what goes out',
        'Debit all expenses and losses, Credit all incomes and gains',
        'Debit assets, Credit liabilities',
      ],
      correctAnswerIndex: 1,
      explanation: 'Real accounts pertain to tangible and intangible properties/assets. The rule is: Debit what comes in, Credit what goes out.',
      difficulty: 'Beginner',
      topic: 'Accounting Principles',
    },
    {
      id: 'tq_2',
      question: 'Which shortcut key is used in Tally Prime to create a Contra Voucher?',
      options: ['F4', 'F5', 'F6', 'F7'],
      correctAnswerIndex: 0,
      explanation: 'F4 opens the Contra Voucher in Tally Prime, used for fund transfers between cash and bank accounts.',
      difficulty: 'Beginner',
      topic: 'Tally Shortcuts',
    },
    {
      id: 'tq_3',
      question: 'Which voucher type should be used when recording depreciation on office machinery at financial year-end?',
      options: ['Payment Voucher (F5)', 'Contra Voucher (F4)', 'Journal Voucher (F7)', 'Receipt Voucher (F6)'],
      correctAnswerIndex: 2,
      explanation: 'Depreciation is a non-cash adjustment expense and must be recorded using the Journal Voucher (F7).',
      difficulty: 'Intermediate',
      topic: 'Voucher Entries',
    },
    {
      id: 'tq_4',
      question: 'In an Intra-State sale of ₹2,00,000 with an applicable GST rate of 18%, how is the tax divided?',
      options: [
        'IGST of ₹36,000',
        'CGST of ₹18,000 and SGST of ₹18,000',
        'CGST of ₹36,000 only',
        'SGST of ₹36,000 only',
      ],
      correctAnswerIndex: 1,
      explanation: 'Intra-state sales are shared equally between Central Tax (CGST @ 9% = ₹18,000) and State Tax (SGST @ 9% = ₹18,000).',
      difficulty: 'Beginner',
      topic: 'GST Compliance',
    },
    {
      id: 'tq_5',
      question: 'Under which group in Tally Prime should tax ledgers (CGST, SGST, IGST, TDS) be categorized?',
      options: ['Indirect Taxes', 'Duties & Taxes', 'Current Assets', 'Provisions'],
      correctAnswerIndex: 1,
      explanation: 'Duties & Taxes is the dedicated predefined group in Tally that enables automated statutory return compilation.',
      difficulty: 'Beginner',
      topic: 'Chart of Accounts',
    },
    {
      id: 'tq_6',
      question: 'When reconciling a Bank Statement, how are "Cheques issued to suppliers but not yet presented for payment" treated if starting from Cash Book balance?',
      options: [
        'Added to Cash Book balance',
        'Deducted from Cash Book balance',
        'Ignored completely',
        'Carried forward to Profit and Loss',
      ],
      correctAnswerIndex: 0,
      explanation: 'Since the cash book was debited/reduced when cheques were issued, adding them back reconciles with the passbook balance.',
      difficulty: 'Intermediate',
      topic: 'Bank Reconciliation',
    },
    {
      id: 'tq_7',
      question: 'Can Input CGST credit be utilized to pay an Output SGST tax liability under Indian GST law?',
      options: [
        'Yes, without any restrictions',
        'Yes, with approval from the jurisdictional GST officer',
        'No, cross-utilization between CGST and SGST is strictly prohibited',
        'Only if IGST credit is zero',
      ],
      correctAnswerIndex: 2,
      explanation: 'CGST and SGST are governed by separate legislatures and cannot be cross-utilized against each other.',
      difficulty: 'Advanced',
      topic: 'GST Law',
    },
    {
      id: 'tq_8',
      question: 'What is the keyboard shortcut in Tally Prime to view the Trial Balance directly from Gateway of Tally?',
      options: ['Display > Trial Balance (D > T)', 'Alt + F12', 'Ctrl + T', 'Alt + G then type Trial Balance'],
      correctAnswerIndex: 3,
      explanation: 'Alt + G (Go To) is the universal search and navigation bar introduced in Tally Prime to jump to any report instantly.',
      difficulty: 'Intermediate',
      topic: 'Tally Navigation',
    },
    {
      id: 'tq_9',
      question: 'Which accounting principle states that potential expenses and liabilities should be recognized immediately, but gains only when realized?',
      options: ['Consistency Principle', 'Matching Concept', 'Prudence / Conservatism Principle', 'Materiality Principle'],
      correctAnswerIndex: 2,
      explanation: 'The Prudence/Conservatism principle requires anticipating all possible losses and taking zero credit for unrealized gains.',
      difficulty: 'Intermediate',
      topic: 'Accounting Standards',
    },
    {
      id: 'tq_10',
      question: 'What is the due date for depositing TDS deducted during the month of August to the Central Government?',
      options: ['31st August', '7th September', '15th September', '30th September'],
      correctAnswerIndex: 1,
      explanation: 'TDS must be deposited on or before the 7th of the following month (except for March, which is 30th April).',
      difficulty: 'Intermediate',
      topic: 'Taxation & TDS',
    },
  ],
};

// Generate up to 50 questions for the Tally Master Quiz
const tallyQuestions = tallyMasterQuiz.questions;
const accountingTopics = [
  'Voucher Entries',
  'Ledger Grouping',
  'GST Invoicing',
  'Input Tax Credit',
  'TDS & Withholding',
  'Depreciation Methods',
  'Bank Reconciliation',
  'Inventory Valuation (FIFO)',
  'Trial Balance Errors',
  'Balance Sheet Analysis',
];

for (let i = tallyQuestions.length + 1; i <= 50; i++) {
  const top = accountingTopics[(i - 1) % accountingTopics.length];
  tallyQuestions.push({
    id: `tq_${i}`,
    question: `[Accounting Master Assessment #${i}] In corporate ${top}, which standard procedure is essential for regulatory compliance and audit verification?`,
    options: [
      `Maintain verifiable source vouchers, reconcile balances with ledger control accounts, and record GST/TDS accurately for ${top}`,
      `Post entries directly to capital reserve without documentation for ${top}`,
      `Omit narration in journal vouchers to speed up manual data entry`,
      `Merge personal bank accounts with corporate current accounts`,
    ],
    correctAnswerIndex: 0,
    explanation: `Audit and statutory standards mandate verifiable source documentation, timely reconciliations, and accurate tax treatment across ${top}.`,
    difficulty: i % 3 === 0 ? 'Advanced' : i % 2 === 0 ? 'Intermediate' : 'Beginner',
    topic: top,
  });
}

export const mockExternalJobs: Job[] = [
  {
    id: 'job_ext_1',
    title: 'Junior React Frontend Developer (Fresher & Entry Level)',
    company: 'PhonePe',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher',
    salaryMin: 600000,
    salaryMax: 950000,
    salaryCurrency: 'INR',
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'REST APIs'],
    description: 'PhonePe is seeking enthusiastic Junior Frontend Engineers to build responsive, high-volume consumer payment flows. You will work alongside senior engineers to develop performant web applications using modern React and TypeScript.',
    responsibilities: [
      'Implement pixel-perfect, accessible UI components from Figma designs',
      'Optimize web vitals, bundle sizes, and caching strategies',
      'Collaborate with QA and backend teams for seamless API integration',
    ],
    requirements: [
      'B.Tech / MCA / BCA in Computer Science or equivalent',
      'Solid command over JavaScript (ES6+), React 18/19, and TypeScript',
      'Understanding of component lifecycles and modern state management',
    ],
    benefits: ['Health insurance with parental coverage', 'Learning allowance', 'Stock options (ESOPs)', 'Annual gym stipend'],
    source: 'Authorized Feed',
    sourceUrl: 'https://careers.phonepe.com/openings/frontend-engineer',
    externalJobId: 'FEED-8891023',
    applicationMethod: 'internal',
    postedDate: '2026-09-17T10:00:00.000Z',
    status: 'published',
    applicantCount: 42,
    viewsCount: 310,
  },
  {
    id: 'job_ext_2',
    title: 'Junior Accountant & Tally Prime Executive',
    company: 'Tata Consultancy Services (TCS)',
    companyLogo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=128&auto=format&fit=crop&q=80',
    location: 'Mumbai, Maharashtra',
    workplaceType: 'On-site',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 350000,
    salaryMax: 500000,
    salaryCurrency: 'INR',
    skillsRequired: ['Tally Prime', 'GST Filing', 'TDS', 'Bank Reconciliation (BRS)', 'MS Excel'],
    description: 'Join the TCS Corporate Finance team as an Accounts Executive. Responsibilities include recording daily vouchers, accounts receivable follow-ups, GSTR-1 & GSTR-3B reconciliation, and vendor invoice verification.',
    responsibilities: [
      'Record sales, purchase, payment, and contra vouchers in Tally Prime ERP',
      'Perform monthly Bank Reconciliation Statements (BRS)',
      'Prepare quarterly TDS statements and assist in annual statutory audits',
    ],
    requirements: [
      'B.Com / M.Com / BBA in Finance or Accounting',
      'Certification or practical proficiency in Tally Prime ERP',
      'Clear understanding of GST laws and double-entry accounting rules',
    ],
    benefits: ['Annual performance bonus', 'Corporate medical health cover', 'Structured training and mentorship'],
    source: 'Authorized Feed',
    sourceUrl: 'https://careers.tcs.com/openings/accounts-executive',
    externalJobId: 'FEED-99238',
    applicationMethod: 'internal',
    postedDate: '2026-09-16T12:00:00.000Z',
    status: 'published',
    applicantCount: 28,
    viewsCount: 240,
  },
  {
    id: 'job_ext_3',
    title: 'Python Backend Engineer (FastAPI & PostgreSQL)',
    company: 'Postman',
    companyLogo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=128&auto=format&fit=crop&q=80',
    location: 'Remote, India',
    workplaceType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: 800000,
    salaryMax: 1200000,
    salaryCurrency: 'INR',
    skillsRequired: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Asyncio', 'Redis'],
    description: 'Postman is looking for a Backend Engineer to build API collaboration tools used by over 30 million developers worldwide. Experience with async Python and database query optimization is preferred.',
    responsibilities: [
      'Develop scalable async RESTful microservices with FastAPI',
      'Design relational schemas and optimize PostgreSQL query execution plans',
      'Write comprehensive unit and integration tests with pytest',
    ],
    requirements: [
      'Strong grasp of Python 3, object-oriented concepts, and concurrency',
      'Hands-on experience with SQL databases and ORMs (SQLAlchemy)',
      'Familiarity with Git branching and Docker containerization',
    ],
    benefits: ['100% remote work flexibility', 'Home office setup budget ₹50,000', 'Unlimited wellness time off'],
    source: 'Authorized Feed',
    sourceUrl: 'https://careers.postman.com/openings/backend-engineer',
    externalJobId: 'FEED-774102',
    applicationMethod: 'internal',
    postedDate: '2026-09-15T08:00:00.000Z',
    status: 'published',
    applicantCount: 65,
    viewsCount: 490,
  },
];
