export type Experience = {
  company: string;
  location: string;
  span: string;
  highlight?: string;
  summary?: string;
  roles: { title: string; period: string }[];
  groups?: { heading: string; items: string[] }[];
  tech?: string[];
};

export const experience: Experience[] = [
  {
    company: "WorkHub",
    location: "Remote · Full-time",
    span: "Apr 2022 – Present (4+ years)",
    highlight: "Promoted to Senior Engineer",
    summary:
      "WorkBot is WorkHub's no-code AI platform that automates customer support across chat, voice and email. It is used by 1,000+ companies.",
    roles: [
      { title: "Senior Full Stack Engineer", period: "Dec 2023 – Present" },
      { title: "Full Stack Developer", period: "Apr 2022 – Dec 2023" },
    ],
    groups: [
      {
        heading: "Security",
        items: ["Found and fixed security holes in the product to better protect customer data"],
      },
      {
        heading: "AI & Backend",
        items: [
          "Built the FastAPI backend for chatbot conversations, session management and LLM responses",
          "Designed a RAG pipeline with vector embeddings and semantic search, so bots answer from each customer's own knowledge base (PDFs, URLs, docs)",
          "Developed voice agents that handle inbound and outbound calls with real-time speech recognition",
          "Added support for 50+ languages with automatic language detection",
        ],
      },
      {
        heading: "Product & Integrations",
        items: [
          "Built a React no-code builder that lets non-technical users launch a chatbot in under 10 minutes",
          "Integrated 100+ services, including Slack, Google Drive, Jira, Confluence, Shopify and CRMs",
          "Built analytics dashboards for resolution rates, response times and CSAT",
          "Created the handoff from AI agent to human support with full conversation context",
          "Set up CI/CD with Jenkins and error tracking with Bugsnag",
        ],
      },
      {
        heading: "WorkHub Connect (2022 – 2023)",
        items: [
          "Developed the React frontend for real-time messaging, voice and video calling, and presence indicators",
          "Built the FastAPI backend for user management, conversation history and WebSocket events",
          "Optimized WebSocket handling to support thousands of concurrent users with low latency",
        ],
      },
    ],
    tech: ["React", "Python", "FastAPI", "LangChain", "Pinecone", "Socket.io", "Firebase", "AWS", "Jenkins"],
  },
  {
    company: "Protaigé",
    location: "Remote · Contract (Concurrent)",
    span: "Apr 2025 – Present",
    summary:
      "Protaigé is an AI marketing platform that turns a single brief into a complete, brand-safe campaign. I own product development end to end, from architecture to deployment, working closely with the founders.",
    roles: [{ title: "Senior Full Stack Developer", period: "Apr 2025 – Present" }],
    groups: [
      {
        heading: "Security",
        items: [
          "Worked on security hardening across a large multi-tenant backend, including API, database and storage access",
          "Strengthened tenant isolation with row-level security, ownership checks and role-based access",
          "Hardened authentication with PKCE and one-time codes, and secured webhooks, API keys and AI agent tools",
          "Introduced a security check for every pull request",
        ],
      },
      {
        heading: "AI & Product",
        items: [
          "Built a multi-agent AI system where specialized agents handle strategy, copy and visuals",
          "Built the React chat-to-campaign interface for creating briefs through conversation",
          "Created a Brand DNA system that keeps AI output within brand guidelines",
          "Built image generation pipelines for on-brand campaign visuals",
        ],
      },
      {
        heading: "Payments & Infrastructure",
        items: [
          "Integrated Stripe for subscriptions, plan upgrades, webhooks and invoices",
          "Built the admin panel for user management, campaign analytics and monitoring",
          "Manage AWS infrastructure (EC2, S3, Lambda) with active cost optimization",
          "Set up CI/CD pipelines and error monitoring with Sentry",
        ],
      },
    ],
    tech: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "LangChain", "Pinecone", "AWS", "Stripe", "Docker"],
  },
  {
    company: "Experts Cloud Private Limited",
    location: "Lahore · On-site",
    span: "Apr 2020 – Apr 2022 (2+ years)",
    highlight: "Intern → Full-time Developer",
    roles: [
      { title: "Full Stack Developer", period: "Jul 2020 – Apr 2022" },
      { title: "Software Engineer Intern", period: "Apr 2020 – Jul 2020" },
    ],
    summary:
      "Built full-stack web products for clients in e-commerce, document management and call center operations.",
    groups: [
      {
        heading: "GiddyOps — call center system",
        items: [
          "Built automated call distribution, routing, tracking and reporting with React, Redux, FastAPI and Twilio",
          "Added real-time call analytics and performance reports for management",
        ],
      },
      {
        heading: "Rezolve — PDF markup platform",
        items: [
          "Built an interactive canvas editor with React and Fabric.js for shapes, text and image overlays",
          "Optimized rendering for large PDFs with hundreds of annotations",
        ],
      },
      {
        heading: "Multi-vendor e-commerce",
        items: [
          "Built vendor storefronts, cart, checkout and customer accounts in React",
          "Developed FastAPI services for vendors, catalog, inventory, orders and commissions",
          "Implemented role-based access control and vendor data isolation, and integrated payment gateways",
        ],
      },
    ],
    tech: ["React", "Redux", "Python", "FastAPI", "PostgreSQL", "Twilio", "Fabric.js"],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science (BSCS)",
  period: "2015 – 2019",
  institution:
    "Punjab University College of Information Technology (PUCIT), University of the Punjab",
  location: "Lahore, Pakistan",
};
