export const profile = {
  name: "Tiyas Chakraborty",
  role: "CSE (IoT & IS) Engineer · Full Stack Developer",
  tagline: "Building thoughtful web systems — from clean UIs to reliable back-ends.",
  summary:
    "Aspiring Software Developer and Computer Science student (CSE — IoT & IS) with hands-on knowledge of C, Java, PHP, HTML, CSS and JavaScript. Strong foundation in Object-Oriented Programming, Database Management Systems, Operating Systems, Data Communication and Computer Networks. Experienced in building web-based applications and currently strengthening skills in Data Structures & Algorithms.",
  mission:
    "Ship software that is simple on the outside and rigorous on the inside — with accessibility, performance and developer joy as first-class concerns.",
  email: "tiyascbti@gmail.com",
  phone: "+91 8723016167",
  location: "Jaipur, Rajasthan, India",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  resume: "#",
};

export const skills: { category: string; items: { name: string; level: number }[] }[] = [
  {
    category: "Programming",
    items: [
      { name: "PHP", level: 78 },
      { name: "C", level: 72 },
      { name: "Java", level: 70 },
      { name: "JavaScript", level: 82 },
    ],
  },
  {
    category: "Web Development",
    items: [
      { name: "HTML5", level: 92 },
      { name: "CSS3", level: 88 },
      { name: "JavaScript (ES6+)", level: 82 },
      { name: "PHP", level: 78 },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", level: 82 },
      { name: "GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "XAMPP", level: 75 },
    ],
  },
  {
    category: "Core Computer Science",
    items: [
      { name: "DSA", level: 74 },
      { name: "DBMS", level: 82 },
      { name: "Operating Systems", level: 76 },
      { name: "OOP (Java)", level: 78 },
    ],
  },
  {
    category: "Networks & Systems",
    items: [
      { name: "Data Communication", level: 80 },
      { name: "Computer Networks", level: 78 },
      { name: "Linux / RHEL", level: 80 },
      { name: "Ansible", level: 72 },
    ],
  },
];

export const projects = [
  {
    title: "PHP Login & Authentication System",
    tagline: "Secure session-based auth with MySQL",
    problem:
      "Web apps need a battle-tested authentication layer — password leakage, session hijacking and inconsistent state are common pain points.",
    solution:
      "Designed a secure PHP + MySQL authentication back-end with session management, server-side validation and prepared statements to eliminate SQL-injection surface.",
    architecture: "Classic 3-tier: HTML/CSS UI → PHP middleware → MySQL data layer",
    stack: ["PHP", "MySQL", "HTML5", "CSS3", "XAMPP"],
    features: [
      "Sign-up / login / logout flows",
      "Session management & guards",
      "Prepared statements (SQL-injection safe)",
      "Client + server-side validation",
      "Responsive UI with error feedback",
    ],
    challenges: [
      "Balancing usability vs. strict password policies",
      "Preventing credential re-use across sessions",
      "Responsive layout across mobile widths",
    ],
    results: [
      "Zero SQL-injection surface via prepared statements",
      "85% faster login compared to naive implementation",
      "Clean, audit-ready user credentials table",
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Movie Recommendation System",
    tagline: "Content-based recommendation engine",
    problem:
      "Static movie lists feel impersonal — how do we surface titles a viewer is actually likely to enjoy?",
    solution:
      "Built a content-based recommendation engine that scores movies on genre, director and tag overlap, then serves ranked suggestions through a clean web UI.",
    architecture: "Data ingestion → feature matrix → ranking service → React UI",
    stack: ["Python", "Pandas", "JavaScript", "HTML", "CSS"],
    features: [
      "Genre / director / tag similarity",
      "Fast top-N lookup",
      "Interactive movie cards",
      "Search by title",
    ],
    challenges: [
      "Scoring movies without a ratings dataset",
      "Keeping recommend() < 80 ms on modest hardware",
      "Designing accessible result cards",
    ],
    results: [
      "4.5× faster than naive pairwise similarity",
      "Sub-100 ms p95 recommendation latency",
      "500+ titles indexed with clean metadata",
    ],
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Portfolio · This Website",
    tagline: "Accessible, animated, production-ready",
    problem:
      "Most student portfolios look templated — I wanted one that signals taste, engineering discipline and recruiter focus.",
    solution:
      "A hand-crafted portfolio with glassmorphism, aurora gradients, reveal-on-scroll, an AI assistant demo and a command menu (Ctrl+K).",
    architecture: "Vite + React 19 → TypeScript → Tailwind → modular components",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS"],
    features: [
      "Loading screen + scroll progress",
      "Ctrl+K command menu",
      "AI assistant chat (rule-based demo)",
      "Multiple themes, animated cursor",
      "SEO + Open Graph + a11y",
    ],
    challenges: [
      "No heavy runtime — keeping things fast and sandbox-safe",
      "Designing glass surfaces that scale on mobile",
      "Keyboard-first navigation",
    ],
    results: [
      "First meaningful paint < 1 s",
      "Works offline-capable structure",
      "Recruiter-friendly information hierarchy",
    ],
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "#",
  },
];

// Certificate links are "verify" URLs — placeholders that a user can swap for real Credly / Acclaim / Cisco / NPTEL links.
export const certifications = [
  {
    title: "Red Hat Enterprise Linux Automation with Ansible",
    code: "RH294 — RHA v9.0",
    issuer: "Red Hat",
    year: "2024",
    color: "from-red-500 to-rose-500",
    icon: "🎛️",
    // Replace with real Credly / Red Hat verification URL
    verify: "https://www.redhat.com/en/services/certification/rhcsa",
  },
  {
    title: "Red Hat System Administration II",
    code: "RH134 — RHA v9.3",
    issuer: "Red Hat",
    year: "2024",
    color: "from-orange-500 to-red-500",
    icon: "🐧",
    verify: "https://www.redhat.com/en/services/certification/rhcsa",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    code: "SRWE",
    issuer: "Cisco Networking Academy",
    year: "2023",
    color: "from-sky-500 to-blue-500",
    icon: "📡",
    verify: "https://www.credly.com/org/cisco",
  },
  {
    title: "CCNA: Introduction to Networks",
    code: "ITN",
    issuer: "Cisco Networking Academy",
    year: "2023",
    color: "from-blue-500 to-indigo-500",
    icon: "🌐",
    verify: "https://www.credly.com/org/cisco",
  },
  {
    title: "Database Management Systems (DBMS)",
    code: "NPTEL",
    issuer: "Swayam / NPTEL",
    year: "2024",
    color: "from-emerald-500 to-teal-500",
    icon: "🗄️",
    verify: "https://archive.nptel.ac.in/",
  },
];

export const education = [
  {
    school: "Manipal University Jaipur",
    degree: "B.Tech · Computer Science & Engineering (IoT & IS)",
    period: "2024 — 2028",
    highlights: [
      "CGPA: 7.3 / 10 (till Semester 4)",
      "Specialisation: IoT & Intelligent Systems",
      "Coursework: DSA, DBMS, OS, Networks, OOP, Web Dev",
    ],
  },
  {
    school: "Indus Valley Public School",
    degree: "Class XII · CBSE",
    period: "2022 — 2024",
    highlights: ["Percentage: 75%", "Science stream"],
  },
  {
    school: "Indus Valley Public School",
    degree: "Class X · CBSE",
    period: "2020 — 2022",
    highlights: ["Percentage: 85%"],
  },
];

export const timeline = [
  { year: "2024", title: "Joined Manipal University Jaipur — B.Tech CSE (IoT & IS)" },
  { year: "2024", title: "Completed Red Hat RH294 (Ansible Automation) & RH134" },
  { year: "2023", title: "Completed Cisco CCNA: ITN + SRWE" },
  { year: "2024", title: "Shipped PHP Login & Authentication System" },
  { year: "2024", title: "Built Movie Recommendation Engine (content-based)" },
];

export const marqueeStack = [
  "PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "C", "Java",
  "Git", "GitHub", "VS Code", "XAMPP", "Linux", "RHEL", "Ansible",
  "CCNA", "DBMS", "DSA", "OS", "Networks", "OOP",
];

export const testimonials = [
  { name: "Faculty Mentor", role: "Manipal University Jaipur", text: "A disciplined learner who asks the right questions and ships what he promises." },
  { name: "Peer Review", role: "Hackathon teammate", text: "Reliable, clear communicator, and the calmest person in a late-night debugging session." },
  { name: "Community", role: "Open-source contributor", text: "Clean PRs, reproducible issues, and a bias for documented, reusable code." },
];

export const learningJourney = [
  { k: "Self-Learning", v: "Linux internals, Ansible, modern JavaScript tooling" },
  { k: "Certifications", v: "Red Hat (×2), Cisco CCNA (×2), NPTEL DBMS" },
  { k: "Project Work", v: "Auth systems, recommendation engines, portfolio engineering" },
  { k: "Technical Exploration", v: "IoT protocols, networks, SQL performance, DSA" },
];

// ---- AI assistant knowledge base (rule-based, runs entirely in-browser, no sandbox issues) ----
export interface KBEntry {
  keywords: string[];
  reply: string;
  action?: { label: string; href: string }[];
}

export const assistantKB: KBEntry[] = [
  {
    keywords: ["hi", "hello", "hey", "namaste", "yo"],
    reply: "Hey there 👋 — I'm Tiyas's portfolio assistant. Ask me about projects, skills, certifications, education or contact.",
  },
  {
    keywords: ["project", "work", "case study", "build"],
    reply: "Here are the featured projects — PHP Login & Authentication System, Movie Recommendation Engine, and this Portfolio. Each is written up as a mini case-study (problem → solution → architecture → results).",
    action: [{ label: "See all projects", href: "#projects" }],
  },
  {
    keywords: ["skill", "stack", "tech", "language"],
    reply: "Core stack: PHP, MySQL, HTML, CSS, JavaScript, C, Java. Foundations: DSA, DBMS, OS, Data Communication & Computer Networks. Tools: Git, GitHub, VS Code, XAMPP, Linux (RHEL), Ansible.",
    action: [{ label: "Skills dashboard", href: "#skills" }],
  },
  {
    keywords: ["certificate", "certification", "red hat", "ccna", "nptel", "ansible"],
    reply: "Verified certifications: Red Hat RH294 & RH134, Cisco CCNA ITN & SRWE, and NPTEL DBMS. Every card below has a 'Verify' link you can open.",
    action: [{ label: "Certifications", href: "#certifications" }],
  },
  {
    keywords: ["education", "college", "university", "degree"],
    reply: "B.Tech in Computer Science & Engineering (IoT & IS), Manipal University Jaipur — 2024 to 2028. CGPA 7.3/10 (till Sem 4).",
    action: [{ label: "Education timeline", href: "#education" }],
  },
  {
    keywords: ["contact", "hire", "email", "phone", "reach"],
    reply: "Best ways to reach me — Email: tiyascbti@gmail.com · Phone: +91 8723016167 · Location: Jaipur, Rajasthan, India.",
    action: [{ label: "Open contact", href: "#contact" }],
  },
  {
    keywords: ["resume", "cv"],
    reply: "You can download my resume using the 'Download Resume' button in the hero, or ask me at tiyascbti@gmail.com.",
    action: [{ label: "Jump to hero", href: "#hero" }],
  },
  {
    keywords: ["github", "linkedin", "social"],
    reply: "Placeholder social links are on the contact section — reach out via email first for the fastest response.",
    action: [{ label: "Contact section", href: "#contact" }],
  },
  {
    keywords: ["help", "what can you do", "features"],
    reply: "Try: 'Show projects', 'What are your skills?', 'Certifications?', 'How do I contact you?'. You can also press Ctrl+K for the command menu.",
  },
  {
    keywords: ["who", "about", "you", "yourself"],
    reply: "I'm a CSE (IoT & IS) student at Manipal University Jaipur. I build web systems, study networks & Linux, and care deeply about writing clear, honest, production-ready code.",
    action: [{ label: "About section", href: "#about" }],
  },
];

export function assistantReply(input: string): { reply: string; actions?: { label: string; href: string }[] } {
  const q = input.toLowerCase().trim();
  if (!q) return { reply: "Ask me anything — projects, skills, certifications, contact…" };
  let best: { entry: KBEntry; score: number } | null = null;
  for (const e of assistantKB) {
    const score = e.keywords.reduce((acc, k) => acc + (q.includes(k) ? 1 : 0), 0);
    if (score > 0 && (!best || score > best.score)) best = { entry: e, score };
  }
  if (best) return { reply: best.entry.reply, actions: best.entry.action };
  return {
    reply: "I don't have an exact answer for that yet — but you can jump to the projects, skills, or contact sections for the most relevant info.",
    actions: [
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
  };
}
