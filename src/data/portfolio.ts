import { caseStudies, type ProjectCaseStudy } from "./case-studies";

/**
 * Portfolio content lives here on purpose.
 * Edit these values, duplicate a project/skill object, or swap an image path
 * without touching the page layout.
 */

export const projectCategories = [
  "All",
  "Healthcare",
  "Education",
  "Community",
  "Research",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  caseStudy: ProjectCaseStudy;
  title: string;
  eyebrow: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  spotlight?: boolean;
  summary: string;
  searchTerms?: readonly string[];
  note?: string;
  stack: readonly string[];
  repo: string | null;
  live?: string;
};

export type ArchiveProject = {
  slug: string;
  caseStudy: ProjectCaseStudy;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  searchTerms?: readonly string[];
  note?: string;
  stack: readonly string[];
  repo: string;
  live?: string;
};

export type SkillIcon =
  | "react"
  | "typescript"
  | "nextjs"
  | "tailwind"
  | "node"
  | "python"
  | "fastapi"
  | "laravel"
  | "php"
  | "supabase"
  | "database"
  | "git"
  | "github"
  | "vercel"
  | "arduino"
  | "pandas"
  | "kotlin"
  | "charts";

export type Skill = {
  name: string;
  icon: SkillIcon;
  color: string;
  note: string;
};

