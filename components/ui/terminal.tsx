"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const KEY_SOUNDS_DOWN: Record<string, [number, number]> = {
  A: [31542, 85], B: [40621, 107], C: [39632, 95], D: [32492, 85],
  E: [23317, 83], F: [32973, 87], G: [33453, 94], H: [33986, 93],
  I: [25795, 91], J: [34425, 88], K: [34932, 90], L: [35410, 95],
  M: [41610, 93], N: [41103, 90], O: [26309, 84], P: [26804, 83],
  Q: [22245, 95], R: [23817, 92], S: [32031, 88], T: [24297, 92],
  U: [25313, 95], V: [40136, 94], W: [22790, 89], X: [39148, 76],
  Y: [24811, 93], Z: [38694, 80], " ": [51541, 144], "-": [42594, 90],
  "@": [23317, 83], "/": [42594, 90], ".": [42594, 90], ":": [42594, 90],
  "0": [26309, 84], "1": [25313, 95], "2": [23317, 83], "3": [23817, 92],
  "4": [24297, 92], "5": [24811, 93], "6": [25313, 95], "7": [25795, 91],
  "8": [26309, 84], "9": [26804, 83], Enter: [19065, 110],
};

const KEY_SOUNDS_UP: Record<string, [number, number]> = {
  A: [31632, 80], B: [40736, 95], C: [39732, 85], D: [32577, 80],
  E: [23402, 80], F: [33063, 80], G: [33553, 85], H: [34081, 85],
  I: [25890, 85], J: [34515, 85], K: [35027, 85], L: [35510, 85],
  M: [41710, 85], N: [41198, 85], O: [26394, 80], P: [26889, 80],
  Q: [22345, 85], R: [23912, 85], S: [32121, 80], T: [24392, 85],
  U: [25413, 85], V: [40236, 85], W: [22880, 85], X: [39228, 70],
  Y: [24911, 85], Z: [38779, 75], " ": [51691, 130], "-": [42689, 85],
  "@": [23402, 80], "/": [42689, 85], ".": [42689, 85], ":": [42689, 85],
  "0": [26394, 80], "1": [25413, 85], "2": [23402, 80], "3": [23912, 85],
  "4": [24392, 85], "5": [24911, 85], "6": [25413, 85], "7": [25890, 85],
  "8": [26394, 80], "9": [26889, 80], Enter: [19180, 100],
};

function useAudio(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const init = async () => {
      try {
        ctxRef.current = new AudioContext();
        const res = await fetch("/sounds/sound.ogg");
        if (!res.ok) return;
        bufferRef.current = await ctxRef.current.decodeAudioData(await res.arrayBuffer());
        readyRef.current = true;
      } catch {}
    };
    init();
    return () => { ctxRef.current?.close(); };
  }, [enabled]);

  const playSound = (sound: [number, number] | undefined) => {
    if (!readyRef.current || !ctxRef.current || !bufferRef.current || !sound) return;
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    const src = ctxRef.current.createBufferSource();
    src.buffer = bufferRef.current;
    src.connect(ctxRef.current.destination);
    src.start(0, sound[0] / 1000, sound[1] / 1000);
  };

  const down = (key: string) => playSound(KEY_SOUNDS_DOWN[key.toUpperCase()] || KEY_SOUNDS_DOWN[key]);
  const up = (key: string) => playSound(KEY_SOUNDS_UP[key.toUpperCase()] || KEY_SOUNDS_UP[key]);

  return { down, up };
}

function useInView(ref: React.RefObject<HTMLElement | null>, once = true) {
  const [inView, setInView] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && triggered.current)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          setInView(true);
          if (once) { triggered.current = true; observer.disconnect(); }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, once]);

  return inView;
}

type TokenType = "command" | "flag" | "string" | "number" | "operator" | "path" | "variable" | "comment" | "default";

interface Token {
  type: TokenType;
  value: string;
}

