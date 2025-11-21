"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "../Common/SectionTitle";

type Step = { cmd: string; out?: string[] };

const SCRIPT: Step[] = [
  { cmd: "summetra init acme-saas --template saas", out: ["✔ project created", "→ next: cd acme-saas"] },
  { cmd: "cd acme-saas && summetra dev", out: ["Local: http://localhost:3000", "Ready in 1.8s"] },
  { cmd: "git push origin main", out: ["remote: deploying…", "✔ deployed · https://acme.app"] },
];

// timings
const TYPE_MS = 45;     // per character
const HOLD_MS = 900;    // pause after full command
const LINE_MS = 420;    // delay between output lines
const LOOP_PAUSE = 1000;// pause before clearing and restarting

export default function LaptopTerminal() {
  const [history, setHistory] = useState<string[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [phase, setPhase] = useState<"type" | "hold" | "print" | "next" | "loopPause">("type");
  const [outIdx, setOutIdx] = useState(0);

  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);

  // main loop
  useEffect(() => {
    if (!mounted.current) return;

    const step = SCRIPT[stepIdx % SCRIPT.length];

    if (phase === "type") {
      if (charIdx < step.cmd.length) {
        const t = setTimeout(() => setCharIdx((c) => c + 1), TYPE_MS);
        return () => clearTimeout(t);
      }
      // done typing: push full command to history
      setHistory((h) => [...h, `➜ ${step.cmd}`].slice(-14));
      const t = setTimeout(() => setPhase("print"), HOLD_MS);
      return () => clearTimeout(t);
    }

    if (phase === "print") {
      const outs = step.out ?? [];
      if (outIdx < outs.length) {
        const t = setTimeout(() => {
          setHistory((h) => [...h, `  ${outs[outIdx]}`].slice(-14));
          setOutIdx((i) => i + 1);
        }, LINE_MS);
        return () => clearTimeout(t);
      }
      setPhase("next");
      return;
    }

    if (phase === "next") {
      // advance to next step
      const last = (stepIdx + 1) % SCRIPT.length === 0;
      const t = setTimeout(() => {
        if (last) setPhase("loopPause");
        else setPhase("type");
        setStepIdx((i) => (i + 1) % SCRIPT.length);
        setCharIdx(0);
        setOutIdx(0);
      }, 200);
      return () => clearTimeout(t);
    }

    if (phase === "loopPause") {
      const t = setTimeout(() => {
        setHistory([]);      // clear terminal
        setStepIdx(0);       // start over
        setCharIdx(0);
        setOutIdx(0);
        setPhase("type");
      }, LOOP_PAUSE);
      return () => clearTimeout(t);
    }
  }, [phase, stepIdx, charIdx, outIdx]);

  const currentCmd = SCRIPT[stepIdx % SCRIPT.length].cmd.slice(0, charIdx);
  const showCaret = phase === "type";

  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-24">
      <div className="container">
        <SectionTitle
          title="Idea → Commit → Live"
          paragraph="Watch Summetra spin up, run, and ship — straight from the terminal."
          center
          mb="48px"
        />
      </div>

      <div className="container">
        {/* Laptop */}
        <div className="mx-auto w-full max-w-5xl rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_20px_80px_-30px_rgba(0,0,0,.6)]">
          <div className="relative aspect-[4/5] sm:aspect-[16/10]">
            {/* subtle bevel */}
            <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(80%_120%_at_50%_-20%,rgba(74,108,247,.25),transparent_60%)]" />
            {/* screen */}
            <div className="absolute inset-4 rounded-xl border border-white/8 bg-[#0B1220]/90 backdrop-blur-sm">
              {/* window bar */}
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-300/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                <span className="ml-3 text-xs font-medium tracking-wide text-white/50">
                  terminal — summetra
                </span>
              </div>

              {/* terminal */}
              <div className="h-full overflow-y-hidden overflow-x-auto font-mono text-[11px] leading-6 text-white/90 sm:text-[13px] md:text-[14px]">
                <div className="px-3 pt-3 break-words">
                  {history.map((line, idx) => (
                    <Line key={idx} text={line} />
                  ))}
                  {phase === "type" && (
                    <Line text={`➜ ${currentCmd}`} caret={showCaret} />
                  )}
                </div>
              </div>
            </div>

            {/* base + trackpad */}
            <div className="absolute -bottom-4 left-[6%] right-[6%] h-3 rounded-full bg-white/8" />
            <div className="absolute -bottom-7 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-primary/80" />
          </div>
        </div>
      </div>

      {/* soft glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 left-10 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <style jsx>{`
        .caret {
          display: inline-block;
          width: 0.6ch;
          height: 1.1em;
          margin-left: 0.2ch;
          background: #7aa2ff;
          border-radius: 2px;
          vertical-align: -0.1em;
          animation: caret 1s steps(2, start) infinite;
        }
        @keyframes caret {
          0%, 50% { opacity: 1; }
          50.01%, 100% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .caret { animation: none; }
        }
      `}</style>
    </section>
  );
}

function Line({ text, caret = false }: { text: string; caret?: boolean }) {
  const isPrompt = text.trim().startsWith("➜");
  return (
    <div className="mb-0.5">
      <span className={isPrompt ? "text-white/90 break-words" : "text-white/65 break-words"}>
        {text}
      </span>      {caret && <span className="caret" />}
    </div>
  );
}
