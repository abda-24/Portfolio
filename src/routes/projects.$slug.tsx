import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiArrowLeft, FiArrowUpRight, FiCheckCircle, FiCode, FiDatabase, FiExternalLink,
  FiGithub, FiLayers, FiLock, FiServer, FiShield, FiStar, FiTrendingUp, FiZap,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { PROJECTS, getProject, type Project } from "@/lib/projects-data";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const p = getProject(params.slug);
    const title = p ? `${p.name} — Case Study · elbanna` : "Case Study · elbanna";
    const desc = p?.description ?? "Backend case study by Abdullah Elbanna.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
    };
  },
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  component: CaseStudy,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center text-foreground">
      <div className="text-center">
        <p className="text-sm uppercase tracking-widest text-brand-blue">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Project not found</h1>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-brand-blue hover:underline">
          <FiArrowLeft /> Back home
        </Link>
      </div>
    </div>
  ),
});

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem & Solution" },
  { id: "architecture", label: "Architecture" },
  { id: "auth", label: "Authentication" },
  { id: "database", label: "Database" },
  { id: "api", label: "API Flow" },
  { id: "features", label: "Features" },
  { id: "challenges", label: "Challenges" },
  { id: "performance", label: "Performance" },
  { id: "security", label: "Security" },
  { id: "deployment", label: "Deployment" },
  { id: "results", label: "Results" },
  { id: "feedback", label: "Client Feedback" },
  { id: "related", label: "Related" },
];

