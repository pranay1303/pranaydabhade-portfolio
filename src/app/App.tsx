import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import {
  Menu, X, Download, Github, Linkedin, Mail, Phone,
  MapPin, ExternalLink, ChevronUp, Send, CheckCircle,
  Instagram, ArrowUpRight, Copy, GraduationCap, BookOpen,
  Trophy, Zap, Star, Users, Briefcase, Rocket, Target, Award
} from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Tilt3DCard, ThemeToggle3D } from './components/ThreeDEffects';
import { Hero3DStage } from './components/Hero3DStage';
import { ProjectArtwork } from './components/ProjectArtwork';
import {
  SkillRadarCard,
  ExperienceTabs,
  CertificationsCarousel,
  fireClassicConfetti,
} from './components/InteractiveShowcase';
import {
  NAV_ITEMS,
  NAV_ID,
  TYPING_TEXTS,
  HIGHLIGHTS,
  TECH_CATS,
  EDUCATION,
  PROJECTS,
  COURSES,
  MILESTONES,
  CORE_STRENGTHS,
  QUICK_INFO,
  ABOUT_PILLARS,
  type ProjectItem,
} from './data/portfolioData';

// ─── SCROLL PROGRESS BAR ──────────────────────────────────────────────────────
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const h = () => {
      const d = document.documentElement;
      const denom = d.scrollHeight - d.clientHeight;
      setPct(denom > 0 ? (window.scrollY / denom) * 100 : 0);
    };
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent">
      <div
        className="h-full transition-all duration-100"
        style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }}
      />
    </div>
  );
}

