// Everything the portfolio shows. Numbers come from the CV, the project
// READMEs and the code itself; keep them in sync when either changes.

import type { ArtPreset } from "@/components/ui/glass-folder-cards";
import type { DiagramSpec } from "@/components/project/ArchitectureDiagram";

export type Link = { label: string; href: string };

export const person = {
  name: "Rimaz Saththar",
  role: "Backend & Distributed Systems",
  headline: "Co-founder of QuickBrix | Backend & Distributed Systems | RAG & LLM products | Open source: OpenSSL, Jaeger, Sorbet",
  intro:
    "I build full-stack products with backends that stay correct under load: rate limiters that hold across instances, event pipelines that don't drop reports, ordering systems that never sell the same job twice, and AI features that answer from real data.",
  status: "CS undergraduate · Co-founder of QuickBrix",
  location: "Sri Lanka",
  email: "rimaz.asm@gmail.com",
  /** The public copy of the CV, without the referees' contact details. */
  cv: "/Rimaz-Saththar-CV.pdf",
  links: {
    github: { label: "GitHub", href: "https://github.com/Rimaz17" },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/rimaz-saththar/" },
    blog: { label: "Hashnode", href: "https://rimazsaththar.hashnode.dev/" },
    devto: { label: "DEV", href: "https://dev.to/rimaz17" },
  },
} as const;

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  /** Phone screenshots are laid out in a row at phone proportions. */
  device?: "desktop" | "phone";
  width: number;
  height: number;
};

export type Architecture =
  | { kind: "image"; src: string; alt: string; width: number; height: number }
  | { kind: "diagram"; spec: DiagramSpec; alt: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  year: string;
  role: string;
  summary: string;
  highlights: { value: string; label: string }[];
  built: string[];
  stack: string[];
  links: Link[];
  video?: { src: string; poster?: string; captions?: string; duration: string };
  shots: Shot[];
  shotsNote?: string;
  architecture: Architecture;
  /** What the file in the folder shows: a screenshot, or generated art. */
  cover: { image?: string; art?: ArtPreset };
};

const S = (slug: string, file: string) => `/projects/${slug}/${file}`;

