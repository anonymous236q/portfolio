import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#awards", label: "Awards" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(p * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-transparent">
        <div
          className="h-full bg-teal glow-teal transition-[width] duration-150"
          style={{ width: `${progress}%`, backgroundColor: "var(--teal)" }}
        />
      </div>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          backgroundColor: scrolled ? "rgba(10,14,26,0.55)" : "rgba(10,14,26,0)",
        }}
        transition={{ duration: 0.4 }}
        className={`fixed top-2 left-1/2 -translate-x-1/2 z-50 w-[min(1200px,95%)] rounded-full px-5 py-3 flex items-center justify-between backdrop-blur-xl border ${
          scrolled ? "border-white/10" : "border-transparent"
        }`}
      >
        <a href="#hero" className="flex items-center gap-2">
          <span className="grid place-items-center h-9 w-9 rounded-full glass-strong glow-teal font-display font-black text-teal" style={{ color: "var(--teal)" }}>
            SK
          </span>
          <span className="hidden sm:block text-sm tracking-wider text-muted-foreground uppercase">
            Sudhakar Kotari
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-sm text-foreground/80 hover:text-foreground rounded-full hover:bg-white/5 transition relative group"
            >
              {l.label}
              <span className="absolute left-3 right-3 -bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 origin-left transition-transform" style={{ backgroundColor: "var(--teal)" }} />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-4 py-2 rounded-full text-sm font-medium text-primary-foreground glow-teal hover:scale-[1.03] transition"
          style={{ backgroundColor: "var(--teal)" }}
        >
          Let's Connect
        </a>
        <button className="md:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-3 top-20 z-40 glass-strong rounded-3xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="py-3 px-4 rounded-xl hover:bg-white/5 text-lg"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
