import { motion } from "framer-motion";
import {
  FiGithub, FiExternalLink, FiCode, FiDatabase, FiCloud, FiLayers,
  FiTool, FiCpu, FiMail, FiPhone, FiCopy, FiCheck, FiArrowUpRight, FiFileText,
  FiUsers, FiUserPlus, FiBookOpen, FiArrowUp
} from "react-icons/fi";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";
import { useState } from "react";
import abdullah from "@/assets/abdullah.jpeg.asset.json";
import { ContactForm } from "./ContactForm";


const LINKEDIN_URL = "https://www.linkedin.com/in/abdullah-elbana/";
const GITHUB_URL = "https://github.com/abda-24";
const GITHUB_REPOS = "https://github.com/abda-24?tab=repositories";
const EMAIL = "contact.elbana@gmail.com";
const PHONE = "+20 102 656 8617";
const PHONE_TEL = "+201026568617";
const WHATSAPP = "https://wa.me/201026568617";
const RESUME_URL = "https://drive.google.com/file/d/1HY6eODX_DQ3mWT9qKkYWW_OXzAfuQ5Hr/view?usp=sharing";
const RESUME_DOWNLOAD = "https://drive.google.com/uc?export=download&id=1HY6eODX_DQ3mWT9qKkYWW_OXzAfuQ5Hr";
const RESUME_PREVIEW = "https://drive.google.com/file/d/1HY6eODX_DQ3mWT9qKkYWW_OXzAfuQ5Hr/preview";

export function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue"
      >
        {kicker}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-muted-foreground"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
