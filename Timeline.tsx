import { motion } from "framer-motion";
import { Cross, Sparkles, Zap, MapPin, Briefcase } from "lucide-react";

type Entry = {
  company: string;
  role: string;
  period: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  description: string;
  bullets?: string[];
  awards?: string[];
  tags?: string[];
};

const entries: Entry[] = [
  {
    company: "Abbott Healthcare Pvt. Ltd.",
    role: "Key Development Manager — General Trade & Modern Trade (AP)",
    period: "May 2016 – Present · 9+ Years",
    Icon: Cross,
    color: "var(--teal)",
    description:
      "Managing Modern Trade operations across AP covering Hypermarkets, Supermarkets, Cash & Carry and Pharmacy chains — universe of ~1,900 stores. Business portfolio of ₹58 Cr. Brands: Pediasure, Ensure, Similac.",
    bullets: [
      "End-to-end account management, distributor coordination, inventory management",
      "Leading 60-person field team: Sales Officers, Supervisors, Merchandisers, Promoters",
      "In-store visibility campaigns, promotional initiatives, product launches",
      "Monitoring market trends & competitor activities",
    ],
    awards: [
      "Dubai Trip 2018",
      "Champions League 2018",
      "2× VALUE Awards 2019",
      "Trade Excellence 2019",
      "Malaysia Trip 2022",
      "Double-Digit Growth 2016–2025",
    ],
    tags: ["#ModernTrade", "#Abbott", "#FMCG", "#TeamLeadership"],
  },
  {
    company: "L'Oréal India Pvt. Ltd.",
    role: "Sales Executive",
    period: "Feb 2015 – Apr 2016",
    Icon: Sparkles,
    color: "#f59ec2",
    description:
      "Multi-channel sales across 5 districts in AP — General Trade, Modern Trade, Super Stockists, Wholesale.",
    awards: ["Thailand Trip", "Best Performer of the Year 2015", "10gm Gold Coin H2"],
    tags: ["#Beauty", "#MultiChannel"],
  },
  {
    company: "PepsiCo India Holdings Pvt. Ltd.",
    role: "Customer / Sales Executive",
    period: "Mar 2010 – Feb 2015 · 5 Years",
    Icon: Zap,
    color: "#60a5fa",
    description:
      "End-to-end sales across Coastal Andhra Pradesh — distributor management, dealer development, retail expansion.",
    awards: [
      "110% Target 2011 → Thailand Trip",
      "Best Performer 2011",
      "Gold Coin 2012",
      "Market Share 15% → 32%",
      "115% AOP Growth 2014",
      "Star of the Year 2014",
    ],
    tags: ["#Beverages", "#Distribution"],
  },
  {
    company: "Hindustan Coca-Cola Beverages Pvt. Ltd.",
    role: "Market Developer",
    period: "Jun 2008 – Feb 2010",
    Icon: MapPin,
    color: "#f87171",
    description: "Market development & sales growth across Vijayawada. Team of 6 salesmen.",
    awards: ["City Hunter — Vijayawada", "5gm Silver Coin Q3"],
    tags: ["#MarketDevelopment"],
  },
  {
    company: "Asit C Mehta Investment Intermediates Ltd.",
    role: "Marketing Executive",
    period: "Aug 2005 – Jul 2006",
    Icon: Briefcase,
    color: "var(--gold)",
    description:
      "Promoted Demat accounts and financial services. Client acquisition and relationship management.",
    tags: ["#Finance"],
  },
];

export function Timeline() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <div className="text-sm uppercase tracking-[0.3em] mb-3" style={{ color: "var(--teal)" }}>
            Experience
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl">
            The <span className="text-gradient-teal">Journey</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Two decades of building brands, teams, and markets across India's biggest FMCG names.
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(180deg, transparent, var(--teal), transparent)" }}
          />

          <div className="space-y-16">
            {entries.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={e.company}
                  initial={{ opacity: 0, x: left ? -80 : 80, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative grid lg:grid-cols-2 gap-8 ${left ? "" : ""}`}
                >
                  <div
                    className="absolute left-6 lg:left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full glow-teal"
                    style={{ backgroundColor: e.color }}
                  />
                  <div className={`pl-16 lg:pl-0 ${left ? "lg:pr-12" : "lg:col-start-2 lg:pl-12"}`}>
                    <div className="glass-strong rounded-3xl p-7 hover:glow-teal transition-all">
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className="h-12 w-12 grid place-items-center rounded-2xl shrink-0"
                          style={{ backgroundColor: `color-mix(in oklab, ${e.color} 20%, transparent)`, color: e.color }}
                        >
                          <e.Icon size={22} />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-xl leading-tight">{e.company}</h3>
                          <div className="text-sm text-foreground/80 mt-1">{e.role}</div>
                          <div className="text-xs mt-1" style={{ color: e.color }}>{e.period}</div>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{e.description}</p>
                      {e.bullets && (
                        <ul className="mt-4 space-y-2">
                          {e.bullets.map((b) => (
                            <li key={b} className="flex gap-2 text-sm text-muted-foreground">
                              <span style={{ color: "var(--teal)" }}>▸</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {e.awards && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {e.awards.map((a) => (
                            <span
                              key={a}
                              className="text-xs px-3 py-1 rounded-full font-medium"
                              style={{
                                color: "var(--gold)",
                                backgroundColor: "color-mix(in oklab, var(--gold) 12%, transparent)",
                                border: "1px solid color-mix(in oklab, var(--gold) 30%, transparent)",
                              }}
                            >
                              🏅 {a}
                            </span>
                          ))}
                        </div>
                      )}
                      {e.tags && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {e.tags.map((t) => (
                            <span key={t} className="text-xs text-muted-foreground">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
