import { motion } from "framer-motion";
import { FiCheckCircle, FiMapPin, FiBriefcase, FiBookOpen } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa6";
import abdullah from "@/assets/abdullah.jpeg.asset.json";

const LINKEDIN_URL = "https://www.linkedin.com/in/abdullah-elbana/";

export function LinkedInCard() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        whileHover={{ y: -4 }}
        className="group relative overflow-hidden rounded-3xl glass-strong shadow-luxe"
      >
        {/* banner */}
        <div className="relative h-36 overflow-hidden">
          <div className="absolute inset-0 gradient-pan" style={{ background: "linear-gradient(120deg, var(--brand-cyan), var(--brand-blue), var(--brand-purple), var(--brand-blue))" }} />
          <div className="absolute inset-0 opacity-30 grid-bg" />
        </div>

        <div className="relative px-6 pb-6 sm:px-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] -mt-14 items-end gap-4">
            <div className="flex min-w-0 items-end gap-4">
              <div className="relative shrink-0">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-cyan via-brand-blue to-brand-purple blur-md opacity-70" />
                <img
                  src={abdullah.url}
                  alt="Abdullah Elbanna"
                  className="relative h-28 w-28 rounded-full border-4 border-background object-cover"
                />
                <span className="absolute bottom-1 right-1 grid h-7 w-7 place-items-center rounded-full bg-[#0a66c2] text-white shadow-lg ring-2 ring-background">
                  <FaLinkedin className="h-4 w-4" />
                </span>
              </div>
            </div>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="mb-2 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0a66c2] px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <FaLinkedin /> <span className="hidden sm:inline">View LinkedIn Profile</span><span className="sm:hidden">Profile</span>
            </a>
          </div>

          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-2xl font-semibold tracking-tight">Abdullah Elbanna</h3>
              <span className="inline-flex items-center gap-1 text-sm text-brand-blue">
                <FiCheckCircle className="h-4 w-4" /> Verified
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-500/30 dark:text-emerald-300">
                #OpenToWork
              </span>
            </div>
            <p className="mt-2 text-base font-medium text-foreground/90">.NET Backend Developer</p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              C# · ASP.NET Core · Entity Framework · SQL Server · RESTful APIs · Clean Architecture · DDD · Docker · Git ·
              GitHub Actions · Azure · Microservices · OOP · SOLID · Design Patterns
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><FiMapPin className="h-3.5 w-3.5" /> Egypt</span>
              <span className="inline-flex items-center gap-1.5"><FiBriefcase className="h-3.5 w-3.5" /> Digital Egypt Pioneers Initiative (DEPI)</span>
              <span className="inline-flex items-center gap-1.5"><FiBookOpen className="h-3.5 w-3.5" /> Misr University for Science and Technology</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { v: "43,654+", l: "Followers" },
                { v: "500+", l: "Connections" },
                { v: "60+", l: "Repositories" },
                { v: "25+", l: "Projects" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-3 ring-1 ring-[var(--hairline)]">
                  <p className="text-lg font-semibold text-gradient">{s.v}</p>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