function tokenizeBash(text: string): Token[] {
  const tokens: Token[] = [];
  const words = text.split(/(\s+)/);
  let isFirstWord = true;

  for (const word of words) {
    if (/^\s+$/.test(word)) { tokens.push({ type: "default", value: word }); continue; }
    if (word.startsWith("#")) { tokens.push({ type: "comment", value: word }); continue; }
    if (word.startsWith("$")) { tokens.push({ type: "variable", value: word }); isFirstWord = false; continue; }
    if (word.startsWith("--") || word.startsWith("-")) { tokens.push({ type: "flag", value: word }); isFirstWord = false; continue; }
    if (/^["'].*["']$/.test(word)) { tokens.push({ type: "string", value: word }); isFirstWord = false; continue; }
    if (/^\d+$/.test(word)) { tokens.push({ type: "number", value: word }); isFirstWord = false; continue; }
    if (/^[|>&<]+$/.test(word)) { tokens.push({ type: "operator", value: word }); isFirstWord = true; continue; }
    if (word.includes("/") || word.startsWith(".") || word.startsWith("~")) { tokens.push({ type: "path", value: word }); isFirstWord = false; continue; }
    if (isFirstWord) { tokens.push({ type: "command", value: word }); isFirstWord = false; continue; }
    tokens.push({ type: "default", value: word });
  }

  return tokens;
}

// Retro light-theme syntax colors — warm ink on cream
const tokenColors: Record<TokenType, string> = {
  command:  "text-[#2d6a2d]",   // deep forest green
  flag:     "text-[#1a5276]",   // ink blue
  string:   "text-[#8b5e00]",   // warm amber/brown
  number:   "text-[#6a1a6a]",   // muted plum
  operator: "text-[#922b21]",   // muted red
  path:     "text-[#0e6655]",   // teal ink
  variable: "text-[#943126]",   // rust
  comment:  "text-[#a09070]",   // faded tan
  default:  "text-[#2c2c2c]",   // near-black ink
};

function SyntaxHighlightedText({ text }: { text: string }) {
  const tokens = tokenizeBash(text);
  return (
    <>
      {tokens.map((token, i) => (
        <span key={i} className={tokenColors[token.type]}>{token.value}</span>
      ))}
    </>
  );
}

interface TerminalLine {
  type: "command" | "output";
  content: string;
}

export interface TerminalProps {
  commands: string[];
  outputs?: Record<number, string[]>;
  username?: string;
  className?: string;
  typingSpeed?: number;
  delayBetweenCommands?: number;
  initialDelay?: number;
  enableSound?: boolean;
}

export function Terminal({
  commands = ["npx shadcn@latest init"],
  outputs = {},
  username = "Manus-Macbook",
  className,
  typingSpeed = 50,
  delayBetweenCommands = 800,
  initialDelay = 500,
  enableSound = true,
}: TerminalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const { down, up } = useAudio(enableSound);

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [commandIdx, setCommandIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [outputIdx, setOutputIdx] = useState(-1);
  const [phase, setPhase] = useState<"idle" | "typing" | "executing" | "outputting" | "pausing" | "done">("idle");
  const [cursorVisible, setCursorVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  const currentCommand = commands[commandIdx] || "";
  const currentOutputs = useMemo(() => outputs[commandIdx] || [], [outputs, commandIdx]);
  const isLastCommand = commandIdx === commands.length - 1;

  useEffect(() => {
    if (!inView || phase !== "idle") return;
    const t = setTimeout(() => setPhase("typing"), initialDelay);
    return () => clearTimeout(t);
  }, [inView, phase, initialDelay]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (charIdx < currentCommand.length) {
      const char = currentCommand[charIdx];
      down(char);
      const t = setTimeout(() => {
        up(char);
        setCurrentText(currentCommand.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, typingSpeed + Math.random() * 30);
      return () => clearTimeout(t);
    } else {
      down("Enter");
      const t = setTimeout(() => { up("Enter"); setPhase("executing"); }, 80);
      return () => clearTimeout(t);
    }
  }, [phase, charIdx, currentCommand, typingSpeed, down, up]);

  useEffect(() => {
    if (phase !== "executing") return;
    setLines((prev) => [...prev, { type: "command", content: currentCommand }]);
    setCurrentText("");
    if (currentOutputs.length > 0) { setOutputIdx(0); setPhase("outputting"); }
    else if (isLastCommand) { setPhase("done"); }
    else { setPhase("pausing"); }
  }, [phase, currentCommand, currentOutputs.length, isLastCommand]);

  useEffect(() => {
    if (phase !== "outputting") return;
    if (outputIdx >= 0 && outputIdx < currentOutputs.length) {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, { type: "output", content: currentOutputs[outputIdx] }]);
        setOutputIdx((i) => i + 1);
      }, 150);
      return () => clearTimeout(t);
    } else if (outputIdx >= currentOutputs.length) {
      const t = setTimeout(() => {
        if (isLastCommand) setPhase("done"); else setPhase("pausing");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [phase, outputIdx, currentOutputs, isLastCommand]);

  useEffect(() => {
    if (phase !== "pausing") return;
    const t = setTimeout(() => {
      setCharIdx(0); setOutputIdx(-1); setCommandIdx((c) => c + 1); setPhase("typing");
    }, delayBetweenCommands);
    return () => clearTimeout(t);
  }, [phase, delayBetweenCommands]);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
  }, [lines, phase]);

  const handleCopy = () => {
    const allText = lines
      .filter((l) => l.type === "command")
      .map((l) => l.content)
      .join("\n");
    navigator.clipboard.writeText(allText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  // Retro prompt — dark ink on cream
  const prompt = (
    <span>
      <span className="text-[#1a5276] font-bold">{username}</span>
      <span className="text-[#6b6b6b]">:</span>
      <span className="text-[#2d6a2d]">~</span>
      <span className="text-[#555]">$</span>{" "}
    </span>
  );

  return (
    <>
      {/* Import Courier Prime from Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap');
        .retro-terminal-wrap { font-family: 'Courier Prime', 'Courier New', Courier, monospace; }
      `}</style>

      <div
        ref={containerRef}
        className={cn("retro-terminal-wrap mx-auto w-full max-w-xl px-4 text-sm", className)}
      >
        {/*
          Brutalist offset border: the outer div is the yellow "shadow",
          the inner div sits offset to top-left so the yellow peeks out bottom-right.
        */}
        <div
          className="relative"
          style={{
            /* yellow shadow layer */
            boxShadow: "5px 5px 0px 0px #f0c030",
            borderRadius: "6px",
          }}
        >
          <div
            className="overflow-hidden rounded-md"
            style={{
              border: "1.5px solid #2c2c2c",
              background: "#faf5ec",
            }}
          >
            {/* ── Title Bar ── */}
            <div
              className="flex items-center gap-2 px-4 py-2.5"
              style={{
                background: "#f2ead8",
                borderBottom: "1.5px solid #2c2c2c",
              }}
            >
              {/* Traffic lights */}
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-[#ff5f57] border border-[#c0392b]" />
                <div className="h-3 w-3 rounded-full bg-[#febc2e] border border-[#d4930a]" />
                <div className="h-3 w-3 rounded-full bg-[#28c840] border border-[#1e9e30]" />
              </div>

              {/* Centered title */}
              <div className="flex-1 text-center">
                <span className="text-xs text-[#7a6a50] tracking-wide">
                  {username} — bash
                </span>
              </div>

              {/* Copy button */}
              <button
                onClick={handleCopy}
                title="Copy commands"
                className="flex items-center justify-center rounded p-0.5 transition-colors hover:bg-[#e8dfc8]"
                style={{ border: "1px solid #c0b090", background: "transparent" }}
              >
                {copied ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7l3.5 3.5L12 3" stroke="#2d6a2d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="4" width="8" height="9" rx="1" stroke="#7a6a50" strokeWidth="1.2"/>
                    <path d="M4 4V3a1 1 0 011-1h6a1 1 0 011 1v8a1 1 0 01-1 1h-1" stroke="#7a6a50" strokeWidth="1.2"/>
                  </svg>
                )}
              </button>
            </div>

            {/* ── Terminal Content ── */}
            <div
              ref={contentRef}
              className="no-visible-scrollbar h-64 overflow-y-auto p-4"
              style={{ background: "#faf5ec" }}
            >
              {lines.map((line, i) => (
                <div key={i} className="leading-relaxed whitespace-pre-wrap">
                  {line.type === "command" ? (
                    <span>
                      {prompt}
                      <SyntaxHighlightedText text={line.content} />
                    </span>
                  ) : (
                    <span className="text-[#5a5040]">{line.content}</span>
                  )}
                </div>
              ))}

              {phase === "typing" && (
                <div className="leading-relaxed whitespace-pre-wrap">
                  {prompt}
                  <SyntaxHighlightedText text={currentText} />
                  {/* Blinking block cursor — dark on cream */}
                  <span
                    className="ml-0.5 inline-block h-[1em] w-[0.55em] align-middle"
                    style={{ background: "#2c2c2c" }}
                  />
                </div>
              )}

              {(phase === "done" || phase === "pausing" || phase === "outputting") && (
                <div className="leading-relaxed whitespace-pre-wrap">
                  {prompt}
                  <span
                    className="inline-block h-[1em] w-[0.55em] align-middle transition-opacity duration-100"
                    style={{
                      background: "#2c2c2c",
                      opacity: cursorVisible ? 1 : 0,
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}