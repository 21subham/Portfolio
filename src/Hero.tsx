import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import me from "./assets/Images/Me.jpg";
import { profile, stats } from "./data";

const greetings = ["Namaste", "Hello", "Hola", "Bonjour", "Ciao"];

const stickers = [
  { text: "☕ runs on chiya", className: "left-1 md:-left-6 top-10 -rotate-6" },
  { text: "🐳 docker compose up", className: "right-1 md:-right-8 top-1/2 rotate-3" },
  { text: "📍 Kathmandu", className: "right-6 bottom-24 -rotate-3" },
];

function Greeting() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % greetings.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={greetings[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-ink"
        >
          {greetings[i]},
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Portrait() {
  const box = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });

  return (
    <div
      ref={box}
      className="relative mx-auto w-full max-w-sm [perspective:1000px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative overflow-hidden rounded-3xl border border-fg/10 bg-surface p-3 shadow-2xl shadow-black/30"
      >
        <img src={me} alt="Subham Rajbhandari smiling, outdoors in Kathmandu" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        <div className="flex items-center justify-between px-2 pb-1 pt-3 font-mono text-xs text-muted">
          <span>subham.jpg</span>
          <span className="flex items-center gap-1">
            <MapPin size={12} /> 27.7° N, 85.3° E
          </span>
        </div>
      </motion.div>
      {stickers.map((s) => (
        <motion.div
          key={s.text}
          drag
          dragConstraints={box}
          dragElastic={0.2}
          whileHover={{ scale: 1.05 }}
          whileDrag={{ scale: 1.1, cursor: "grabbing" }}
          className={`absolute z-10 cursor-grab select-none whitespace-nowrap rounded-full border border-fg/10 bg-bg/90 px-3 py-1.5 text-sm shadow-lg backdrop-blur ${s.className}`}
        >
          {s.text}
        </motion.div>
      ))}
      <p className="mt-4 text-center font-mono text-[11px] text-muted">psst, the stickers move</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-36 md:pt-44">
      <div className="grid items-center gap-16 md:grid-cols-[1.3fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <a
            href="#journey"
            className="inline-flex items-center gap-2 rounded-full border border-fg/10 bg-surface/60 px-3 py-1.5 text-sm text-muted transition hover:border-fg/25 hover:text-fg"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Now · {profile.now}
          </a>

          <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <Greeting />
            <br />
            I'm Subham.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            I build web apps <span className="text-fg">and</span> keep the servers they run on alive. A{" "}
            <span className="text-fg">{profile.role.toLowerCase()}</span> in {profile.location}, working across
            React, Docker, cloud and the occasional network cable.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-black transition hover:brightness-110"
            >
              See my work
              <ArrowDownRight size={18} className="transition group-hover:rotate-[-45deg]" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-6 py-3 font-medium transition hover:bg-fg/5"
            >
              <Download size={18} /> Download CV
            </a>
            <span className="hidden font-mono text-xs text-muted sm:inline">
              or press <kbd className="rounded border border-fg/20 px-1.5 py-0.5">⌘K</kbd>
            </span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <Portrait />
        </motion.div>
      </div>

      <dl className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/10 bg-fg/10 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            className="flex flex-col-reverse bg-bg p-6"
          >
            <dt className="mt-1 text-sm text-muted">{s.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight md:text-4xl">{s.value}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
