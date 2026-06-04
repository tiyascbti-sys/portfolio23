import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  profile,
  skills,
  projects,
  certifications,
  education,
  timeline,
  marqueeStack,
  testimonials,
  learningJourney,
  assistantReply,
} from "./data";

/* ---------- tiny helpers ---------- */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function useTyping(words: string[], typeSpeed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [sub, setSub] = useState("");
  useEffect(() => {
    const word = words[i % words.length];
    if (sub.length < word.length) {
      const t = setTimeout(() => setSub(word.slice(0, sub.length + 1)), typeSpeed);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setSub("");
        setI((x) => x + 1);
      }, pause);
      return () => clearTimeout(t);
    }
  }, [i, sub, words, typeSpeed, pause]);
  useEffect(() => setText(sub), [sub]);
  return text;
}

/* ---------- Reveal wrapper ---------- */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Nav ---------- */
export function Nav({ onOpenCmd, onTheme, theme }: {
  onOpenCmd: () => void; onTheme: () => void; theme: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const items = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all ${scrolled ? "py-2" : "py-4"}`}
    >
      <div className={`mx-auto max-w-6xl px-4`}>
        <div className={`glass rounded-2xl px-4 py-3 flex items-center gap-4 ${scrolled ? "shadow-lg shadow-indigo-500/10" : ""}`}>
          <a href="#hero" className="font-semibold tracking-tight text-sm md:text-base">
            <span className="grad-text">tiyas</span>.dev
          </a>
          <nav className="hidden md:flex items-center gap-1 ml-4 text-sm text-slate-300">
            {items.map((it) => (
              <a key={it.href} href={it.href} className="px-3 py-1.5 rounded-lg hover:bg-white/5 hover:text-white transition">
                {it.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-2 text-xs text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 rounded-full px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Available
            </span>
            <button onClick={onTheme} className="btn !py-2 !px-3 text-sm" aria-label="Toggle theme" title="Toggle theme">
              {theme === "dark" ? "🌙" : "☀️"}
            </button>
            <button onClick={onOpenCmd} className="btn !py-2 !px-3 text-sm hidden sm:inline-flex" title="Ctrl+K">
              <kbd className="text-[10px] text-slate-400">⌘K</kbd>
              <span>Search</span>
            </button>
            <a href={profile.resume} className="btn btn-primary !py-2 !px-3 text-sm">Resume</a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Scroll progress ---------- */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" style={{ width: `${p}%` }} />;
}

/* ---------- Animated cursor ---------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement | null>(null);
  const ring = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    // Only on hover-hover / fine pointer devices
    const mq = window.matchMedia("(hover:hover) and (pointer:fine)");
    if (!mq.matches) return;
    let rx = 0, ry = 0, dx = 0, dy = 0;
    const onMove = (e: MouseEvent) => {
      dx = e.clientX; dy = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${dx}px, ${dy}px)`;
      const t = e.target as HTMLElement;
      const hover = t.closest("a,button,[role='button'],input,textarea");
      if (ring.current) ring.current.classList.toggle("hover", !!hover);
    };
    const raf = () => {
      rx += (dx - rx) * 0.18;
      ry += (dy - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(raf);
    };
    window.addEventListener("mousemove", onMove);
    requestAnimationFrame(raf);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <>
      <div ref={dot} className="c-dot" />
      <div ref={ring} className="c-ring" />
    </>
  );
}

/* ---------- Back to top ---------- */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 btn btn-primary pulse-glow"
      aria-label="Back to top"
    >
      ↑ Top
    </button>
  );
}

