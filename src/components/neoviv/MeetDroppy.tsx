import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { NEOVIV_URL } from "@/lib/data";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";

type Scene = "hello" | "drip" | "peptide" | "provider" | "cta";
const SCRIPT: { scene: Scene; text: string; ms: number }[] = [
  { scene: "hello", text: "Hey, I'm Droppy! Let's talk drips and peptides.", ms: 4500 },
  { scene: "drip", text: "An IV drip sends fluids, vitamins and minerals straight into your bloodstream, so your body can use them fast. People use them for hydration, energy and recovery.", ms: 13000 },
  { scene: "peptide", text: "Peptides are short chains of amino acids, the building blocks of protein. Your body uses them as messengers for things like healing, skin and metabolism.", ms: 12500 },
  { scene: "provider", text: "Everyone is different, so always talk to a licensed provider first.", ms: 6000 },
  { scene: "cta", text: "Want to try a drip or peptide plan? Tap below to explore with Neoviv.", ms: 6500 },
];
const TOTAL = SCRIPT.reduce((s, x) => s + x.ms, 0);

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const en = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  const pref = ["Samantha", "Google US English", "Ava", "Allison", "Karen", "Jenny", "Aria"];
  return en.find((v) => pref.some((p) => v.name.includes(p))) ?? en[0];
}

