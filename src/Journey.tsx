import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { journey } from "./data";
import { Chip, Reveal, Rich, Section, SectionHead } from "./ui";

export default function Journey() {
  const [active, setActive] = useState(0);
  const j = journey[active];

  return (
    <Section id="journey">
      <SectionHead
        eyebrow="Journey"
        title={
          <>
            From front-end to the <span className="font-serif font-normal italic text-ink">server room</span>.
          </>
        }
        sub="Pick a chapter to see what I did there."
      />

      <Reveal className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div role="tablist" aria-label="Career chapters" className="relative space-y-1">
          {journey.map((c, i) => (
            <button
              key={c.org}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`relative isolate grid w-full grid-cols-[3.5rem_1fr] gap-3 rounded-xl px-4 py-4 text-left transition-colors ${
                i === active ? "" : "hover:bg-fg/[0.03]"
              }`}
            >
              {i === active && (
                <motion.span
                  layoutId="journey-pill"
                  className="absolute inset-0 -z-10 rounded-xl border border-fg/10 bg-surface"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className={`font-mono text-sm ${i === active ? "text-ink" : "text-muted"}`}>{c.year}</span>
              <span>
                <span className="block font-medium">{c.title}</span>
                <span className="block text-sm text-muted">{c.org}</span>
              </span>
            </button>
          ))}
        </div>

        <div role="tabpanel" className="relative min-h-[22rem] rounded-2xl border border-fg/10 bg-surface/60 p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <p className="font-mono text-xs text-muted">
                {j.when} · {j.where}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                {j.title} <span className="text-muted">@ {j.org}</span>
              </h3>
              <p className="mt-2 font-serif text-xl italic text-ink">{j.summary}</p>
              <ul className="mt-6 space-y-3 text-muted">
                {j.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-ink" />
                    <span>
                      <Rich text={p} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {j.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
