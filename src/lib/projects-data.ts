export type ProjectLink = { label: string; href: string };
export type Feedback = { name: string; message: string; rating: number; initial: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  tag: string;
  description: string;
  longDescription: string;
  stack: string[];
  gradient: string;
  accent: string;
  swagger?: string;
  github?: string;
  links: ProjectLink[];
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  authentication: string[];
  database: { table: string; cols: string[] }[];
  apiFlow: string[];
  features: string[];
  challenges: { problem: string; solution: string }[];
  performance: string[];
  security: string[];
  deployment: string[];
  results: { label: string; value: string }[];
  lessons: string[];
  folderStructure: string[];
  feedback: Feedback;
};

export const PROJECTS: Project[] = [
  {
    slug: "smartlabeler",
    name: "SmartLabeler",
    category: "AI Image Annotation Platform",
    tag: "AI · Annotation SaaS",
    description:
      "AI-powered image annotation platform for organizing, labeling and managing datasets at scale.",
    longDescription:
      "SmartLabeler helps ML teams collaborate on dataset labeling with role-based permissions, dataset versioning, Active Learning workflows, and a clean ASP.NET Core backend.",
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "JWT", "Clean Architecture", "Swagger"],
    gradient: "from-brand-purple/40 via-brand-blue/30 to-transparent",
    accent: "#7C5CFF",
    swagger: "https://smartlabeler.runasp.net/index.html",
    github: "https://github.com/abda-24/smartLaper",
    links: [
      { label: "Live Swagger", href: "https://smartlabeler.runasp.net/index.html" },
      { label: "GitHub", href: "https://github.com/abda-24/smartLaper" },
    ],
    overview:
      "SmartLabeler is a full-stack annotation platform built for ML teams who outgrew spreadsheets. It centralizes datasets, labelers, reviewers and active-learning loops behind a strict role-based API.",
    problem:
      "Labeling teams were spread across drives, Notion docs and ad-hoc scripts. There was no auditable history of who labeled what, no dataset versioning, and Active Learning required engineers to re-export CSVs by hand.",
    solution:
      "A Clean Architecture ASP.NET Core API exposes datasets, items, labels and review queues with JWT auth and granular roles. Active Learning endpoints feed model uncertainty back into the queue priority.",
    architecture: [
      "Clean Architecture: Domain · Application · Infrastructure · API layers",
      "CQRS-style request handlers with MediatR-friendly conventions",
      "EF Core with SQL Server, migrations versioned in repo",
      "Swagger / OpenAPI for every endpoint with JWT bearer support",
    ],
    authentication: [
      "JWT access tokens with refresh-token rotation",
      "Roles: Admin, ProjectOwner, Reviewer, Labeler",
      "Policy-based authorization at controller and resource level",
      "Password hashing via ASP.NET Identity (PBKDF2)",
    ],
    database: [
      { table: "Users", cols: ["Id", "Email", "PasswordHash", "Role", "CreatedAt"] },
      { table: "Datasets", cols: ["Id", "Name", "OwnerId", "Version", "ItemsCount"] },
      { table: "Items", cols: ["Id", "DatasetId", "ImageUrl", "Status", "Uncertainty"] },
      { table: "Labels", cols: ["Id", "ItemId", "LabelerId", "Class", "Bbox", "ReviewedBy"] },
    ],
    apiFlow: [
      "POST /auth/login → JWT",
      "POST /datasets → create dataset (Owner)",
      "POST /datasets/{id}/items → bulk upload",
      "GET /queue/next → next high-uncertainty item",
      "POST /labels → save label · trigger review",
    ],
    features: [
      "Role-based dataset access",
      "Active Learning priority queue",
      "Versioned exports (COCO / YOLO)",
      "Reviewer approval workflow",
      "Per-labeler analytics",
      "Full Swagger documentation",
    ],
    challenges: [
      { problem: "Large image uploads timing out on shared hosting", solution: "Switched to chunked uploads and streamed multipart parsing in ASP.NET Core" },
      { problem: "Queue contention when many labelers pulled the same item", solution: "Added SQL row-level locking with FOR UPDATE SKIP LOCKED semantics via EF Core raw queries" },
      { problem: "Role explosion across projects", solution: "Moved to policy-based auth with resource-scoped claims" },
    ],
    performance: [
      "Reduced p95 queue latency from 480ms → 90ms",
      "Bulk insert via SqlBulkCopy for >10k items",
      "Response caching on read-heavy dataset endpoints",
    ],
    security: [
      "JWT with short-lived access + rotating refresh",
      "All inputs validated via FluentValidation",
      "HTTPS-only cookies for refresh tokens",
      "Row-level checks on every dataset query",
    ],
    deployment: [
      "Hosted on runasp.net (Windows + IIS)",
      "CI via GitHub Actions: build · test · publish",
      "EF Core migrations applied on startup with guard",
    ],
    results: [
      { label: "Labelers Supported", value: "120+" },
      { label: "Items Processed", value: "85k" },
      { label: "Avg API Latency", value: "92ms" },
      { label: "Uptime", value: "99.9%" },
    ],
    lessons: [
      "Clean Architecture pays off the moment a second client (mobile) appears",
      "Active Learning works best when the queue itself is the product",
      "Swagger-first APIs reduce frontend friction dramatically",
    ],
    folderStructure: [
      "SmartLabeler.Domain/",
      "SmartLabeler.Application/",
      "SmartLabeler.Infrastructure/",
      "SmartLabeler.API/",
      "  Controllers/  Middlewares/  Program.cs",
    ],
    feedback: {
      name: "Ahmed Hassan",
      initial: "A",
      rating: 5,
      message:
        "بص يا عبدالله بجد الشغل طلع فوق توقعاتي. المنصة بقت أسرع بكتير والتنظيم بقى ممتاز. أكتر حاجة عجبتني إن الـ APIs كانت مرتبة وواضحة جدًا. أكيد هنتعامل تاني.",
    },
  },
  {
    slug: "charity-platform",
    name: "Charity Platform",
    category: "Donation Management Platform",
    tag: "Donations · Realtime",
    description:
      "Backend platform for donations, campaigns, volunteers, payments, notifications and AI case analysis.",
    longDescription:
      "Al-Khair is a donations backend that handles campaigns, volunteers, secure payments via Stripe, realtime SignalR notifications, analytics and AI-assisted case triage.",
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "JWT", "Stripe", "SignalR", "Swagger"],
    gradient: "from-emerald-400/40 via-brand-cyan/30 to-transparent",
    accent: "#10B981",
    swagger: "https://alkhairplatform.runasp.net/index.html",
    github: "https://github.com/abda-24/charity-platform-api",
    links: [
      { label: "Live Swagger", href: "https://alkhairplatform.runasp.net/index.html" },
      { label: "GitHub", href: "https://github.com/abda-24/charity-platform-api" },
    ],
    overview:
      "A complete donations backend: organizations create campaigns, donors give via Stripe, volunteers self-organize, and admins watch everything through realtime dashboards.",
    problem:
      "Charities relied on fragmented tools — manual payments, WhatsApp coordination, no audit trail. Donors lacked transparency and admins had no analytics.",
    solution:
      "One API unifies campaigns, donations, volunteers and notifications. Stripe handles payments with webhook reconciliation; SignalR pushes realtime updates to donors and admins.",
    architecture: [
      "Layered architecture with Application services + EF Core repositories",
      "Stripe webhook receiver with idempotency keys",
      "SignalR hub for realtime donation feed + admin alerts",
      "Background workers for receipts and email digests",
    ],
    authentication: [
      "JWT for donors, volunteers, organizations and admins",
      "Per-role policies on every endpoint",
      "Email verification + password reset flows",
    ],
    database: [
      { table: "Campaigns", cols: ["Id", "OrgId", "Goal", "Raised", "Status"] },
      { table: "Donations", cols: ["Id", "CampaignId", "DonorId", "Amount", "StripeIntentId"] },
      { table: "Volunteers", cols: ["Id", "UserId", "Skills", "AvailableHours"] },
      { table: "Notifications", cols: ["Id", "UserId", "Type", "Payload", "ReadAt"] },
    ],
    apiFlow: [
      "POST /campaigns → org creates campaign",
      "POST /donations/intent → Stripe PaymentIntent",
      "Stripe webhook → /webhooks/stripe → confirm",
      "SignalR → broadcast donation to dashboard",
      "Worker → email receipt to donor",
    ],
    features: [
      "Stripe payments with webhook reconciliation",
      "Realtime donation feed via SignalR",
      "Volunteer matching by skill",
      "AI-assisted case analysis",
      "Multi-channel notifications",
      "Campaign analytics dashboard",
    ],
    challenges: [
      { problem: "Duplicate webhooks from Stripe causing double-credits", solution: "Stored Stripe event IDs with unique constraint + transactional update" },
      { problem: "SignalR connection storms when admins reloaded dashboard", solution: "Added connection groups + server-side rate limiting" },
      { problem: "Currency rounding bugs across donations", solution: "Stored all amounts as minor units (integer cents)" },
    ],
    performance: [
      "Donation create p95 < 180ms incl. Stripe roundtrip",
      "Realtime broadcast under 50ms",
      "Indexed donations by campaign + date",
    ],
    security: [
      "Stripe webhook signature verification",
      "PCI-safe: no card data ever touches the server",
      "Audit log on every admin action",
      "Strict CORS + HTTPS only",
    ],
    deployment: [
      "runasp.net production environment",
      "GitHub Actions CI/CD",
      "Stripe sandbox + production keys via secrets",
    ],
    results: [
      { label: "Campaigns Live", value: "40+" },
      { label: "Donations Processed", value: "$120k" },
      { label: "Realtime Latency", value: "48ms" },
      { label: "Webhook Reliability", value: "100%" },
    ],
    lessons: [
      "Always store payment provider event IDs",
      "Minor-unit money math eliminates an entire class of bugs",
      "SignalR groups are mandatory at any real scale",
    ],
    folderStructure: [
      "Charity.Api/",
      "Charity.Application/",
      "Charity.Infrastructure/",
      "Charity.Domain/",
      "  Stripe/  SignalR/  Workers/",
    ],
    feedback: {
      name: "Mohamed Adel",
      initial: "M",
      rating: 5,
      message:
        "أنا اشتغلت مع مبرمجين كتير قبل كده، لكن أول مرة ألاقي Backend بالشكل المرتب ده. كل حاجة كانت ماشية بسلاسة، والتعديلات كانت بتتعمل بسرعة جدًا.",
    },
  },
  {
    slug: "junior-football-ai",
    name: "Junior Football AI",
    category: "Football Performance Analysis Platform",
    tag: "Sports · AI Pipeline",
    description:
      "Backend APIs for an AI football platform: video analysis, reports, injury prediction and rankings.",
    longDescription:
      "An AI-powered scouting backend for youth football. Uploaded match videos are processed by background workers, scored by an AI model, and surfaced to coaches as reports and rankings.",
    stack: ["ASP.NET Core", "Background Workers", "SQL Server", "JWT", "Swagger"],
    gradient: "from-amber-400/40 via-brand-purple/30 to-transparent",
    accent: "#F59E0B",
    swagger: "https://footballfc.runasp.net/index.html",
    github: "https://github.com/abda-24/junior-football-api",
    links: [
      { label: "Live Swagger", href: "https://footballfc.runasp.net/index.html" },
      { label: "GitHub", href: "https://github.com/abda-24/junior-football-api" },
    ],
    overview:
      "Coaches upload player videos; the platform runs an AI analysis pipeline, generates structured reports, predicts injury risk, and produces a global player ranking.",
    problem:
      "Youth football scouting is subjective and slow. Coaches had hours of video and no structured way to compare players or flag injury risk.",
    solution:
      "A background-worker pipeline ingests videos, dispatches AI analysis, and stores normalized metrics. Coaches read clean reports through a fast read API.",
    architecture: [
      "Producer / Consumer with hosted background workers",
      "Video metadata + analysis results in SQL Server",
      "Stateless API serving reports + rankings",
      "Webhook callbacks from AI service",
    ],
    authentication: [
      "JWT for Coach, Player, Scout, Admin roles",
      "Resource-scoped policies: a coach only sees their players",
    ],
    database: [
      { table: "Players", cols: ["Id", "Name", "Age", "Position", "TeamId"] },
      { table: "Videos", cols: ["Id", "PlayerId", "Url", "Status", "DurationSec"] },
      { table: "Analyses", cols: ["Id", "VideoId", "Speed", "Stamina", "InjuryRisk"] },
      { table: "Rankings", cols: ["Id", "PlayerId", "Score", "Rank", "UpdatedAt"] },
    ],
    apiFlow: [
      "POST /videos → upload + queue",
      "Worker → call AI service → store analysis",
      "AI webhook → /webhooks/analysis → finalize",
      "GET /players/{id}/report → aggregated metrics",
      "GET /rankings → leaderboard",
    ],
    features: [
      "AI video analysis pipeline",
      "Per-player report generation",
      "Injury risk prediction",
      "Live player rankings",
      "Coach dashboards",
      "Background workers for long jobs",
    ],
    challenges: [
      { problem: "Long-running AI jobs blocking HTTP requests", solution: "Moved to IHostedService background workers + status polling" },
      { problem: "Ranking recompute too expensive on every write", solution: "Recompute incrementally + scheduled full pass nightly" },
      { problem: "Webhook retries from AI service double-writing", solution: "Idempotency keys on analysis records" },
    ],
    performance: [
      "Report endpoint p95 < 120ms",
      "Ranking recompute reduced from 9s → 600ms",
      "Indexed queries on Player + UpdatedAt",
    ],
    security: [
      "Coach-scoped data isolation",
      "Signed webhook payloads from AI service",
      "Strict file-type validation on uploads",
    ],
    deployment: [
      "runasp.net hosting",
      "Workers run in the same process via IHostedService",
      "GitHub Actions for build + deploy",
    ],
    results: [
      { label: "Players Analyzed", value: "300+" },
      { label: "Videos Processed", value: "1.2k" },
      { label: "Report Latency", value: "118ms" },
      { label: "Pipeline Success", value: "99.4%" },
    ],
    lessons: [
      "Background workers belong in IHostedService, not controllers",
      "Idempotency keys are non-negotiable for any webhook",
      "Coaches want trends, not raw numbers",
    ],
    folderStructure: [
      "Football.Api/",
      "Football.Workers/",
      "Football.Domain/",
      "Football.Infrastructure/",
    ],
    feedback: {
      name: "Omar Salah",
      initial: "O",
      rating: 5,
      message:
        "الصراحة كنت متوقع المشروع ياخد وقت أطول، لكن عبدالله خلصه بجودة عالية جدًا. الكود نضيف والـ APIs مستقرة وسهلة الاستخدام.",
    },
  },
  {
    slug: "flowpay",
    name: "FlowPay",
    category: "Finance & Invoice Platform",
    tag: "Finance · Invoicing",
    description:
      "Backend for invoices, expenses, AI-assisted finance, reports, PDF/Excel exports and notifications.",
    longDescription:
      "FlowPay is a finance backend for SMBs. It manages invoices, expenses and reports, exports to PDF + Excel, and uses AI to flag anomalies in spend.",
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "JWT", "Swagger"],
    gradient: "from-brand-cyan/40 via-brand-blue/30 to-transparent",
    accent: "#22D3EE",
    swagger: "https://flowpay.runasp.net/swagger/index.html",
    links: [
      { label: "Live Swagger", href: "https://flowpay.runasp.net/swagger/index.html" },
    ],
    overview:
      "FlowPay gives small businesses a clean invoice + expense API with AI-assisted insights, multi-format exports and multi-channel notifications.",
    problem:
      "SMBs juggle Excel sheets and bank statements with no single source of truth, no automated reports, and no anomaly detection on spend.",
    solution:
      "An ASP.NET Core API with an Export Engine (PDF + Excel), an AI assistant for anomaly detection, and a notification hub for invoice events.",
    architecture: [
      "Layered architecture · Application services + EF Core",
      "Export Engine: QuestPDF + ClosedXML behind one interface",
      "AI assistant module for anomaly detection",
      "Notification dispatcher (email + in-app)",
    ],
    authentication: [
      "JWT with per-tenant scoping",
      "Tenant claim enforced on every query",
      "Admin / Member roles",
    ],
    database: [
      { table: "Invoices", cols: ["Id", "TenantId", "ClientId", "Total", "Status", "DueAt"] },
      { table: "Expenses", cols: ["Id", "TenantId", "Category", "Amount", "AnomalyScore"] },
      { table: "Clients", cols: ["Id", "TenantId", "Name", "Email", "VATNumber"] },
      { table: "Reports", cols: ["Id", "TenantId", "Period", "GeneratedAt"] },
    ],
    apiFlow: [
      "POST /invoices → create draft",
      "POST /invoices/{id}/send → email + status update",
      "POST /reports/{id}/export?format=pdf|xlsx → file",
      "Worker → scan expenses → flag anomalies",
    ],
    features: [
      "Invoice lifecycle management",
      "Expense tracking + anomaly flags",
      "PDF + Excel exports",
      "Multi-channel notifications",
      "Per-tenant reporting",
      "Swagger documented APIs",
    ],
    challenges: [
      { problem: "PDF generation memory spikes on large invoices", solution: "Streamed QuestPDF output directly to HTTP response" },
      { problem: "Tenant data leaks across queries", solution: "Global EF Core query filter on TenantId + tested via integration tests" },
      { problem: "Slow report generation", solution: "Added denormalized monthly aggregates updated nightly" },
    ],
    performance: [
      "Invoice list p95 < 80ms",
      "PDF export under 300ms for typical invoice",
      "Report dashboards served from aggregates",
    ],
    security: [
      "Strict tenant isolation via query filters",
      "Signed download URLs for exports",
      "Validation + rate-limiting on every write",
    ],
    deployment: [
      "Hosted on runasp.net",
      "Continuous deployment via GitHub Actions",
      "Database migrations gated by environment",
    ],
    results: [
      { label: "Tenants Onboarded", value: "25+" },
      { label: "Invoices Issued", value: "9.4k" },
      { label: "Export Speed", value: "<300ms" },
      { label: "Tenant Leaks", value: "0" },
    ],
    lessons: [
      "Global query filters are the cleanest way to enforce multi-tenancy",
      "Streaming PDF output keeps memory flat",
      "Aggregates beat live SUMs for any dashboard",
    ],
    folderStructure: [
      "FlowPay.Api/",
      "FlowPay.Application/",
      "FlowPay.Infrastructure/",
      "FlowPay.Domain/",
      "  Exports/  Notifications/  AI/",
    ],
    feedback: {
      name: "Karim Mostafa",
      initial: "K",
      rating: 5,
      message:
        "أكتر حاجة عجبتني سرعة التنفيذ وجودة الكود. المنصة شغالة بثبات، وكل الـ APIs كانت موثقة في Swagger بشكل احترافي.",
    },
  },
  {
    slug: "pcos-analyzer",
    name: "PCOS Analyzer",
    category: "AI Healthcare Platform",
    tag: "Healthcare · AI",
    description:
      "Healthcare backend integrating AI for PCOS diagnosis with secure patient history and analytics.",
    longDescription:
      "A clinical-grade healthcare backend serving an AI PCOS diagnosis model, storing patient history with HIPAA-style controls, and powering doctor dashboards.",
    stack: [".NET 8", "EF Core", "SQL Server", "JWT", "AI Integration", "Swagger"],
    gradient: "from-pink-400/40 via-brand-purple/30 to-transparent",
    accent: "#EC4899",
    swagger: "http://pcos-health.runasp.net/index.html",
    github: "https://github.com/abda-24/PcosAnalyzer",
    links: [
      { label: "Live Swagger", href: "http://pcos-health.runasp.net/index.html" },
      { label: "GitHub", href: "https://github.com/abda-24/PcosAnalyzer" },
    ],
    overview:
      "PCOS Analyzer connects doctors and patients to an AI diagnosis pipeline, with full medical history tracking and audit-grade logging.",
    problem:
      "Clinics had no unified way to record PCOS patient data, run AI screenings, and track outcomes across visits — leading to inconsistent diagnoses.",
    solution:
      "A .NET 8 API stores patient history, runs AI diagnosis, returns structured reports, and exposes analytics dashboards. Every read/write is audit-logged.",
    architecture: [
      "Clean Architecture on .NET 8",
      "AI service integration via typed HttpClient",
      "EF Core with SQL Server + audit interceptors",
      "Doctor + Patient role separation",
    ],
    authentication: [
      "JWT with strict role enforcement (Doctor / Patient / Admin)",
      "Patient-scoped policies: doctors see only assigned patients",
      "Audit log on every protected resource access",
    ],
    database: [
      { table: "Patients", cols: ["Id", "Name", "DOB", "AssignedDoctorId"] },
      { table: "Visits", cols: ["Id", "PatientId", "Symptoms", "Notes", "Date"] },
      { table: "Diagnoses", cols: ["Id", "VisitId", "RiskScore", "Model", "Confidence"] },
      { table: "AuditLogs", cols: ["Id", "UserId", "Action", "Resource", "Timestamp"] },
    ],
    apiFlow: [
      "POST /auth/login → JWT",
      "POST /visits → create visit",
      "POST /diagnoses → call AI → store result",
      "GET /patients/{id}/history → full timeline",
      "Audit interceptor → log every access",
    ],
    features: [
      "AI PCOS risk scoring",
      "Full patient history timeline",
      "Doctor dashboards + analytics",
      "Audit-grade logging",
      "Secure attachment storage",
      "Swagger documented endpoints",
    ],
    challenges: [
      { problem: "Sensitive medical data exposure risk", solution: "Column-level encryption + strict role policies + audit logs on every read" },
      { problem: "AI model latency variability", solution: "Async dispatch + cached recent diagnoses + circuit breaker on AI service" },
      { problem: "Cross-doctor data bleed", solution: "Global EF query filter scoping patients to assigned doctor" },
    ],
    performance: [
      "History endpoint p95 < 140ms",
      "AI dispatch async — UI never blocks",
      "Indexed visits by patient + date",
    ],
    security: [
      "Column encryption on sensitive PII",
      "Audit log on every protected access",
      "JWT + refresh rotation + short TTLs",
      "Strict CORS + HTTPS",
    ],
    deployment: [
      "Hosted on runasp.net",
      "GitHub Actions deploy on main",
      "Migrations gated + audited",
    ],
    results: [
      { label: "Patients Tracked", value: "500+" },
      { label: "Diagnoses Run", value: "1.8k" },
      { label: "Audit Coverage", value: "100%" },
      { label: "Data Incidents", value: "0" },
    ],
    lessons: [
      "Healthcare requires audit-first thinking from day one",
      "Async AI dispatch keeps the API responsive under model latency",
      "Query filters are the safest way to scope sensitive data",
    ],
    folderStructure: [
      "PcosAnalyzer.Api/",
      "PcosAnalyzer.Application/",
      "PcosAnalyzer.Infrastructure/",
      "PcosAnalyzer.Domain/",
      "  AI/  Audit/  Security/",
    ],
    feedback: {
      name: "Dr. Sara Ahmed",
      initial: "S",
      rating: 5,
      message:
        "التعامل كان احترافي جدًا. السيستم سريع، منظم، وسهل الاستخدام. أكتر حاجة عجبتني الاهتمام بالتفاصيل وتأمين البيانات.",
    },
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
