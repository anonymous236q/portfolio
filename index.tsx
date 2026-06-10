import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero3D } from "@/components/site/Hero3D";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { Timeline } from "@/components/site/Timeline";
import { Skills } from "@/components/site/Skills";
import { Awards } from "@/components/site/Awards";
import { Education } from "@/components/site/Education";
import { Personal } from "@/components/site/Personal";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sudhakar Kotari | FMCG Sales Leader | Modern Trade Expert | Andhra Pradesh" },
      {
        name: "description",
        content:
          "Sudhakar Kotari — 18+ years FMCG Sales & Business Development leader at Abbott, L'Oréal, PepsiCo & Coca-Cola. Modern Trade expert leading ₹58 Cr business and 60+ team across 1,900+ stores in Andhra Pradesh.",
      },
      { property: "og:title", content: "Sudhakar Kotari | FMCG Sales Leader" },
      {
        property: "og:description",
        content:
          "18+ years driving revenue & leading teams across Abbott, L'Oréal, PepsiCo & Coca-Cola.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Navbar />
      <Hero3D />
      <Stats />
      <About />
      <Timeline />
      <Skills />
      <Awards />
      <Education />
      <Personal />
      <Contact />
    </main>
  );
}
