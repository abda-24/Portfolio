import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { FiArrowLeft, FiFolder, FiGithub, FiHome } from "react-icons/fi";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/components/portfolio/theme";
import { Toaster } from "sonner";


function TypingLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const start = setTimeout(() => {
      const id = setInterval(() => {
        setI((p) => { if (p >= text.length) { clearInterval(id); return p; } return p + 1; });
      }, 35);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(start);
  }, [text, delay]);
  return <span>{text.slice(0, i)}<span className="caret" /></span>;
}

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 text-foreground">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[500px] w-[500px] rounded-full opacity-40 blur-3xl aurora-blob"
        style={{ background: "radial-gradient(circle, var(--brand-blue), transparent 70%)" }} />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full opacity-40 blur-3xl aurora-blob"
        style={{ background: "radial-gradient(circle, var(--brand-purple), transparent 70%)", animationDelay: "-6s" }} />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <h1
            className="select-none text-[28vw] font-black leading-none tracking-tighter text-gradient-brand gradient-pan sm:text-[180px]"
            style={{ backgroundImage: "linear-gradient(120deg, var(--brand-cyan), var(--brand-blue), var(--brand-purple), var(--brand-cyan))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", backgroundSize: "200% 200%" }}
          >
            404
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="-mt-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 font-mono text-xs"
        >
          <span className="h-2 w-2 rounded-full bg-red-500 pulse-ring" />
          GET /unknown — 404 Not Found
        </motion.div>

        <motion.pre
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-6 max-w-xl rounded-2xl glass-strong p-5 text-left font-mono text-sm leading-relaxed shadow-luxe"
        >
          <span className="text-muted-foreground">$ curl https://elbanna.dev</span>
          {"\n"}
          <span className="text-foreground"><TypingLine text="Oops... Looks like this endpoint doesn't exist." /></span>
        </motion.pre>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.03]">
            <FiHome /> Back home
          </Link>
          <a href="/#projects" className="inline-flex items-center gap-2 rounded-full glass-strong px-5 py-3 text-sm font-semibold transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
            <FiFolder /> View projects
          </a>
          <a href="https://github.com/abda-24" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]">
            <FiGithub /> GitHub
          </a>
        </motion.div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a href="/" className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <FiArrowLeft /> Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const TITLE = "elbanna — Backend .NET Developer";
const DESC = "Abdullah Elbanna · Backend .NET Developer building scalable APIs, clean architectures and modern backend systems with C#, ASP.NET Core, Azure and Docker.";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "author", content: "Abdullah Elbanna" },
      { name: "theme-color", content: "#0a66c2" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Outlet />
        <Toaster position="bottom-right" closeButton richColors theme="system" />
      </ThemeProvider>

    </QueryClientProvider>
  );
}
