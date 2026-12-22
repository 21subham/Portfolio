import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Command, Copy, Download, Github, Instagram, Linkedin, Moon, Sun } from "lucide-react";
import { nav, profile, services, skillIcons, skills, tools } from "./data";
import { Chip, Reveal, Section, SectionHead, Spotlight } from "./ui";
import Hero from "./Hero";
import Work from "./Work";
import DeployDemo from "./DeployDemo";
import Journey from "./Journey";
import CommandPalette from "./CommandPalette";

function useTheme() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains("light"));
  const toggle = useCallback(() => {
    setLight((l) => {
      document.documentElement.classList.toggle("light", !l);
      localStorage.setItem("theme", l ? "dark" : "light");
      return !l;
    });
  }, []);
  return { light, toggle };
}

const CONFETTI_COLORS = ["#c8f169", "#f472b6", "#60a5fa", "#fbbf24", "#a78bfa"];

function Confetti({ burst }: { burst: number }) {
  // Randomise once per burst so parent re-renders don't restart the fall.
  const pieces = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        left: Math.random() * 100,
        rotate: Math.random() * 720 - 360,
        x: Math.random() * 200 - 100,
        duration: 2 + Math.random() * 1.5,
        delay: Math.random() * 0.3,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-roll per burst
    [burst]
  );
  if (!burst) return null;
  return (
    <div key={burst} className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute top-0 h-3 w-2 rounded-sm"
          style={{ left: `${p.left}%`, background: p.color }}
          initial={{ y: -20, rotate: 0, opacity: 1 }}
          animate={{ y: "105vh", rotate: p.rotate, x: p.x, opacity: [1, 1, 0] }}
          transition={{ duration: p.duration, ease: "easeIn", delay: p.delay }}
        />
      ))}
    </div>
  );
}

function Nav({ light, toggleTheme, openPalette }: { light: boolean; toggleTheme: () => void; openPalette: () => void }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" />
      <header className="fixed inset-x-0 top-4 z-40 px-4">
        <nav className="mx-auto flex max-w-3xl items-center gap-1 rounded-full border border-fg/10 bg-bg/70 p-1.5 pl-4 shadow-lg shadow-black/10 backdrop-blur-xl">
          <a href="#top" className="group relative mr-auto font-mono text-sm font-semibold" aria-label="Back to top">
            SR<span className="text-ink">.</span>
            {!light && (
              <span className="absolute -right-12 -top-1 rotate-12 font-serif text-[11px] italic text-ink opacity-0 transition group-hover:opacity-100">
                after dark
              </span>
            )}
          </a>
          <div className="hidden md:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="rounded-full px-3 py-1.5 text-sm text-muted transition hover:bg-fg/5 hover:text-fg">
                {n.label}
              </a>
            ))}
          </div>
          <button
            onClick={openPalette}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted transition hover:bg-fg/5 hover:text-fg"
            aria-label="Open command menu"
          >
            <Command size={14} />
            <span className="md:hidden">Menu</span>
            <span className="hidden font-mono text-xs md:inline">K</span>
          </button>
          <button onClick={toggleTheme} className="rounded-full p-2 text-muted transition hover:bg-fg/5 hover:text-fg" aria-label="Toggle theme">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={light ? "sun" : "moon"} className="block" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                {light ? <Moon size={16} /> : <Sun size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href="#contact" className="rounded-full bg-fg px-4 py-1.5 text-sm font-medium text-bg transition hover:opacity-90">
            Let's talk
          </a>
        </nav>
      </header>
    </>
  );
}

