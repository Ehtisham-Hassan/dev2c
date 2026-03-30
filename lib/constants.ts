// ─── Services Data ───────────────────────────────────────────────────────────
export const services = [
  {
    id: "ai-web",
    icon: "Globe",
    title: "AI-Powered Web Development",
    tagline: "Smart interfaces backed by intelligent systems",
    description:
      "We build modern, high-performance web applications powered by cutting-edge AI — from LLM-integrated dashboards to AI-native SaaS platforms. Every product we ship is built to learn, adapt, and scale.",
    features: [
      "Next.js & React applications with AI integration",
      "LLM-powered features (ChatGPT, Claude, Gemini)",
      "Real-time AI dashboards and analytics",
      "Semantic search and AI-assisted UX",
      "Scalable architecture with PostgreSQL & cloud",
    ],
    cta: "Build My AI Web App",
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: "automation",
    icon: "Zap",
    title: "Intelligent Automation",
    tagline: "Remove bottlenecks. Scale without headcount",
    description:
      "We design end-to-end automation systems that replace manual, repetitive work with intelligent pipelines — from data ingestion to multi-step business processes that run 24/7 with zero human intervention.",
    features: [
      "Business process automation (BPA)",
      "Data scraping, extraction & transformation",
      "Workflow automation with AI decision-making",
      "Document processing with OCR + AI parsing",
      "API integration and system orchestration",
    ],
    cta: "Automate My Business",
    color: "from-purple-600 to-blue-500",
  },
  {
    id: "ai-agents",
    icon: "Bot",
    title: "Custom AI Agents",
    tagline: "Autonomous agents that think, act & deliver",
    description:
      "We engineer custom AI agents — autonomous, multi-step systems that perceive their environment, make decisions, and take actions to achieve complex goals. From customer-facing agents to internal workflow bots.",
    features: [
      "Autonomous AI agents with tool-use capabilities",
      "Multi-agent systems for complex workflows",
      "RAG-powered knowledge agents",
      "Voice & chat agents for customer support",
      "LangChain, LangGraph & custom agent frameworks",
    ],
    cta: "Deploy My AI Agent",
    color: "from-cyan-500 to-teal-500",
  },
];

// ─── Stats / Impact Numbers ───────────────────────────────────────────────────
export const stats = [
  { value: 2, suffix: " Wks", label: "First Working Prototype", icon: "Rocket" },
  { value: 100, suffix: "%", label: "On-Time Delivery Rate", icon: "CheckCircle" },
  { value: 50, suffix: "+", label: "Enterprise Clients", icon: "Building2" },
  { value: 24, suffix: "/7", label: "Guaranteed Response Time", icon: "Clock" },
];

// ─── Team ─────────────────────────────────────────────────────────────────────
export const team = [
  {
    name: "Tahir",
    title: "Chief Executive Officer",
    bio: "Visionary leader driving AGI Solution's mission to democratize AI for businesses of all sizes. Passionate about turning complex technology into real-world impact.",
    image: "/images/team/tahir.png",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Ehtisham",
    title: "Chief Technology Officer",
    bio: "AI architect and full-stack engineer with deep expertise in LLMs, autonomous agents, and scalable cloud systems. Builds the technology that makes clients succeed.",
    image: "/images/team/ehtisham.png",
    linkedin: "#",
    twitter: "#",
  },
];

// ─── Case Studies (Placeholders) ──────────────────────────────────────────────
export const caseStudies = [
  {
    id: 1,
    title: "Case Study — Coming Soon",
    description: "We're documenting this project. Check back soon for the full story.",
    industry: "AI / SaaS",
    result: "3x Efficiency Gained",
    image: "/images/case-studies/case1.jpg",
    tags: ["AI Agents", "Automation"],
    placeholder: true,
  },
  {
    id: 2,
    title: "Case Study — Coming Soon",
    description: "We're documenting this project. Check back soon for the full story.",
    industry: "E-commerce",
    result: "40% Cost Reduction",
    image: "/images/case-studies/case2.jpg",
    tags: ["Web Dev", "AI Integration"],
    placeholder: true,
  },
  {
    id: 3,
    title: "Case Study — Coming Soon",
    description: "We're documenting this project. Check back soon for the full story.",
    industry: "Healthcare",
    result: "10x Faster Processing",
    image: "/images/case-studies/case3.jpg",
    tags: ["Automation", "AI Agents"],
    placeholder: true,
  },
];

// ─── Tech Stack ───────────────────────────────────────────────────────────────
export const techStack = {
  "AI/ML": [
    { name: "OpenAI", icon: "🤖" },
    { name: "LangChain", icon: "🔗" },
    { name: "LangGraph", icon: "🕸️" },
    { name: "Hugging Face", icon: "🤗" },
    { name: "Claude", icon: "🧠" },
    { name: "Gemini", icon: "♊" },
  ],
  Frontend: [
    { name: "Next.js", icon: "▲" },
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "🔷" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Framer Motion", icon: "🎬" },
    { name: "Three.js", icon: "🌐" },
  ],
  Backend: [
    { name: "Node.js", icon: "🟢" },
    { name: "Express.js", icon: "⚡" },
    { name: "Python", icon: "🐍" },
    { name: "FastAPI", icon: "🚀" },
    { name: "GraphQL", icon: "📊" },
    { name: "REST APIs", icon: "🔌" },
  ],
  Database: [
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Redis", icon: "🔴" },
    { name: "Prisma", icon: "💾" },
    { name: "Supabase", icon: "⚡" },
    { name: "Pinecone", icon: "🌲" },
  ],
  Cloud: [
    { name: "AWS", icon: "☁️" },
    { name: "Vercel", icon: "▲" },
    { name: "Docker", icon: "🐳" },
    { name: "GitHub Actions", icon: "⚙️" },
    { name: "Nginx", icon: "🌐" },
    { name: "Railway", icon: "🚂" },
  ],
};

// ─── Transformation Matrix ────────────────────────────────────────────────────
export const transformation = [
  {
    aspect: "Development Speed",
    traditional: "3–6 months to ship",
    agi: "2 weeks for working prototype",
  },
  {
    aspect: "Intelligence",
    traditional: "Static, rule-based logic",
    agi: "Adaptive AI with real-time learning",
  },
  {
    aspect: "Scalability",
    traditional: "Requires manual scaling",
    agi: "Auto-scales with demand",
  },
  {
    aspect: "Cost Over Time",
    traditional: "Linear cost growth",
    agi: "Cost decreases as AI improves",
  },
  {
    aspect: "Maintenance",
    traditional: "Fragile, breaks often",
    agi: "Self-healing pipelines",
  },
];

// ─── Ticker Items ─────────────────────────────────────────────────────────────
export const tickerItems = [
  "AI-Powered Web",
  "Intelligent Automation",
  "Custom AI Agents",
  "LLM Integration",
  "End-to-End AI Systems",
  "2-Week Prototypes",
  "24/7 AI Operations",
];

// ─── Navigation Links ─────────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
