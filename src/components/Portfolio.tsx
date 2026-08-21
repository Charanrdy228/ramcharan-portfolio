import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion";
import {
  Moon, Sun, Menu, X, Download, ArrowRight, ArrowUp, Mail, Linkedin, MapPin,
  Code2, Rocket, Github,
  GraduationCap, Briefcase, Award, ChevronDown, Sparkles, Loader2,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import hero3d from "@/assets/hero-3d.jpg";
import resumeUrl from "@/assets/Ramcharan_Reddy_Resume.docx?url";
import mernCertUrl from "@/assets/mern-internship-certificate.jpeg";


const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const ROLES = [
  "Software Developer",
  "Full Stack Developer",
  "Python Developer",
  "Data Analytics Enthusiast",
  "Frontend Developer",
];

const PROJECTS = [
  {
    t: "QR Code Attendance System",
    d: "A full-stack digital attendance solution that generates unique QR codes for each session, validates check-ins via scanning, and stores records in a relational database for secure reporting and analytics.",
    details: [
      "Built a Python/Flask backend to generate session-scoped QR codes and validate scanned entries in real time.",
      "Used OpenCV for webcam-based scanning and MySQL to persist attendance records with timestamps.",
      "Created a dashboard for instructors to view attendance trends and export reports.",
      "Reduced manual attendance errors and improved check-in speed for classrooms.",
    ],
    tags: ["Python", "MySQL", "OpenCV", "Flask"],
    hue: "from-blue-500/80 to-indigo-600/80",
    icon: "QR",
  },
  {
    t: "Drug Recommendation System",
    d: "A symptom-based recommendation engine that analyzes patient inputs and suggests possible medications using machine-learning concepts, with an emphasis on data preprocessing and healthcare data analysis.",
    details: [
      "Cleaned and preprocessed healthcare datasets using Pandas and NumPy.",
      "Applied Scikit-learn classification techniques to recommend drugs based on symptoms.",
      "Built a simple web interface so users can input symptoms and receive ranked suggestions.",
      "Focused on explainable predictions to make results easier to interpret.",
    ],
    tags: ["Python", "Pandas", "Scikit-learn", "ML"],
    hue: "from-cyan-500/80 to-blue-600/80",
    icon: "Rx",
  },
  {
    t: "AI-Powered Documentation Generator",
    d: "A productivity tool that parses uploaded source code and auto-generates structured documentation using AI, helping teams keep technical docs in sync with their codebase.",
    details: [
      "Developed a React frontend with Tailwind CSS for uploading code and browsing generated docs.",
      "Built a Flask backend to process files and call the OpenAI API for summary generation.",
      "Supported multiple programming languages and exported docs in markdown format.",
      "Designed to reduce time spent maintaining project documentation.",
    ],
    tags: ["React", "Flask", "OpenAI API", "Tailwind CSS"],
    hue: "from-violet-500/80 to-indigo-600/80",
    icon: "AI",
    doi: "https://doi.org/10.22214/ijraset.2026.78563",
  },
] as const;

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const d = saved ? saved === "dark" : prefers;
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return { dark, toggle };
}

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const speed = del ? 40 : 90;
    const t = setTimeout(() => {
      if (!del && text === word) {
        setTimeout(() => setDel(true), 1500);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setI((v) => v + 1);
        return;
      }
      setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Particles() {
  const dots = Array.from({ length: 30 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/40"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

function FloatingShape({ className, delay = 0, children }: { className: string; delay?: number; children?: ReactNode }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

function ContactForm() {
  const [loading, setLoading] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const templateParams = {
          from_name: data.get("name"),
          from_email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
        };
        setLoading(true);
        try {
          await emailjs.send(
            "service_i2lfoef",
            "template_aw220co",
            templateParams,
            { publicKey: "SleHdV9mvLhmhiSym" }
          );
          toast.success("Message sent! I'll get back to you soon.");
          form.reset();
        } catch {
          toast.error("Failed to send message. Please try again.");
        } finally {
          setLoading(false);
        }
      }}
      className="glass space-y-4 rounded-3xl p-6 shadow-soft lg:col-span-3"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input required name="name" placeholder="Name"
          className="rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary" />
        <input required name="email" type="email" placeholder="Email"
          className="rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary" />
      </div>
      <input required name="subject" placeholder="Subject"
        className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary" />
      <textarea required name="message" rows={5} placeholder="Your message"
        className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary" />
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

export default function Portfolio() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const role = useTyping(ROLES);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      const y = window.scrollY + 120;
      for (const n of [...NAV].reverse()) {
        const el = document.getElementById(n.id);
        if (el && el.offsetTop <= y) { setActive(n.id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[number] | null>(null);
  const [internshipOpen, setInternshipOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-primary"
      />

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-4 max-w-7xl px-4">
          <nav className="glass flex items-center justify-between rounded-2xl px-5 py-3 shadow-soft">
            <button onClick={() => go("home")} className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">R</span>
              <span>Ramcharan<span className="text-primary">.</span></span>
            </button>
            <ul className="hidden items-center gap-1 md:flex">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => go(n.id)}
                    className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      active === n.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {n.label}
                    {active === n.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-lg bg-primary/10"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground transition hover:bg-accent"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Menu"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border md:hidden"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
              >
                {NAV.map((n) => (
                  <li key={n.id}>
                    <button
                      onClick={() => go(n.id)}
                      className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-accent"
                    >
                      {n.label}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden pt-32">
        {/* Ambient mesh background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
          <div className="absolute right-0 top-40 h-[360px] w-[360px] rounded-full bg-primary-glow/30 blur-[120px]" />
          <div className="absolute -left-20 top-1/3 h-[300px] w-[300px] rounded-full bg-accent/40 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage:
                "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
            }}
          />
        </div>

        <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* Left */}
          <div className="relative lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for new opportunities
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-6 flex items-center gap-3 text-sm font-semibold text-primary"
            >
              <span className="h-px w-10 bg-primary" />
              Ramcharan Reddy Eluri
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]"
            >
              Crafting <span className="text-gradient">digital</span>
              <br className="hidden sm:block" /> experiences that{" "}
              <span className="relative inline-block">
                ship.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="absolute -bottom-1 left-0 h-1.5 w-full origin-left rounded-full bg-gradient-primary"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-muted-foreground"
            >
              I'm a{" "}
              <span className="font-semibold text-foreground">
                {role}
                <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-primary align-middle" />
              </span>
              . Computer Science graduate passionate about full-stack applications, data analytics,
              and turning ideas into polished products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => go("contact")}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.03]"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-full" />
                <span className="relative">Hire Me</span>
                <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
              <a
                href={resumeUrl}
                download="Ramcharan_Reddy_Resume.docx"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-sm font-semibold backdrop-blur-sm transition hover:bg-accent"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <button
                onClick={() => go("projects")}
                className="group inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-foreground transition hover:text-primary"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
            </motion.div>

            {/* Social rail + tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <div className="flex items-center gap-2">
                {[
                  { icon: Github, href: "https://github.com/Charanrdy228/ablespace_assessment", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/eluri-ramcharan-reddy", label: "LinkedIn" },
                  { icon: Mail, href: "#contact", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <span className="hidden h-6 w-px bg-border sm:block" />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="text-foreground/60">Stack</span>
                {["React", "TypeScript", "Python", "Node", "SQL"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — focal visual */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative mx-auto aspect-square w-full max-w-[520px]"
            >
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-primary/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-full border border-primary/15"
              />

              {/* Glow */}
              <div className="pointer-events-none absolute inset-8 rounded-full bg-gradient-primary opacity-30 blur-3xl" />

              {/* Image plate */}
              <div className="absolute inset-10 overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-hero shadow-2xl">
                <Particles />
                <motion.img
                  src={hero3d}
                  alt="Floating 3D geometric composition"
                  width={1024}
                  height={1024}
                  className="relative z-10 h-full w-full object-cover"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              {/* Floating glass badges */}
              <FloatingShape
                className="absolute -left-2 top-10 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/80 px-3 py-2 text-xs font-semibold shadow-soft backdrop-blur-md"
                delay={0}
              >
                <Code2 className="h-4 w-4 text-primary" />
                <span>Clean Code</span>
              </FloatingShape>
              <FloatingShape
                className="absolute -right-2 top-1/3 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/80 px-3 py-2 text-xs font-semibold shadow-soft backdrop-blur-md"
                delay={1.2}
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Pixel Perfect</span>
              </FloatingShape>
              <FloatingShape
                className="absolute -bottom-2 left-8 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/80 px-3 py-2 text-xs font-semibold shadow-soft backdrop-blur-md"
                delay={2.2}
              >
                <Rocket className="h-4 w-4 text-primary" />
                <span>Ships Fast</span>
              </FloatingShape>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.button
          onClick={() => go("about")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mb-12 mt-4 flex items-center gap-3 text-sm text-muted-foreground"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60 backdrop-blur-sm">
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </span>
          Scroll down
        </motion.button>
      </section>

      {/* ABOUT */}
      <Section id="about">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <Reveal>
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">About me</p>
              <h2 className="text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-6xl">A developer with curiosity and a builder's mindset.</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm a Computer Science graduate with strong fundamentals in programming, data structures
                and problem solving. I love building full-stack applications and turning rough ideas into
                polished products people enjoy using.
              </p>
              <p>
                Beyond writing code, I'm fascinated by data analytics — the moment scattered numbers reveal
                a story. My goal is to grow into an excellent Software Engineer who ships work that's both
                thoughtful and reliable.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { n: 3, s: "+", l: "Projects" },
                  { n: 1, s: "", l: "Internship" },
                  { n: 2, s: "", l: "Certifications" },
                  { n: 12, s: "+", l: "Technologies" },
                ].map((s) => (
                  <div key={s.l} className="glass rounded-2xl p-4 text-center shadow-soft">
                    <div className="text-3xl font-bold text-primary">
                      <Counter to={s.n} suffix={s.s} />
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Education */}
        <div className="mt-24">
          <Reveal>
            <div className="mb-10 flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
          </Reveal>
          <div className="relative pl-6">
            <div className="absolute left-0 top-0 h-full w-px bg-border" />
            {[
              { t: "Bachelor of Technology", s: "Computer Science & Engineering", o: "Teegala Krishna Reddy Engineering College", y: "2022 – 2026", g: "CGPA: 7.0" },
              { t: "Intermediate", s: "MPC", o: "Narayana Junior College", y: "", g: "CGPA: 8.41" },
              { t: "SSC", s: "Secondary School Certificate", o: "SR Prime School", y: "", g: "CGPA: 10.0" },
            ].map((e, i) => (
              <Reveal key={e.t} delay={i * 0.08}>
                <div className="relative mb-8 pl-8">
                  <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-gradient-primary shadow-glow" />
                  <div className="glass rounded-2xl p-5 shadow-soft">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-semibold">{e.t}</h4>
                      <span className="text-sm text-primary">{e.g}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{e.s} · {e.o}{e.y && ` · ${e.y}`}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" className="bg-secondary/50">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Skills</p>
            <h2 className="mt-2 text-4xl font-bold sm:text-5xl">Tools I work with</h2>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Programming", items: [["Python", 85], ["Java", 75], ["JavaScript", 80]] },
            { t: "Frontend", items: [["HTML5", 92], ["CSS3", 88], ["JavaScript", 80]] },
            { t: "Backend", items: [["Python", 85], ["Flask", 78]] },
            { t: "Database", items: [["MySQL", 80]] },
            { t: "Libraries", items: [["NumPy", 75]] },
            { t: "Core Concepts", items: [["OOP", 88], ["Data Structures", 82], ["Problem Solving", 85]] },
          ].map((g, gi) => (
            <Reveal key={g.t} delay={gi * 0.05}>
              <div className="glass h-full rounded-2xl p-6 shadow-soft">
                <h3 className="mb-5 text-lg font-semibold">{g.t}</h3>
                <div className="space-y-4">
                  {g.items.map(([name, pct]) => (
                    <div key={name as string}>
                      <div className="mb-1.5 flex justify-between text-sm">
                        <span className="text-foreground">{name}</span>
                        <span className="text-muted-foreground">{pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-border">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="glass mt-8 rounded-2xl p-6 shadow-soft">
            <h3 className="mb-4 text-lg font-semibold">Professional Skills</h3>
            <div className="flex flex-wrap gap-2">
              {["Communication", "Teamwork", "Time Management", "Critical Thinking", "Analytical Thinking"].map((s) => (
                <span key={s} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" className="bg-secondary/50">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Projects</p>
              <h2 className="mt-2 text-4xl font-bold sm:text-5xl">Selected work</h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              A few things I've built — from QR-driven attendance to AI-assisted documentation.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-glow"
              >
                <div className={`relative h-44 bg-gradient-to-br ${p.hue}`}>
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="font-display text-5xl font-bold text-white/90">{p.icon}</span>
                  </div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{p.t}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.d}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{t}</span>
                    ))}
                  </div>
                  <div className="mt-5">
                    <button
                      onClick={() => setSelectedProject(p)}
                      className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:scale-[1.02]"
                    >
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover/btn:translate-x-0.5" /> About
                    </button>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE + CERTS */}
      <Section id="experience">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-primary" />
                <h2 className="text-3xl font-bold">Experience</h2>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="glass rounded-2xl p-6 shadow-soft">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">Web Development Intern</h3>
                  <span className="text-sm text-primary">May 2024 – July 2024</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Edunet Foundation (EY GDS & AICTE)</p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Learned modern web development workflow.",
                    "Worked with MERN architecture concepts.",
                    "Understood frontend-backend integration.",
                    "Strengthened practical software development skills.",
                  ].map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <button
                    onClick={() => setInternshipOpen(true)}
                    className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:scale-[1.02]"
                  >
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover/btn:translate-x-0.5" /> About
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <Award className="h-6 w-6 text-primary" />
                <h2 className="text-3xl font-bold">Certifications</h2>
              </div>
            </Reveal>
            <div className="space-y-4">
              {[
                { t: "MERN Stack Web Development", s: "Edunet Foundation Internship" },
                { t: "ServiceNow Micro-Certification", s: "ServiceNow" },
              ].map((c, i) => (
                <Reveal key={c.t} delay={i * 0.08}>
                  <div className="glass flex items-center gap-4 rounded-2xl p-5 shadow-soft">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold">{c.t}</h3>
                      <p className="text-sm text-muted-foreground">{c.s}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" className="bg-secondary/50">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Contact</p>
            <h2 className="mt-2 text-4xl font-bold sm:text-5xl">Let's build something amazing together</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              I'm open to internships, full-time roles and interesting collaborations. Drop a message.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal>
            <div className="space-y-4 lg:col-span-2">
              {[
                { i: Mail, l: "Email", v: "charanreddyeluri@gmail.com", h: "mailto:charanreddyeluri@gmail.com" },
                { i: Linkedin, l: "LinkedIn", v: "eluri-ramcharan-reddy", h: "https://www.linkedin.com/in/eluri-ramcharan-reddy" },
                { i: Github, l: "GitHub", v: "Charanrdy228", h: "https://github.com/Charanrdy228/ablespace_assessment" },
                { i: MapPin, l: "Location", v: "Hyderabad, Telangana, India" },
              ].map((c) => (
                <a
                  key={c.l}
                  href={c.h ?? "#"}
                  target={c.h?.startsWith("http") ? "_blank" : undefined}
                  rel={c.h?.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="glass flex items-center gap-4 rounded-2xl p-5 shadow-soft transition hover:shadow-glow"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <c.i className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{c.l}</p>
                    <p className="truncate font-medium">{c.v}</p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Ramcharan Reddy Eluri. Designed & developed with <span className="text-primary">♥</span>.</p>
          <div className="flex gap-3">
            <a href="https://github.com/Charanrdy228/ablespace_assessment" aria-label="GitHub"
              target="_blank" rel="noreferrer noopener"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border transition hover:bg-accent">
              <Github className="h-4 w-4" />
            </a>
            <a href="https://www.linkedin.com/in/eluri-ramcharan-reddy" aria-label="LinkedIn"
              target="_blank" rel="noreferrer noopener"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border transition hover:bg-accent">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="mailto:charanreddyeluri@gmail.com" aria-label="Email"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border transition hover:bg-accent">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">{selectedProject.t}</DialogTitle>
              <DialogDescription className="text-base leading-relaxed">{selectedProject.d}</DialogDescription>
            </DialogHeader>
            <div className="mt-4 space-y-5">
              <div>
                <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Key details</h4>
                <ul className="space-y-2">
                  {selectedProject.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{tag}</span>
                ))}
              </div>
              {"doi" in selectedProject && selectedProject.doi && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                  <h4 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Publication</h4>
                  <p className="text-sm text-muted-foreground">Published in IJRASET — peer-reviewed research paper.</p>
                  <a
                    href={selectedProject.doi}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(selectedProject.doi, "_blank", "noopener,noreferrer");
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline break-all"
                  >
                    <ArrowRight className="h-3.5 w-3.5" /> {selectedProject.doi}
                  </a>
                </div>
              )}
            </div>
            <DialogFooter className="mt-6">
              <DialogClose asChild>
                <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-accent">
                  Close
                </button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={internshipOpen} onOpenChange={setInternshipOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Web Development Intern — MERN Stack</DialogTitle>
            <DialogDescription className="text-base leading-relaxed">
              6-week internship with Edunet Foundation in collaboration with EY Global Delivery Services & AICTE, under the Next Gen Employability Program (Dec 9, 2024 – Jan 20, 2025).
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-5">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <img
                src={mernCertUrl}
                alt="MERN Stack Internship Certificate — Eluri Ramcharan Reddy"
                className="w-full object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Highlights</h4>
              <ul className="space-y-2">
                {[
                  "Built modern web applications using the MERN stack — MongoDB, Express.js, React, Node.js.",
                  "Worked on responsive UI components and REST API integration end-to-end.",
                  "Learned production-grade workflows: Git, deployment, and team collaboration.",
                  "Completed hands-on projects mentored by EY & AICTE under the Next Gen Employability Program.",
                ].map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {["MongoDB", "Express.js", "React", "Node.js", "REST APIs", "Git"].map((tag) => (
                <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{tag}</span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Certificate ID: AICTENG25_25653 · STU67347b5abecd41731492698</p>
          </div>
          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-accent">
                Close
              </button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}