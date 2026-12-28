export interface Project {
  preview?: { image: string; width: number; height: number; video?: string; alt: string };
  title: string;
  id: string;
  command: string;
  subtitle: string;
  category: "Full Stack" | "AI & ML Systems";
  period: string;
  summary: string;
  architectureDetails: string[];
  metrics: { label: string; value: string; detail: string }[];
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  diagram: {
    steps: string[];
    accent: string;
  };
  gradient: string;
  accentBorder: string;
}

export const projects: Project[] = [
  {
    title: "CodeAtlas",
    id: "codeAtlas",
    command: "codeatlas",
    subtitle: "AI-Powered Codebase Intelligence Platform",
    category: "Full Stack",
    period: "November 2026 – December 2026",
    summary:
      "Explore a Python repository, trace which functions a change could affect and ask questions about the code. Each answer links to the relevant lines in the analyzed GitHub commit.",
    architectureDetails: [
      "Parsed Python files into abstract syntax trees to identify functions and trace calls between them.",
      "Built interactive call graphs with NetworkX and React Flow to show how a change can affect other functions.",
      "Combined BM25 keyword search with MiniLM embeddings in pgvector to find code by name or behavior.",
      "Used retrieved code to ground Gemini's answers and linked citations to exact lines in the analyzed commit.",
    ],
    metrics: [
      { label: "Call graph", value: "NetworkX", detail: "Interactive view in React Flow" },
      { label: "Hybrid search", value: "BM25 + MiniLM", detail: "Keyword and semantic matches" },
      { label: "Citations", value: "GitHub", detail: "Line links pinned to a commit" },
    ],
    tags: ["Next.js", "TypeScript", "React Flow", "FastAPI", "NetworkX", "PostgreSQL", "pgvector", "MiniLM", "Gemini API"],
    diagram: {
      steps: ["Python files", "AST parsing", "Hybrid search", "Gemini", "Cited answers"],
      accent: "from-emerald-500 to-teal-500",
    },
    githubUrl: "https://github.com/bhagya0705/CodeAtlas",
    liveUrl: "https://code-atlas-chi.vercel.app/",
    gradient: "from-emerald-600/15 via-teal-600/5 to-transparent",
    accentBorder: "border-emerald-500/30 hover:border-emerald-500/60",
  },
  {
    title: "SafeEar",
    id: "safeEar",
    command: "safeear",
    subtitle: "Real-Time Child Safety Monitoring System",
    category: "AI & ML Systems",
    period: "January 2026 – April 2026",
    summary:
      "SafeEar lets parents track their child's location and sends an alert when the mobile app detects an unfamiliar voice.",
    architectureDetails: [
      "Ran Silero VAD, YAMNet and ReDimNet2 in sequence to process audio in under 500 ms on mobile CPUs.",
      "Combined two cosine similarity scores to detect unfamiliar voices with 95% accuracy and reduce false positives by 15%.",
      "Delivered GPS updates and alerts in under two seconds with FastAPI, Redis and Firebase Cloud Messaging.",
    ],
    metrics: [
      { label: "Audio Latency", value: "<500 ms", detail: "On mobile CPU hardware" },
      { label: "Alert Dispatch", value: "<2 sec", detail: "Live GPS & push alerts via FCM" },
      { label: "Detection Accuracy", value: "95%", detail: "Unfamiliar voices" },
    ],
    tags: [
      "Python",
      "FastAPI",
      "Kotlin",
      "PostgreSQL",
      "Redis",
      "Firebase Cloud Messaging",
      "Silero VAD",
      "YAMNet",
      "ReDimNet2",
    ],
    diagram: {
      steps: ["Mic Audio", "Silero VAD", "YAMNet Classify", "ReDimNet2 Vector", "GPS Push Alert (<2s)"],
      accent: "from-cyan-500 to-blue-500",
    },
    githubUrl: "https://github.com/bhagya0705/SafeEar",
    gradient: "from-cyan-600/15 via-blue-600/5 to-transparent",
    accentBorder: "border-cyan-500/30 hover:border-cyan-500/60",
  },
  {
    title: "Study Buddy",
    id: "studyBuddy",
    command: "study-buddy",
    subtitle: "AI-Powered Learning Platform with RAG",
    category: "Full Stack",
    period: "June 2026 – July 2026",
    summary:
      "Study Buddy turns uploaded course notes into summaries, flashcards and quizzes. Students can ask questions and resume earlier conversations.",
    architectureDetails: [
      "Built the interface in React and the document API in FastAPI.",
      "Used pgvector to retrieve passages from course notes so Gemini could answer questions using the student's own material.",
      "Checked JWTs and document ownership on each request to keep private files accessible only to their owners.",
      "Cached documents and saved chat history so students could pick up where they left off.",
    ],
    metrics: [
      { label: "Vector Search", value: "pgvector", detail: "Chunk-level similarity search" },
      { label: "LLM Grounding", value: "Gemini API", detail: "Context-aware dynamic prompts" },
      { label: "Authentication", value: "JWT", detail: "Document-level multi-user authorization" },
    ],
    tags: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "RAG",
      "SQLAlchemy",
      "JWT",
      "Gemini API",
      "TailwindCSS",
    ],
    diagram: {
      steps: ["PDF Upload", "Text Chunking", "pgvector Index", "RAG Grounding", "Flashcards & Q&A"],
      accent: "from-violet-500 to-indigo-500",
    },
    githubUrl: "https://github.com/bhagya0705/study-buddy",
    liveUrl: "https://study-buddy-six-gamma.vercel.app/",
    gradient: "from-violet-600/15 via-indigo-600/5 to-transparent",
    accentBorder: "border-violet-500/30 hover:border-violet-500/60",
  },
  {
    title: "SensAI",
    id: "sensAI",
    preview: {image: "/sensai.webp", width:1100, height:591, alt: "SensAI live landing page"},
    command: "sensai",
    subtitle: "AI Career Coach & Job-Preparation Suite",
    category: "AI & ML Systems",
    period: "June 2025 – July 2025",
    summary:
      "An end-to-end full-stack career platform providing AI-generated resume building, context-aware cover letters, and tailored industry interview simulations.",
    architectureDetails: [
      "Created three modular full-stack career utilities: dynamic resume builder, customized cover letter generator, and role-specific AI interview quiz system.",
      "Connected structured Gemini prompts to Next.js API routes to generate personalized industry guidance from user background data.",
      "Implemented Neon serverless PostgreSQL with Prisma ORM for resilient data persistence and schema management.",
      "Integrated Inngest for reliable background task orchestration and prompt processing.",
    ],
    metrics: [
      { label: "Background Jobs", value: "Inngest", detail: "Orchestrated AI generation queue" },
      { label: "Database", value: "Neon Serverless", detail: "PostgreSQL with Prisma ORM" },
      { label: "LLM Orchestration", value: "Gemini AI", detail: "Structured prompt workflows" },
    ],
    tags: [
      "Next.js",
      "TailwindCSS",
      "Shadcn UI",
      "Neon",
      "Prisma",
      "Inngest",
      "Gemini AI",
    ],
    diagram: {
      steps: ["User Profile", "Structured Prompting", "Gemini Generation", "Inngest Queue", "Exportable Output"],
      accent: "from-emerald-500 to-teal-500",
    },
    githubUrl: "https://github.com/bhagya0705/sensai",
    liveUrl: "https://sensai-nine-amber.vercel.app/",
    gradient: "from-emerald-600/15 via-teal-600/5 to-transparent",
    accentBorder: "border-emerald-500/30 hover:border-emerald-500/60",
  },
];
