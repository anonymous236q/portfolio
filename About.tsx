import { motion } from "framer-motion";
import portraitAsset from "@/assets/sudhakar-kotari.png.asset.json";

const chips = [
  { text: "🏆 18+ Years FMCG", x: "-top-4 -left-6", delay: 0 },
  { text: "📍 Andhra Pradesh", x: "top-1/4 -right-10", delay: 0.5 },
  { text: "🎓 MBA Marketing & Finance", x: "bottom-1/4 -left-12", delay: 1 },
  { text: "💼 Abbott Healthcare", x: "-bottom-4 -right-4", delay: 1.5 },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            className="relative rounded-[2rem] overflow-hidden glow-teal shimmer-gold"
            style={{
              transform: "perspective(1200px) rotateY(-8deg) rotateX(4deg)",
              border: "1px solid color-mix(in oklab, var(--teal) 40%, transparent)",
            }}
          >
            <img
              src={portraitAsset.url}
              alt="Sudhakar Kotari, FMCG Sales Leader"
              width={640}
              height={820}
              className="w-full h-auto"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(10,14,26,0.6))" }} />
          </div>
          {chips.map((c) => (
            <motion.div
              key={c.text}
              className={`absolute ${c.x} glass-strong rounded-full px-4 py-2 text-sm font-medium animate-float hidden md:block`}
              style={{ animationDelay: `${c.delay}s` }}
            >
              {c.text}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--teal)" }}>
            About
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl">
            Who Am <span className="text-gradient-teal">I?</span>
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              A results-driven Sales & Business Development professional who has spent{" "}
              <span className="text-foreground font-medium">18+ years</span> mastering the art of
              market expansion, distributor networks, and team leadership across Andhra Pradesh's
              most competitive FMCG channels.
            </p>
            <p>
              Currently leading <span className="text-foreground font-medium">Modern Trade operations at Abbott Healthcare</span>, managing{" "}
              <span style={{ color: "var(--gold)" }}>₹58 Cr</span> in business and a team of{" "}
              <span style={{ color: "var(--gold)" }}>60+</span> across{" "}
              <span style={{ color: "var(--gold)" }}>1,900+ stores</span> — selling India's most
              trusted nutrition brands: Pediasure, Ensure, and Similac.
            </p>
            <p>
              My career spans four industry giants —{" "}
              <span className="text-foreground font-medium">Abbott, L'Oréal, PepsiCo, and Coca-Cola</span> —
              earning national awards, international incentive trips, and consistent double-digit
              growth every single year from 2016 to 2025.
            </p>
          </div>
          <a
            href="#experience"
            className="inline-flex items-center px-6 py-3 rounded-full font-semibold text-primary-foreground glow-teal hover:scale-[1.03] transition"
            style={{ backgroundColor: "var(--teal)" }}
          >
            See Full Experience →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