function CaseStudy() {
  const { project } = Route.useLoaderData() as { project: Project };
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [project.slug]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* aurora */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[700px] opacity-60">
        <div
          className="absolute -top-32 left-1/4 h-[500px] w-[500px] rounded-full blur-3xl aurora-blob"
          style={{ background: `radial-gradient(circle, ${project.accent}66, transparent 70%)` }}
        />
        <div
          className="absolute -top-20 right-1/4 h-[420px] w-[420px] rounded-full blur-3xl aurora-blob"
          style={{ background: "radial-gradient(circle, var(--brand-purple), transparent 70%)", animationDelay: "-6s" }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-[0.035]" />

      <Nav />

      <Hero project={project} />

      <div className="relative mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* Sticky sidebar */}
          <aside className="hidden lg:block">
            <nav className="sticky top-28 space-y-1 text-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-blue">
                On this page
              </p>
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    active === s.id
                      ? "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </aside>

          <article className="min-w-0 space-y-20">
            <Section id="overview" title="Overview" icon={<FiLayers />}>
              <p className="text-lg leading-relaxed text-muted-foreground">{project.overview}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-full bg-[color-mix(in_oklab,var(--foreground)_5%,transparent)] px-3 py-1 text-xs ring-1 ring-[var(--hairline)]">
                    {s}
                  </span>
                ))}
              </div>
            </Section>

            <Section id="problem" title="Problem & Solution" icon={<FiZap />}>
              <div className="grid gap-4 md:grid-cols-2">
                <Card title="The Problem" tone="rose">{project.problem}</Card>
                <Card title="The Solution" tone="emerald">{project.solution}</Card>
              </div>
            </Section>

            <Section id="architecture" title="Architecture" icon={<FiServer />}>
              <ul className="space-y-2">
                {project.architecture.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-muted-foreground">
                    <FiCheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-brand-blue" /> {a}
                  </li>
                ))}
              </ul>
              <ArchDiagram project={project} />
              <FolderStructure items={project.folderStructure} />
            </Section>

            <Section id="auth" title="Authentication Flow" icon={<FiLock />}>
              <ul className="space-y-2">
                {project.authentication.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-muted-foreground">
                    <FiCheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-brand-blue" /> {a}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="database" title="Database Schema" icon={<FiDatabase />}>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.database.map((t) => (
                  <div key={t.table} className="rounded-2xl glass-strong p-5">
                    <p className="text-sm font-semibold text-brand-blue">{t.table}</p>
                    <ul className="mt-3 space-y-1 font-mono text-xs text-muted-foreground">
                      {t.cols.map((c) => <li key={c}>· {c}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="api" title="API Flow" icon={<FiCode />}>
              <div className="rounded-2xl glass-strong p-5 font-mono text-sm">
                {project.apiFlow.map((line, i) => (
                  <div key={i} className="flex gap-3 py-1 text-muted-foreground">
                    <span className="select-none text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="features" title="Key Features" icon={<FiStar />}>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <div key={f} className="flex items-start gap-3 rounded-xl glass-strong p-4">
                    <FiCheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-blue" />
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="challenges" title="Challenges & Solutions" icon={<FiZap />}>
              <div className="space-y-4">
                {project.challenges.map((c, i) => (
                  <div key={i} className="rounded-2xl glass-strong p-5">
                    <p className="text-sm font-semibold text-rose-400">Problem</p>
                    <p className="mt-1 text-muted-foreground">{c.problem}</p>
                    <p className="mt-4 text-sm font-semibold text-emerald-400">Solution</p>
                    <p className="mt-1 text-muted-foreground">{c.solution}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="performance" title="Performance Improvements" icon={<FiTrendingUp />}>
              <ul className="space-y-2">
                {project.performance.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-muted-foreground">
                    <FiTrendingUp className="mt-1 h-4 w-4 flex-shrink-0 text-emerald-400" /> {p}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="security" title="Security" icon={<FiShield />}>
              <ul className="space-y-2">
                {project.security.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-muted-foreground">
                    <FiShield className="mt-1 h-4 w-4 flex-shrink-0 text-brand-purple" /> {s}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="deployment" title="Deployment" icon={<FiServer />}>
              <ul className="space-y-2">
                {project.deployment.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-muted-foreground">
                    <FiCheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-brand-blue" /> {d}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="results" title="Final Results" icon={<FiTrendingUp />}>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {project.results.map((r, i) => (
                  <StatCard key={r.label} {...r} delay={i * 0.08} />
                ))}
              </div>
              {project.lessons.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold">Lessons Learned</h3>
                  <ul className="mt-3 space-y-2">
                    {project.lessons.map((l) => (
                      <li key={l} className="flex items-start gap-3 text-muted-foreground">
                        <FiCheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-brand-blue" /> {l}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Section>

            <Section id="feedback" title="Client Feedback" icon={<FaWhatsapp />}>
              <WhatsAppChat project={project} />
            </Section>

            <Section id="related" title="Related Projects" icon={<FiLayers />}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3).map((p) => (
                  <Link
                    key={p.slug}
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="group rounded-2xl glass-strong p-5 transition-shadow hover:shadow-luxe"
                  >
                    <p className="text-xs font-medium uppercase tracking-widest text-brand-blue">{p.tag}</p>
                    <p className="mt-2 text-lg font-semibold">{p.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-foreground group-hover:text-brand-blue">
                      View case study <FiArrowUpRight />
                    </span>
                  </Link>
                ))}
              </div>
            </Section>
          </article>
        </div>
      </div>

      <Footer />
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero({ project }: { project: Project }) {
  return (
    <header className="relative mx-auto max-w-7xl px-6 pt-32 pb-16">
      <Link to="/" hash="projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <FiArrowLeft /> All projects
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-6"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">{project.category}</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          <span className="bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
            {project.name}
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{project.longDescription}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.swagger && (
            <a href={project.swagger} target="_blank" rel="noreferrer noopener"
               className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.03]">
              <FiExternalLink /> Live Swagger
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer noopener"
               className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-[var(--hairline)] transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
              <FiGithub /> View on GitHub
            </a>
          )}
        </div>
      </motion.div>

      {/* Banner card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="relative mt-12 overflow-hidden rounded-3xl glass-strong p-1 shadow-luxe"
      >
        <div
          className="relative flex h-56 items-center justify-center rounded-[22px] md:h-72"
          style={{
            background: `linear-gradient(135deg, ${project.accent}33, transparent 60%), radial-gradient(circle at 80% 20%, var(--brand-purple)33, transparent 60%)`,
          }}
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
          <div className="relative text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{project.tag}</p>
            <p className="mt-3 text-3xl font-semibold md:text-5xl">{project.name}</p>
          </div>
        </div>
      </motion.div>
    </header>
  );
}

/* ---------- Building blocks ---------- */
function Section({ id, title, icon, children }: { id: string; title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-28"
    >
      <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl">
        {icon && <span className="text-brand-blue">{icon}</span>}
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </motion.section>
  );
}

function Card({ title, tone, children }: { title: string; tone: "rose" | "emerald"; children: React.ReactNode }) {
  const color = tone === "rose" ? "text-rose-400" : "text-emerald-400";
  return (
    <div className="rounded-2xl glass-strong p-6">
      <p className={`text-sm font-semibold uppercase tracking-widest ${color}`}>{title}</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

function StatCard({ label, value, delay = 0 }: { label: string; value: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="rounded-2xl glass-strong p-5 text-center"
    >
      <p className="text-3xl font-semibold tracking-tight bg-gradient-to-br from-brand-blue to-brand-purple bg-clip-text text-transparent">
        {value}
      </p>
      <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function ArchDiagram({ project }: { project: Project }) {
  const layers = ["Client / SPA", "API Gateway · JWT", "Application Services", "EF Core · Repositories", "SQL Server"];
  return (
    <div className="mt-6 rounded-2xl glass-strong p-6">
      <p className="text-sm font-semibold text-brand-blue">Architecture Diagram</p>
      <div className="mt-4 flex flex-col gap-2">
        {layers.map((l, i) => (
          <div
            key={l}
            className="rounded-xl border border-[var(--hairline)] px-4 py-3 text-center font-mono text-xs sm:text-sm"
            style={{
              background: `linear-gradient(90deg, ${project.accent}${(10 + i * 5).toString(16)}, transparent)`,
            }}
          >
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

function FolderStructure({ items }: { items: string[] }) {
  return (
    <div className="mt-6 rounded-2xl glass-strong p-5 font-mono text-xs">
      <p className="mb-3 text-sm font-semibold text-brand-blue">Folder Structure</p>
      {items.map((it) => (
        <div key={it} className="text-muted-foreground">{it}</div>
      ))}
    </div>
  );
}

function WhatsAppChat({ project }: { project: Project }) {
  const { feedback } = project;
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-[var(--hairline)] bg-[#0b141a] p-4 shadow-luxe">
      <div className="flex items-center gap-3 border-b border-white/10 pb-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-white font-semibold">
          {feedback.initial}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{feedback.name}</p>
          <p className="text-[11px] text-emerald-400">online</p>
        </div>
        <FaWhatsapp className="ml-auto h-5 w-5 text-emerald-400" />
      </div>
      <div className="space-y-3 px-1 py-5">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-4 py-2.5 text-[15px] leading-relaxed text-white" dir="rtl">
          {feedback.message}
          <div className="mt-1 text-right text-[10px] text-white/60">12:42 ✓✓</div>
        </div>
        <div className="ml-auto max-w-[60%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-4 py-2 text-white">
          <div className="flex items-center gap-1">
            {Array.from({ length: feedback.rating }).map((_, i) => (
              <FiStar key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <div className="mt-1 text-right text-[10px] text-white/60">12:43 ✓✓</div>
        </div>
      </div>
    </div>
  );
}
