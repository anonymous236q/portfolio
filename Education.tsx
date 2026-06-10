import { motion } from "framer-motion";
import { GraduationCap, Briefcase, BookOpen } from "lucide-react";

const items = [
  {
    title: "MHRM",
    sub: "Master of Human Resource Management",
    school: "Acharya Nagarjuna University",
    period: "Currently Pursuing",
    Icon: GraduationCap,
    color: "var(--teal)",
  },
  {
    title: "MBA",
    sub: "Marketing & Finance",
    school: "Acharya Nagarjuna University",
    period: "2006 – 2008",
    Icon: Briefcase,
    color: "var(--gold)",
  },
  {
    title: "B.Com",
    sub: "Bachelor of Commerce",
    school: "Acharya Nagarjuna University",
    period: "2002 – 2005",
    Icon: BookOpen,
    color: "#f87171",
  },
];

export function Education() {
  return (
    <section id="education" className="relative py-28 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <div className="text-sm uppercase tracking-[0.3em] mb-3" style={{ color: "var(--teal)" }}>
            Education
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl">
            Academic <span className="text-gradient-teal">Foundation</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-strong rounded-3xl p-7 hover:-translate-y-1 hover:glow-teal transition-all"
            >
              <div
                className="h-14 w-14 grid place-items-center rounded-2xl mb-5"
                style={{ backgroundColor: `color-mix(in oklab, ${it.color} 20%, transparent)`, color: it.color }}
              >
                <it.Icon size={28} />
              </div>
              <div className="font-display font-black text-3xl">{it.title}</div>
              <div className="mt-1 text-foreground/90">{it.sub}</div>
              <div className="mt-3 text-sm text-muted-foreground">{it.school}</div>
              <div className="mt-1 text-xs" style={{ color: it.color }}>{it.period}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
