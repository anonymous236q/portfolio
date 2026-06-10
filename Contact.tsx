import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden grain">
      {/* floating particles via CSS */}
      <div className="absolute inset-0 -z-10">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: `${2 + (i % 4)}px`,
              height: `${2 + (i % 4)}px`,
              backgroundColor: i % 3 === 0 ? "var(--gold)" : "var(--teal)",
              opacity: 0.3,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto max-w-4xl text-center"
      >
        <div className="text-sm uppercase tracking-[0.3em] mb-4" style={{ color: "var(--teal)" }}>
          Get in Touch
        </div>
        <h2 className="font-display font-black text-5xl md:text-7xl leading-[1.05]">
          Ready to grow your business?
          <br />
          <span className="text-gradient-teal">Let's connect.</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Open to senior leadership conversations, partnership opportunities, and strategic
          collaborations across FMCG, Modern Trade and Healthcare nutrition.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="mailto:sudhakar.kotari@abbott.com"
            className="inline-flex items-center gap-2 glass-strong px-5 py-3 rounded-full hover:glow-teal transition"
          >
            <Mail size={18} style={{ color: "var(--teal)" }} />
            sudhakar.kotari@abbott.com
          </a>
          <a
            href="tel:+919581585959"
            className="inline-flex items-center gap-2 glass-strong px-5 py-3 rounded-full hover:glow-teal transition"
          >
            <Phone size={18} style={{ color: "var(--teal)" }} />
            +91 9581 585 959
          </a>
          <span className="inline-flex items-center gap-2 glass-strong px-5 py-3 rounded-full">
            <MapPin size={18} style={{ color: "var(--gold)" }} />
            Vijayawada, Andhra Pradesh
          </span>
        </div>

        <div className="mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg text-primary-foreground glow-teal hover:glow-teal-strong hover:scale-[1.04] transition"
            style={{ backgroundColor: "var(--teal)" }}
          >
            <Download size={20} />
            Download Full Resume
          </a>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sudhakar Kotari · Crafted with precision.
        </div>
      </motion.div>
    </section>
  );
}
