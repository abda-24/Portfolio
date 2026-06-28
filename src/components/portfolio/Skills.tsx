import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  FiCpu, FiDatabase, FiTool, FiSearch, FiX, FiServer, FiLink,
} from "react-icons/fi";
import { SectionHeader } from "./Sections";

type Category = "Backend" | "Database" | "Tools" | "Integrations";

type Tech = {
  name: string;
  category: Category;
  /** simple-icons slug (https://simpleicons.org) */
  slug: string;
  /** hex color (no #) */
  color: string;
};

const TECHS: Tech[] = [
  // Backend
  { name: "C#", category: "Backend", slug: "csharp", color: "9B4F96" },
  { name: ".NET 8", category: "Backend", slug: "dotnet", color: "512BD4" },
  { name: "ASP.NET Core", category: "Backend", slug: "dotnet", color: "512BD4" },
  { name: "Entity Framework Core", category: "Backend", slug: "nuget", color: "004880" },
  { name: "SignalR", category: "Backend", slug: "signalr", color: "76B900" },
  { name: "ASP.NET Identity", category: "Backend", slug: "dotnet", color: "512BD4" },
  { name: "JWT Authentication", category: "Backend", slug: "jsonwebtokens", color: "D63AFF" },

  // Database
  { name: "SQL Server", category: "Database", slug: "microsoftsqlserver", color: "CC2927" },
  { name: "Redis", category: "Database", slug: "redis", color: "DC382D" },

  // Tools
  { name: "Git", category: "Tools", slug: "git", color: "F05032" },
  { name: "GitHub", category: "Tools", slug: "github", color: "181717" },
  { name: "Swagger", category: "Tools", slug: "swagger", color: "85EA2D" },
  { name: "Postman", category: "Tools", slug: "postman", color: "FF6C37" },
  { name: "Visual Studio", category: "Tools", slug: "visualstudio", color: "5C2D91" },

  // Integrations
  { name: "Stripe", category: "Integrations", slug: "stripe", color: "635BFF" },
  { name: "OpenAI", category: "Integrations", slug: "openai", color: "10A37F" },
];

const CATEGORIES: { key: "All" | Category; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "All", label: "All", Icon: FiCpu },
  { key: "Backend", label: "Backend", Icon: FiServer },
  { key: "Database", label: "Database", Icon: FiDatabase },
  { key: "Tools", label: "Tools", Icon: FiTool },
  { key: "Integrations", label: "Integrations", Icon: FiLink },
];

export function Skills() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TECHS.filter((t) => {
      const inCat = filter === "All" || t.category === filter;
      const inQuery = !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      return inCat && inQuery;
    });
  }, [filter, query]);

  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        kicker="Tech Stack"
        title="Technologies I Build With"
        sub="I focus on building scalable, secure, and production-ready backend systems using modern Microsoft technologies and cloud-native development practices."
      />

      {/* Controls */}
      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technologies…"
            className="w-full rounded-full bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] py-2.5 pl-11 pr-10 text-sm ring-1 ring-[var(--hairline)] outline-none transition focus:ring-brand-blue"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"
              aria-label="Clear search"
            >
              <FiX className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => {
            const active = filter === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setFilter(c.key)}
                className={`group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition-all ${
                  active
                    ? "bg-foreground text-background ring-transparent shadow-soft"
                    : "ring-[var(--hairline)] text-foreground/80 hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"
                }`}
              >
                <c.Icon className="h-3.5 w-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((t, i) => (
            <TechCard key={t.name} tech={t} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-muted-foreground">
          No technologies match "{query}". Try a different keyword.
        </p>
      )}
    </section>
  );
}

/* --------------------------- TechCard with 3D tilt --------------------------- */
function TechCard({ tech, index }: { tech: Tech; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 18 });
  const glowX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() { x.set(0); y.set(0); }

  const accent = `#${tech.color}`;
  const logoUrl = `https://cdn.simpleicons.org/${tech.slug}/${tech.color}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index, 18) * 0.025, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      style={{ perspective: 800 }}
      className="group relative"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative aspect-square overflow-hidden rounded-2xl glass-strong p-4 shadow-soft transition-shadow duration-300 group-hover:shadow-luxe"
      >
        {/* Animated gradient border */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `conic-gradient(from 180deg at 50% 50%, ${accent}, transparent 25%, ${accent} 50%, transparent 75%, ${accent})`,
            padding: 1,
            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            animation: "spin 6s linear infinite",
          }}
        />

        {/* Cursor-follow glow */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(220px circle at ${glowX as unknown as string} ${glowY as unknown as string}, ${accent}33, transparent 60%)`,
          }}
        />

        {/* Logo + name */}
        <div className="relative flex h-full flex-col items-center justify-center gap-2.5 text-center" style={{ transform: "translateZ(30px)" }}>
          <div
            className="grid h-14 w-14 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] ring-1 ring-[var(--hairline)] transition-transform duration-300 group-hover:scale-110"
            style={{ boxShadow: `0 8px 24px -12px ${accent}` }}
          >
            <img
              src={logoUrl}
              alt={`${tech.name} logo`}
              loading="lazy"
              decoding="async"
              className="h-8 w-8"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = "none";
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `<span class="text-lg font-bold" style="color:${accent}">${tech.name[0]}</span>`;
                }
              }}
            />
          </div>
          <p className="text-[13px] font-semibold leading-tight tracking-tight">{tech.name}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