export const projects: Project[] = [
  {
    slug: "sentinel",
    name: "Sentinel",
    tagline: "Real-time disease outbreak early-warning system",
    kind: "Event-driven platform",
    year: "2026",
    role: "Solo project",
    summary:
      "Hospitals report cases, a Kafka pipeline stores them in milliseconds, and a detector compares each district against its own history and its own map. Inspectors get live alerts scoped to their districts; the public sees district-level status with no account.",
    highlights: [
      { value: "~20 ms", label: "median to store a report, at up to 200 reports/s" },
      { value: "10.4 → 3.3", label: "false alarms a week after a statistics fix: over two-thirds fewer" },
      { value: "790+", label: "tests, with CI booting the full stack on every PR" },
    ],
    built: [
      "A Kafka event pipeline partitioned by district, with idempotent consumers and Redis rolling windows.",
      "Per-district z-score detection: false alarms cut from 10.4 to 3.3 a week, with 89% of outbreaks that triple the usual level still caught.",
      "DBSCAN clustering on PostGIS: 79% of local outbreaks ringed on the map, with 0 false rings across 161 quiet-week alerts.",
      "Live alerts pushed over WebSocket, scoped server-side so inspectors only ever see their own districts.",
      "Privacy from the start: personal identifiers dropped at ingestion and locations rounded to ~100 m, across 4 user roles with district access checked in every query.",
      "22 architecture decision records documenting the trade-offs.",
    ],
    stack: ["Java 17", "Spring Boot", "Apache Kafka", "PostgreSQL · PostGIS", "Flyway", "Redis", "Python", "pandas", "scikit-learn", "React", "TypeScript", "Leaflet · OpenStreetMap", "WebSocket", "nginx", "Docker", "GitHub Actions"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Rimaz17/sentinel" }],
    video: { src: S("sentinel", "demo.mp4"), poster: S("sentinel", "demo-poster.webp"), captions: S("sentinel", "demo.en.vtt"), duration: "4 min" },
    shots: [
      { src: S("sentinel", "inspector-dashboard.webp"), alt: "Inspector dashboard with open alerts, a district list and a map of reports with two cluster rings", caption: "Inspector dashboard: open alerts with baseline and peak, and every report on the map with cluster rings.", width: 1440, height: 1800 },
      { src: S("sentinel", "public-dashboard.webp"), alt: "Public dashboard with two active alerts, a shaded map of Sri Lanka and a table of all 25 districts", caption: "The public dashboard: district status in plain words, no account needed.", width: 1440, height: 1800 },
      { src: S("sentinel", "district-cluster.webp"), alt: "District view with weekly charts and a dashed 2 km cluster ring around a bunch of reports", caption: "A district view: reports jump against the weekly average, and a 2 km ring marks the cluster.", width: 1600, height: 1000 },
      { src: S("sentinel", "landing.webp"), alt: "Sentinel landing page with the headline and a button to the public dashboard", caption: "Landing page.", width: 1600, height: 1000 },
      { src: S("sentinel", "report-submission.webp"), alt: "Report submission form for a hospital", caption: "A hospital submitting a report: symptom group, date and age, nothing identifying.", width: 1600, height: 1000 },
      { src: S("sentinel", "administration.webp"), alt: "Administration page for creating inspectors and managing accounts", caption: "Administration: inspectors are created for specific districts.", width: 1600, height: 1000 },
      { src: S("sentinel", "phone-public.webp"), alt: "Public dashboard on a phone", caption: "Public dashboard on a phone.", device: "phone", width: 600, height: 1220 },
      { src: S("sentinel", "phone-alert.webp"), alt: "An inspector alert on a phone", caption: "An inspector reviewing an alert on a phone.", device: "phone", width: 600, height: 1220 },
    ],
    architecture: {
      kind: "image",
      src: S("sentinel", "architecture.webp"),
      alt: "Sentinel's architecture in seven layers: users, the nginx gateway, the Spring Boot API, Kafka and the stream processor, PostgreSQL with PostGIS and Redis, the Python detector, and Docker with GitHub Actions",
      width: 1254,
      height: 1254,
    },
    cover: { image: S("sentinel", "inspector-dashboard.webp") },
  },
  {
    slug: "rateguard",
    name: "RateGuard",
    tagline: "Distributed API rate-limiting microservice",
    kind: "Go microservice",
    year: "2026",
    role: "Solo project",
    summary:
      "A token-bucket limiter shared by every instance through one atomic Redis Lua script, with Redis's clock as the only clock. It keeps deciding when Redis or PostgreSQL goes down, and keeps database work off the request path.",
    highlights: [
      { value: "100 / 300", label: "requests admitted by three load-balanced instances, exactly the limit" },
      { value: "~1 ms", label: "median latency at ~4,900 req/s per instance" },
      { value: "100%", label: "engine test coverage, with 21 decision records" },
    ],
    built: [
      "The whole check, refill and take runs as one Lua script in Redis, so concurrent requests can't overwrite each other.",
      "A circuit-breaker fallback to a local bucket when Redis fails, and a 15-minute stale cache when PostgreSQL fails (previously every request returned 500).",
      "Usage analytics batched to Redis every second and to PostgreSQL every 10 s, keeping I/O and logging off the hot path.",
      "Runs as a central service or as a Unix-socket sidecar, load-tested with k6 and tested against real Redis and PostgreSQL with Testcontainers.",
    ],
    stack: ["Go", "Redis (Lua)", "PostgreSQL", "Prometheus", "OpenAPI", "nginx", "k6", "Testcontainers", "Docker", "GitHub Actions"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Rimaz17/RateGuard" },
      { label: "Read the write-up", href: "https://rimazsaththar.hashnode.dev/1-200-requests-through-a-limit-of-100-building-a-distributed-rate-limiter-in-go" },
    ],
    shots: [
      { src: S("rateguard", "shared-limit.webp"), alt: "Three instances with in-memory counters allow 300 requests; three instances sharing one Redis bucket allow exactly 100", caption: "Why a shared bucket: per-instance counters let three times the limit through.", width: 1800, height: 960 },
      { src: S("rateguard", "lost-update.webp"), alt: "Timeline of three instances reading 100 before writing 99, so three requests pass but one token is removed", caption: "The lost update a plain GET then SET causes, which the Lua script removes.", width: 1800, height: 885 },
    ],
    shotsNote: "RateGuard is an API with no interface, so these figures come from the write-up.",
    architecture: {
      kind: "image",
      src: S("rateguard", "architecture.webp"),
      alt: "RateGuard architecture: callers, API and security, the hot path, resilience, data and storage, analytics, observability, and CI and infrastructure",
      width: 1024,
      height: 1536,
    },
    cover: { art: "ember" },
  },
  {
    slug: "drivon",
    name: "Drivon",
    tagline: "AI-powered vehicle cost companion",
    kind: "Mobile app + API",
    year: "2026",
    role: "Solo project",
    summary:
      "A Flutter app for Android and iOS that tracks fuel, service and expenses, on a production Spring Boot API. Its assistant answers questions from each user's own data through read-only tools, and the app keeps working offline.",
    highlights: [
      { value: "750", label: "automated tests across 60 API operations" },
      { value: "20", label: "read-only tools behind the assistant, with Gemini to Groq failover" },
      { value: "2.5×", label: "faster JVM startup on a 0.1-CPU hosting tier" },
    ],
    built: [
      "Android v1.0.0 released as a signed APK, on an API that deploys automatically when CI passes, pinned to the tested commit.",
      "An LLM assistant that answers only from the user's own records, with provider failover and per-user quotas.",
      "An on-device SQLite cache so the app works offline.",
      "Documents move between phone and Cloudflare R2 through short-lived signed URLs, so the app holds no secrets.",
    ],
    stack: ["Flutter", "Dart", "Spring Boot 4", "Spring Security · JWT", "PostgreSQL (Neon)", "Flyway", "SQLite", "Cloudflare R2", "Firebase Cloud Messaging", "Gemini", "Groq", "Docker", "Render", "GitHub Actions"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Rimaz17/drivon" },
      { label: "Download the APK", href: "https://github.com/Rimaz17/drivon/releases/latest/download/drivon.apk" },
      { label: "Read the write-up", href: "https://rimazsaththar.hashnode.dev/i-gave-an-ai-access-to-my-users-data-here-s-how-i-made-sure-it-couldn-t-change-anything" },
    ],
    video: { src: S("drivon", "demo.mp4"), captions: S("drivon", "demo.en.vtt"), duration: "3 min" },
    shots: [
      { src: S("drivon", "garage.webp"), alt: "Drivon garage screen", caption: "Garage", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "fuel.webp"), alt: "Drivon fuel screen", caption: "Fuel", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "service.webp"), alt: "Drivon service screen", caption: "Service", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "ask.webp"), alt: "Drivon Ask My Vehicle assistant screen", caption: "Ask My Vehicle", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "expenses.webp"), alt: "Drivon expenses screen", caption: "Expenses", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "insights.webp"), alt: "Drivon insights screen", caption: "Insights", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "documents.webp"), alt: "Drivon documents screen", caption: "Documents", device: "phone", width: 514, height: 1051 },
      { src: S("drivon", "reminders.webp"), alt: "Drivon reminders screen", caption: "Reminders", device: "phone", width: 514, height: 1051 },
    ],
    architecture: {
      kind: "image",
      src: S("drivon", "architecture.webp"),
      alt: "Drivon architecture: the Flutter app with its SQLite cache, the Spring Boot API, PostgreSQL, Cloudflare R2, Firebase Cloud Messaging, the LLM providers and the CI/CD pipeline",
      width: 1024,
      height: 1536,
    },
    cover: { image: S("drivon", "garage.webp") },
  },
  {
    slug: "clientele",
    name: "Clientele",
    tagline: "Customer relationship management platform",
    kind: "Full-stack web app",
    year: "2026",
    role: "Solo project",
    summary:
      "A CRM with two frontends, React and Angular, on one Spring Boot API. Access rules live on the server, the analytics are computed in SQL, and a pipeline ships Docker images to AWS.",
    highlights: [
      { value: "400+", label: "tests, up to full HTTP journeys against real PostgreSQL" },
      { value: "4", label: "aggregate queries behind the dashboard, in one read-only transaction" },
      { value: "2", label: "frontends, React and Angular, on the same API" },
    ],
    built: [
      "Role-based access with method-level rules: users can change only their own account, and sign-up can never grant privileges.",
      "Paginated search, filtering and sorting through a column whitelist.",
      "Profile pictures stored in Amazon S3.",
      "A GitHub Actions pipeline that ships Docker images to AWS Elastic Beanstalk.",
    ],
    stack: ["Java 17", "Spring Boot 3", "Spring Security · JWT", "React", "Angular", "PostgreSQL", "Flyway", "Amazon S3", "AWS Elastic Beanstalk", "Docker", "GitHub Actions"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Rimaz17/clientele" },
      { label: "Read the write-up", href: "https://rimazsaththar.hashnode.dev/adding-sign-in-with-choreo-to-a-spring-boot-and-react-app" },
    ],
    shots: [
      { src: S("clientele", "dashboard.webp"), alt: "Clientele dashboard with stat cards and charts", caption: "Dashboard: stat cards, monthly sign-ups, gender split and age distribution.", width: 1600, height: 1189 },
      { src: S("clientele", "customers.webp"), alt: "Customer list filtered and sorted with page controls", caption: "Customers, filtered by gender and age and sorted by name.", width: 1600, height: 1000 },
      { src: S("clientele", "update-customer.webp"), alt: "Update drawer with a profile picture dropzone", caption: "The update drawer with a profile picture dropzone and validated fields.", width: 1600, height: 1000 },
      { src: S("clientele", "sign-in.webp"), alt: "Clientele sign-in page", caption: "Sign-in.", width: 1600, height: 1000 },
      { src: S("clientele", "swagger-ui.webp"), alt: "Swagger UI listing the API endpoints", caption: "The API, documented with OpenAPI.", width: 1600, height: 1000 },
    ],
    architecture: {
      kind: "image",
      src: S("clientele", "architecture.webp"),
      alt: "Clientele architecture: React and Angular frontends call the Spring Boot API over JWT-secured REST; data in PostgreSQL with Flyway, pictures in Amazon S3, with testing and CI/CD layers",
      width: 1024,
      height: 1536,
    },
    cover: { image: S("clientele", "dashboard.webp") },
  },
  {
    slug: "clovio",
    name: "Clovio",
    tagline: "AI-powered academic collaboration platform",
    kind: "Team project",
    year: "2026",
    role: "Team project · backend and AI",
    summary:
      "Clovio turns a project brief into milestones, tasks and a timeline, then assigns the work by skill and current workload and measures how fair the split is.",
    highlights: [
      { value: "Finalist", label: "CodeSprint 11 innovation hackathon" },
      { value: "Gini", label: "coefficient as a live fairness score for the team's workload" },
      { value: "2", label: "LLM providers, with automatic failover between them" },
    ],
    built: [
      "An LLM engine that breaks a brief into milestones with effort points and a suggested timeline, with automatic provider failover.",
      "Skill- and workload-based task assignment, with skill-gap detection for tasks nobody on the team can do.",
      "A Gini-coefficient fairness score that shows how evenly work is spread.",
      "CI/CD to Railway for the API and Vercel for the frontend.",
    ],
    stack: ["FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "React", "TypeScript", "Tailwind CSS", "Groq · Llama 3.3", "DeepSeek", "JWT", "Railway", "Vercel", "GitHub Actions"],
    links: [
      { label: "Live site", href: "https://www.clovio.app/" },
      { label: "Source on GitHub", href: "https://github.com/SDGP-Clovio/clovio-platform" },
    ],
    shots: [
      { src: S("clovio", "milestones.webp"), alt: "Clovio breaking a project description into milestones and tasks", caption: "A project description broken down into milestones and tasks.", width: 1366, height: 646 },
      { src: S("clovio", "task-distribution.webp"), alt: "Tasks distributed across team members by skill and workload", caption: "Tasks distributed by skill and workload.", width: 1366, height: 641 },
      { src: S("clovio", "dashboard.webp"), alt: "Clovio dashboard", caption: "The project dashboard.", width: 1366, height: 643 },
    ],
    architecture: {
      kind: "diagram",
      alt: "Clovio architecture: a React app on Vercel calls a FastAPI service on Railway over JWT; the API stores data in PostgreSQL through SQLAlchemy and asks Groq for plans, falling back to DeepSeek",
      spec: {
        width: 960,
        height: 380,
        nodes: [
          { id: "web", x: 40, y: 150, title: "React + TypeScript", sub: "Vercel" },
          { id: "api", x: 360, y: 150, title: "FastAPI", sub: "Railway · JWT auth" },
          { id: "db", x: 700, y: 60, title: "PostgreSQL", sub: "SQLAlchemy · Alembic" },
          { id: "groq", x: 700, y: 180, title: "Groq · Llama 3.3", sub: "primary planner", tone: "accent" },
          { id: "ds", x: 700, y: 290, title: "DeepSeek", sub: "fallback provider" },
        ],
        edges: [
          { from: "web", to: "api", label: "REST + JWT" },
          { from: "api", to: "db" },
          { from: "api", to: "groq", label: "plan & assign" },
          { from: "groq", to: "ds", label: "on failure", dashed: true },
        ],
      },
    },
    cover: { image: S("clovio", "milestones.webp") },
  },
  {
    slug: "shopsphere",
    name: "ShopSphere",
    tagline: "Full-stack e-commerce platform on AWS",
    kind: "Full-stack web app",
    year: "2026",
    role: "Solo project",
    summary:
      "A complete buyer journey, from browsing and live search to cart, checkout and order history, on a REST API that runs on SQLite locally and a managed database in the cloud through the same ORM.",
    highlights: [
      { value: "12", label: "REST endpoints for products, cart, checkout and orders" },
      { value: "1 ORM", label: "Sequelize, running on SQLite locally and RDS in the cloud" },
      { value: "AWS", label: "deployed on Elastic Beanstalk" },
    ],
    built: [
      "A product catalog with ratings, prices and search with live suggestions.",
      "Cart management with quantity updates, removal and delivery options that change the total.",
      "Checkout with a payment summary, then order history and a tracking view.",
      "The frontend builds into the backend, so one Elastic Beanstalk app serves both.",
    ],
    stack: ["React 19", "Vite", "React Router", "Node.js", "Express", "Sequelize", "SQLite", "Amazon RDS", "Elastic Beanstalk"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Rimaz17/ShopSphere" }],
    shots: [
      { src: S("shopsphere", "home.webp"), alt: "ShopSphere product catalog", caption: "The catalog with ratings, prices and search.", width: 1600, height: 670 },
      { src: S("shopsphere", "checkout.webp"), alt: "ShopSphere checkout with delivery options and payment summary", caption: "Checkout: delivery options and the payment summary.", width: 1600, height: 677 },
      { src: S("shopsphere", "orders.webp"), alt: "ShopSphere order history", caption: "Order history.", width: 1600, height: 685 },
      { src: S("shopsphere", "tracking.webp"), alt: "ShopSphere order tracking page", caption: "Order tracking.", width: 1600, height: 688 },
    ],
    architecture: {
      kind: "diagram",
      alt: "ShopSphere architecture: the React app is built into the Express API on AWS Elastic Beanstalk; Sequelize talks to SQLite locally or Amazon RDS in the cloud",
      spec: {
        width: 960,
        height: 340,
        nodes: [
          { id: "web", x: 40, y: 140, title: "React 19 + Vite", sub: "catalog · cart · checkout" },
          { id: "api", x: 360, y: 140, title: "Express REST API", sub: "AWS Elastic Beanstalk", tone: "accent" },
          { id: "orm", x: 600, y: 140, title: "Sequelize", sub: "one data layer" },
          { id: "sqlite", x: 790, y: 60, title: "SQLite", sub: "local development" },
          { id: "rds", x: 790, y: 220, title: "Amazon RDS", sub: "cloud database" },
        ],
        edges: [
          { from: "web", to: "api", label: "/api/*" },
          { from: "api", to: "orm" },
          { from: "orm", to: "sqlite", dashed: true },
          { from: "orm", to: "rds" },
        ],
      },
    },
    cover: { image: S("shopsphere", "home.webp") },
  },
  {
    slug: "linkforge",
    name: "LinkForge",
    tagline: "URL shortener with cached redirects and click tracking",
    kind: "Full-stack web app",
    year: "2026",
    role: "Solo project",
    summary:
      "Short links that are fast under repeated traffic: redirects check Redis first and fall back to PostgreSQL, links can expire, and every redirect counts a click. Creating links needs an account.",
    highlights: [
      { value: "Cache-aside", label: "redirects: Redis first, PostgreSQL on a miss" },
      { value: "410", label: "Gone for expired links, 404 for unknown codes" },
      { value: "3", label: "services in Docker Compose: API, PostgreSQL, Redis" },
    ],
    built: [
      "Registration and login with bcrypt-hashed passwords and JWT, protecting link creation.",
      "Optional expiry per link, checked on every redirect.",
      "Redirects served from Redis when cached, then cached on a miss, with the click counter incremented each time.",
      "The schema initialises itself on startup, with retries while the database comes up.",
    ],
    stack: ["Node.js", "Express", "JWT", "bcrypt", "nanoid", "PostgreSQL", "Redis", "React", "Vite", "Tailwind CSS", "Docker Compose"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Rimaz17/LinkForge" }],
    shots: [
      { src: S("linkforge", "dashboard.webp"), alt: "LinkForge dashboard with a create form and a table of short links with click counts", caption: "The dashboard: create a link, and see every link with its clicks.", width: 1600, height: 1000 },
      { src: S("linkforge", "created.webp"), alt: "LinkForge showing a newly created short link", caption: "A new short link, ready to copy.", width: 1600, height: 1000 },
      { src: S("linkforge", "login.webp"), alt: "LinkForge login page", caption: "Sign-in.", width: 1600, height: 1000 },
      { src: S("linkforge", "register.webp"), alt: "LinkForge registration page", caption: "Registration.", width: 1600, height: 1000 },
    ],
    shotsNote: "Captured from the app running locally with a test account.",
    architecture: {
      kind: "diagram",
      alt: "LinkForge architecture: the React dashboard calls the Express API with JWT; redirects check Redis first and fall back to PostgreSQL, which stores users, links and click counts",
      spec: {
        width: 960,
        height: 340,
        nodes: [
          { id: "web", x: 40, y: 70, title: "React dashboard", sub: "Vite · Tailwind" },
          { id: "visitor", x: 40, y: 220, title: "Visitor", sub: "GET /:shortCode" },
          { id: "api", x: 360, y: 145, title: "Express API", sub: "JWT · bcrypt · nanoid", tone: "accent" },
          { id: "redis", x: 700, y: 70, title: "Redis", sub: "short-code cache" },
          { id: "pg", x: 700, y: 220, title: "PostgreSQL", sub: "users · links · clicks" },
        ],
        edges: [
          { from: "web", to: "api", label: "create (JWT)" },
          { from: "visitor", to: "api", label: "redirect" },
          { from: "api", to: "redis", label: "1. look up" },
          { from: "api", to: "pg", label: "2. on miss" },
        ],
      },
    },
    cover: { image: S("linkforge", "dashboard.webp") },
  },
  {
    slug: "recruitflow",
    name: "RecruitFlow",
    tagline: "Recruitment pipeline with a kanban board",
    kind: "Full-stack web app",
    year: "2026",
    role: "Solo project",
    summary:
      "Candidates move through Applying, Screening, Interview and Test on a kanban board backed by a REST API, with every stage change saved to PostgreSQL.",
    highlights: [
      { value: "4", label: "pipeline stages on the board" },
      { value: "6", label: "REST endpoints, including a dedicated stage move" },
      { value: "Safe sort", label: "ORDER BY limited to a whitelist of columns" },
    ],
    built: [
      "Full CRUD for candidates, plus PATCH /:id/stage for moving a card between columns.",
      "Filtering by stage, pagination and sorting on the server, with the sort column checked against a whitelist so it can't be used for SQL injection.",
      "A kanban board with loading and empty states that works on phones.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "React", "Vite", "Axios"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Rimaz17/recruitment-fullstack" },
      { label: "API repository", href: "https://github.com/Rimaz17/recruitment-api" },
    ],
    shots: [
      { src: S("recruitflow", "board.webp"), alt: "RecruitFlow kanban board with candidates in four stages", caption: "The pipeline: candidates across Applying, Screening, Interview and Test.", width: 1600, height: 1000 },
      { src: S("recruitflow", "board-phone.webp"), alt: "RecruitFlow board on a phone", caption: "The same board on a phone.", device: "phone", width: 600, height: 1298 },
    ],
    shotsNote: "Captured from the app running locally with sample candidates.",
    architecture: {
      kind: "diagram",
      alt: "RecruitFlow architecture: the React kanban board calls the Express API, which stores candidates in PostgreSQL",
      spec: {
        width: 960,
        height: 300,
        nodes: [
          { id: "web", x: 40, y: 120, title: "React kanban", sub: "Vite · Axios" },
          { id: "api", x: 370, y: 120, title: "Express REST API", sub: "/api/candidates", tone: "accent" },
          { id: "pg", x: 700, y: 120, title: "PostgreSQL", sub: "candidates" },
        ],
        edges: [
          { from: "web", to: "api", label: "CRUD · PATCH stage" },
          { from: "api", to: "pg", label: "whitelisted sort" },
        ],
      },
    },
    cover: { image: S("recruitflow", "board.webp") },
  },
  {
    slug: "pricetracker",
    name: "PriceTracker",
    tagline: "Automated price-drop alerts for dynamic shops",
    kind: "Automation script",
    year: "2026",
    role: "Solo project",
    summary:
      "A Python tool that opens a product page in a real Chrome window, waits for the JavaScript-rendered price, keeps a dated price history and emails an alert when the price falls.",
    highlights: [
      { value: "Selenium", label: "drives a visible browser, where plain HTTP requests get blocked" },
      { value: "20 s", label: "explicit wait for the price element to render" },
      { value: "Email", label: "alert on every price drop, scheduled with Task Scheduler" },
    ],
    built: [
      "Scrapes a JavaScript-rendered price with Selenium and explicit waits.",
      "Appends each reading, with a timestamp, to a JSON price history.",
      "Compares the latest price with the previous one and emails an alert through Gmail SMTP when it drops.",
      "Logs failures to a file and runs unattended on a schedule.",
    ],
    stack: ["Python", "Selenium", "ChromeDriver", "JSON", "smtplib", "Task Scheduler"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Rimaz17/PriceTracker" }],
    shots: [
      { src: S("pricetracker", "run.webp"), alt: "Terminal showing two PriceTracker runs: the first stores a price of 249, the second stores 219 and raises a price-drop alert, followed by the saved price history", caption: "Two runs: the second sees a lower price, appends it to the history and takes the alert path.", width: 1600, height: 870 },
    ],
    shotsNote: "PriceTracker has no interface. This run used a local test page, and the email step printed instead of sending.",
    architecture: {
      kind: "diagram",
      alt: "PriceTracker flow: Task Scheduler runs main.py, Selenium reads the price from the product page, storage appends it to price_data.json, and the notifier emails an alert when the price drops",
      spec: {
        width: 960,
        height: 340,
        nodes: [
          { id: "sched", x: 30, y: 140, title: "Task Scheduler", sub: "runs main.py" },
          { id: "scraper", x: 270, y: 140, title: "scraper.py", sub: "Selenium + Chrome", tone: "accent" },
          { id: "shop", x: 270, y: 20, title: "Product page", sub: "price rendered by JS" },
          { id: "store", x: 510, y: 140, title: "storage.py", sub: "price_data.json" },
          { id: "notify", x: 750, y: 140, title: "notifier.py", sub: "Gmail SMTP alert" },
          { id: "log", x: 270, y: 260, title: "tracker.log", sub: "errors" },
        ],
        edges: [
          { from: "sched", to: "scraper" },
          { from: "scraper", to: "shop", label: "wait for price" },
          { from: "scraper", to: "store", label: "price" },
          { from: "store", to: "notify", label: "if lower" },
          { from: "scraper", to: "log", dashed: true },
        ],
      },
    },
    cover: { art: "verdant" },
  },
];

export const experience = [
  {
    id: "quickbrix",
    role: "Co-Founder & Tech Lead",
    org: "QuickBrix",
    period: "Jan 2026 – Present",
    meta: "Startup",
    summary: "A construction-materials ordering and delivery marketplace.",
    points: [
      "Led a team of 4 through Agile sprints on a three-portal Flutter app and a Spring Boot admin console: ~1,000 commits across 3 repos and 1,700+ automated tests.",
      "Built the ordering core: it ranks every store within 5 km by total cost and delivery time, splits one cart across several stores, and moves orders only through a guarded SQL state machine.",
      "Shipped atomic first-to-accept driver dispatch, PIN-verified handover, push alerts and a trilingual UI.",
      "Built a Python agent that reads a hardware store's FoxPro POS read-only and syncs stock and prices: 2,712 item codes at a 99.93% catalogue match.",
      "Shortlisted by SLT for investment at VENTRA 2026, and selected for the Creative CoCreate Mentorship.",
    ],
  },
  {
    id: "qa",
    role: "Freelance Software QA Tester",
    org: "Test IO · uTest · TesterWork · Testbirds",
    period: "Aug 2022 – Apr 2026",
    meta: "Freelance",
    summary: "Testing web and mobile products used by billions.",
    points: [
      "Reported 500+ verified bugs across products including Facebook, Instagram and Canva.",
      "Reached Diamond tier, with repeated #1 rankings and a top-3 finish among 60+ testers on ~90% of projects.",
      "Selected for a specialist Facebook and Instagram testing team, working with Charles Proxy and the Android SDK.",
    ],
  },
] as const;

export type Contribution = {
  project: string;
  language: string;
  note: string;
  pr: string;
  href: string;
  issue: string;
  status: "Merged" | "Approved";
  /** When it was merged, or where it stands if not merged yet. */
  when: string;
  /** One-line summary for lists. */
  detail: string;
  /** The Quick Look headline. */
  headline: string;
  story: { problem: string; fix: string; result: string };
  /** A related write-up, if there is one. */
  writeup?: string;
};

export const openSource: Contribution[] = [
  {
    project: "Jaeger",
    language: "Go",
    note: "CNCF graduated · 23k stars",
    pr: "#10168",
    href: "https://github.com/jaegertracing/jaeger/pull/10168",
    issue: "https://github.com/jaegertracing/jaeger/issues/10146",
    status: "Merged",
    when: "Merged Nov 2026",
    detail: "Fixed the Badger dependency graph silently counting only the newest 100 traces in a window.",
    headline: "How I found the traces Jaeger's dependency graph was quietly ignoring",
    story: {
      problem:
        "Jaeger draws a graph of which services call which. With the Badger storage backend, that graph only counted the newest 100 traces in a time window, so call counts came out too low and links between services could disappear, with no error to show anything was wrong.",
      fix: "I traced it to the dependency store (dependencystore/storage.go) and changed it so every trace in the window is counted, then added a regression test that writes 150 traces and checks that all of them are counted.",
      result: "Approved and merged by the maintainers.",
    },
  },
  {
    project: "WSO2 Identity Server",
    language: "Java",
    note: "Choreo Labs (formerly WSO2) · open-source identity platform",
    pr: "#1180",
    href: "https://github.com/wso2-extensions/identity-governance/pull/1180",
    issue: "https://github.com/wso2/product-is/issues/28844",
    status: "Merged",
    when: "Merged Dec 2026",
    detail: "Made a password reset request without a confirmation code return a clear 400 instead of crashing with a 500.",
    headline: "How I turned a password reset crash into a clear error",
    story: {
      problem:
        "If a password reset request reached WSO2 Identity Server without its confirmation code, getValidatedUser() passed the missing code on to the database lookup and crashed with a NullPointerException, so the user got a 500 and the server logged an error.",
      fix: "In NotificationPasswordRecoveryManager.java the method now rejects a missing or blank code up front with the existing 'invalid code' client error, and a data-driven test covers null, empty and blank codes. After review I changed the message for a null code to read \"Invalid Code 'null'.\" while blank codes keep the old text for backward compatibility.",
      result: "Approved and merged by a maintainer, and the full product integration tests passed with the fix.",
    },
  },
  {
    project: "OpenSSL",
    language: "C",
    note: "31k stars",
    pr: "#33632",
    href: "https://github.com/openssl/openssl/pull/33632",
    issue: "https://github.com/openssl/openssl/issues/33494",
    status: "Approved",
    when: "Approved, waiting for a second committer",
    detail: "Fixed ASN1_item_print() cutting off its output at every ENUMERATED field, a bug present since 2015.",
    headline: "How I fixed a bug that had been in every OpenSSL release since 2015",
    story: {
      problem:
        "ASN1_item_print() stopped printing at the first ENUMERATED field, half-way through a line, with no error and exit code 0. A 2015 refactor made ASN1_INTEGER_to_BN() reject anything that isn't an INTEGER, but the printer still sent ENUMERATED values through it, and the failure was ignored.",
      fix: "I reproduced it from a five-byte OCSP response, followed the value down through crypto/asn1/tasn_prn.c, and switched ENUMERATED values to i2s_ASN1_ENUMERATED(): four lines of C plus a regression test.",
      result: "Approved by an OpenSSL committer and labelled for backport to 3.5, 4.0 and 4.1.",
    },
    writeup: "https://rimazsaththar.hashnode.dev/the-openssl-bug-that-hid-for-11-years-behind-an-ignored-return-value",
  },
  {
    project: "Sorbet",
    language: "C++",
    note: "Stripe's Ruby type checker",
    pr: "#10907",
    href: "https://github.com/sorbet/sorbet/pull/10907",
    issue: "https://github.com/sorbet/sorbet/issues/10892",
    status: "Merged",
    when: "Merged Nov 2026",
    detail: "Traced a fuzzer-found parser segfault to stale error-recovery state and reduced it to 3 lines.",
    headline: "How I shrank a fuzzer crash in Stripe's type checker to three lines",
    story: {
      problem:
        "A fuzzer found input that made Sorbet's parser segfault: the numbered parameter _1 used after a block with a mismatched closing token.",
      fix: "I traced the crash to error recovery in parser/Builder.cc leaving the allowNumparams flag set, minimized the fuzzer input to 3 lines, fixed the recovery path and added two regression tests.",
      result: "Merged by the maintainers.",
    },
  },
  {
    project: "Apache Gravitino",
    language: "Java",
    note: "Apache Software Foundation · 3.3k stars",
    pr: "#14863",
    href: "https://github.com/apache/gravitino/pull/14863",
    issue: "https://github.com/apache/gravitino/issues/14861",
    status: "Merged",
    when: "Merged Nov 2026",
    detail: "Stopped a file-system error message from exposing catalog configuration and plaintext credentials.",
    headline: "How I stopped an error message from leaking credentials",
    story: {
      problem:
        "When a Fileset file system failed, Gravitino's error message included the catalog's configuration, which can contain plaintext credentials such as access keys.",
      fix: "I changed the error so it no longer includes the configuration, and added a regression test that fails if those values ever appear in the message again.",
      result: "Merged by the maintainers.",
    },
  },
  {
    project: "NUnit",
    language: "C#",
    note: ".NET test framework · 2.6k stars",
    pr: "#5581",
    href: "https://github.com/nunit/nunit/pull/5581",
    issue: "https://github.com/nunit/nunit/issues/5577",
    status: "Merged",
    when: "Merged Nov 2026",
    detail: "Fixed a [CancelAfter] race that could crash the test host.",
    headline: "How I fixed a race that could crash the whole test run",
    story: {
      problem:
        "If a [CancelAfter] timeout fired at the same moment a test finished, the timer callback could run against a test that had already completed and crash the test host.",
      fix: "In CancelAfterCommand.cs the timer callback's registration is now disposed first, which waits for a callback that is already running, and I added a deterministic regression test that hits the race every time.",
      result: "Approved by two maintainers and merged.",
    },
  },
  {
    project: "sudo-rs",
    language: "Rust",
    note: "Memory-safe sudo, shipped in Ubuntu · 4.5k stars",
    pr: "#1722",
    href: "https://github.com/trifectatechfoundation/sudo-rs/pull/1722",
    issue: "https://github.com/trifectatechfoundation/sudo-rs/issues/1719",
    status: "Merged",
    when: "Merged Nov 2026",
    detail: "Added a CI job that lints FreeBSD-only code missed by the Linux checks.",
    headline: "How I got CI to check code it was never compiling",
    story: {
      problem:
        "sudo-rs has code that only builds on FreeBSD, but its lint step ran on Linux, so clippy never looked at that code.",
      fix: "I added a CI job (in freebsd.yaml) that runs clippy for the FreeBSD target on the Linux runner, and showed that it catches a lint the Linux step misses.",
      result: "Merged by the maintainers. FreeBSD-only code is now checked on every pull request.",
    },
  },
];

export const writing = [
  { title: "Adding Sign in with Choreo to a Spring Boot and React App", short: "Sign in with Choreo", blurb: "One new endpoint, six checks on every token before the API trusts it, and the five problems I hit on the way.", href: "https://rimazsaththar.hashnode.dev/adding-sign-in-with-choreo-to-a-spring-boot-and-react-app", date: "Dec 2026", read: "14 min" },
  { title: "I Gave an AI Access to My Users' Data", short: "The read-only AI assistant", blurb: "20 read-only lookups, no write tools, and a server that never lets the model choose whose data it reads.", href: "https://rimazsaththar.hashnode.dev/i-gave-an-ai-access-to-my-users-data-here-s-how-i-made-sure-it-couldn-t-change-anything", date: "Dec 2026", read: "12 min" },
  { title: "Two Users Bought the Last Item. Your Database Allowed It.", short: "The last item, sold twice", blurb: "50 buyers raced for one item. Postgres and MySQL both oversold it, and REPEATABLE READ only saved one of them.", href: "https://rimazsaththar.hashnode.dev/two-users-bought-the-last-item-database-race-condition", date: "Nov 2026", read: "13 min" },
  { title: "1,200 Requests Through a Limit of 100", short: "1,200 through a limit of 100", blurb: "Why a Redis counter breaks across instances, and how one atomic Lua script and a circuit breaker fixed it.", href: "https://rimazsaththar.hashnode.dev/1-200-requests-through-a-limit-of-100-building-a-distributed-rate-limiter-in-go", date: "Nov 2026", read: "12 min" },
  { title: "The OpenSSL Bug That Hid for 11 Years", short: "The 11-year OpenSSL bug", blurb: "A silent printing failure behind an ignored return value, a 2015 refactor, and a four-line fix.", href: "https://rimazsaththar.hashnode.dev/the-openssl-bug-that-hid-for-11-years-behind-an-ignored-return-value", date: "Nov 2026", read: "8 min" },
] as const;

export const about = {
  bio: [
    "I'm a Computer Science undergraduate at the University of Westminster (IIT) and the co-founder and tech lead of QuickBrix, a construction-materials marketplace.",
    "Most of my work lives on the server: Java and Spring Boot, Go, Python, PostgreSQL, Redis and Kafka. I like problems where correctness is easy to get wrong, so I measure everything and write the tests that prove it.",
    "I also contribute to open-source software: fixes merged in Jaeger, WSO2 Identity Server, Sorbet, Apache Gravitino, NUnit and sudo-rs, and an approved fix for a bug OpenSSL had carried since 2015.",
    "For almost four years I also tested other people's software for a living, which taught me that the bug is usually in the part everyone assumed was fine.",
  ],
  education: [
    { title: "BSc (Hons) Computer Science", org: "University of Westminster · IIT", period: "Sep 2024 – May 2028" },
    { title: "Foundation in ICT, Distinction", org: "Informatics Institute of Technology", period: "Jan 2024 – Aug 2024" },
    { title: "Diploma in General IT, Distinction", org: "ESOFT", period: "Aug 2022 – Jul 2023" },
    { title: "G.C.E. Ordinary Level, 7 A's", org: "IKRA International College", period: "Dec 2021" },
  ],
  recognition: [
    "VENTRA 2026: QuickBrix shortlisted by SLT for an investment opportunity",
    "Creative CoCreate Mentorship 2026: QuickBrix selected for 1-on-1 mentoring",
    "CodeSprint 11: Clovio selected as a finalist",
  ],
  toolbox: {
    Languages: ["Java", "Go", "Python", "TypeScript", "JavaScript", "Dart", "SQL", "HTML", "CSS"],
    Backend: ["Spring Boot", "Spring Security", "FastAPI", "Django REST", "Node.js", "Express", "REST", "WebSocket", "Apache Kafka"],
    Databases: ["PostgreSQL", "PostGIS", "Redis", "SQLite", "Supabase", "Neon", "Flyway"],
    "Frontend & Mobile": ["React", "Flutter", "Angular", "Tailwind CSS"],
    Testing: ["JUnit 5", "Testcontainers", "pytest", "Vitest", "k6", "Postman", "Charles Proxy"],
    "Cloud & DevOps": ["AWS (EC2, S3, Elastic Beanstalk)", "Oracle Cloud", "Cloudflare (R2, Tunnel)", "Docker", "GitHub Actions", "nginx", "Render", "Firebase"],
  },
} as const;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