/* ---------- Tech marquee ---------- */
export function TechMarquee() {
  const items = [...marqueeStack, ...marqueeStack];
  return (
    <div className="relative overflow-hidden py-6 border-y border-white/5 bg-black/20">
      <div className="marquee text-slate-300 text-lg font-medium">
        {items.map((s, i) => (
          <span key={i} className="inline-flex items-center gap-3">
            <span className="grad-text">◆</span> {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
export function Hero() {
  const typed = useTyping([
    "Full Stack Developer",
    "CSE — IoT & IS Engineer",
    "Linux & Networks Enthusiast",
    "Problem Solver · DSA",
  ]);
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 5,
        dur: 4 + Math.random() * 6,
      })),
    []
  );
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="aurora" />
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animation: `floatY ${p.dur}s ease-in-out ${p.delay}s infinite`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>

      {/* floating tech badges */}
      <div className="hidden md:block absolute top-24 right-10 text-sm glass rounded-2xl px-4 py-3 float">
        <span className="grad-text font-semibold">PHP</span> · MySQL
      </div>
      <div className="hidden md:block absolute top-40 left-10 text-sm glass rounded-2xl px-4 py-3 float" style={{ animationDelay: "1s" }}>
        <span className="grad-text font-semibold">Linux</span> · Ansible
      </div>
      <div className="hidden md:block absolute bottom-24 right-24 text-sm glass rounded-2xl px-4 py-3 float" style={{ animationDelay: "2s" }}>
        <span className="grad-text font-semibold">CCNA</span> · Networks
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-slate-300 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Open to internships · Jaipur, India
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
          Hi, I'm <span className="grad-text">{profile.name}</span>
        </h1>
        <p className="mt-5 text-xl md:text-2xl text-slate-300">
          <span className="text-white font-medium">{typed}</span>
          <span className="caret" />
        </p>
        <p className="mt-6 max-w-2xl text-slate-400 leading-relaxed">
          {profile.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">View Projects →</a>
          <a href={profile.resume} className="btn">Download Resume</a>
          <a href="#contact" className="btn">Contact Me</a>
        </div>

        {/* visitor counter */}
        <div className="mt-10 inline-flex items-center gap-3 text-xs text-slate-400 glass rounded-full px-4 py-2">
          <span>👁️</span>
          <span>Visitors:</span>
          <span className="font-mono text-emerald-300" id="visitor-counter">—</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-indigo-300">01 · About</p>
              <h2 className="text-3xl md:text-5xl font-bold mt-2">A developer focused on the fundamentals.</h2>
            </div>
            <p className="max-w-md text-slate-400">{profile.tagline}</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 mt-12">
          <Reveal className="md:col-span-2">
            <div className="glass card shimmer rounded-2xl p-7">
              <h3 className="text-xl font-semibold">Mission</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">{profile.mission}</p>
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                {[
                  { k: "What makes me unique", v: "I combine rigorous CS fundamentals with modern web craft — networks, Linux, DBMS and shipping real UIs." },
                  { k: "Currently learning", v: "Advanced DSA, Ansible automation, and modern JavaScript frameworks." },
                ].map((b) => (
                  <div key={b.k} className="rounded-xl border border-white/5 p-4">
                    <div className="text-indigo-300 text-xs font-semibold uppercase tracking-wider">{b.k}</div>
                    <p className="mt-2 text-slate-300 text-sm leading-relaxed">{b.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass card rounded-2xl p-7 h-full">
              <h3 className="text-xl font-semibold">Career Timeline</h3>
              <ol className="mt-4 relative border-l border-white/10 pl-5 space-y-5">
                {timeline.map((t, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400 shadow-[0_0_12px_rgba(139,92,246,.8)]" />
                    <div className="text-xs text-indigo-300 font-semibold">{t.year}</div>
                    <div className="text-slate-200 text-sm mt-1">{t.title}</div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */
export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-indigo-300">02 · Skills</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">A dashboard, not a keyword list.</h2>
          <p className="mt-3 text-slate-400 max-w-2xl">Proficiency levels are self-assessed and are meant to signal direction, not precision.</p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {skills.map((cat, ci) => (
            <Reveal key={cat.category}>
              <div className="glass card rounded-2xl p-6 h-full">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{cat.category}</h3>
                  <span className="text-xs text-slate-400">0{ci + 1}</span>
                </div>
                <div className="mt-5 space-y-4">
                  {cat.items.map((s) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { setInView(true); io.unobserve(el); }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm text-slate-300">
        <span>{name}</span>
        <span className="text-slate-400">{level}%</span>
      </div>
      <div className="progress-track mt-1.5">
        <div className="progress-fill" style={{ width: inView ? `${level}%` : "0%" }} />
      </div>
    </div>
  );
}

/* ---------- Projects ---------- */
export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-indigo-300">03 · Projects</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Case studies, not screenshots.</h2>
          <p className="mt-3 text-slate-400 max-w-2xl">Every project is framed by the problem it solves, not just the features it ships.</p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {projects.map((p, i) => (
            <Reveal key={p.title} className={i === 0 ? "md:col-span-2" : ""}>
              <article className="glass card shimmer rounded-2xl overflow-hidden h-full">
                <div className={`${i === 0 ? "md:grid md:grid-cols-2" : ""}`}>
                  <div className="relative h-56 md:h-full bg-slate-900 overflow-hidden">
                    <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover opacity-90 transition hover:scale-[1.03] duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-xs text-indigo-300">{p.tagline}</div>
                      <div className="text-lg font-semibold text-white">{p.title}</div>
                    </div>
                  </div>
                  <div className="p-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <InfoBlock title="Problem" body={p.problem} />
                      <InfoBlock title="Solution" body={p.solution} />
                      <InfoBlock title="Architecture" body={p.architecture} />
                      <InfoBlock title="Stack" body={p.stack.join(" · ")} />
                    </div>
                    <div className="mt-5 grid sm:grid-cols-3 gap-4 text-sm">
                      <BulletList title="Key Features" items={p.features} color="text-indigo-300" />
                      <BulletList title="Challenges" items={p.challenges} color="text-amber-300" />
                      <BulletList title="Results" items={p.results} color="text-emerald-300" />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={p.github} target="_blank" rel="noreferrer" className="btn">GitHub ↗</a>
                      <a href={p.demo} className="btn btn-primary">Live Demo ↗</a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* GitHub contribution placeholder */}
        <Reveal>
          <div className="mt-14 glass rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <h3 className="text-lg font-semibold">GitHub — Contribution activity</h3>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-sm text-indigo-300 hover:underline">view on GitHub ↗</a>
            </div>
            <div className="mt-4 grid grid-flow-col grid-rows-7 gap-[3px]" aria-label="contribution placeholder">
              {Array.from({ length: 53 * 7 }).map((_, i) => {
                const shades = [
                  "bg-white/5",
                  "bg-indigo-500/20",
                  "bg-indigo-500/40",
                  "bg-indigo-500/60",
                  "bg-indigo-400",
                ];
                const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
                const idx = Math.min(shades.length - 1, Math.max(0, Math.floor(Math.abs(r) * 5)));
                return <span key={i} className={`h-3 w-3 rounded-[3px] ${shades[idx]}`} />;
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InfoBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-white/5 p-4">
      <div className="text-indigo-300 text-xs font-semibold uppercase tracking-wider">{title}</div>
      <p className="mt-2 text-slate-300 leading-relaxed">{body}</p>
    </div>
  );
}

function BulletList({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div className="rounded-xl border border-white/5 p-4">
      <div className={`text-xs font-semibold uppercase tracking-wider ${color}`}>{title}</div>
      <ul className="mt-2 space-y-1.5 text-slate-300">
        {items.map((b) => (
          <li key={b} className="flex gap-2"><span className="text-slate-500">—</span><span>{b}</span></li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Certifications ---------- */
export function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-indigo-300">04 · Certifications</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Verified. Linked. Tamper-proof.</h2>
          <p className="mt-3 text-slate-400 max-w-2xl">Every card links to the issuer's verification page — replace the URLs with your real credential links.</p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {certifications.map((c, i) => (
            <Reveal key={c.code}>
              <article className="glass card shimmer rounded-2xl p-6 relative overflow-hidden h-full">
                <div className={`absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-2xl`} />
                <div className="flex items-start justify-between gap-4">
                  <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl">{c.icon}</div>
                  <span className="text-[10px] uppercase tracking-widest text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 rounded-full px-3 py-1">Verified · 0{i + 1}</span>
                </div>
                <h3 className="text-lg font-semibold mt-5 leading-snug">{c.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{c.code} · {c.issuer}</p>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="text-slate-400">Issued {c.year}</span>
                  <a
                    href={c.verify}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary !py-1.5 !px-3 text-xs"
                  >
                    Verify ↗
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Education ---------- */
export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-indigo-300">05 · Education</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Foundations first.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {education.map((e, i) => (
            <Reveal key={e.school + i}>
              <div className="glass card rounded-2xl p-6 h-full">
                <div className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">{e.period}</div>
                <h3 className="text-lg font-semibold mt-2">{e.school}</h3>
                <p className="text-slate-300 text-sm mt-1">{e.degree}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex gap-2"><span className="text-slate-500">✓</span>{h}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Learning journey ---------- */
export function Learning() {
  return (
    <section id="learning" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-indigo-300">06 · Learning Journey</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Technical growth, documented.</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {learningJourney.map((l) => (
            <Reveal key={l.k}>
              <div className="glass card rounded-2xl p-6 h-full">
                <div className="text-indigo-300 text-xs font-semibold uppercase tracking-wider">{l.k}</div>
                <p className="mt-2 text-slate-200">{l.v}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14">
            <h3 className="text-lg font-semibold text-slate-200">Testimonials</h3>
            <div className="grid md:grid-cols-3 gap-5 mt-5">
              {testimonials.map((t) => (
                <div key={t.name} className="glass card rounded-2xl p-6">
                  <div className="text-2xl text-indigo-300">“</div>
                  <p className="text-slate-300 text-sm leading-relaxed">{t.text}</p>
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="font-medium text-slate-100 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14">
            <h3 className="text-lg font-semibold text-slate-200">Blog (coming soon)</h3>
            <div className="grid md:grid-cols-3 gap-5 mt-5">
              {[
                { t: "Writing secure PHP auth — a field guide", d: "Practical patterns you can ship today." },
                { t: "How I study for CCNA (without burning out)", d: "Routines, labs, and spaced repetition." },
                { t: "Portfolio engineering: from resume to website", d: "A tour of the design choices on this site." },
              ].map((b) => (
                <div key={b.t} className="glass card rounded-2xl p-6">
                  <div className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">Draft</div>
                  <div className="text-lg font-semibold mt-2 text-slate-100">{b.t}</div>
                  <p className="mt-2 text-sm text-slate-400">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: opens mail client. No backend required.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-indigo-300">07 · Contact</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Let's build something honest.</h2>
          <p className="mt-3 text-slate-400 max-w-2xl">Internships, freelance collaborations, or a friendly chat about systems and software — all welcome.</p>
        </Reveal>
        <div className="grid md:grid-cols-5 gap-6 mt-12">
          <Reveal className="md:col-span-3">
            <form onSubmit={submit} className="glass card rounded-2xl p-7">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Ada Lovelace" />
                <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@domain.com" />
              </div>
              <div className="mt-4">
                <label className="text-xs text-indigo-300 uppercase tracking-wider font-semibold">Message</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={6}
                  className="mt-2 w-full rounded-xl bg-black/20 border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 outline-none p-4 text-slate-100 placeholder:text-slate-500"
                  placeholder="Tell me about the role, project, or question…"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button type="submit" className="btn btn-primary">Send message →</button>
                {sent && <span className="text-emerald-300 text-sm">Opened your mail client ✉️</span>}
                <span className="ml-auto text-xs text-slate-400">Or email directly: <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a></span>
              </div>
            </form>
          </Reveal>

          <Reveal className="md:col-span-2">
            <div className="glass card rounded-2xl p-7 h-full">
              <h3 className="text-lg font-semibold">Details</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <Row k="Phone" v={<a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-indigo-300">{profile.phone}</a>} />
                <Row k="Email" v={<a href={`mailto:${profile.email}`} className="hover:text-indigo-300">{profile.email}</a>} />
                <Row k="Location" v={profile.location} />
                <Row k="Status" v={<span className="text-emerald-300">Available · {new Date().toLocaleDateString()}</span>} />
              </dl>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="text-xs text-indigo-300 uppercase tracking-wider font-semibold">Social</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="btn !py-2 !px-3 text-xs">GitHub ↗</a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn !py-2 !px-3 text-xs">LinkedIn ↗</a>
                  <a href={`mailto:${profile.email}`} className="btn !py-2 !px-3 text-xs">Email ↗</a>
                </div>
              </div>

              {/* map-ish design panel */}
              <div className="mt-6 relative h-40 rounded-xl overflow-hidden border border-white/10 bg-black/30">
                <div className="absolute inset-0 grid-bg" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="h-3 w-3 rounded-full bg-indigo-400 pulse-glow" />
                </div>
                <div className="absolute bottom-3 left-3 text-xs text-slate-300">📍 Jaipur, Rajasthan</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs text-indigo-300 uppercase tracking-wider font-semibold">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-black/20 border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 outline-none p-3 text-slate-100 placeholder:text-slate-500"
      />
    </label>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/5 pb-3 last:border-0">
      <dt className="text-xs text-slate-400 uppercase tracking-wider">{k}</dt>
      <dd className="text-slate-100 text-right">{v}</dd>
    </div>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
        <div>© {new Date().getFullYear()} {profile.name}. Crafted with care.</div>
        <div className="flex items-center gap-3">
          <a href="#hero" className="hover:text-white">Top</a>
          <span>·</span>
          <a href="#projects" className="hover:text-white">Projects</a>
          <span>·</span>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- AI Assistant (chat) ---------- */
export function AssistantChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string; actions?: { label: string; href: string }[] }[]>([
    { from: "bot", text: `Hi! I'm a small rule-based assistant for ${profile.name}'s portfolio. Ask about projects, skills, certifications or contact.` },
  ]);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!q.trim()) return;
    const userMsg = { from: "user" as const, text: q };
    const r = assistantReply(q);
    setMessages((m) => [...m, userMsg, { from: "bot", text: r.reply, actions: r.actions }]);
    setQ("");
  };

  const chips = ["Projects?", "Skills?", "Certifications?", "How to contact?"];

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-end md:justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="glass w-full md:w-[480px] max-h-[80vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-indigo-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 p-4">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-sm font-bold">AI</div>
          <div>
            <div className="text-sm font-semibold">Portfolio Assistant</div>
            <div className="text-xs text-emerald-300">Online · rule-based demo</div>
          </div>
          <button className="ml-auto btn !py-1.5 !px-2.5 text-xs" onClick={onClose}>Close</button>
        </div>

        <div className="p-4 overflow-y-auto text-sm space-y-3 flex-1">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${m.from === "user" ? "bg-gradient-to-br from-indigo-500 to-pink-500 text-white" : "bg-white/5 border border-white/10 text-slate-200"}`}>
                {m.text}
                {m.actions && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                      <a key={a.label} href={a.href} onClick={onClose} className="text-xs btn !py-1.5 !px-3">{a.label}</a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button key={c} onClick={() => { setQ(c); }} className="text-xs rounded-full px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10">
              {c}
            </button>
          ))}
        </div>

        <form onSubmit={send} className="p-4 border-t border-white/10 flex gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask anything… (e.g. 'What are your certifications?')"
            className="flex-1 rounded-xl bg-black/30 border border-white/10 focus:border-indigo-400 outline-none p-3 text-sm text-slate-100"
          />
          <button type="submit" className="btn btn-primary !py-2.5 !px-4 text-sm">Send</button>
        </form>
      </div>
    </div>
  );
}

/* ---------- Floating assistant trigger ---------- */
export function AssistantTrigger({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="fixed bottom-6 left-6 z-40 btn btn-primary pulse-glow"
      title="Ask the portfolio assistant"
      aria-label="Open portfolio assistant"
    >
      💬 Ask AI
    </button>
  );
}

/* ---------- Command menu (Ctrl+K) ---------- */
export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const items = [
    { label: "Go to Hero", href: "#hero", tags: "home top" },
    { label: "About", href: "#about", tags: "summary intro" },
    { label: "Skills", href: "#skills", tags: "tech stack" },
    { label: "Projects", href: "#projects", tags: "work case" },
    { label: "Certifications", href: "#certifications", tags: "red hat ccna nptel" },
    { label: "Education", href: "#education", tags: "college" },
    { label: "Learning Journey", href: "#learning", tags: "growth" },
    { label: "Contact", href: "#contact", tags: "email phone" },
    { label: `Email ${profile.name}`, href: `mailto:${profile.email}`, tags: "mail" },
    { label: "Download Resume", href: profile.resume, tags: "cv" },
  ];
  const filtered = items.filter((it) => `${it.label} ${it.tags}`.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { if (open) setTimeout(() => document.getElementById("cmd-input")?.focus(), 10); }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-start md:items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="glass w-full md:w-[560px] rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/20 mt-24 md:mt-0" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-white/10 p-4">
          <span className="text-slate-400">⌕</span>
          <input
            id="cmd-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Type a command or search…"
            className="flex-1 bg-transparent outline-none text-slate-100 placeholder:text-slate-500"
          />
          <kbd className="text-[10px] text-slate-400">ESC to close</kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.map((it) => (
            <button
              key={it.label}
              onClick={() => { onClose(); window.location.href = it.href; }}
              className="w-full text-left rounded-xl px-4 py-3 hover:bg-white/5 transition flex items-center justify-between gap-3"
            >
              <span className="text-slate-100 text-sm">{it.label}</span>
              <span className="text-xs text-slate-400">{it.tags}</span>
            </button>
          ))}
          {filtered.length === 0 && <div className="text-center text-sm text-slate-400 p-8">No matching items.</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Loading screen ---------- */
export function Loader({ done }: { done: boolean }) {
  if (done) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 pulse-glow" />
        <div className="mt-5 text-slate-200 font-semibold tracking-tight">tiyas<span className="grad-text">.dev</span></div>
        <div className="mt-1 text-xs text-slate-400">Loading portfolio…</div>
      </div>
    </div>
  );
}
