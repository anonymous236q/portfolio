import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";
import { TrendingUp, IndianRupee, Users, Store } from "lucide-react";

const stats = [
  { icon: TrendingUp, label: "Years of Experience", end: 18, suffix: "+" },
  { icon: IndianRupee, label: "Business Portfolio Managed", end: 58, prefix: "₹", suffix: " Cr" },
  { icon: Users, label: "Team Members Led", end: 60, suffix: "+" },
  { icon: Store, label: "Stores Universe Managed", end: 1900, suffix: "+" },
];

export function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <section ref={ref} className="relative py-24 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-strong rounded-3xl p-6 md:p-8 hover:glow-teal transition-all hover:-translate-y-1"
              >
                <Icon className="mb-4" style={{ color: "var(--teal)" }} size={28} />
                <div className="font-display font-black text-4xl md:text-5xl text-foreground">
                  {s.prefix}
                  {inView && <CountUp end={s.end} duration={2.2} separator="," />}
                  {s.suffix}
                </div>
                <div className="mt-2 h-0.5 w-12" style={{ backgroundColor: "var(--teal)" }} />
                <div className="mt-3 text-sm text-muted-foreground">{s.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
