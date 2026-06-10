import { motion } from "framer-motion";

const info = [
  "📅 DOB: 3 June 1984",
  "📍 Vijayawada, Andhra Pradesh",
  "👨‍👩‍👧‍👦 Married, 3 Children",
  "🗣️ English · Hindi · Telugu",
];

const passions = [
  { icon: "✈️", title: "Travelling", desc: "Earned multiple international incentive trips" },
  { icon: "💪", title: "Fitness & Wellness", desc: "1st Place All India Invitational Karate Championship (2001) · 2nd Place Bodybuilding" },
  { icon: "🤝", title: "Networking & Family", desc: "Building long-term relationships on and off the field" },
];

export function Personal() {
  return (
    <section className="relative py-28 px-6">
      <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <div className="text-sm uppercase tracking-[0.3em] mb-3" style={{ color: "var(--gold)" }}>
            Beyond Work
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl mb-8">
            The <span className="text-gradient-teal">Person</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            {info.map((i, idx) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-strong px-4 py-2 rounded-full text-sm"
              >
                {i}
              </motion.span>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {passions.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-strong rounded-3xl p-6 flex gap-5 items-start hover:glow-teal transition"
            >
              <div className="text-4xl">{p.icon}</div>
              <div>
                <div className="font-display font-bold text-xl">{p.title}</div>
                <div className="text-muted-foreground text-sm mt-1">{p.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
