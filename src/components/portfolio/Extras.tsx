import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform, useMotionValue, animate } from "framer-motion";
import {
  FiAward, FiBriefcase, FiCalendar, FiCode, FiDownload, FiExternalLink,
  FiUsers, FiUserPlus, FiClock, FiCpu, FiX, FiZoomIn, FiChevronLeft, FiChevronRight, FiMaximize2,
} from "react-icons/fi";
import { SectionHeader } from "./Sections";

import certBackend from "@/assets/certs/cert-backend.jpg.asset.json";
import certFrontend from "@/assets/certs/cert-frontend.jpg.asset.json";
import certDepiFull from "@/assets/certs/cert-depi-fullstack.jpg.asset.json";
import certDepiLeader from "@/assets/certs/cert-depi-leader.jpg.asset.json";
import certDepiOrg from "@/assets/certs/cert-depi-organizer.jpg.asset.json";
import certInnov from "@/assets/certs/cert-innovegypt.jpg.asset.json";
import certFreelance from "@/assets/certs/cert-freelancing.jpg.asset.json";
import certYat from "@/assets/certs/cert-yat.jpg.asset.json";
import journeyItida from "@/assets/certs/journey-itida.jpg.asset.json";

/* =========================================================================
   ACHIEVEMENT COUNTERS
   ========================================================================= */
