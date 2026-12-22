import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, Download, Github, Linkedin, Moon, PartyPopper, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { nav, profile } from "./data";

type Cmd = { label: string; hint: string; Icon: LucideIcon; run: () => void };

export default function CommandPalette({
  open,
  setOpen,
  toggleTheme,
  copyEmail,
  confetti,
}: {
  open: boolean;
  setOpen: (o: boolean) => void;
  toggleTheme: () => void;
  copyEmail: () => void;
  confetti: () => void;
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = useMemo(
    () => [
      ...nav.map((n) => ({
        label: `Go to ${n.label}`,
        hint: "Jump",
        Icon: ArrowRight,
        run: () => document.getElementById(n.id)?.scrollIntoView(),
      })),
      { label: "Copy email", hint: profile.email, Icon: Copy, run: copyEmail },
      { label: "Download CV", hint: "PDF", Icon: Download, run: () => window.open(profile.resume, "_blank") },
      { label: "Toggle theme", hint: "Light / dark", Icon: Moon, run: toggleTheme },
      { label: "Open GitHub", hint: "@21subham", Icon: Github, run: () => window.open(profile.github, "_blank") },
      { label: "Open LinkedIn", hint: "Say hi", Icon: Linkedin, run: () => window.open(profile.linkedin, "_blank") },
      { label: "Celebrate", hint: "Why not", Icon: PartyPopper, run: confetti },
    ],
    [toggleTheme, copyEmail, confetti]
  );

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 10);
    }
  }, [open]);

  const exec = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    c.run();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-fg/10 bg-surface shadow-2xl"
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(s + 1, list.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(s - 1, 0));
              }
              if (e.key === "Enter") exec(list[sel]);
            }}
          >
            <div className="flex items-center gap-3 border-b border-fg/10 px-4">
              <Search size={18} className="text-muted" />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                className="h-14 flex-1 bg-transparent outline-none placeholder:text-muted focus-visible:outline-none"
              />
              <kbd className="rounded border border-fg/15 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing here. Try "email".</li>}
              {list.map((c, i) => (
                <li key={c.label} role="option" aria-selected={i === sel}>
                  <button
                    onMouseEnter={() => setSel(i)}
                    onClick={() => exec(c)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                      i === sel ? "bg-fg/[0.07]" : ""
                    }`}
                  >
                    <c.Icon size={16} className={i === sel ? "text-ink" : "text-muted"} />
                    <span className="flex-1">{c.label}</span>
                    <span className="truncate font-mono text-xs text-muted">{c.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
