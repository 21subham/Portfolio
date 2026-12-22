import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bug, Check, Rocket, RotateCcw, X } from "lucide-react";
import { Section, SectionHead, Spotlight } from "./ui";

type Tone = "cmd" | "out" | "ok" | "err";
type Status = "idle" | "running" | "live" | "rolledback";

const STAGES = ["Push", "Build", "Ship", "Droplet", "Health", "Live"];

// Script for one deploy. `bad` makes the health check fail and roll back.
function script(v: number, bad: boolean): { stage: number; tone: Tone; text: string }[] {
  const tag = `app:v1.${v}`;
  const lines: { stage: number; tone: Tone; text: string }[] = [
    { stage: 0, tone: "cmd", text: `$ git push origin main` },
    { stage: 0, tone: "out", text: bad ? `  a91f3e2  fix: "tiny" config change (trust me)` : `  3f9c2a1  feat: dark mode for the dashboard` },
    { stage: 1, tone: "cmd", text: `$ docker build -t ${tag} .` },
    { stage: 1, tone: "out", text: `  [+] Building 12.4s (9/9) FINISHED` },
    { stage: 2, tone: "cmd", text: `$ docker push registry/${tag}` },
    { stage: 2, tone: "out", text: `  ${tag}: digest sha256:${bad ? "e0d1" : "7c4b"}…  pushed` },
    { stage: 3, tone: "cmd", text: `$ ssh droplet 'docker compose pull && docker compose up -d'` },
    { stage: 3, tone: "out", text: `  ✔ Container app  Started` },
    { stage: 4, tone: "cmd", text: `$ curl -fsS https://app.local/health` },
  ];
  if (bad) {
    lines.push(
      { stage: 4, tone: "err", text: `  curl: (22) The requested URL returned error: 502` },
      { stage: 4, tone: "err", text: `  ✗ health check failed. Rolling back to app:v1.${v - 1}` },
      { stage: 4, tone: "cmd", text: `$ docker compose up -d --no-deps app:v1.${v - 1}` },
      { stage: 4, tone: "ok", text: `  ↺ Rolled back. Users never noticed.` }
    );
  } else {
    lines.push(
      { stage: 4, tone: "out", text: `  200 OK  {"status":"up"}` },
      { stage: 5, tone: "ok", text: `  ✓ ${tag} is live. Zero downtime.` }
    );
  }
  return lines;
}

const toneClass: Record<Tone, string> = {
  cmd: "text-fg",
  out: "text-muted",
  ok: "text-ink",
  err: "text-red-400",
};

export default function DeployDemo() {
  const [version, setVersion] = useState(3);
  const [status, setStatus] = useState<Status>("idle");
  const [stage, setStage] = useState(-1);
  const [failed, setFailed] = useState(false);
  const [lines, setLines] = useState<{ tone: Tone; text: string }[]>([
    { tone: "out", text: "# Pick a button. One of them goes badly." },
  ]);
  const timers = useRef<number[]>([]);
  const term = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    term.current?.scrollTo({ top: term.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const run = (bad: boolean) => {
    timers.current.forEach(clearTimeout);
    const next = version + 1;
    const steps = script(next, bad);
    setStatus("running");
    setFailed(false);
    setLines([]);
    setStage(0);
    steps.forEach((l, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setStage(l.stage);
          setLines((prev) => [...prev, l]);
          if (l.tone === "err") setFailed(true);
          if (i === steps.length - 1) {
            setStatus(bad ? "rolledback" : "live");
            if (!bad) setVersion(next);
          }
        }, 450 * (i + 1))
      );
    });
  };

  const running = status === "running";

  return (
    <Section id="playground">
      <SectionHead
        eyebrow="Try it · interactive"
        title={
          <>
            Ship a container, <span className="font-serif font-normal italic text-ink">safely</span>.
          </>
        }
        sub="A toy version of what I do day to day: build an image, ship it to a droplet, check it's healthy, and roll back when it isn't."
      />

      <Spotlight className="overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fg/10 p-5">
          <div className="flex items-center gap-3 font-mono text-sm">
            <span className={`h-2.5 w-2.5 rounded-full ${status === "rolledback" ? "bg-amber-400" : "bg-accent"}`} />
            <span className="text-muted">production ·</span>
            <span>app:v1.{version}</span>
            {status === "rolledback" && <span className="text-amber-500">(rolled back)</span>}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => run(false)}
              disabled={running}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-black transition hover:brightness-110 disabled:opacity-40"
            >
              <Rocket size={16} /> Deploy
            </button>
            <button
              onClick={() => run(true)}
              disabled={running}
              className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-4 py-2 text-sm font-medium transition hover:bg-fg/5 disabled:opacity-40"
            >
              <Bug size={16} /> Deploy with a bug
            </button>
          </div>
        </div>

        {/* Pipeline */}
        <ol className="grid grid-cols-6 gap-2 p-5 md:gap-4 md:p-8">
          {STAGES.map((name, i) => {
            const isFail = failed && i === 4;
            const done = stage > i || status === "live";
            const active = running && stage === i;
            return (
              <li key={name} className="relative flex flex-col items-center gap-2">
                {i > 0 && (
                  <div className="absolute right-1/2 top-5 -z-10 h-px w-full bg-fg/10">
                    <motion.div
                      className="h-full bg-accent"
                      initial={false}
                      animate={{ width: stage >= i ? "100%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                )}
                <motion.div
                  animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ repeat: active ? Infinity : 0, duration: 0.9 }}
                  className={`grid h-10 w-10 place-items-center rounded-full border font-mono text-xs transition-colors ${
                    isFail
                      ? "border-red-400 bg-red-400/15 text-red-400"
                      : done
                        ? "border-accent bg-accent text-black"
                        : active
                          ? "border-accent text-ink"
                          : "border-fg/15 bg-bg text-muted"
                  }`}
                >
                  {isFail ? <X size={16} /> : done ? <Check size={16} /> : i + 1}
                </motion.div>
                <span className="text-center text-[11px] text-muted md:text-xs">{name}</span>
              </li>
            );
          })}
        </ol>

        {/* Terminal */}
        <div className="force-dark border-t border-fg/10 bg-[#0c0c0e] text-fg">
          <div className="flex items-center gap-1.5 px-4 pt-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            <span className="ml-3 font-mono text-[11px] text-muted">deploy.sh</span>
            {status !== "idle" && !running && (
              <button
                onClick={() => {
                  setStatus("idle");
                  setStage(-1);
                  setFailed(false);
                  setLines([{ tone: "out", text: "# cleared" }]);
                }}
                className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-fg"
              >
                <RotateCcw size={12} /> reset
              </button>
            )}
          </div>
          <div ref={term} className="h-56 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed" aria-live="polite">
            {lines.map((l, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={toneClass[l.tone]}>
                {l.text}
              </motion.div>
            ))}
            {running && <span className="inline-block h-4 w-2 animate-pulse bg-fg/70 align-middle" />}
          </div>
        </div>
      </Spotlight>
    </Section>
  );
}
