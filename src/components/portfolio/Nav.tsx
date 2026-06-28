import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "./theme";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive("#" + e.target.id); });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`glass-strong flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-500 ${
          scrolled ? "shadow-luxe" : ""
        }`}
      >
        <a href="#home" className="ml-2 mr-2 flex items-center gap-2 px-2 text-sm font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand-cyan via-brand-blue to-brand-purple text-[10px] font-black text-white">
            e
          </span>
          <span className="hidden sm:inline lowercase tracking-tight">elbanna</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active === l.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active === l.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: "color-mix(in oklab, var(--foreground) 10%, transparent)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {l.label}
            </a>
          ))}
        </div>
        <ThemeToggle className="ml-1" />
        <a
          href="#contact"
          className="ml-1 hidden rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-4 py-1.5 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_var(--brand-blue)] transition-transform hover:scale-[1.03] md:inline-flex"
        >
          Hire me
        </a>
        <button
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
          className="ml-1 grid h-9 w-9 place-items-center rounded-full glass md:hidden"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 right-4 top-20 rounded-3xl glass-strong p-4 md:hidden"
        >
          <div className="grid gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  active === l.href ? "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-4 py-3 text-center text-sm font-semibold text-white">
              Hire me
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