export const portfolio = {
  identity: {
    fullName: "Edgardo Gabriel Paclibar",
    shortName: "Gabriel Paclibar",
    initials: "EGP",
    role: "Software Engineer & Data Analyst",
    email: "gabriellimjuco@gmail.com",
    headline: "From lecture notes to crop forecasts.",
    intro:
      "I built LectureMind to help students study from their own notes. With SAKA, I use Philippine crop data to explain why harvest totals change.",
    portrait: "/images/profile.webp",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certificates", href: "#credentials" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  socials: {
    github: "https://github.com/Gabbu69",
  },
  experience: {
    organization: "University of Southern Mindanao Hospital",
    shortOrganization: "USM Hospital · Kabacan",
    role: "Developer Intern",
    period: "May 18 — July 10, 2026",
    summary:
      "I contributed across most modules of a private team project. My work focused on reducing repetitive steps and making records easier for staff to review.",
    privacyNote:
      "The project is private. This overview describes my internship work without sharing patient data, source code or internal screens.",
    logo: "/images/usm-hospital-logo-cutout.png",
    modules: ["YAKAP", "X-ray", "Laboratory", "Pharmacy"],
  },
  projects: [
    {
      title: "LectureMind",
      slug: "lecturemind",
      caseStudy: caseStudies.lecturemind,
      eyebrow: "Android · Study tools",
      category: "Education",
      featured: true,
      spotlight: true,
      summary: "An Android study app for recording lectures, correcting transcripts and making notes, recall cards and quizzes. A text reviewer works offline without an API key.",
      searchTerms: ["Lecture Mind", "Android", "offline", "flashcards", "education", "Gemini", "OpenAI", "student"],
      stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "Media3"],
      repo: "https://github.com/Gabbu69/LectureMind",
    },
    {
      title: "SAKA",
      slug: "saka",
      spotlight: true,
      caseStudy: caseStudies.saka,
      eyebrow: "Agriculture · data analytics",
      category: "Research",
      featured: true,
      summary:
        "An interactive dashboard for Philippine rice and corn. Compare regional harvests, farmgate prices and rainfall, then check how well forecasts matched actual results.",
      searchTerms: ["Smart Agricultural Knowledge & Analytics", "data analytics", "agriculture", "PSA", "palay", "yield", "forecasting", "Excel"],
      stack: ["Python", "SQL", "pandas", "scikit-learn", "Next.js", "TypeScript", "ECharts"],
      repo: "https://github.com/Gabbu69/SAKA",
      live: "https://gabrielpaclibar.vercel.app/saka",
    },
    {
      title: "PSITS Thesis Scheduler",
      slug: "thesis-defense-scheduler",
      searchTerms: ["thesis_scheduler", "PSITS_thesis_scheduler", "Thesis Scheduler", "PSITS", "Thesis Defense Scheduler"],
      caseStudy: caseStudies["thesis-defense-scheduler"],
      eyebrow: "Defense scheduling · full stack",
      category: "Research",
      featured: true,
      summary:
        "A college thesis defense scheduler connecting student and faculty availability, readiness review, conflict-checked drafts, coordinator publication, and personal schedules with PDF/CSV reports.",
      note: "Role-specific workflows for coordinators, teachers, and students. The coordinator reviews and publishes schedules against the college’s configured availability, room, and workload rules.",
      stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Prisma", "Better Auth", "React PDF"],
      repo: "https://github.com/Gabbu69/PSITS_thesis_scheduler",
      live: "https://psits-thesis-scheduler.vercel.app",
    },
    {
      title: "PaSiBudget",
      slug: "pasibudget",
      caseStudy: caseStudies["pasibudget"],
      eyebrow: "Rice-farm planning · offline prototype",
      category: "Community",
      featured: true,
      summary:
        "A bilingual offline rice-farm planner connecting budget assumptions, recorded expenses, harvest, sales, and break-even scenarios, with reports and validated backup/restore.",
      note: "A planning research prototype using decimal arithmetic and local browser storage. Sample values are demonstrations, not verified farm costs or market prices.",
      stack: ["React", "TypeScript", "Vite", "Dexie", "decimal.js", "PWA"],
      repo: "https://github.com/Gabbu69/PaSiBudget",
      live: "https://pasibudget.vercel.app",
    },
    {
      title: "HalalScan",
      slug: "halalscan",
      caseStudy: caseStudies["halalscan"],
      eyebrow: "Food labels · Web and Android",
      category: "Community",
      featured: true,
      summary:
        "HalalScan reads food labels offline in four languages. Shoppers can check uncertain ingredients and see what changed since their last scan.",
      note: "Only an authorized halal certifying body can confirm certification.",
      stack: ["React", "TypeScript", "Capacitor", "Flask", "OCR"],
      searchTerms: ["Halal Scan", "Android", "English", "Filipino", "Bisaya", "Cebuano", "Arabic", "Philippines", "encrypted backups", "Supabase"],
      repo: "https://github.com/Gabbu69/HalalScan",
      live: "https://halal-scan-seven.vercel.app",
    },
    {
      title: "LIGTAS-AI",
      slug: "ligtas-ai",
      caseStudy: caseStudies["ligtas-ai"],
      eyebrow: "Thesis research · offline AI",
      category: "Research",
      featured: false,
      summary:
        "An offline English-Filipino-Taglish disaster-preparedness research system that retrieves grounded guidance, shows traceable citations, and abstains when its local corpus cannot support an answer.",
      note: "Educational preparedness prototype only—not a live warning service, emergency router, predictor, or medical adviser.",
      stack: ["Python", "FastAPI", "SQLite FTS5", "BM25"],
      repo: "https://github.com/Gabbu69/Ligtas_AI",
    },
    {
      title: "AgriPresyo",
      slug: "agripresyo",
      caseStudy: caseStudies["agripresyo"],
      eyebrow: "Market intelligence · bilingual",
      category: "Community",
      featured: false,
      summary:
        "A bilingual Philippine agricultural market-intelligence platform with commodity price tracking, vendor comparison, interactive history charts, and practical budget-planning tools.",
      note: "Uses a simulated real-time trading experience to make agricultural price information easier to compare and understand.",
      stack: ["React", "TypeScript", "Tailwind", "Recharts"],
      repo: "https://github.com/Gabbu69/AgriPresyo",
    },
    {
      title: "RMAIS",
      slug: "rmais",
      caseStudy: caseStudies["rmais"],
      eyebrow: "Thesis prototype · mobile first",
      category: "Community",
      featured: false,
      summary:
        "A bilingual price board for M’lang rice and palay. Farmers can check 30 days of prices and compare what each buyer would pay after transport and deductions.",
      searchTerms: ["Rice Market Analysis and Intelligence System", "agriculture", "thesis", "Filipino", "net income", "price history"],
      stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "SQLite", "MySQL"],
      repo: "https://github.com/Gabbu69/RMAIS",
    },
  ] satisfies readonly Project[],
  archiveProjects: [
    {
      title: "AniCrew",
      slug: "anicrew",
      searchTerms: ["Ani Crew", "harvest board", "crew booking"],
      caseStudy: caseStudies.anicrew,
      category: "Community",
      summary:
        "A bilingual rice-harvest booking board where farmers post jobs, crew leaders offer workers, and both can see confirmed workers, open slots, and harvest-day attendance.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Drizzle", "Cloudflare D1"],
      repo: "https://github.com/Gabbu69/AniCrew",
    },
    {
      title: "Forma Trade",
      slug: "forma-trade",
      searchTerms: ["Forma-Trade", "wholesale", "marketplace"],
      caseStudy: caseStudies["forma-trade"],
      category: "Community",
      summary:
        "A wholesale marketplace for workspace products. Retailers can buy from several suppliers in one purchase order, and suppliers manage their own inventory, shipments, and sales.",
      note: "Co-built with Ruby Jean B. Solomon (Andyyy28) for ICT 07.",
      stack: ["PHP", "PDO", "MySQL", "Bootstrap", "JavaScript", "Chart.js"],
      repo: "https://github.com/Gabbu69/Forma-Trade",
    },
    {
      title: "M’lang Go",
      slug: "mlang-go",
      searchTerms: ["Mlang Pocket", "M’lang Pocket", "mlang-pocket", "Mlang Go"],
      caseStudy: caseStudies["mlang-go"],
      category: "Community",
      summary:
        "A local-first M’lang directory and personal errands pocket for searching provisional services, saving places, checking documents, and keeping source notes close at hand.",
      note: "M’lang Go is the visible rebrand of M’lang Pocket. Its directory is a provisional starter dataset, not an official LGU service or live office-availability feed.",
      stack: ["React", "TypeScript", "Vite", "Tailwind", "Capacitor", "PWA"],
      repo: "https://github.com/Gabbu69/Mlang-Go",
    },
    {
      title: "PresyoGo",
      slug: "presyogo",
      searchTerms: ["Mlang Presyo", "Presyo Mlang", "Presyo Go", "mlang-presyo"],
      caseStudy: caseStudies["presyogo"],
      category: "Community",
      summary:
        "An offline price notebook and shopping planner for dated observations, like-for-like comparisons, budgets, purchases, spending, and validated backups anywhere in the Philippines.",
      note: "Previously Presyo M’lang; the app keeps its internal identity for update compatibility while presenting the PresyoGo name.",
      stack: ["Flutter", "Dart", "Drift", "SQLite", "Riverpod", "Android"],
      repo: "https://github.com/Gabbu69/Mlang-Presyo",
    },
    {
      title: "Sinolinding Honesty Store",
      slug: "honesty-store",
      searchTerms: ["Honesty Store", "Sinolinding"],
      caseStudy: caseStudies["honesty-store"],
      category: "Community",
      summary:
        "A small-store operations app connecting a photo menu, cash or utang checkout, water payments, shared-key handovers, notebook encoding, repayments, stock, and reconciliation.",
      note: "Designed for one boarding-house honesty store; practice data is separate from real records and hosted operations require their own configuration and checks.",
      stack: ["React", "TypeScript", "Vite", "Supabase", "IndexedDB", "Capacitor"],
      repo: "https://github.com/Gabbu69/Honesty-Store",
    },
    {
      title: "ThesisFlow",
      slug: "thesisflow",
      searchTerms: ["Thesis Flow", "Thesis-Flow"],
      caseStudy: caseStudies["thesisflow"],
      category: "Research",
      summary:
        "A private offline Android companion for chapters, adviser corrections, consultations, document versions, submissions, deadlines, defense preparation, reports, and backups.",
      note: "A one-user offline companion with a USM preparation guide. The public Android download is an evaluation build; it does not certify adviser approval or submission delivery.",
      stack: ["Flutter", "Dart", "Drift", "SQLite", "Android", "PDF"],
      repo: "https://github.com/Gabbu69/Thesis-Flow",
    },
    {
      title: "AniTala",
      slug: "anitala",
      caseStudy: caseStudies["anitala"],
      category: "Research",
      summary:
        "A Java application connecting harvest intake, produce sales, FEFO inventory, waste, and audit-safe sale voiding to repeatable warehouse ETL, Apriori rules, and K-means buyer segmentation.",
      note: "A local classroom prototype with synthetic teaching data; its mining patterns are not findings about real agricultural behavior.",
      stack: ["Java", "Javalin", "SQLite", "JavaScript", "JDBC", "JUnit"],
      repo: "https://github.com/Gabbu69/AniTala_v2",
    },
    {
      title: "ScopeWatch",
      slug: "scopewatch",
      caseStudy: caseStudies["scopewatch"],
      category: "Research",
      summary:
        "A requirements-traceability workspace linking problems, objectives, features, tests, evidence, and change decisions, with server-side membership checks and deterministic scope-risk findings.",
      note: "A workspace prototype with private deployment access; the public source documents its authorization and audit behavior.",
      stack: ["Next.js", "TypeScript", "Cloudflare D1", "R2", "Drizzle", "Supabase Auth"],
      repo: "https://github.com/Gabbu69/ScopeWatch",
    },
    {
      title: "YAKAP Consulta",
      slug: "yakap-consulta",
      caseStudy: caseStudies["yakap-consulta"],
      category: "Healthcare",
      summary:
        "A financial-monitoring prototype connecting beneficiary readiness, service costs, receivables, payments, co-payments, variances, and reports through role controls and traceable audit history.",
      note: "The demo uses fictional records. It does not submit data to PhilHealth or claim accreditation or medical-system certification.",
      stack: ["Laravel", "React", "TypeScript", "Inertia", "SQLite"],
      repo: "https://github.com/Gabbu69/YAKAP-Consulta-Financial-Monitoring-System",
    },
    {
      title: "Ruby / FLOW_RUBY",
      slug: "flow-ruby",
      caseStudy: caseStudies["flow-ruby"],
      category: "Healthcare",
      summary:
        "An offline-first educational cycle-care prototype with pill tracking, local Dexie storage, a Capacitor mobile shell, optional single-tenant Supabase sync, and consent-controlled bring-your-own-key AI connections.",
      note: "Cloud sync needs owner-scoped authentication before public multi-user use. Cycle estimates are informational and are not contraception or medical advice.",
      stack: ["React", "TypeScript", "Capacitor", "Dexie", "Supabase"],
      repo: "https://github.com/Gabbu69/FLOW_RUBY",
      live: "https://flow-ruby-app.vercel.app/",
    },
    {
      title: "PACS",
      slug: "pacs",
      caseStudy: caseStudies["pacs"],
      category: "Research",
      summary:
        "A localhost-only research desk for permitted thesis PDFs, evidence review, FTS5/BM25 and TF-IDF search, an auditable analytical data mart, and a validated PQL interpreter.",
      stack: ["React", "TypeScript", "Express", "SQLite", "PQL"],
      repo: "https://github.com/Gabbu69/PACS",
    },
    {
      title: "UGNAY",
      slug: "ugnay",
      caseStudy: caseStudies["ugnay"],
      category: "Research",
      summary:
        "A Java and Spring research-continuity platform linking problems, studies, objectives, requirements, tests, and outputs through hybrid retrieval, warehouse snapshots, traceability, and RQL.",
      note: "The source prototype is public; its documented Windows Lite v0.2 release assets are not yet published.",
      stack: ["Java 21", "Spring Boot", "React", "MySQL", "ONNX"],
      repo: "https://github.com/Gabbu69/UGNAY",
    },
    {
      title: "GABAY",
      slug: "gabay",
      caseStudy: caseStudies["gabay"],
      category: "Research",
      summary:
        "A mobile-first palay-price thesis system for verified histories, comparisons across naive, moving-average, SES, and ARIMA forecasts, and explainable Sell, Wait, or Monitor guidance.",
      note: "A decision-support research prototype; it does not guarantee a future price or profit.",
      stack: ["Python", "Django", "statsmodels", "PostgreSQL", "PWA"],
      repo: "https://github.com/Gabbu69/GABAY",
    },
    {
      title: "Loyalty Scan",
      slug: "loyalty-scan",
      caseStudy: caseStudies["loyalty-scan"],
      category: "Community",
      summary:
        "A staff-first loyalty system for private QR IDs, fixed visit points, reward redemption, role controls, idempotent operations, row-level security, and an append-only audit ledger.",
      stack: ["Next.js", "TypeScript", "Supabase", "QR", "Tailwind"],
      repo: "https://github.com/Gabbu69/Loyalty-scanner",
      live: "https://loyalty-scanner.vercel.app/",
    },
    {
      title: "Kabacan PicklePlay",
      slug: "kabacan-pickleplay",
      caseStudy: caseStudies["kabacan-pickleplay"],
      category: "Community",
      summary:
        "A local court-discovery and booking prototype with verified-listing gates, schedule-based availability, server-authoritative pricing, atomic double-booking protection, and owner and administrator workflows.",
      stack: ["Laravel", "PHP", "Blade", "Alpine.js", "Leaflet"],
      repo: "https://github.com/Gabbu69/Pickleball_Kabacan_court_access",
    },
    {
      title: "SiloGuard",
      slug: "siloguard",
      caseStudy: caseStudies["siloguard"],
      category: "Community",
      summary:
        "A connected rice-storage monitoring prototype combining ESP32 telemetry with realtime temperature, humidity, air-quality, and moisture dashboards, mold-risk scoring, alerts, rollups, and actuator commands.",
      stack: ["React", "TypeScript", "Supabase", "ESP32", "Realtime"],
      repo: "https://github.com/Gabbu69/SiloGuard",
    },
    {
      title: "Yaelitos",
      slug: "yaelitos",
      caseStudy: caseStudies["yaelitos"],
      category: "Community",
      summary:
        "A mobile-first restaurant website with a Supabase booking-request pipeline, Turnstile checks, private staff and owner tools, request-status updates, audit activity, CSV export, and customer-data anonymization.",
      note: "Customers submit requests for staff review; the workflow does not automatically confirm bookings or process online payments.",
      stack: ["HTML", "CSS", "JavaScript", "Supabase", "Turnstile"],
      repo: "https://github.com/Gabbu69/YAELITOS-",
      live: "https://yaelitos.vercel.app/",
    },
  ] satisfies readonly ArchiveProject[],
  skills: [
    { name: "React", icon: "react", color: "#61dafb", note: "Interfaces and reusable systems" },
    { name: "TypeScript", icon: "typescript", color: "#4f9cf9", note: "Safer application code" },
    { name: "Next.js", icon: "nextjs", color: "#f5f5f0", note: "Full-stack React apps" },
    { name: "Tailwind", icon: "tailwind", color: "#38bdf8", note: "Fast, consistent UI work" },
    { name: "Node.js", icon: "node", color: "#75b85a", note: "APIs and tooling" },
    { name: "Python", icon: "python", color: "#f3cb4d", note: "Data preparation and analysis with pandas" },
    { name: "FastAPI", icon: "fastapi", color: "#37d3ae", note: "Typed Python services" },
    { name: "Laravel", icon: "laravel", color: "#ff5b55", note: "Structured PHP applications" },
    { name: "PHP", icon: "php", color: "#8993be", note: "Server-side development" },
    { name: "Supabase", icon: "supabase", color: "#4be39c", note: "Data, auth, and realtime" },
    { name: "SQL", icon: "database", color: "#88a844", note: "Joining regional and national records" },
    { name: "pandas", icon: "pandas", color: "#9f88f8", note: "Cleaning and matching crop data" },
    { name: "ECharts", icon: "charts", color: "#ef8557", note: "Interactive charts and regional maps" },
    { name: "Kotlin", icon: "kotlin", color: "#a37cf0", note: "LectureMind’s native Android app" },
    { name: "Git", icon: "git", color: "#f06a4b", note: "Everyday version control" },
    { name: "GitHub", icon: "github", color: "#f2f2ed", note: "Collaboration and shipping" },
    { name: "Vercel", icon: "vercel", color: "#f5f5f0", note: "Web deployment" },
    { name: "ESP32", icon: "arduino", color: "#35c6c9", note: "Connected prototypes" },
  ] satisfies readonly Skill[],
  about: {
    body:
      "I like building tools that let people check the answer for themselves. In LectureMind, a student can trace a quiz answer to a sentence in the lecture. In SAKA, a reader can follow a harvest figure back to its source table.",
    closing:
      "I’m looking for early-career roles in software engineering and data analytics. I enjoy building full-stack applications, checking data quality and explaining what the numbers show.",
    principles: [
      { number: "01", title: "Start with the workflow", text: "Understand what someone is already doing before changing the screen." },
      { number: "02", title: "Make the state obvious", text: "Use plain language, clear feedback, and data people can verify." },
      { number: "03", title: "Be honest about the prototype", text: "Show what works, say what does not, and protect the context around the data." },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Let’s work",
    titleAccent: "together.",
    body: "I’m open to software engineering and data analytics roles. Tell me about your team, the problem you’re working on and where I could help.",
  },
} as const;

export const allProjects = [...portfolio.projects, ...portfolio.archiveProjects];

export function getProjectBySlug(slug: string) {
  return allProjects.find(project => project.slug === slug);
}