function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration, ease: [0.22, 1, 0.36, 1] });
    const unsub = mv.on("change", (v) => setVal(v));
    return () => { controls.stop(); unsub(); };
  }, [inView, to, duration, mv]);

  const display = useMemo(() => {
    if (to >= 1000) return (val / 1000).toFixed(val >= 1000 ? 0 : 1) + "K";
    return Math.floor(val).toString();
  }, [val, to]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const STATS = [
  { Icon: FiBriefcase, to: 6, suffix: "+", label: "Projects Completed" },
  { Icon: FiAward, to: 7, suffix: "+", label: "Certificates" },
  { Icon: FiClock, to: 600, suffix: "+", label: "Training Hours" },
  { Icon: FiCpu, to: 25, suffix: "+", label: "Technologies" },
  { Icon: FiUsers, to: 43000, suffix: "+", label: "Followers" },
  { Icon: FiUserPlus, to: 500, suffix: "+", label: "Connections" },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeader kicker="By the numbers" title="A track record, quantified." sub="A snapshot of the work, the learning hours, and the community I've built along the way." />
      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl glass-strong p-5 text-center shadow-soft transition-shadow hover:shadow-luxe"
          >
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-cyan/0 via-brand-blue/0 to-brand-purple/0 opacity-0 transition-opacity group-hover:opacity-30" />
            <s.Icon className="mx-auto h-5 w-5 text-brand-blue" />
            <p className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
              <Counter to={s.to} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ANIMATED CAREER TIMELINE
   ========================================================================= */
const CAREER = [
  { date: "Aug 2024", title: "Frontend Development Diploma", org: "Route IT Training Center", desc: "HTML, CSS, JS, React fundamentals — full diploma certificate." },
  { date: "Nov 2024", title: "DEPI — Full Stack .NET Web Developer", org: "Ministry of Communications & IT", desc: "6-month intensive: ASP.NET Core, EF Core, SQL Server, Angular, Azure." },
  { date: "Dec 2024", title: "InnovEgypt Program", org: "ITIDA × TIEC", desc: "45-hour innovation & entrepreneurship training, built a startup MVP." },
  { date: "Mar 2025", title: "Backend Development Diploma (.NET Core)", org: "Route IT Training Center", desc: "Advanced backend: APIs, EF Core, identity, design patterns." },
  { date: "May 2025", title: "DEPI Team Leader Recognition", org: "MCIT — DEPI", desc: "Led a cohort team through the .NET track to graduation." },
  { date: "Jun 2025", title: "DEPI Organizer — Graduation Ceremony", org: "MCIT — DEPI", desc: "Helped organize the official DEG Graduation Ceremony." },
  { date: "Jun 2025", title: "YAT Student Group Leader", org: "YAT Learning Solutions", desc: "Group leader recognition for DEPI Round 2." },
  { date: "2025", title: "Backend Projects Shipping", org: "Production work", desc: "SmartLabeler, Charity Platform, Junior Football AI, FlowPay, PCOS Analyzer." },
  { date: "Today", title: "Freelance & Open to Work", org: "Available worldwide", desc: "Designing scalable APIs and clean-architecture systems for product teams." },
];

export function CareerTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 20%"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="relative mx-auto max-w-5xl px-6 py-24">
      <SectionHeader kicker="Journey" title="From 2024 to today." sub="A timeline of the milestones, diplomas and projects that shaped my craft." />
      <div ref={ref} className="relative mt-16 pl-8 sm:pl-0">
        {/* center line (desktop) / left line (mobile) */}
        <div className="pointer-events-none absolute left-3 top-0 h-full w-px bg-[var(--hairline)] sm:left-1/2 sm:-translate-x-1/2" />
        <motion.div
          style={{ height: lineHeight }}
          className="pointer-events-none absolute left-3 top-0 w-px bg-gradient-to-b from-brand-cyan via-brand-blue to-brand-purple sm:left-1/2 sm:-translate-x-1/2"
        />

        <ul className="space-y-10">
          {CAREER.map((c, i) => {
            const right = i % 2 === 1;
            return (
              <motion.li
                key={c.title + i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className={`relative sm:grid sm:grid-cols-2 sm:gap-8 ${right ? "" : ""}`}
              >
                {/* dot */}
                <span className="absolute left-3 top-3 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-background ring-2 ring-brand-blue sm:left-1/2">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple" />
                </span>
                <div className={`${right ? "sm:col-start-2 sm:pl-10" : "sm:pr-10 sm:text-right"} pl-8 sm:pl-0`}>
                  <p className="font-mono text-xs text-brand-blue">{c.date}</p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="text-sm text-foreground/80">{c.org}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                </div>
                <div className={right ? "sm:col-start-1 sm:row-start-1" : "hidden sm:block"} />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* =========================================================================
   CERTIFICATIONS — masonry + lightbox
   ========================================================================= */
type Cert = { id: string; title: string; issuer: string; year: string; url: string; category: string; description: string };

const CERTS: Cert[] = [
  { id: "route-backend", title: "Backend Development Diploma (.NET Core)", issuer: "Route IT Training Center", year: "2025", url: certBackend.url, category: "Route Academy", description: "Advanced backend diploma — ASP.NET Core, EF Core, identity & APIs." },
  { id: "route-frontend", title: "Frontend Development Diploma", issuer: "Route IT Training Center", year: "2024", url: certFrontend.url, category: "Route Academy", description: "HTML, CSS, JS, React fundamentals and modern frontend tooling." },
  { id: "depi-fullstack", title: "Full Stack .NET Web Developer", issuer: "Digital Egypt Pioneers (MCIT)", year: "Nov 2024 – May 2025", url: certDepiFull.url, category: "Digital Egypt Pioneers", description: "Government-sponsored 6-month intensive in full-stack .NET." },
  { id: "depi-leader", title: "Team Leader Recognition", issuer: "Digital Egypt Pioneers (MCIT)", year: "May 2025", url: certDepiLeader.url, category: "Digital Egypt Pioneers", description: "Recognized for leadership of a DEPI .NET cohort team." },
  { id: "depi-organizer", title: "Organizer — DEG Graduation Ceremony", issuer: "Digital Egypt Pioneers (MCIT)", year: "Jun 2025", url: certDepiOrg.url, category: "Digital Egypt Pioneers", description: "Appreciation for organizing the official DEG graduation event." },
  { id: "yat-leader", title: "Student Group Leader — DEPI R2", issuer: "YAT Learning Solutions", year: "Jun 2025", url: certYat.url, category: "Digital Egypt Pioneers", description: "Outstanding student group leader recognition." },
  { id: "innov", title: "InnovEgypt — Certificate of Acknowledgement", issuer: "ITIDA × TIEC", year: "2024", url: certInnov.url, category: "ITIDA / TIEC", description: "45-hour innovation & entrepreneurship program with a startup project." },
  { id: "freelance", title: "Freelancing Skills Training", issuer: "MCIT Egypt", year: "2024", url: certFreelance.url, category: "MCIT", description: "Youth qualification initiative for professional freelance work." },
];

const CATEGORIES = ["All", "Route Academy", "Digital Egypt Pioneers", "ITIDA / TIEC", "MCIT"] as const;

export function Certifications() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const filtered = useMemo(() => CERTS.filter((c) => filter === "All" || c.category === filter), [filter]);

  return (
    <section id="certifications" className="relative mx-auto max-w-7xl px-6 py-24">
      <SectionHeader kicker="Certifications" title="Verified, framed, earned." sub="A growing collection of recognized diplomas, recognitions and program certificates." />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium ring-1 transition-all ${
              filter === c
                ? "bg-foreground text-background ring-transparent"
                : "ring-[var(--hairline)] text-foreground/80 hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
        <AnimatePresence>
          {filtered.map((c, i) => (
            <motion.button
              key={c.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActive(CERTS.indexOf(c))}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl glass-strong text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-luxe"
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-cyan/30 via-brand-blue/30 to-brand-purple/30 opacity-0 transition-opacity group-hover:opacity-100" style={{ mask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)", WebkitMask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)", WebkitMaskComposite: "xor", padding: 1 }} />
              <div className="relative overflow-hidden">
                <img
                  src={c.url}
                  alt={c.title}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-black opacity-0 backdrop-blur transition-all group-hover:opacity-100">
                  <FiZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="relative p-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-blue">{c.category}</p>
                <h3 className="mt-1 text-sm font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.issuer} · {c.year}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <Lightbox
        items={CERTS}
        index={active}
        onClose={() => setActive(null)}
        onPrev={() => setActive((i) => (i === null ? null : (i - 1 + CERTS.length) % CERTS.length))}
        onNext={() => setActive((i) => (i === null ? null : (i + 1) % CERTS.length))}
      />
    </section>
  );
}

/* ----------------- Lightbox ----------------- */
function Lightbox({
  items, index, onClose, onPrev, onNext,
}: { items: Cert[]; index: number | null; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (index === null) return;
    setZoom(false);
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [index, onClose, onPrev, onNext]);

  if (index === null) return null;
  const c = items[index];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        onClick={onClose}
      >
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
          aria-label="Close"
        ><FiX /></button>

        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:left-6"
          aria-label="Previous"
        ><FiChevronLeft /></button>
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:right-6"
          aria-label="Next"
        ><FiChevronRight /></button>

        <motion.div
          key={c.id}
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10"
        >
          <div className="relative flex-1 overflow-auto bg-black">
            <img
              src={c.url}
              alt={c.title}
              onClick={() => setZoom((z) => !z)}
              className={`mx-auto block max-h-[78vh] w-auto cursor-zoom-in transition-transform duration-300 ${zoom ? "scale-[1.6] cursor-zoom-out" : ""}`}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-neutral-950/80 p-4 text-white">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-cyan">{c.category}</p>
              <p className="truncate text-sm font-semibold">{c.title}</p>
              <p className="truncate text-xs text-white/60">{c.issuer} · {c.year}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button onClick={() => setZoom((z) => !z)} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs ring-1 ring-white/15 hover:bg-white/20">
                <FiMaximize2 /> {zoom ? "Reset" : "Zoom"}
              </button>
              <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs ring-1 ring-white/15 hover:bg-white/20">
                <FiExternalLink /> Full Size
              </a>
              <a href={c.url} download className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-3 py-1.5 text-xs font-semibold hover:scale-[1.03]">
                <FiDownload /> Download
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* =========================================================================
   JOURNEY GALLERY
   ========================================================================= */
type JourneyItem = { url: string; title: string; date: string; description: string };

const JOURNEY: JourneyItem[] = [
  { url: journeyItida.url, title: "InnovEgypt — Group Photo", date: "2024", description: "With the ITIDA / TIEC InnovEgypt cohort after wrapping the 45-hour innovation program." },
  { url: certDepiFull.url, title: "DEPI .NET Graduation", date: "May 2025", description: "Closing the 6-month Full Stack .NET diploma sponsored by the Ministry of Communications & IT." },
  { url: certDepiOrg.url, title: "DEG Graduation Ceremony", date: "Jun 2025", description: "Helping organize the official Digital Egypt Pioneers graduation event." },
  { url: certDepiLeader.url, title: "Team Leader Recognition", date: "May 2025", description: "Leading a DEPI cohort team through the .NET track to graduation." },
  { url: certYat.url, title: "YAT Group Leader — DEPI R2", date: "Jun 2025", description: "Recognized as an outstanding student group leader for the second round." },
  { url: certBackend.url, title: "Route Backend Diploma", date: "Mar 2025", description: "Completion day at Route IT Training Center after the Backend (.NET Core) diploma." },
];

export function Journey() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="journey" className="relative mx-auto max-w-7xl px-6 py-24">
      <SectionHeader kicker="Journey" title="Moments from the road." sub="Training, graduations, cohorts and small wins that built the engineer behind the code." />

      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
        {JOURNEY.map((j, i) => (
          <motion.button
            key={j.title + i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setActive(i)}
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl ring-1 ring-[var(--hairline)] shadow-soft transition-all hover:-translate-y-1 hover:shadow-luxe"
          >
            <img src={j.url} alt={j.title} loading="lazy" decoding="async"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.06]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-mono text-[10px] uppercase tracking-widest text-brand-cyan">
                <FiCalendar className="mr-1 inline" /> {j.date}
              </p>
              <p className="mt-1 text-sm font-semibold">{j.title}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-white/80">{j.description}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        items={JOURNEY.map((j) => ({
          id: j.title, title: j.title, issuer: j.description, year: j.date, url: j.url, category: "Journey", description: j.description,
        }))}
        index={active}
        onClose={() => setActive(null)}
        onPrev={() => setActive((i) => (i === null ? null : (i - 1 + JOURNEY.length) % JOURNEY.length))}
        onNext={() => setActive((i) => (i === null ? null : (i + 1) % JOURNEY.length))}
      />
    </section>
  );
}

// satisfy unused-imports check in some builds
void FiCode;