export function MeetDroppy({ compact = false }: { compact?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [talking, setTalking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);
  const run = useRef(0);
  const mutedRef = useRef(false);
  mutedRef.current = muted;

  const stopAll = useCallback(() => {
    run.current++;
    window.speechSynthesis?.cancel();
    setTalking(false);
  }, []);

  useEffect(() => () => stopAll(), [stopAll]);

  // Progress clock
  useEffect(() => {
    if (!playing) return;
    const offset = SCRIPT.slice(0, idx).reduce((s, x) => s + x.ms, 0);
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      setElapsed(Math.min(offset + Math.min(performance.now() - t0, (SCRIPT[idx]?.ms ?? 0)), TOTAL));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, idx]);

  const playFrom = useCallback((start: number) => {
    const id = ++run.current;
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    const step = (i: number) => {
      if (id !== run.current) return;
      if (i >= SCRIPT.length) {
        setPlaying(false); setTalking(false); setDone(true); setElapsed(TOTAL);
        return;
      }
      setIdx(i);
      const seg = SCRIPT[i]!;
      const t0 = Date.now();
      let spoken = false, timed = false;
      const next = () => { if (spoken && timed) step(i + 1); };
      // Minimum scene length keeps visuals in sync even without speech.
      window.setTimeout(() => { timed = true; next(); }, mutedRef.current || !synth ? seg.ms : Math.min(seg.ms, 2500));
      if (synth && !mutedRef.current) {
        const u = new SpeechSynthesisUtterance(seg.text);
        const v = pickVoice();
        if (v) u.voice = v;
        u.rate = 1.05; u.pitch = 1.25;
        u.onstart = () => setTalking(true);
        const finish = () => {
          if (id !== run.current) return;
          setTalking(false);
          window.setTimeout(() => { spoken = true; next(); }, Math.max(300, 0));
        };
        u.onend = finish; u.onerror = finish;
        // Safety net if a browser never fires onend
        window.setTimeout(() => { if (!spoken && id === run.current) { spoken = true; setTalking(false); next(); } }, seg.ms + 8000);
        synth.speak(u);
        void t0;
      } else {
        setTalking(true);
        window.setTimeout(() => { if (id === run.current) setTalking(false); }, seg.ms - 400);
        spoken = true;
      }
    };
    step(start);
  }, []);

  const onPlay = () => {
    if (playing) { stopAll(); setPlaying(false); return; }
    const start = done ? 0 : idx;
    setDone(false); setStarted(true); setPlaying(true);
    window.speechSynthesis?.cancel();
    playFrom(start);
  };

  const toggleMute = () => {
    const m = !muted;
    setMuted(m);
    mutedRef.current = m;
    if (playing) { stopAll(); setPlaying(true); playFrom(idx); }
  };

  const seg = SCRIPT[idx] ?? SCRIPT[0]!;
  const pct = (elapsed / TOTAL) * 100;

  return (
    <section aria-labelledby={compact ? undefined : "meet-droppy"} aria-label={compact ? "Meet Droppy video" : undefined} className="space-y-4">
      <style>{DROPPY_CSS}</style>
      {!compact && (
        <div className="space-y-1.5 text-center md:text-left">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-300">45 second explainer</p>
          <h2 id="meet-droppy" className="font-display text-4xl font-medium leading-none tracking-[-0.02em] text-ink">Meet Droppy</h2>
          <p className="text-sm text-ink-soft">Your tiny guide to drips and peptides. Tap play, sound on.</p>
        </div>
      )}

      <div className={`glass-card relative overflow-hidden rounded-[28px] p-2 shadow-float ${compact ? "" : "md:p-2.5"}`}>
        <div className={`relative overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_30%_20%,#123a3f_0%,#0b1a24_55%,#070d12_100%)] ${compact ? "aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/9]"}`}>
          <Stage scene={seg.scene} talking={talking} playing={playing} />


          {!playing && (
            <button
              type="button"
              onClick={onPlay}
              aria-label={done ? "Replay Meet Droppy" : "Play Meet Droppy"}
              className="pressable absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/10"
            >
              <span className="flex size-16 items-center justify-center rounded-full border border-white/25 bg-teal-500/85 text-white shadow-[0_0_40px_rgba(45,212,191,0.45)] backdrop-blur-md">
                {done ? <RotateCcw className="size-7" /> : <Play className="ml-1 size-7" fill="currentColor" />}
              </span>
            </button>
          )}
        </div>

        <p aria-live="polite" className="mx-1 mt-2 flex min-h-[4.5rem] items-center justify-center rounded-2xl bg-black/40 px-3 py-2 text-center text-[13px] leading-snug text-white sm:min-h-[3.25rem] sm:text-sm">
          {started ? seg.text : "Tap play to hear Droppy. Captions show here."}
        </p>

        <div className="flex items-center gap-3 px-2 pb-1 pt-2.5">
          <button type="button" onClick={onPlay} aria-label={playing ? "Pause" : "Play"} className="pressable flex size-8 shrink-0 items-center justify-center rounded-full text-ink hover:bg-white/5">
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Video progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
            <div className="h-full rounded-full bg-teal-400" style={{ width: `${pct}%` }} />
          </div>
          <span className="shrink-0 text-[11px] tabular-nums text-ink-faint">0:{String(Math.round(elapsed / 1000)).padStart(2, "0")} / 0:{Math.round(TOTAL / 1000)}</span>
          <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} className="pressable flex size-8 shrink-0 items-center justify-center rounded-full text-ink hover:bg-white/5">
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <a href={NEOVIV_URL} target="_blank" rel="noopener noreferrer" className="pressable inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-raised/70 px-4 py-2 text-xs font-semibold text-teal-300 hover:border-teal-400/50 hover:bg-teal-tint">
          Explore with Neoviv <ArrowUpRight className="size-3.5" />
        </a>
      </div>
      <div className="flex justify-center"><DisclaimerLine /></div>
    </section>
  );
}

function Stage({ scene, talking, playing }: { scene: Scene; talking: boolean; playing: boolean }) {
  const side = scene === "drip" || scene === "peptide";
  return (
    <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <linearGradient id="dropBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5eead4" /><stop offset="1" stopColor="#0d9488" />
        </linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#2dd4bf" stopOpacity=".35" /><stop offset="1" stopColor="#2dd4bf" stopOpacity="0" /></radialGradient>
      </defs>
      {/* sparkles */}
      {[[30, 30], [290, 40], [260, 140], [50, 130], [160, 20]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#99f6e4" className="dp-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}

      <g key={scene} className="dp-fade">
        {scene === "drip" && <IvBag />}
        {scene === "peptide" && <Molecules />}
        {scene === "provider" && (
          <g transform="translate(225 62)">
            <path d="M25 0 L50 10 V30 C50 48 38 58 25 64 C12 58 0 48 0 30 V10 Z" fill="#0f2a33" stroke="#5eead4" strokeWidth="2" />
            <path d="M14 32 L22 40 L37 24" fill="none" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="dp-draw" />
          </g>
        )}
        {scene === "cta" && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={60 + i * 42} cy={30 + (i % 2) * 12} r="3" fill={i % 2 ? "#fcd34d" : "#5eead4"} className="dp-confetti" style={{ animationDelay: `${i * 0.25}s` }} />
            ))}
          </g>
        )}
      </g>

      <g style={{ transform: `translateX(${side ? -70 : 0}px)`, transition: "transform .8s cubic-bezier(.2,.8,.2,1)" }}>
        <Droppy talking={talking} playing={playing} waving={scene === "hello" || scene === "cta"} />
      </g>
    </svg>
  );
}

