import { ArrowUpRight, Github } from "lucide-react";
import { featured, more, type Project } from "./data";
import { Chip, Reveal, Section, SectionHead, Spotlight } from "./ui";

function Links({ p }: { p: Project }) {
  return (
    <div className="flex gap-4 text-sm">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 font-medium text-ink">
          Visit live
          <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-ink">
          <Github size={16} /> Code
        </a>
      )}
    </div>
  );
}

function Card({ p, big }: { p: Project; big?: boolean }) {
  return (
    <Spotlight className={`group flex h-full flex-col overflow-hidden ${big ? "md:flex-row" : ""}`}>
      <a
        href={p.live ?? p.code}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        className={`block overflow-hidden border-fg/10 bg-fg/5 ${big ? "border-b md:w-3/5 md:border-b-0 md:border-r" : "border-b"}`}
      >
        <img
          src={p.image}
          alt={`Screenshot of ${p.title}`}
          loading="lazy"
          className={`w-full object-cover object-top transition duration-700 group-hover:scale-[1.03] ${big ? "aspect-[16/10] h-full" : "aspect-[16/10]"}`}
        />
      </a>
      <div className={`flex flex-1 flex-col p-6 ${big ? "md:p-8" : ""}`}>
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span>{p.kind}</span>
          <span>{p.year}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-2 text-lg leading-snug text-fg/90">{p.headline}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-muted">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
              {pt}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        <div className="mt-auto pt-6">
          <Links p={p} />
        </div>
      </div>
    </Spotlight>
  );
}

export default function Work() {
  const [first, ...rest] = featured;
  return (
    <Section id="work">
      <SectionHead
        eyebrow="Selected work"
        title={
          <>
            Things I've built and <span className="font-serif font-normal italic text-ink">shipped</span>.
          </>
        }
        sub="Client work, side projects and experiments. All of them are live or open source."
      />

      <Reveal>
        <Card p={first} big />
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">More experiments</h3>
        <ul className="divide-y divide-fg/10 border-y border-fg/10">
          {more.map((p) => (
            <li key={p.title}>
              <a
                href={p.live ?? p.code}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-fg/[0.02] md:grid-cols-[14rem_1fr_auto]"
              >
                <span className="font-medium">
                  {p.title} <span className="ml-1 font-mono text-xs text-muted">{p.year}</span>
                </span>
                <span className="hidden text-muted md:block">{p.headline}</span>
                <ArrowUpRight
                  size={18}
                  className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
