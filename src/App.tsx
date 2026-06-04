import { useEffect, useState } from "react";
import {
  Nav,
  ScrollProgress,
  Cursor,
  BackToTop,
  TechMarquee,
  Hero,
  About,
  Skills,
  Projects,
  Certifications,
  Education,
  Learning,
  Contact,
  Footer,
  AssistantChat,
  AssistantTrigger,
  CommandMenu,
  Loader,
} from "./components";

const THEMES = ["dark", "aurora", "light"] as const;
type Theme = (typeof THEMES)[number];

function applyTheme(t: Theme) {
  const root = document.documentElement;
  root.classList.remove("light");
  root.style.setProperty("--accent", "99 102 241");
  root.style.setProperty("--accent-2", "236 72 153");
  if (t === "light") {
    root.classList.add("light");
  } else if (t === "aurora") {
    root.style.setProperty("--accent", "16 185 129");
    root.style.setProperty("--accent-2", "56 189 248");
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  // Theme cycling (multi-theme)
  const cycleTheme = () =>
    setTheme((prev) => {
      const next = THEMES[(THEMES.indexOf(prev) + 1) % THEMES.length];
      applyTheme(next);
      return next;
    });

  // Loading screen
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 850);
    return () => clearTimeout(t);
  }, []);

  // Command menu hotkey: Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Visitor counter (local, no external sandbox issues)
  useEffect(() => {
    const key = "tiyas-portfolio-visits";
    const n = (Number(localStorage.getItem(key) || "0") + 1) || 1;
    localStorage.setItem(key, String(n));
    const el = document.getElementById("visitor-counter");
    if (el) el.textContent = n.toLocaleString();
  }, []);

  // Structured Data (JSON-LD)
  useEffect(() => {
    const ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Tiyas Chakraborty",
      jobTitle: "CSE (IoT & IS) Engineer · Full Stack Developer",
      email: "mailto:tiyascbti@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
      knowsAbout: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "C", "Java", "DBMS", "Networks", "Linux", "Ansible"],
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(ld);
    s.id = "ld-person";
    if (!document.getElementById("ld-person")) document.head.appendChild(s);
  }, []);

  return (
    <>
      <Loader done={!loading} />
      <ScrollProgress />
      <Cursor />
      <Nav onOpenCmd={() => setCmdOpen(true)} onTheme={cycleTheme} theme={theme} />

      <main className="relative">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Learning />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <AssistantTrigger onOpen={() => setChatOpen(true)} />
      <AssistantChat open={chatOpen} onClose={() => setChatOpen(false)} />
      <CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