function Droppy({ talking, playing, waving }: { talking: boolean; playing: boolean; waving: boolean }) {
  return (
    <g transform="translate(160 92)">
      <ellipse cx="0" cy="58" rx="26" ry="4" fill="#000" opacity=".35" className={playing ? "dp-shadow" : ""} />
      <circle cx="0" cy="10" r="60" fill="url(#glow)" />
      <g className={playing ? "dp-bounce" : "dp-idle"}>
        {/* arms */}
        <g className={waving && playing ? "dp-wave" : "dp-arm"} style={{ transformOrigin: "26px 18px" }}>
          <path d="M26 18 Q42 6 44 -8" stroke="#14b8a6" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="44" cy="-9" r="4.5" fill="#5eead4" />
        </g>
        <g className="dp-arm" style={{ transformOrigin: "-26px 18px" }}>
          <path d="M-26 18 Q-40 28 -42 38" stroke="#14b8a6" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="-42" cy="39" r="4.5" fill="#5eead4" />
        </g>
        {/* body */}
        <path d="M0 -48 C10 -30 32 -8 32 18 C32 38 18 52 0 52 C-18 52 -32 38 -32 18 C-32 -8 -10 -30 0 -48 Z" fill="url(#dropBody)" stroke="#99f6e4" strokeOpacity=".5" strokeWidth="1.5" />
        <ellipse cx="-14" cy="0" rx="5" ry="10" fill="#fff" opacity=".35" transform="rotate(20 -14 0)" />
        {/* eyes */}
        <g className="dp-blink" style={{ transformOrigin: "0px 12px" }}>
          <ellipse cx="-10" cy="12" rx="5" ry="6.5" fill="#06121a" />
          <ellipse cx="10" cy="12" rx="5" ry="6.5" fill="#06121a" />
          <circle cx="-8.5" cy="9.5" r="1.8" fill="#fff" />
          <circle cx="11.5" cy="9.5" r="1.8" fill="#fff" />
        </g>
        <ellipse cx="-19" cy="24" rx="4" ry="2.4" fill="#fb7185" opacity=".45" />
        <ellipse cx="19" cy="24" rx="4" ry="2.4" fill="#fb7185" opacity=".45" />
        {/* mouth */}
        {talking ? (
          <ellipse cx="0" cy="30" rx="6" ry="4" fill="#06121a" className="dp-talk" style={{ transformOrigin: "0px 28px" }} />
        ) : (
          <path d="M-7 27 Q0 34 7 27" stroke="#06121a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
}

function IvBag() {
  return (
    <g transform="translate(205 18)">
      <line x1="40" y1="-10" x2="40" y2="4" stroke="#94a3b8" strokeWidth="2" />
      <rect x="15" y="4" width="50" height="62" rx="10" fill="#0f2a33" stroke="#5eead4" strokeWidth="2" />
      <rect x="19" y="24" width="42" height="38" rx="7" fill="#2dd4bf" opacity=".55" className="dp-level" />
      <text x="40" y="18" textAnchor="middle" fontSize="7" fill="#ccfbf1" fontWeight="600">VITAMINS</text>
      <rect x="35" y="66" width="10" height="10" rx="2" fill="#5eead4" />
      <path d="M40 76 V150" stroke="#5eead4" strokeOpacity=".5" strokeWidth="2" fill="none" />
      {[0, 1, 2].map((i) => (
        <path key={i} d="M40 80 C43 85 44 87 44 89 A4 4 0 0 1 36 89 C36 87 37 85 40 80 Z" fill="#99f6e4" className="dp-drop" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
      {["H₂O", "B12", "Zn", "C"].map((t, i) => (
        <text key={t} x={-10 + i * 22} y="150" fontSize="8" fill="#fcd34d" className="dp-float" style={{ animationDelay: `${i * 0.4}s` }}>{t}</text>
      ))}
    </g>
  );
}

function Molecules() {
  const colors = ["#5eead4", "#fcd34d", "#f0abfc", "#7dd3fc", "#fb7185", "#5eead4", "#fcd34d"];
  return (
    <g transform="translate(170 40)">
      {[0, 1].map((row) => (
        <g key={row} transform={`translate(0 ${row * 56})`} className="dp-wiggle" style={{ animationDelay: `${row * 0.5}s` }}>
          {colors.map((c, i) => {
            const x = i * 20, y = i % 2 ? 14 : 0;
            return (
              <g key={i}>
                {i > 0 && <line x1={(i - 1) * 20} y1={(i - 1) % 2 ? 14 : 0} x2={x} y2={y} stroke="#cbd5e1" strokeOpacity=".5" strokeWidth="2" />}
                <circle cx={x} cy={y} r="7" fill={c} className="dp-pop" style={{ animationDelay: `${i * 0.12 + row * 0.4}s` }} />
              </g>
            );
          })}
        </g>
      ))}
      <text x="60" y="110" textAnchor="middle" fontSize="8" fill="#ccfbf1" letterSpacing="1.5">AMINO ACID CHAINS</text>
    </g>
  );
}

const DROPPY_CSS = `
@keyframes dp-bounce{0%,100%{transform:translateY(0) scale(1,1)}45%{transform:translateY(-10px) scale(.97,1.03)}90%{transform:translateY(0) scale(1.04,.96)}}
@keyframes dp-idle{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes dp-shadow{0%,100%{transform:scaleX(1);opacity:.35}45%{transform:scaleX(.75);opacity:.2}}
@keyframes dp-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes dp-wave{0%,100%{transform:rotate(0)}25%{transform:rotate(-25deg)}75%{transform:rotate(18deg)}}
@keyframes dp-arm{0%,100%{transform:rotate(0)}50%{transform:rotate(8deg)}}
@keyframes dp-talk{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1.1)}}
@keyframes dp-drop{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(60px);opacity:0}}
@keyframes dp-float{0%,100%{transform:translateY(0);opacity:.6}50%{transform:translateY(-8px);opacity:1}}
@keyframes dp-level{0%{transform:translateY(0)}100%{transform:translateY(6px)}}
@keyframes dp-wiggle{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(2deg)}}
@keyframes dp-pop{0%{transform:scale(0)}60%{transform:scale(1.2)}100%{transform:scale(1)}}
@keyframes dp-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes dp-twinkle{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes dp-confetti{0%{transform:translateY(-10px);opacity:0}30%{opacity:1}100%{transform:translateY(40px) rotate(180deg);opacity:0}}
@keyframes dp-draw{from{stroke-dasharray:40;stroke-dashoffset:40}to{stroke-dasharray:40;stroke-dashoffset:0}}
.dp-bounce{animation:dp-bounce 1.1s ease-in-out infinite}
.dp-idle{animation:dp-idle 3s ease-in-out infinite}
.dp-shadow{transform-box:fill-box;transform-origin:center;animation:dp-shadow 1.1s ease-in-out infinite}
.dp-blink{animation:dp-blink 3.6s infinite}
.dp-wave{animation:dp-wave .7s ease-in-out infinite}
.dp-arm{animation:dp-arm 2.4s ease-in-out infinite}
.dp-talk{animation:dp-talk .22s ease-in-out infinite}
.dp-drop{animation:dp-drop 1.8s ease-in infinite}
.dp-float{animation:dp-float 2s ease-in-out infinite}
.dp-level{animation:dp-level 12s linear forwards}
.dp-wiggle{animation:dp-wiggle 2.4s ease-in-out infinite}
.dp-pop{transform-box:fill-box;transform-origin:center;animation:dp-pop .5s ease-out both}
.dp-fade{animation:dp-fade .6s ease-out both}
.dp-twinkle{animation:dp-twinkle 2.5s ease-in-out infinite}
.dp-confetti{animation:dp-confetti 2s ease-in infinite}
.dp-draw{animation:dp-draw 1s ease-out .3s both}
@media (prefers-reduced-motion:reduce){[class^="dp-"],[class*=" dp-"]{animation:none!important}}
`;