function Tools() {
  const row = [...tools, ...tools];
  return (
    <div className="border-y border-fg/10 py-8">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">Tools I reach for</p>
      <div className="mask-fade-x group overflow-hidden">
        <ul className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused]">
          {row.map(({ name, Icon }, i) => (
            <li key={i} aria-hidden={i >= tools.length} className="flex items-center gap-2.5 text-muted transition hover:text-fg">
              <Icon size={22} />
              <span className="text-sm">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Services() {
  return (
    <Section>
      <SectionHead
        eyebrow="What I do"
        title={
          <>
            Four hats, <span className="font-serif font-normal italic text-ink">one head</span>.
          </>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06}>
            <Spotlight className="h-full p-7">
              <span className="font-mono text-sm text-ink">{s.n}</span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills">
      <SectionHead eyebrow="Skills" title="The toolbox." sub="What I use to get things built, shipped and kept running." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05}>
            <Spotlight className="h-full p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{g.group}</h3>
              <ul className="mt-5 space-y-3">
                {g.items.map((it) => {
                  const Icon = skillIcons[it];
                  return (
                    <li key={it} className="flex items-center gap-3">
                      <span className="grid h-7 w-7 place-items-center rounded-md border border-fg/10 bg-fg/[0.03] text-muted">
                        {Icon ? <Icon size={14} /> : <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
                      </span>
                      {it}
                    </li>
                  );
                })}
              </ul>
            </Spotlight>
          </Reveal>
        ))}
        <Reveal delay={0.25}>
          <a href="#contact" className="group flex h-full flex-col justify-between rounded-2xl bg-accent p-6 text-black transition hover:brightness-105">
            <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">Need one of these?</p>
            <p className="mt-6 font-serif text-3xl italic leading-tight">
              Let's talk about your project <ArrowUpRight className="inline transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </p>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}

function Contact({ copyEmail }: { copyEmail: () => void }) {
  return (
    <Section id="contact" className="text-center">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink">Say hello</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">
          Let's build something that <span className="font-serif font-normal italic text-ink">stays up</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          Have a project, a role, or just want to say hi? My inbox is open. Based in Kathmandu, Nepal.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            onClick={copyEmail}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-black transition hover:brightness-110"
          >
            <Copy size={18} /> {profile.email}
          </button>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-6 py-3 font-medium transition hover:bg-fg/5">
            <Linkedin size={18} /> LinkedIn
          </a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-6 py-3 font-medium transition hover:bg-fg/5">
            <Download size={18} /> CV
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

function Footer() {
  const links = [
    { href: profile.github, label: "GitHub", Icon: Github },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: profile.instagram, label: "Instagram", Icon: Instagram },
  ];
  return (
    <footer className="border-t border-fg/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · made with React, Tailwind & too much chiya
        </p>
        <div className="flex gap-2">
          {links.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-full p-2 transition hover:bg-fg/5 hover:text-fg">
              <Icon size={18} />
            </a>
          ))}
          <a href="#top" className="inline-flex items-center gap-1 rounded-full p-2 transition hover:text-fg">
            Top <ArrowUpRight size={14} className="-rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { light, toggle } = useTheme();
  const [palette, setPalette] = useState(false);
  const [toast, setToast] = useState("");
  const [burst, setBurst] = useState(0);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(profile.email).then(
      () => setToast("Email copied. Talk soon!"),
      () => setToast(profile.email)
    );
  }, []);
  const confetti = useCallback(() => setBurst((b) => b + 1), []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <div className="backdrop pointer-events-none fixed inset-0 -z-10" aria-hidden />
      <Nav light={light} toggleTheme={toggle} openPalette={() => setPalette(true)} />
      <main id="main">
        <Hero />
        <Tools />
        <Services />
        <Work />
        <DeployDemo />
        <Journey />
        <Skills />
        <Contact copyEmail={copyEmail} />
      </main>
      <Footer />
      <CommandPalette open={palette} setOpen={setPalette} toggleTheme={toggle} copyEmail={copyEmail} confetti={confetti} />
      <Confetti burst={burst} />
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-x-0 bottom-6 z-[70] flex justify-center"
          >
            <span className="rounded-full border border-fg/10 bg-surface px-5 py-2.5 text-sm shadow-xl">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