// ─── EDITORIAL SECTION HEADER (LEFT-ALIGNED, HAIRLINE RULED) ──────────────────
function SectionHeader({
  index,
  label,
  title,
  sub,
}: {
  index: string;
  label: string;
  title: string;
  sub?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="pb-7 mb-12 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-4"
      style={{ borderColor: 'var(--line)' }}
    >
      <div>
        <div className="flex items-center gap-2.5 text-xs font-mono-label uppercase tracking-[0.16em] mb-2.5">
          <span style={{ color: 'var(--accent)' }}>{index}</span>
          <span style={{ color: 'var(--line-strong)' }}>/</span>
          <span style={{ color: 'var(--ink-muted)' }}>{label}</span>
        </div>
        <h2
          className="font-editorial text-3xl sm:text-4xl md:text-[2.65rem] font-semibold leading-[1.12] tracking-tight"
          style={{ color: 'var(--ink)' }}
        >
          {title}
        </h2>
      </div>
      {sub && (
        <p
          className="text-sm sm:text-[15px] max-w-md leading-relaxed md:text-right"
          style={{ color: 'var(--ink-muted)' }}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 36;
          let cur = 0;
          const inc = target / steps;
          const t = setInterval(() => {
            cur += inc;
            if (cur >= target) {
              setN(target);
              clearInterval(t);
            } else {
              setN(Math.floor(cur));
            }
          }, 28);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

// ─── CLASSIC MASTHEAD NAVBAR (NO CTRL+K) ──────────────────────────────────────
function Navbar({ onContact }: { onContact: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const ids = ['home', ...NAV_ITEMS.map((n) => NAV_ID[n])];
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (item: string) => {
    document
      .getElementById(NAV_ID[item] ?? item.toLowerCase())
      ?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-colors duration-200 border-b backdrop-blur-md"
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--bg) 88%, transparent)'
            : 'color-mix(in srgb, var(--bg) 72%, transparent)',
          borderColor: scrolled ? 'var(--line)' : 'transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go('Home')}
            className="font-editorial text-lg font-semibold tracking-tight cursor-pointer shrink-0 whitespace-nowrap"
            style={{ color: 'var(--ink)' }}
          >
            Pranay Dabhade
          </button>

          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {NAV_ITEMS.map((n) => {
              const isActive = activeSection === NAV_ID[n];
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => go(n)}
                  className="relative py-1 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none"
                  style={{ color: isActive ? 'var(--ink)' : 'var(--ink-muted)' }}
                >
                  {n}
                  {isActive && (
                    <motion.span
                      layoutId="nav-bar-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[2px] h-[1.5px]"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle3D />

            <a
              href="#"
              onClick={() => toast.info('Resume download ready')}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
              }}
            >
              <Download size={13} /> Resume
            </a>

            <button
              type="button"
              onClick={onContact}
              className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--ink)',
                color: 'var(--bg)',
              }}
            >
              Hire Me
            </button>

            <button
              type="button"
              className="xl:hidden p-2 rounded-lg cursor-pointer"
              style={{ color: 'var(--ink)', backgroundColor: 'var(--bg-subtle)' }}
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 xl:hidden"
              style={{ backgroundColor: 'var(--backdrop)' }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed inset-y-0 right-0 z-50 w-72 px-6 py-7 flex flex-col xl:hidden border-l overflow-y-auto"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b" style={{ borderColor: 'var(--line)' }}>
                <span className="font-editorial font-semibold text-lg" style={{ color: 'var(--ink)' }}>
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  style={{ color: 'var(--ink)' }}
                  aria-label="Close navigation"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex flex-col">
                {NAV_ITEMS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => go(n)}
                    className="text-left py-3 text-sm font-medium border-b last:border-0"
                    style={{ color: 'var(--ink-secondary)', borderColor: 'var(--line)' }}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onContact();
                }}
                className="mt-6 w-full py-2.5 rounded-lg text-sm font-semibold"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                Hire Me
              </button>
              <a
                href="#"
                className="mt-2.5 w-full py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 border"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                <Download size={14} /> Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
function HeroSection() {
  const [typed, setTyped] = useState('');
  const [tIdx, setTIdx] = useState(0);
  const [cIdx, setCIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = TYPING_TEXTS[tIdx];
    const delay = del ? 42 : 82;
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;
    const t = setTimeout(() => {
      if (!del && cIdx < word.length) {
        setTyped(word.slice(0, cIdx + 1));
        setCIdx((c) => c + 1);
      } else if (!del && cIdx === word.length) {
        pauseTimer = setTimeout(() => setDel(true), 1500);
      } else if (del && cIdx > 0) {
        setTyped(word.slice(0, cIdx - 1));
        setCIdx((c) => c - 1);
      } else {
        setDel(false);
        setTIdx((i) => (i + 1) % TYPING_TEXTS.length);
      }
    }, delay);
    return () => {
      clearTimeout(t);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [cIdx, del, tIdx]);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex items-center py-6 sm:py-8 lg:py-10 px-5 sm:px-6 md:px-10 hero-editorial-glow"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 max-w-2xl space-y-4 sm:space-y-4.5"
        >
          {/* Availability & Recruiter Quick-Scan Pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-label uppercase tracking-[0.14em] font-medium"
              style={{
                backgroundColor: 'var(--status-green-bg)',
                color: 'var(--status-green)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Open to Work · Mumbai &amp; Pune
            </span>
            <span
              className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono-label uppercase tracking-[0.12em]"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line)',
                color: 'var(--ink-muted)',
              }}
            >
              Available for Freelance
            </span>
          </div>

          {/* Eye-Catching Editorial Serif Headline */}
          <h1
            className="font-editorial text-4xl sm:text-5xl lg:text-[4.35rem] font-semibold leading-[1.03] tracking-tight"
            style={{ color: 'var(--ink)' }}
          >
            Pranay{' '}
            <span className="italic font-medium" style={{ color: 'var(--accent)' }}>
              Dabhade
            </span>
          </h1>

          {/* Role + Dynamic Specialization */}
          <div className="space-y-1">
            <p
              className="font-grotesk text-base sm:text-lg lg:text-[1.2rem] font-semibold tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Full Stack Software Developer · AI Engineer · Data Analytics Enthusiast
            </p>
            <div
              className="text-sm font-mono-label h-5 flex items-center gap-2"
              style={{ color: 'var(--accent)' }}
            >
              <span style={{ color: 'var(--ink-muted)' }}>Focusing on</span>
              <span className="font-medium">{typed}</span>
              <span className="caret-blink">_</span>
            </div>
          </div>

          <p
            className="text-[15px] sm:text-base leading-relaxed max-w-xl"
            style={{ color: 'var(--ink-secondary)' }}
          >
            I build scalable web applications, AI-powered software, intelligent business dashboards,
            and modern digital experiences that solve real-world business challenges.
          </p>

          {/* Recruiter Credibility Strip */}
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono-label py-2 border-y"
            style={{ borderColor: 'var(--line)', color: 'var(--ink-muted)' }}
          >
            <span>
              Ex-Intern <strong style={{ color: 'var(--ink)' }}>SkillCrunch</strong> &amp;{' '}
              <strong style={{ color: 'var(--ink)' }}>PELRC</strong>
            </span>
            <span style={{ color: 'var(--line-strong)' }}>|</span>
            <span>
              Tech Lead <strong style={{ color: 'var(--ink)' }}>AISA VIIT</strong>
            </span>
            <span style={{ color: 'var(--line-strong)' }}>|</span>
            <span>
              <strong style={{ color: 'var(--accent)' }}>9.03 CGPA</strong> · B.Tech AI &amp; DS
            </span>
          </div>

          {/* Core Stack Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['React.js', 'Node.js', 'Python', 'FastAPI', 'MongoDB', 'Power BI', 'Gemini API'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono-label"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--line)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* High-Contrast Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
            >
              Contact Me
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold paper-card cursor-pointer"
              style={{ color: 'var(--ink)' }}
            >
              View Projects
            </button>

            <a
              href="#"
              onClick={() => toast.info('Resume download ready')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors hover:border-[var(--line-strong)]"
              style={{
                color: 'var(--ink-secondary)',
                borderColor: 'var(--line)',
                backgroundColor: 'transparent',
              }}
            >
              <Download size={14} /> Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 pt-1">
            {[
              { label: 'GitHub', href: 'https://github.com/pranayd603', icon: Github },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranaydabhade', icon: Linkedin },
              { label: 'Email', href: 'mailto:pranayd603@gmail.com', icon: Mail },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-label transition-colors hover:underline"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Icon size={14} style={{ color: 'var(--accent)' }} /> {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-auto shrink-0"
        >
          <Hero3DStage />
        </motion.div>
      </div>
    </section>
  );
}

// ─── ARCHITECTURAL STATS LEDGER ───────────────────────────────────────────────
function HighlightsSection() {
  return (
    <section
      className="border-y"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10 py-6 sm:py-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {HIGHLIGHTS.map((h, idx) => (
          <div
            key={h.label}
            className={`py-3 sm:py-4 ${idx !== 0 ? 'md:border-l md:pl-6' : ''
              }`}
            style={{ borderColor: 'var(--line)' }}
          >
            <div
              className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-1.5"
              style={{ color: 'var(--ink)' }}
            >
              <Counter target={h.value} suffix={h.suffix} />
            </div>
            <div className="text-[11px] sm:text-xs font-mono-label uppercase tracking-wider leading-snug" style={{ color: 'var(--ink-muted)' }}>
              {h.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── ABOUT SECTION (SINGLE-SCREEN EXECUTIVE DOSSIER) ─────────────────────────
function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact single-screen header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-3 mb-4 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-2"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>01</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>About</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              The Developer Behind the Work
            </h2>
          </div>
          <p
            className="text-xs sm:text-[13px] max-w-md leading-relaxed md:text-right"
            style={{ color: 'var(--ink-muted)' }}
          >
            Full Stack Software Developer, AI Engineer, and Data Analytics Enthusiast based in Navi
            Mumbai, India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          {/* Left: Bio + Mission/Vision/Objective + Core Strengths */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
            {/* Editorial accented bio */}
            <div
              className="border-l-2 pl-4 py-0.5"
              style={{ borderColor: 'var(--accent)' }}
            >
              <p
                className="text-sm sm:text-[14.5px] leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                I&apos;m a passionate Full Stack Software Developer specializing in building
                scalable web applications, AI-powered solutions, and modern digital products. I
                enjoy solving real-world problems through technology and continuously learning new
                tools and frameworks to create impactful software.
              </p>
            </div>

            {/* 3-Column Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ABOUT_PILLARS.map(({ label, text }, idx) => (
                <Tilt3DCard key={label} maxTilt={5} className="paper-card rounded-xl p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className="text-[11px] font-mono-label font-semibold"
                        style={{ color: 'var(--accent)' }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className="w-5 h-[1px]"
                        style={{ backgroundColor: 'var(--line-strong)' }}
                      />
                    </div>
                    <div
                      className="font-editorial font-semibold text-[15px] mb-1"
                      style={{ color: 'var(--ink)' }}
                    >
                      {label}
                    </div>
                    <p
                      className="text-[11.5px] leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {text}
                    </p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            {/* Core Strengths */}
            <div className="paper-card rounded-xl p-3.5">
              <div className="flex items-center justify-between mb-2">
                <h3
                  className="text-[10.5px] font-mono-label uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Core Strengths
                </h3>
                <span className="text-[10px] font-mono-label" style={{ color: 'var(--accent)' }}>
                  {CORE_STRENGTHS.length} Attributes
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CORE_STRENGTHS.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md text-[11.5px] font-medium"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--line)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Executive Quick-Info Dossier */}
          <div className="lg:col-span-5">
            <Tilt3DCard
              maxTilt={4}
              className="paper-card accent-top-bar rounded-2xl overflow-hidden p-4 sm:p-5 flex flex-col justify-between h-full"
            >
              <div>
                <div
                  className="flex items-center justify-between pb-2.5 mb-2 border-b"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div>
                    <div
                      className="text-[10px] font-mono-label uppercase tracking-[0.16em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Profile Dossier
                    </div>
                    <div
                      className="font-editorial font-semibold text-base mt-0.5"
                      style={{ color: 'var(--ink)' }}
                    >
                      Pranay Dabhade
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-mono-label px-2.5 py-0.5 rounded-md"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    <MapPin size={11} /> Navi Mumbai
                  </span>
                </div>

                <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
                  {QUICK_INFO.map(({ label, val }) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-2">
                      <span className="text-xs sm:text-[13px]" style={{ color: 'var(--ink-muted)' }}>
                        {label}
                      </span>
                      <span
                        className="text-xs sm:text-[13px] font-medium text-right"
                        style={{ color: 'var(--ink)' }}
                      >
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t space-y-2.5" style={{ borderColor: 'var(--line)' }}>
                <div className="space-y-1">
                  <div
                    className="flex items-center gap-2 text-[11.5px] font-medium"
                    style={{ color: 'var(--status-green)' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    Open to Work at Mumbai &amp; Pune locations
                  </div>
                  <div
                    className="flex items-center gap-2 text-[11.5px] font-medium"
                    style={{ color: 'var(--status-green)' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    Available for Freelancing
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://github.com/pranayd603"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    <Github size={13} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pranaydabhade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors hover:border-[var(--line-strong)]"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Linkedin size={13} /> LinkedIn
                  </a>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TECH STACK (SINGLE-SCREEN EXECUTIVE MATRIX) ──────────────────────────────
function TechStackSection() {
  const [active, setActive] = useState('Languages');
  const cat = TECH_CATS.find((c) => c.name === active)!;
  const totalTools = TECH_CATS.reduce((sum, c) => sum + c.skills.length, 0);

  return (
    <section
      id="techstack"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact single-screen header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-3 mb-4 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-2"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>02</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Tech Stack</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Technologies I Use
            </h2>
          </div>
          <p
            className="text-xs sm:text-[13px] max-w-md leading-relaxed md:text-right"
            style={{ color: 'var(--ink-muted)' }}
          >
            Technologies and tools I use to design, develop, deploy, and scale modern applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          {/* Left: Interactive Bars/Donut Chart */}
          <div className="lg:col-span-5">
            <SkillRadarCard activeCategory={active} onSelectCategory={setActive} />
          </div>

          {/* Right: Category Switcher + Active Domain Card + Summary Strip */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
            {/* Category Tabs */}
            <div className="paper-card rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-[10.5px] font-mono-label uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Select Domain
                </span>
                <span className="text-[10px] font-mono-label" style={{ color: 'var(--accent)' }}>
                  {TECH_CATS.length} Domains · {totalTools} Tools
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TECH_CATS.map((c) => {
                  const isSel = active === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setActive(c.name)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer focus:outline-none"
                      style={{
                        backgroundColor: isSel ? 'var(--ink)' : 'var(--bg-subtle)',
                        color: isSel ? 'var(--bg)' : 'var(--ink-secondary)',
                        border: `1px solid ${isSel ? 'var(--ink)' : 'var(--line)'}`,
                      }}
                    >
                      <span>{c.name}</span>
                      <span className="font-mono-label text-[10px] opacity-65">
                        {c.skills.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Domain Skills Grid */}
            <div className="paper-card accent-top-bar rounded-2xl overflow-hidden p-4 sm:p-5 flex-1 flex flex-col justify-between">
              <div>
                <div
                  className="flex items-center justify-between pb-2.5 mb-3.5 border-b"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <h3
                      className="font-editorial text-lg font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      {cat.name}
                    </h3>
                  </div>
                  <span
                    className="text-[11px] font-mono-label px-2.5 py-0.5 rounded-md"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {cat.skills.length} Technologies
                  </span>
                </div>

                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                >
                  {cat.skills.map((skill, idx) => (
                    <Tilt3DCard
                      key={skill}
                      maxTilt={6}
                      className="rounded-xl p-3 border transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--line)',
                      }}
                    >
                      <div
                        className="text-[10px] font-mono-label mb-1"
                        style={{ color: 'var(--accent)' }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div
                        className="font-grotesk font-semibold text-sm"
                        style={{ color: 'var(--ink)' }}
                      >
                        {skill}
                      </div>
                    </Tilt3DCard>
                  ))}
                </motion.div>
              </div>

              <div
                className="mt-4 pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-label"
                style={{ borderColor: 'var(--line)', color: 'var(--ink-muted)' }}
              >
                <span>Core Focus: MERN · Python · FastAPI · Power BI</span>
                <span style={{ color: 'var(--accent)' }}>Production Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── EDUCATION (SINGLE-SCREEN ACADEMIC PROGRESSION) ───────────────────────────
function EducationSection() {
  const scoreMetrics = [
    { pct: 90.3, badge: 'Current · Honors' },
    { pct: 89.83, badge: '2nd Rank Holder' },
    { pct: 89.8, badge: '1st Rank in School' },
  ];

  return (
    <section
      id="education"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact single-screen header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-3 mb-5 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-2"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>03</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Education</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Academic Journey
            </h2>
          </div>
          <p
            className="text-xs sm:text-[13px] max-w-md leading-relaxed md:text-right"
            style={{ color: 'var(--ink-muted)' }}
          >
            Consistent ~90% academic record building a deep foundation in AI, Data Science, and
            Computer Engineering.
          </p>
        </motion.div>

        {/* Horizontal Timeline Track (Desktop) */}
        <div className="hidden md:grid grid-cols-3 gap-5 mb-4 relative">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-[16%] right-[16%] h-[1.5px] -translate-y-1/2"
            style={{
              backgroundColor: 'var(--line-strong)',
            }}
          />
          {EDUCATION.map((ed, idx) => (
            <div key={ed.period} className="relative z-10 flex items-center justify-center">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-label font-semibold border"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                {ed.period}
                <span style={{ color: 'var(--ink-muted)' }}>· 0{idx + 1}</span>
              </span>
            </div>
          ))}
        </div>

        {/* 3 Executive Academic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EDUCATION.map((ed, idx) => {
            const metric = scoreMetrics[idx] ?? { pct: 90, badge: 'Distinction' };
            return (
              <Tilt3DCard
                key={ed.degree}
                maxTilt={5}
                className="paper-card accent-top-bar rounded-2xl overflow-hidden p-5"
              >
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center border"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                          color: 'var(--accent)',
                        }}
                      >
                        <GraduationCap size={17} />
                      </span>
                      <span
                        className="text-[10.5px] font-mono-label font-semibold px-2.5 py-0.5 rounded-md"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        {metric.badge}
                      </span>
                    </div>

                    <h3
                      className="font-editorial text-lg sm:text-xl font-semibold leading-snug mb-1"
                      style={{ color: 'var(--ink)' }}
                    >
                      {ed.degree}
                    </h3>
                    <div
                      className="text-xs sm:text-sm font-semibold mb-2"
                      style={{ color: 'var(--accent)' }}
                    >
                      {ed.field}
                    </div>
                    <div
                      className="flex items-start gap-1.5 text-xs leading-snug mb-3"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <MapPin size={12} className="shrink-0 mt-0.5" />
                      <span>{ed.school}</span>
                    </div>
                    <p
                      className="text-xs sm:text-[13px] leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {ed.highlight}
                    </p>
                  </div>

                  {/* Visual Score Bar Footer — aligned on identical horizontal baseline */}
                  <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--line)' }}>
                    <div className="flex items-center justify-between text-xs font-mono-label font-semibold mb-1.5">
                      <span style={{ color: 'var(--ink-muted)' }}>Performance</span>
                      <span style={{ color: 'var(--accent)' }}>{ed.score}</span>
                    </div>
                    <div
                      className="w-full h-1.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Compact Academic Summary Strip */}
        <div
          className="mt-5 paper-card rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-label"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <strong style={{ color: 'var(--ink)' }}>9.03 / 10</strong> B.Tech AI &amp; DS (VIIT Pune)
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <strong style={{ color: 'var(--ink)' }}>2nd Rank Holder</strong> in Diploma (89.83%)
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <strong style={{ color: 'var(--ink)' }}>1st Rank in School</strong> in SSC (89.80%)
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE (SINGLE-SCREEN COLOR-CODED CAREER TABS) ───────────────────────
function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact single-screen header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-3 mb-5 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-2"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>04</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Experience</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Professional Experience
            </h2>
          </div>
          <p
            className="text-xs sm:text-[13px] max-w-md leading-relaxed md:text-right"
            style={{ color: 'var(--ink-muted)' }}
          >
            Hands-on software engineering, technical leadership, blockchain, and mobile development
            experience.
          </p>
        </motion.div>

        <ExperienceTabs />
      </div>
    </section>
  );
}

// ─── PROJECTS (SINGLE-SCREEN PROFESSIONAL PORTFOLIO GRID) ─────────────────────
function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [sel, setSel] = useState<ProjectItem | null>(null);
  const filters = ['All', 'Web', 'AI', 'Analytics', 'Freelance'];
  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat.includes(filter));

  const getCount = (f: string) =>
    f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.cat.includes(f)).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="projects"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact header with inline category filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-3 mb-4 border-b flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>05</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Selected Work</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Projects That Define Me
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer focus:outline-none"
                  style={{
                    backgroundColor: active ? 'var(--ink)' : 'var(--surface)',
                    color: active ? 'var(--bg)' : 'var(--ink-secondary)',
                    border: `1px solid ${active ? 'var(--ink)' : 'var(--line)'}`,
                  }}
                >
                  <span>{f}</span>
                  <span className="font-mono-label text-[10px] opacity-65">{getCount(f)}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 4x2 Uniform Executive Grid (all 8 projects visible in one screen) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {visible.map((p) => (
            <Tilt3DCard
              key={p.id}
              maxTilt={4.5}
              onClick={() => p.overview && setSel(p)}
              className={`paper-card rounded-xl overflow-hidden group ${
                p.featured ? 'accent-top-bar' : ''
              } ${p.overview ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  {/* Theme-aligned architectural SVG artwork */}
                  <div className="relative h-24 overflow-hidden border-b" style={{ borderColor: 'var(--line)' }}>
                    <ProjectArtwork projectId={p.id} />
                    {p.featured && (
                      <span
                        className="absolute top-2 left-2.5 px-2 py-0.5 rounded text-[9.5px] font-mono-label uppercase tracking-wider font-semibold"
                        style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                      >
                        Featured
                      </span>
                    )}
                    <div className="absolute top-2 right-2.5 flex items-center gap-1">
                      {p.live !== '#' && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Live demo of ${p.title}`}
                          className="w-6 h-6 rounded flex items-center justify-center border transition-transform hover:scale-105"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--line)',
                            color: 'var(--ink)',
                          }}
                        >
                          <ExternalLink size={11} />
                        </a>
                      )}
                      <a
                        href={p.git}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`GitHub repository for ${p.title}`}
                        className="w-6 h-6 rounded flex items-center justify-center border transition-transform hover:scale-105"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--line)',
                          color: 'var(--ink)',
                        }}
                      >
                        <Github size={11} />
                      </a>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="px-3.5 pt-3 pb-2">
                    <div className="flex items-center gap-1 mb-1">
                      {p.cat.map((c) => (
                        <span
                          key={c}
                          className="text-[9.5px] font-mono-label uppercase tracking-wider px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    <h3
                      className="font-editorial text-[15px] font-semibold leading-snug mb-1 truncate"
                      style={{ color: 'var(--ink)' }}
                    >
                      {p.title}
                    </h3>
                    <p
                      className="text-[11.5px] leading-relaxed line-clamp-2"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>

                {/* Uniform Baseline Footer */}
                <div className="px-3.5 pb-3 pt-2 space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {p.tech.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono-label"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--ink-secondary)',
                          border: '1px solid var(--line)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 2 && (
                      <span
                        className="text-[10px] font-mono-label px-1 py-0.5"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        +{p.tech.length - 2}
                      </span>
                    )}
                  </div>

                  <div
                    className="pt-2 border-t flex items-center justify-between text-[11px] font-mono-label font-medium"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    {p.overview ? (
                      <span
                        className="inline-flex items-center gap-1"
                        style={{ color: 'var(--accent)' }}
                      >
                        Case Study <ArrowUpRight size={11} />
                      </span>
                    ) : (
                      <a
                        href={p.git}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        Source Code <ArrowUpRight size={11} />
                      </a>
                    )}
                    {p.live !== '#' && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:underline"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>

      {/* Executive Case Study Modal (Zero-Scroll Desktop Fit) */}
      <AnimatePresence>
        {sel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm"
            style={{ backgroundColor: 'var(--backdrop)' }}
            onClick={() => setSel(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="paper-card accent-top-bar rounded-2xl overflow-hidden max-w-4xl w-full max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Compact Artwork Banner */}
              <div className="relative h-32 sm:h-36 border-b" style={{ borderColor: 'var(--line)' }}>
                <ProjectArtwork projectId={sel.id} large />
                <button
                  type="button"
                  onClick={() => setSel(null)}
                  className="absolute top-3 right-4 w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--line-strong)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                    color: 'var(--ink)',
                  }}
                  aria-label="Close case study"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Title + Overview + Action Buttons Row */}
                <div
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      {sel.cat.map((c) => (
                        <span
                          key={c}
                          className="text-[10px] font-mono-label uppercase tracking-wider px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    <h2
                      className="font-editorial text-2xl sm:text-[1.75rem] font-semibold leading-tight"
                      style={{ color: 'var(--ink)' }}
                    >
                      {sel.title}
                    </h2>
                    <p
                      className="text-xs sm:text-sm mt-1 leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {sel.overview}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {sel.live !== '#' && (
                      <a
                        href={sel.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap"
                        style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                      >
                        <ExternalLink size={13} /> Live Demo
                      </a>
                    )}
                    <a
                      href={sel.git}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors hover:border-[var(--line-strong)] whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--line)',
                        color: 'var(--ink)',
                      }}
                    >
                      <Github size={13} /> GitHub
                    </a>
                  </div>
                </div>

                {/* Problem & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div
                    className="p-3.5 rounded-xl border"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--line)' }}
                  >
                    <h4
                      className="text-[10.5px] font-mono-label uppercase tracking-wider mb-1"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Problem
                    </h4>
                    <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {sel.problem}
                    </p>
                  </div>
                  <div
                    className="p-3.5 rounded-xl border"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--line)' }}
                  >
                    <h4
                      className="text-[10.5px] font-mono-label uppercase tracking-wider mb-1"
                      style={{ color: 'var(--accent)' }}
                    >
                      Solution
                    </h4>
                    <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {sel.solution}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Key Features (Left) + Tech Stack (Right) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1">
                  {sel.features && (
                    <div className="md:col-span-7">
                      <h4
                        className="text-[10.5px] font-mono-label uppercase tracking-wider mb-2"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {sel.features.map((f) => (
                          <div
                            key={f}
                            className="flex items-center gap-2 text-xs sm:text-[13px]"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            <CheckCircle size={13} style={{ color: 'var(--accent)' }} className="shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className={sel.features ? 'md:col-span-5' : 'md:col-span-12'}>
                    <h4
                      className="text-[10.5px] font-mono-label uppercase tracking-wider mb-2"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {sel.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono-label font-medium"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--ink)',
                            border: '1px solid var(--line)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── CREDENTIALS (SINGLE-SCREEN CERTIFICATIONS + COURSES) ─────────────────────
function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact single-screen header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-3 mb-4 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-2"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>06</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Credentials</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Certifications &amp; Courses
            </h2>
          </div>
          <p
            className="text-xs sm:text-[13px] max-w-md leading-relaxed md:text-right"
            style={{ color: 'var(--ink-muted)' }}
          >
            Continuous learning across full-stack engineering, AI agents, cloud computing, and data
            analytics.
          </p>
        </motion.div>

        <div className="mb-3.5">
          <CertificationsCarousel />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                Professional Courses
              </h3>
              <span
                className="text-[10px] font-mono-label px-2 py-0.5 rounded"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {COURSES.length} Completed
              </span>
            </div>
            <span className="text-[11px] font-mono-label hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
              Coursera · Udemy · Skillsoft
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {COURSES.map((c, idx) => (
              <Tilt3DCard key={c.name} maxTilt={4.5} className="paper-card rounded-xl p-3">
                <div className="h-full flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono-label font-semibold" style={{ color: 'var(--accent)' }}>
                      <BookOpen size={12} />
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="text-[10px] font-mono-label px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--line)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {c.platform}
                    </span>
                  </div>
                  <div className="font-grotesk font-semibold text-xs sm:text-[13px] leading-snug" style={{ color: 'var(--ink)' }}>
                    {c.name}
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MILESTONES (TRANSFORMED SINGLE-SCREEN EXECUTIVE SHOWCASE) ────────────────
function MilestonesSection() {
  const [filter, setFilter] = useState<'All' | 'Leadership' | 'Academic' | 'Career'>('All');
  const [activeIdx, setActiveIdx] = useState(0);

  const milestoneMeta = [
    { icon: Trophy, tag: 'Leadership', group: 'Leadership' as const, metric: '7-Member Tech Team' },
    { icon: Zap, tag: 'Hackathon', group: 'Leadership' as const, metric: '100+ Participants · 20+ Colleges' },
    { icon: Star, tag: 'Academic', group: 'Academic' as const, metric: '9.03 / 10 CGPA · VIIT Pune' },
    { icon: Users, tag: 'Leadership', group: 'Leadership' as const, metric: 'Club & Event Leadership' },
    { icon: Briefcase, tag: 'Industry', group: 'Career' as const, metric: 'SkillCrunch · PELRC · UEF' },
    { icon: Rocket, tag: 'Freelance', group: 'Career' as const, metric: 'Real Estate & Hospitality' },
    { icon: Target, tag: 'Competition', group: 'Career' as const, metric: 'National Hackathon Finalist' },
    { icon: Award, tag: 'Academic', group: 'Academic' as const, metric: '2nd in Diploma (89.83%) · 1st in SSC (89.80%)' },
  ];

  const enriched = MILESTONES.map((m, i) => ({
    ...m,
    index: i,
    ...(milestoneMeta[i] ?? milestoneMeta[0]),
  }));

  const visible = filter === 'All' ? enriched : enriched.filter((m) => m.group === filter);
  const selected = enriched[activeIdx] ?? enriched[0];
  const filters: ('All' | 'Leadership' | 'Academic' | 'Career')[] = [
    'All',
    'Leadership',
    'Academic',
    'Career',
  ];

  return (
    <section
      id="milestones"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-3 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact Header + Interactive Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-2.5 mb-3 border-b flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2.5"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>07</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Recognition</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Key Milestones
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => {
              const isSel = filter === f;
              const count =
                f === 'All' ? enriched.length : enriched.filter((m) => m.group === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f);
                    const first = f === 'All' ? enriched[0] : enriched.find((m) => m.group === f);
                    if (first) setActiveIdx(first.index);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer focus:outline-none"
                  style={{
                    backgroundColor: isSel ? 'var(--ink)' : 'var(--surface)',
                    color: isSel ? 'var(--bg)' : 'var(--ink-secondary)',
                    border: `1px solid ${isSel ? 'var(--ink)' : 'var(--line)'}`,
                  }}
                >
                  <span>{f}</span>
                  <span className="font-mono-label text-[10px] opacity-65">{count}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 4x2 Executive Milestones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {visible.map((m) => {
            const Icon = m.icon;
            const isSelected = m.index === activeIdx;
            return (
              <Tilt3DCard
                key={m.title}
                maxTilt={4.5}
                onClick={() => setActiveIdx(m.index)}
                className={`paper-card rounded-xl overflow-hidden p-3.5 cursor-pointer transition-all ${
                  isSelected ? 'accent-top-bar' : ''
                }`}
                style={{
                  borderColor: isSelected ? 'var(--accent-border)' : 'var(--line)',
                }}
              >
                <div className="h-full flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center border"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                          borderColor: isSelected ? 'var(--accent-border)' : 'var(--line)',
                          color: 'var(--accent)',
                        }}
                      >
                        <Icon size={14} />
                      </span>
                      <span
                        className="text-[10px] font-mono-label px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--line)',
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {m.year}
                      </span>
                    </div>

                    <h3
                      className="font-editorial text-[15px] font-semibold leading-snug mb-1"
                      style={{ color: 'var(--ink)' }}
                    >
                      {m.title}
                    </h3>
                    <p
                      className="text-[11.5px] leading-relaxed line-clamp-3"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {m.desc}
                    </p>
                  </div>

                  <div
                    className="pt-2 border-t flex items-center justify-between text-[10px] font-mono-label"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span
                      className="uppercase tracking-wider font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      {m.tag}
                    </span>
                    <span style={{ color: 'var(--ink-muted)' }}>
                      {String(m.index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Dynamic Selected Milestone Spotlight Strip */}
        <div
          className="mt-2.5 paper-card rounded-xl px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-label"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <strong style={{ color: 'var(--ink)' }}>{selected.title}</strong>
            <span className="hidden sm:inline">· {selected.year}</span>
          </span>
          <span style={{ color: 'var(--accent)' }} className="font-semibold">
            {selected.metric}
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = [
      '*New Portfolio Inquiry*',
      '━━━━━━━━━━━━━━━━━━━━',
      `*Name:* ${form.name.trim()}`,
      `*Email:* ${form.email.trim()}`,
      `*Phone:* ${form.phone.trim() || 'Not Provided'}`,
      `*Subject:* ${form.subject.trim()}`,
      '',
      '*Message:*',
      form.message.trim(),
      '━━━━━━━━━━━━━━━━━━━━',
      '_Sent via Pranay Dabhade Portfolio_',
    ].join('\n');

    const whatsappURL = `https://wa.me/918605957962?text=${encodeURIComponent(message)}`;
    setSent(true);
    fireClassicConfetti();
    toast.success('Message ready', {
      description: 'Opening WhatsApp to send your message to Pranay.',
    });
    window.open(whatsappURL, '_blank');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const copyText = (e: React.MouseEvent, label: string, val: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(val);
    toast.success(`${label} copied`, { description: val });
  };

  const quickTopics = [
    'Full-Time Opportunity',
    'Freelance Project',
    'AI / Data Analytics',
    'Collaboration',
  ];

  const contactLinks = [
    { icon: Phone, label: 'Phone', val: '+91 8605957962', href: 'tel:+918605957962', copyable: true },
    { icon: Mail, label: 'Email', val: 'pranayd603@gmail.com', href: 'mailto:pranayd603@gmail.com', copyable: true },
    { icon: Linkedin, label: 'LinkedIn', val: 'in/pranaydabhade', href: 'https://www.linkedin.com/in/pranaydabhade', copyable: false },
    { icon: Github, label: 'GitHub', val: 'github.com/pranayd603', href: 'https://github.com/pranayd603', copyable: false },
    { icon: MapPin, label: 'Location', val: 'Navi Mumbai, Maharashtra', href: 'https://maps.google.com/?q=Navi+Mumbai', copyable: false },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] flex items-center py-3 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Compact single-screen header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="pb-2.5 mb-3 border-b flex flex-col md:flex-row md:items-end md:justify-between gap-2"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em] mb-1">
              <span style={{ color: 'var(--accent)' }}>08</span>
              <span style={{ color: 'var(--line-strong)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>Contact</span>
            </div>
            <h2
              className="font-editorial text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Let&apos;s Build Something Amazing Together
            </h2>
          </div>

          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-label font-medium self-start md:self-auto"
            style={{
              backgroundColor: 'var(--status-green-bg)',
              color: 'var(--status-green)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Typically responds within 24 hrs
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          {/* Left: Executive Inquiry Desk */}
          <div className="lg:col-span-7">
            <Tilt3DCard
              maxTilt={3}
              className="paper-card accent-top-bar rounded-2xl overflow-hidden p-4 sm:p-5"
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <h3
                      className="font-editorial text-lg sm:text-xl font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      Send a Message
                    </h3>
                    <span
                      className="text-[10.5px] font-mono-label"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Direct WhatsApp Inquiry
                    </span>
                  </div>

                  {/* Quick-select topic chips */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                    {quickTopics.map((topic) => {
                      const active = form.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, subject: topic }))}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono-label transition-colors cursor-pointer focus:outline-none"
                          style={{
                            backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                            color: active ? 'var(--accent)' : 'var(--ink-muted)',
                            border: `1px solid ${active ? 'var(--accent-border)' : 'var(--line)'}`,
                          }}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        className="editorial-input"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        required
                      />
                      <input
                        className="editorial-input"
                        placeholder="Email Address"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        className="editorial-input"
                        placeholder="Phone Number (Optional)"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      />
                      <input
                        className="editorial-input"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                        required
                      />
                    </div>
                    <textarea
                      className="editorial-input resize-none"
                      rows={3}
                      placeholder="Tell me about your role, freelance project, or idea..."
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      required
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                    >
                      {sent ? (
                        <>
                          <CheckCircle size={15} />
                          Redirecting to WhatsApp...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Send via WhatsApp
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right: Unified Direct Channels Dossier */}
          <div className="lg:col-span-5">
            <Tilt3DCard
              maxTilt={3.5}
              className="paper-card accent-top-bar rounded-2xl overflow-hidden p-4 sm:p-5"
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div
                    className="flex items-center justify-between pb-2.5 mb-1.5 border-b"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <div>
                      <div
                        className="text-[10px] font-mono-label uppercase tracking-[0.16em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Direct Channels
                      </div>
                      <div
                        className="font-editorial text-lg font-semibold mt-0.5"
                        style={{ color: 'var(--ink)' }}
                      >
                        Connect Directly
                      </div>
                    </div>
                    <span
                      className="text-[10.5px] font-mono-label px-2.5 py-0.5 rounded-md"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      Navi Mumbai, IN
                    </span>
                  </div>

                  <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
                    {contactLinks.map(({ icon: Icon, label, val, href, copyable }) => (
                      <a
                        key={label}
                        href={href}
                        target={href.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 py-2 group transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              borderColor: 'var(--line)',
                              color: 'var(--accent)',
                            }}
                          >
                            <Icon size={14} />
                          </span>
                          <div className="min-w-0">
                            <div
                              className="text-[10px] font-mono-label uppercase tracking-wider"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {label}
                            </div>
                            <div
                              className="text-xs sm:text-[13px] font-medium truncate group-hover:underline"
                              style={{ color: 'var(--ink)' }}
                            >
                              {val}
                            </div>
                          </div>
                        </div>

                        {copyable ? (
                          <button
                            type="button"
                            onClick={(e) => copyText(e, label, val)}
                            title={`Copy ${label}`}
                            className="p-1.5 rounded-md cursor-pointer shrink-0 border transition-colors hover:border-[var(--line-strong)]"
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              borderColor: 'var(--line)',
                              color: 'var(--ink-muted)',
                            }}
                          >
                            <Copy size={13} />
                          </button>
                        ) : (
                          <ArrowUpRight
                            size={14}
                            className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            style={{ color: 'var(--ink-muted)' }}
                          />
                        )}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Integrated Availability Footer */}
                <div className="mt-2.5 pt-2.5 border-t" style={{ borderColor: 'var(--line)' }}>
                  <div
                    className="text-[10px] font-mono-label uppercase tracking-wider mb-1.5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Current Availability
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {['Open to Work', 'Freelancing', 'Collaborations'].map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1.5 text-xs font-medium"
                        style={{ color: 'var(--status-green)' }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BACK TO TOP ──────────────────────────────────────────────────────────────
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 520);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full paper-card flex items-center justify-center cursor-pointer"
          style={{ color: 'var(--ink)' }}
        >
          <ChevronUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ─── EXECUTIVE EDITORIAL FOOTER ───────────────────────────────────────────────
function Footer() {
  const go = (item: string) =>
    document
      .getElementById(NAV_ID[item] ?? item.toLowerCase())
      ?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer
      className="relative z-10 pt-10 pb-8 px-5 sm:px-6 md:px-10 border-t"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Executive Closing Callout Card */}
        <div className="paper-card accent-top-bar rounded-2xl overflow-hidden p-5 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-label uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--status-green)' }} />
              Open for Opportunities
            </div>
            <h3
              className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              Ready to build something{' '}
              <span className="italic font-medium" style={{ color: 'var(--accent)' }}>
                impactful
              </span>
              ?
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Available for full-time Software Engineering &amp; AI roles in Mumbai and Pune, as
              well as select freelance collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://wa.me/918605957962"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
            >
              Start a Conversation
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#"
              onClick={() => toast.info('Resume download ready')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors hover:border-[var(--line-strong)]"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              <Download size={14} /> Resume
            </a>
          </div>
        </div>

        {/* Structured 3-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-6 border-b" style={{ borderColor: 'var(--line)' }}>
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-lg border flex items-center justify-center font-editorial font-semibold text-base"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent)',
                }}
              >
                PD
              </span>
              <div>
                <div className="font-editorial text-xl font-semibold leading-none" style={{ color: 'var(--ink)' }}>
                  Pranay{' '}
                  <span className="italic font-medium" style={{ color: 'var(--accent)' }}>
                    Dabhade
                  </span>
                </div>
                <div className="text-[10.5px] font-mono-label mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  Full Stack · AI Engineer · Data Analytics
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm" style={{ color: 'var(--ink-muted)' }}>
              Designing and engineering scalable web applications, AI-powered tools, and analytical
              dashboards from Navi Mumbai, India.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {[
                { icon: Github, href: 'https://github.com/pranayd603', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/pranaydabhade', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:pranayd603@gmail.com', label: 'Email' },
                { icon: Instagram, href: '#', label: 'Instagram' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg paper-card flex items-center justify-center transition-colors hover:border-[var(--accent-border)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* 2x4 Compact Sitemap */}
          <div className="md:col-span-3">
            <h4
              className="text-[11px] font-mono-label uppercase tracking-[0.16em] mb-3.5"
              style={{ color: 'var(--ink-muted)' }}
            >
              Sitemap
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_ITEMS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => go(n)}
                  className="text-left text-xs sm:text-[13px] transition-colors hover:underline cursor-pointer focus:outline-none"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4">
            <h4
              className="text-[11px] font-mono-label uppercase tracking-[0.16em] mb-3.5"
              style={{ color: 'var(--ink-muted)' }}
            >
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs sm:text-[13px]">
              {[
                { label: '+91 8605957962', href: 'tel:+918605957962' },
                { label: 'pranayd603@gmail.com', href: 'mailto:pranayd603@gmail.com' },
                { label: 'linkedin.com/in/pranaydabhade', href: 'https://www.linkedin.com/in/pranaydabhade' },
                { label: 'github.com/pranayd603', href: 'https://github.com/pranayd603' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 hover:underline"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span className="truncate">{label}</span>
                  <ArrowUpRight
                    size={12}
                    className="shrink-0 opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--accent)' }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono-label"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span>© 2026 Pranay Dabhade. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span>Designed &amp; Developed by Pranay Dabhade</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border cursor-pointer transition-colors hover:border-[var(--line-strong)] focus:outline-none"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              <ChevronUp size={12} /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── EXECUTIVE ARCHITECTURAL CURTAIN LOADER ───────────────────────────────────
function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onDone, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col justify-between px-6 sm:px-10 py-7 sm:py-9 select-none"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      {/* Top registration bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between text-[11px] font-mono-label uppercase tracking-[0.2em]"
        style={{ color: 'var(--ink-muted)' }}
      >
        <span>Portfolio // 2026</span>
        <span>Navi Mumbai, IN</span>
      </motion.div>

      {/* Centerpiece: Self-drawing Monogram Seal + Masked Editorial Title */}
      <div className="flex flex-col items-center text-center my-auto">
        <div className="relative w-20 h-20 flex items-center justify-center mb-6">
          <svg
            viewBox="0 0 80 80"
            className="absolute inset-0 w-full h-full"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="76"
              height="76"
              rx="14"
              stroke="var(--line)"
              strokeWidth="1"
            />
            <motion.rect
              x="2"
              y="2"
              width="76"
              height="76"
              rx="14"
              stroke="var(--accent)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="font-editorial text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--ink)' }}
          >
            PD
          </motion.span>
        </div>

        {/* Masked letterpress title reveal */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight"
            style={{ color: 'var(--ink)' }}
          >
            Pranay{' '}
            <span className="italic font-medium" style={{ color: 'var(--accent)' }}>
              Dabhade
            </span>
          </motion.h1>
        </div>

        <div className="overflow-hidden mt-2">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] sm:text-xs font-mono-label uppercase tracking-[0.24em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            Full Stack · AI Engineer · Data Analytics
          </motion.p>
        </div>

        {/* Precision hairline progress bar */}
        <div
          className="mt-8 w-56 sm:w-64 h-[1.5px] overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--line)' }}
        >
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${progress}%`,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>
      </div>

      {/* Bottom status bar with live percentage */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-end justify-between border-t pt-4"
        style={{ borderColor: 'var(--line)' }}
      >
        <span
          className="text-[11px] font-mono-label uppercase tracking-[0.16em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          Initializing Experience
        </span>
        <span
          className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums leading-none"
          style={{ color: 'var(--ink)' }}
        >
          {String(progress).padStart(2, '0')}
          <span className="text-sm font-mono-label ml-0.5" style={{ color: 'var(--accent)' }}>
            %
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
}

// ─── PORTFOLIO SHELL ──────────────────────────────────────────────────────────
function PortfolioShell() {
  const { theme, toggleTheme } = useTheme();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (
        e.key.toLowerCase() === 't' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        tag !== 'input' &&
        tag !== 'textarea'
      ) {
        toggleTheme();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [toggleTheme]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      <Toaster theme={theme} position="bottom-center" />
      <AnimatePresence>{!loaded && <Loader onDone={() => setLoaded(true)} />}</AnimatePresence>

      {loaded && (
        <>
          <ScrollProgress />
          <Navbar
            onContact={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
          />
          <BackToTop />

          <main>
            <HeroSection />
            <HighlightsSection />
            <AboutSection />
            <TechStackSection />
            <EducationSection />
            <ExperienceSection />
            <ProjectsSection />
            <CredentialsSection />
            <MilestonesSection />
            <ContactSection />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}
