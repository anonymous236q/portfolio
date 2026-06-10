import { motion } from "framer-motion";

const awards = [
  { icon: "🏆", title: "Dubai International Trip", year: "2018", company: "Abbott", desc: "Full-year performance excellence" },
  { icon: "🥇", title: "Champions League Award", year: "2018", company: "Abbott", desc: "Outstanding business results" },
  { icon: "⭐", title: "2× VALUE Awards", year: "2019", company: "Abbott", desc: "Exceptional contribution & impact" },
  { icon: "🎖️", title: "Trade Excellence Award", year: "2019", company: "Abbott", desc: "Superior execution & account management" },
  { icon: "🏅", title: "Best Area Trophy Q3", year: "2016", company: "Abbott", desc: "Strong regional performance" },
  { icon: "✈️", title: "Malaysia Trip", year: "2022", company: "Abbott", desc: "Performance recognition" },
  { icon: "✈️", title: "Thailand Trip", year: "2011", company: "L'Oréal / PepsiCo", desc: "Full-year target achievement" },
  { icon: "🥇", title: "Best Performer", year: "2015", company: "L'Oréal", desc: "Exceptional contributions" },
  { icon: "🥇", title: "Best Performer", year: "2011", company: "PepsiCo", desc: "Consistent sales delivery" },
  { icon: "🌟", title: "Star of the Year", year: "2014", company: "PepsiCo", desc: "Business excellence" },
  { icon: "📈", title: "Double-Digit Growth", year: "2016–2025", company: "Abbott", desc: "Consistent 9-year streak" },
  { icon: "🎯", title: "Market Share 15% → 32%", year: "PepsiCo era", company: "PepsiCo", desc: "Focused market expansion" },
];

export function Awards() {
  return (
    <section id="awards" className="relative py-28 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="text-sm uppercase tracking-[0.3em] mb-3" style={{ color: "var(--gold)" }}>
            Awards & Achievements
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl text-gradient-teal">
            Hall of Fame
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {awards.map((a, i) => (
            <motion.div
              key={a.title + a.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
              className="group h-56 [perspective:1200px]"
            >
              <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div
                  className="absolute inset-0 [backface-visibility:hidden] glass-strong rounded-3xl p-5 flex flex-col items-center justify-center text-center shimmer-gold"
                  style={{ border: "1px solid color-mix(in oklab, var(--gold) 35%, transparent)" }}
                >
                  <div className="text-5xl mb-3">{a.icon}</div>
                  <div className="font-display font-bold text-base leading-tight" style={{ color: "var(--gold)" }}>
                    {a.title}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{a.year}</div>
                </div>
                {/* Back */}
                <div
                  className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl p-5 flex flex-col items-center justify-center text-center glow-gold"
                  style={{
                    background: "linear-gradient(135deg, color-mix(in oklab, var(--gold) 18%, var(--background)), var(--background))",
                    border: "1px solid color-mix(in oklab, var(--gold) 50%, transparent)",
                  }}
                >
                  <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>
                    {a.company}
                  </div>
                  <div className="font-display font-bold text-base mb-2">{a.title}</div>
                  <div className="text-sm text-foreground/80 leading-snug">{a.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
