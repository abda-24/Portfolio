import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/portfolio/Background";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { LinkedInCard } from "@/components/portfolio/LinkedInCard";
import { About, Stack, Projects, GitHub, Resume, Contact, Footer } from "@/components/portfolio/Sections";
import { Skills } from "@/components/portfolio/Skills";
import { Achievements, CareerTimeline, Certifications, Journey } from "@/components/portfolio/Extras";


const TITLE = "elbanna — Backend .NET Developer";
const DESC = "Abdullah Elbanna · Backend .NET Developer crafting scalable APIs, clean architectures and modern backend systems with C#, ASP.NET Core, Azure and Docker.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "author", content: "Abdullah Elbanna" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [
      { rel: "canonical", href: "/" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="relative">
      <Background />
      <CursorGlow />
      <Nav />
      <Hero />
      <Achievements />
      <LinkedInCard />
      <About />
      <CareerTimeline />
      <Skills />
      <Stack />
      <Projects />
      <Certifications />
      <Journey />
      <GitHub />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}
