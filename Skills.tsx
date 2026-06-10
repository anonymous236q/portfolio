import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { FileText, BarChart3, Mail, Globe, Monitor, Award } from "lucide-react";

const coreSkills = [
  ["Sales Strategy & Market Development", 98],
  ["Key Account Management", 97],
  ["Business Development & Market Expansion", 96],
  ["Distributor Management", 98],
  ["Retail Execution & Merchandising", 95],
] as const;

const radarData = [
  { skill: "Team Leadership", value: 95 },
  { skill: "Strategic Planning", value: 92 },
  { skill: "Customer Relations", value: 96 },
  { skill: "Cross-Functional", value: 90 },
  { skill: "Market Analysis", value: 93 },
];

const tech = [
  { name: "MS Office", Icon: FileText },
  { name: "Power BI", Icon: BarChart3 },
  { name: "Outlook", Icon: Mail },
  { name: "Internet Apps", Icon: Globe },
  { name: "Windows OS", Icon: Monitor },
];

const certs = ["PRIMA Certification", "MAGNA Certification", "MAXIMA Certification"];

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <section id="skills" ref={ref} className="relative py-28 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="text-sm uppercase tracking-[0.3em] mb-3" style={{ color: "var(--teal)" }}>
            Skills & Competencies
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl">
            Built for <span className="text-gradient-teal">Performance</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Core Sales */}
          <div className="glass-strong rounded-3xl p-7">
            <h3 className="font-display font-bold text-xl mb-6">Core Sales</h3>
            <div className="space-y-5">
              {coreSkills.map(([name, pct], i) => (
                <div key={name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground/90">{name}</span>
                    <span style={{ color: "var(--teal)" }}>{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${pct}%` } : {}}
                      transition={{ delay: 0.2 + i * 0.1, duration: 1.2, ease: "easeOut" }}
                      className="h-full rounded-full glow-teal"
                      style={{ background: "linear-gradient(90deg, var(--teal), var(--teal-glow))" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Radar */}
          <div className="glass-strong rounded-3xl p-7">
            <h3 className="font-display font-bold text-xl mb-2">Leadership</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="75%">
                  <PolarGrid stroke="rgba(255,255,255,0.15)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 11 }} />
                  <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                  <Radar
                    dataKey="value"
                    stroke="#00D4C8"
                    fill="#00D4C8"
                    fillOpacity={0.35}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tech */}
          <div className="glass-strong rounded-3xl p-7">
            <h3 className="font-display font-bold text-xl mb-6">Tech Stack</h3>
            <div className="grid grid-cols-2 gap-3">
              {tech.map((t) => (
                <motion.div
                  key={t.name}
                  whileHover={{ rotateX: 6, rotateY: -6, scale: 1.04 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="glass rounded-2xl p-4 flex flex-col items-center gap-2 hover:glow-teal transition"
                >
                  <t.Icon size={28} style={{ color: "var(--teal)" }} />
                  <span className="text-xs text-center text-foreground/80">{t.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {certs.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-strong rounded-3xl p-6 flex items-center gap-4 shimmer-gold"
              style={{ border: "1px solid color-mix(in oklab, var(--gold) 35%, transparent)" }}
            >
              <Award size={32} style={{ color: "var(--gold)" }} />
              <div>
                <div className="font-display font-bold text-lg">{c}</div>
                <div className="text-xs text-muted-foreground">Abbott Certified</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
