import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function Sphere() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.15;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, pointer.y * 0.3, 0.05);
  });
  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[1.6, 4]} />
        <meshStandardMaterial color="#00D4C8" wireframe transparent opacity={0.55} emissive="#00D4C8" emissiveIntensity={0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshStandardMaterial color="#0A0E1A" transparent opacity={0.65} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 2.2, Math.sin(a * 1.3) * 0.6, Math.sin(a) * 2.2]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#FFB347" emissive="#FFB347" emissiveIntensity={2} />
          </mesh>
        );
      })}
    </group>
  );
}

function Stars() {
  const ref = useRef<THREE.Points>(null);
  const positions = new Float32Array(1500 * 3);
  for (let i = 0; i < 1500; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.02;
  });
  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#9ad8ff" size={0.018} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

const phrases = ["Key Development Manager", "Modern Trade Expert", "Team Builder"];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const current = phrases[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % phrases.length);
          }
        }
      },
      del ? 40 : 70,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);
  return (
    <div className="font-display font-semibold text-xl md:text-2xl h-8" style={{ color: "var(--teal)" }}>
      {text}
      <span className="cursor-blink ml-0.5">|</span>
    </div>
  );
}

function SplitText({ text, delay = 0, gradient = false }: { text: string; delay?: number; gradient?: boolean }) {
  return (
    <span className={`inline-block ${gradient ? "text-gradient-teal" : ""}`}>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero3D() {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden grain pt-28 pb-12">
      <div className="absolute inset-0 -z-10 opacity-70">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <Stars />
          </Suspense>
        </Canvas>
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center min-h-[80vh]">
        <div className="space-y-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-muted-foreground"
          >
            <span style={{ color: "var(--teal)" }}>✦</span>
            FMCG Sales Leader · Andhra Pradesh
          </motion.div>
          <h1 className="font-display font-black leading-[0.9] text-6xl md:text-8xl">
            <SplitText text="Sudhakar" />
            <br />
            <SplitText text="Kotari" delay={0.4} gradient />
          </h1>
          <Typewriter />
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            18+ years of driving revenue, leading teams, and dominating markets across{" "}
            <span className="text-foreground font-medium">Abbott, L'Oréal, PepsiCo & Coca-Cola.</span>
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#experience"
              className="px-6 py-3.5 rounded-full font-semibold text-primary-foreground glow-teal hover:glow-teal-strong hover:scale-[1.03] transition"
              style={{ backgroundColor: "var(--teal)" }}
            >
              View My Journey →
            </a>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-full font-semibold glass-strong hover:bg-white/10 transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="relative h-[420px] md:h-[560px]">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.5} />
              <pointLight position={[5, 5, 5]} color="#00D4C8" intensity={3} />
              <pointLight position={[-5, -3, 2]} color="#FFB347" intensity={2} />
              <Sphere />
            </Suspense>
          </Canvas>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(circle at center, transparent 55%, var(--background) 92%)" }}
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 100" className="w-full" preserveAspectRatio="none">
          <path d="M0,50 C360,100 720,0 1440,50 L1440,100 L0,100 Z" fill="var(--background)" opacity="0.9" />
        </svg>
      </div>
    </section>
  );
}