const TIMELINE = [
  { year: "2026", title: "Backend Engineer", org: "Freelance & Contract", desc: "Designing scalable APIs and event-driven microservices with .NET 8, Azure, Docker." },
  { year: "2025", title: "DEPI — Digital Egypt Pioneers", org: ".NET Track Graduate", desc: "Specialized in ASP.NET Core, Clean Architecture, DDD and Azure cloud-native services." },
  { year: "2024", title: "Backend Developer Intern", org: "Multiple SaaS projects", desc: "Shipped REST APIs, identity systems, payment flows and CI/CD with GitHub Actions." },
  { year: "2023", title: "B.Sc. Computer Science", org: "Misr University for Science & Technology", desc: "Foundations in algorithms, OOP, databases and software design patterns." },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        kicker="About"
        title="Backend, done with craft."
        sub="I build backend systems the way Apple builds products — clean architecture, no shortcuts, and obsessive attention to detail. APIs should feel boring to integrate and exciting to scale."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl glass-strong p-7"
        >
          <h3 className="text-lg font-semibold">Engineering philosophy</h3>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            {[
              ["Clean Architecture", "Domain at the core. Frameworks at the edges. Nothing leaks."],
              ["Design for change", "SOLID, CQRS, MediatR and DDD where they earn their keep."],
              ["Boring deployments", "Docker + GitHub Actions + Azure. Ship daily, sleep well."],
              ["Observable systems", "Structured logs, health checks, metrics from day one."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-cyan to-brand-purple" />
                <div>
                  <p className="font-medium text-foreground">{t}</p>
                  <p className="mt-0.5">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="relative">
          <div className="absolute left-3 top-1 bottom-1 w-px bg-gradient-to-b from-brand-blue/50 via-brand-purple/30 to-transparent" />
          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative mb-8 pl-10"
            >
              <span className="absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full glass">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple" />
              </span>
              <p className="font-mono text-xs text-brand-blue">{t.year}</p>
              <h4 className="mt-1 text-lg font-semibold">{t.title}</h4>
              <p className="text-sm text-foreground/80">{t.org}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Skills moved to ./Skills.tsx as a premium interactive Tech Stack showcase. */
export { Skills } from "./Skills";


/* ---------------- TECH STACK ---------------- */
const TECH = [
  "C#", ".NET", "ASP.NET Core", "EF Core", "SQL Server", "Redis", "Docker", "Git", "GitHub",
  "Azure", "SignalR", "JWT", "Swagger", "Postman", "LINQ", "JavaScript", "TypeScript",
  "Angular", "React", "Next.js", "Tailwind", "Microservices", "Clean Architecture", "DDD", "CQRS", "MediatR",
];

export function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeader kicker="Tech Stack" title="What I reach for." />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-14 flex flex-wrap justify-center gap-3"
      >
        {TECH.map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.02 }}
            whileHover={{ y: -3, scale: 1.05 }}
            className="cursor-default rounded-full glass-strong px-4 py-2 text-sm font-medium text-foreground/90 transition-colors hover:text-foreground"
          >
            {t}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
import { Link } from "@tanstack/react-router";
import { PROJECTS } from "@/lib/projects-data";

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24">
      <SectionHeader kicker="Selected Work" title="Production-grade backends." sub="Real systems serving real users. Tap any card to open the case study." />
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl glass-strong p-6 transition-shadow hover:shadow-luxe"
          >
            <div className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br ${p.gradient} blur-3xl opacity-60 transition-opacity group-hover:opacity-100`} />
            <div className="relative flex flex-1 flex-col">
              <p className="text-xs font-medium uppercase tracking-widest text-brand-blue">{p.tag}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground/80">{p.category}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full bg-[color-mix(in_oklab,var(--foreground)_5%,transparent)] px-2.5 py-1 text-xs ring-1 ring-[var(--hairline)]">{s}</span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                {p.swagger && (
                  <a href={p.swagger} target="_blank" rel="noreferrer noopener"
                     className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-3 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03]">
                    <FiExternalLink className="h-3.5 w-3.5" /> Live Swagger
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer noopener"
                     className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-[var(--hairline)] transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
                    <FiGithub className="h-3.5 w-3.5" /> GitHub
                  </a>
                )}
                <Link to="/projects/$slug" params={{ slug: p.slug }}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-brand-blue">
                  Case study <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}


/* ---------------- GITHUB ---------------- */
export function GitHub() {
  // Pseudo contribution grid (52 weeks × 7 days)
  const cells = Array.from({ length: 52 * 7 }, (_, i) => {
    const seed = Math.sin(i * 12.9898) * 43758.5453;
    return Math.max(0, Math.min(4, Math.floor(((seed - Math.floor(seed)) * 5))));
  });
  const colors = [
    "bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]",
    "bg-brand-blue/30",
    "bg-brand-blue/55",
    "bg-brand-purple/70",
    "bg-brand-cyan",
  ];

  return (
    <section id="github" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeader kicker="GitHub" title="Always shipping." sub="A year of commits, refactors and late-night ideas." />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -4 }}
        className="mt-12 overflow-hidden rounded-3xl glass-strong p-6 shadow-luxe sm:p-8"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative shrink-0">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-cyan via-brand-blue to-brand-purple blur opacity-60" />
              <img src={abdullah.url} alt="abda-24" className="relative h-14 w-14 rounded-full object-cover ring-2 ring-background" />
              <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-foreground text-background ring-2 ring-background">
                <FaGithub className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold">Abdullah Elbanna</p>
              <p className="truncate text-xs text-muted-foreground">@abda-24 · Full-Stack Developer | Angular & .NET Enthusiast</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-[1.03]">
              <FiGithub /> View GitHub
            </a>
            <a href={GITHUB_REPOS} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-semibold hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
              <FiBookOpen /> Repositories
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { Icon: FiUsers, v: "55", l: "Followers" },
            { Icon: FiUserPlus, v: "0", l: "Following" },
            { Icon: FiBookOpen, v: "60+", l: "Repositories" },
          ].map(({ Icon, v, l }) => (
            <div key={l} className="rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-4 ring-1 ring-[var(--hairline)]">
              <Icon className="h-4 w-4 text-muted-foreground" />
              <p className="mt-2 text-xl font-semibold">{v}</p>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto">
          <div className="grid w-max grid-flow-col grid-rows-7 gap-1">
            {cells.map((v, i) => (
              <div key={i} className={`h-3 w-3 rounded-[3px] ${colors[v]}`} />
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { n: "clean-arch-template", d: "Opinionated .NET 8 Clean Architecture starter.", s: "C#" },
            { n: "flowpay-core", d: "Payments orchestration with outbox pattern.", s: "C#" },
            { n: "depi-microservices", d: "Reference event-driven services with RabbitMQ.", s: "C#" },
          ].map((r) => (
            <a key={r.n} href={GITHUB_REPOS} target="_blank" rel="noreferrer"
              className="group rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-4 ring-1 ring-[var(--hairline)] transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)]">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <FiGithub className="h-4 w-4 text-muted-foreground" /> {r.n}
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">{r.d}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-brand-purple" /> {r.s}
              </p>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- RESUME ---------------- */
export function Resume() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl glass-strong p-6 shadow-luxe sm:p-8"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-brand-blue/30 to-brand-purple/30 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">Resume</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">A one-page summary of my work.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Updated quarterly. Includes selected projects, stack, education and links.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={RESUME_DOWNLOAD} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background hover:scale-[1.03] transition-transform">
                <FiFileText /> Download CV
              </a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
                View Resume
              </a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
                Open in New Tab <FiArrowUpRight />
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-[var(--hairline-strong)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent)]">
            <iframe
              src={RESUME_PREVIEW}
              title="Resume preview"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function ContactItem({ Icon, label, value, href, copyValue }: { Icon: any; label: string; value: string; href: string; copyValue?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy(e: React.MouseEvent) {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(copyValue ?? value);
      setCopied(true); setTimeout(() => setCopied(false), 1600);
    } catch {}
  }
  const isMailto = href.startsWith("mailto:");
  const commonCls = "group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl glass-strong p-4 transition-all hover:-translate-y-0.5 hover:shadow-luxe";
  const inner = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-cyan/20 via-brand-blue/20 to-brand-purple/20 ring-1 ring-[var(--hairline)]"><Icon /></span>
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="block truncate text-sm font-medium">{value}</span>
      </span>
      <button onClick={copy} aria-label={`Copy ${label}`} className="shrink-0 rounded-full p-2 text-muted-foreground transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] hover:text-foreground">
        {copied ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
      </button>
    </>
  );
  if (isMailto) {
    // Never open the user's mail client — copy on click instead.
    return (
      <button type="button" onClick={copy} aria-label={`Copy ${label}`} className={`${commonCls} w-full text-left`}>
        {inner}
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={commonCls}>
      {inner}
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeader kicker="Contact" title="Let's build something great." sub="Open to backend roles, freelance contracts and meaningful collaborations." />
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <ContactForm />


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <ContactItem Icon={FiMail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
          <ContactItem Icon={FiPhone} label="Phone" value={PHONE} href={`tel:${PHONE_TEL}`} copyValue={PHONE} />
          <ContactItem Icon={FaWhatsapp} label="WhatsApp" value="Chat with me" href={WHATSAPP} copyValue={WHATSAPP} />
          <ContactItem Icon={FaLinkedin} label="LinkedIn" value="/in/abdullah-elbana" href={LINKEDIN_URL} copyValue={LINKEDIN_URL} />
          <ContactItem Icon={FiGithub} label="GitHub" value="@abda-24" href={GITHUB_URL} copyValue={GITHUB_URL} />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-[var(--hairline)] px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-cyan via-brand-blue to-brand-purple text-xs font-black text-white">e</span>
              <span className="lowercase">elbanna</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Backend .NET Developer crafting scalable, well-architected systems from Cairo.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
                ["GitHub", "#github"], ["Contact", "#contact"],
              ].map(([l, h]) => (
                <li key={l}><a className="story-link text-foreground/80 hover:text-foreground" href={h}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Elsewhere</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a className="inline-flex items-center gap-2 story-link" href={GITHUB_URL} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a></li>
              <li><a className="inline-flex items-center gap-2 story-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a></li>
              <li><a className="inline-flex items-center gap-2 story-link" href={WHATSAPP} target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Get in touch</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a className="inline-flex items-center gap-2 story-link" href={`mailto:${EMAIL}`}><FiMail /> {EMAIL}</a></li>
              <li><a className="inline-flex items-center gap-2 story-link" href={`tel:${PHONE_TEL}`}><FiPhone /> {PHONE}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Abdullah Elbanna. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Built with <span className="text-red-500">❤</span> using Next.js & ASP.NET inspiration</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full glass-strong px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
          >
            <FiArrowUp /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
