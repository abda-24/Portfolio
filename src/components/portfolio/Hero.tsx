import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiDownload, FiGithub } from "react-icons/fi";
import abdullahAsset from "@/assets/abdullah.jpeg.asset.json";

const ROLES = [
  "Backend .NET Developer",
  "ASP.NET Core Engineer",
  "Clean Architecture Advocate",
  "API & Microservices Builder",
];

const RESUME_URL = "https://drive.google.com/file/d/1HY6eODX_DQ3mWT9qKkYWW_OXzAfuQ5Hr/view?usp=sharing";

function LocalTime() {
  const [t, setT] = useState<string>("");
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" });
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  // Render a stable placeholder on SSR/first paint to avoid hydration mismatch.
  return <span suppressHydrationWarning>{t || "--:--"}</span>;
}

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = ROLES[i % ROLES.length];
    const speed = deleting ? 40 : 75;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") { setDeleting(false); setI((p) => p + 1); }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i]);
  return <span className="caret text-gradient-brand">{text}</span>;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span className="text-gradient tabular-nums">{val.toLocaleString()}{suffix}</span>;
}

function PortraitCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-10, 10]), { stiffness: 150, damping: 15 });

  function onMove(e: React.MouseEvent) {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 100);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 100);
  }
  function onLeave() { mx.set(0); my.set(0); }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto w-full max-w-md float-y"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] w-full"
      >
        {/* outer glow */}
        <div className="absolute -inset-10 rounded-[2.5rem] bg-gradient-to-br from-brand-cyan/30 via-brand-blue/30 to-brand-purple/40 blur-3xl opacity-80" />

        {/* animated conic gradient ring */}
        <div className="absolute -inset-[3px] rounded-[2rem] gradient-ring opacity-90" />

        {/* card body */}
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] glass-strong p-1.5 shadow-luxe">
          <div className="relative h-full w-full overflow-hidden rounded-[1.7rem]">
            <img
              src={abdullahAsset.url}
              alt="Abdullah Elbanna — Backend .NET Developer"
              className="h-full w-full object-cover"
              loading="eager"
            />
            {/* subtle inner gradient to fuse with theme */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute left-4 top-4 flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute right-4 top-4 rounded-full glass px-3 py-1.5 text-xs font-mono"
            >
              .NET 8
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl glass px-4 py-3 text-white"
            >
              <div>
                <p className="text-[11px] uppercase tracking-widest text-white/70">Based in</p>
                <p className="text-sm font-semibold">Cairo, Egypt 🇪🇬</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-widest text-white/70">Local</p>
                <p className="text-sm font-mono"><LocalTime /></p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center px-6 pt-32 pb-16 md:pt-36">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-ring" />
            Open to Backend Engineering roles · Remote / Hybrid
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl"
          >
            Hi, I'm <span className="text-gradient-brand">Abdullah</span>
            <br />
            <span className="text-foreground/90">Elbanna.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            <Typewriter />
            <br />
            <span className="text-foreground/70">
              Building scalable APIs, clean architectures, and modern backend systems with .NET, C# and the Azure cloud.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
            >
              Let's build something
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass-strong px-5 py-3 text-sm font-semibold transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"
            >
              <FiDownload /> Download CV
            </a>
            <a
              href="https://github.com/abda-24"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"
            >
              <FiGithub /> GitHub
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {[
              { v: 3, s: "+", l: "Years building" },
              { v: 25, s: "+", l: "Projects shipped" },
              { v: 43654, s: "+", l: "Followers" },
              { v: 60, s: "+", l: "Repositories" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl glass-strong p-4">
                <p className="text-2xl font-semibold md:text-3xl">
                  <Counter to={s.v} suffix={s.s} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <PortraitCard />
        </motion.div>
      </div>
    </section>
  );
}
