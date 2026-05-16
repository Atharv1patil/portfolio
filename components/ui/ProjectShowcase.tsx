"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/retroui/Card";

// ─────────────────────────────────────────────
// FONT IMPORT (matches terminal theme)
// ─────────────────────────────────────────────
const FontImport = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap');
    .retro-font { font-family: 'Courier Prime', 'Courier New', Courier, monospace; }
  `}</style>
);

// ─────────────────────────────────────────────
// PROJECT DATA
// ─────────────────────────────────────────────
interface Project {
  id: number;
  name: string;
  description: string;
  date: string;
  tech: "react" | "python" | "node" | "rust";
  accentBg: string;         // illustration area bg
  accentBorder: string;     // card shadow color
  illustration: React.ReactNode;
  commands: string[];
  outputs: Record<number, string[]>;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "retro-ui",
    description: "🎨 A retro-styled component library built with React & Tailwind. Brutalist borders, offset shadows, typewriter fonts.",
    date: "2024-11-02",
    tech: "react",
    accentBg: "#fde9c4",
    accentBorder: "#f0c030",
    liveUrl: "https://retro-ui.dev",
    illustration: (
      <svg viewBox="0 0 260 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Monitor */}
        <rect x="60" y="20" width="140" height="100" rx="6" fill="#faf5ec" stroke="#1a1a1a" strokeWidth="2.5"/>
        <rect x="68" y="28" width="124" height="76" rx="3" fill="#f0c030"/>
        {/* Screen content - retro component */}
        <rect x="78" y="36" width="60" height="18" rx="2" fill="#faf5ec" stroke="#1a1a1a" strokeWidth="1.5"/>
        <text x="108" y="49" textAnchor="middle" fontSize="8" fill="#1a1a1a" fontFamily="Courier New">Button</text>
        <rect x="78" y="62" width="104" height="8" rx="1" fill="#e8e0d0" stroke="#1a1a1a" strokeWidth="1"/>
        <rect x="78" y="75" width="80" height="8" rx="1" fill="#e8e0d0" stroke="#1a1a1a" strokeWidth="1"/>
        {/* Shadow offset */}
        <rect x="64" y="24" width="140" height="100" rx="6" fill="none" stroke="#f0c030" strokeWidth="2" strokeDasharray="4 2"/>
        {/* Stand */}
        <rect x="115" y="120" width="30" height="10" rx="2" fill="#c0b090" stroke="#1a1a1a" strokeWidth="1.5"/>
        <rect x="100" y="130" width="60" height="6" rx="2" fill="#c0b090" stroke="#1a1a1a" strokeWidth="1.5"/>
        {/* Floating elements */}
        <circle cx="215" cy="50" r="14" fill="#ff6b6b" stroke="#1a1a1a" strokeWidth="2"/>
        <text x="215" y="55" textAnchor="middle" fontSize="12">✦</text>
        <rect x="30" y="70" width="24" height="24" rx="2" fill="#4ecdc4" stroke="#1a1a1a" strokeWidth="2" transform="rotate(15 42 82)"/>
        <text x="42" y="86" textAnchor="middle" fontSize="11">⬡</text>
      </svg>
    ),
    commands: [
      "git clone https://github.com/user/retro-ui",
      "cd retro-ui",
      "npm install",
      "npm run dev",
    ],
    outputs: {
      3: [
        "  ▶  Local:   http://localhost:3000",
        "  ▶  Network: http://192.168.1.5:3000",
        "  ✔  Ready in 420ms",
      ],
    },
  },
  {
    id: 2,
    name: "neural-viz",
    description: "🧠 PyTorch based visualization tool for generating layer-wise explanations and feature maps for CNNs.",
    date: "2024-08-15",
    tech: "python",
    accentBg: "#dff0ff",
    accentBorder: "#60a5fa",
    liveUrl: "https://github.com/user/neural-viz",
    illustration: (
      <svg viewBox="0 0 260 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Brain-like network nodes */}
        {[
          [50, 50], [50, 110],
          [110, 35], [110, 80], [110, 125],
          [170, 50], [170, 110],
          [220, 80],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="14" fill="#dff0ff" stroke="#1a1a1a" strokeWidth="2"/>
        ))}
        {/* Connections */}
        {[
          [50,50,110,35],[50,50,110,80],[50,50,110,125],
          [50,110,110,35],[50,110,110,80],[50,110,110,125],
          [110,35,170,50],[110,80,170,50],[110,80,170,110],[110,125,170,110],
          [170,50,220,80],[170,110,220,80],
        ].map(([x1,y1,x2,y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth="1.5" opacity="0.7"/>
        ))}
        {/* Node labels */}
        <text x="50" y="54" textAnchor="middle" fontSize="9" fill="#1a1a1a">x₁</text>
        <text x="50" y="114" textAnchor="middle" fontSize="9" fill="#1a1a1a">x₂</text>
        <text x="220" y="84" textAnchor="middle" fontSize="9" fill="#1a1a1a" fontWeight="bold">ŷ</text>
        {/* Heat map overlay */}
        <rect x="60" y="25" width="150" height="110" rx="4" fill="none" stroke="#1a1a1a" strokeWidth="1.5" strokeDasharray="5 3"/>
        <text x="135" y="18" textAnchor="middle" fontSize="8" fill="#60a5fa">layer activations</text>
      </svg>
    ),
    commands: [
      "git clone https://github.com/user/neural-viz",
      "cd neural-viz",
      "pip install -r requirements.txt",
      "python visualize.py --model resnet50 --layer layer4",
    ],
    outputs: {
      3: [
        "  Loading model: resnet50",
        "  Extracting layer: layer4",
        "  ✔  Saved heatmap → output/layer4_viz.png",
      ],
    },
  },
  {
    id: 3,
    name: "code-flow",
    description: "⚡ Terminal-first workflow automation tool. Script your dev environment setup with a single config file.",
    date: "2025-01-20",
    tech: "node",
    accentBg: "#d1fae5",
    accentBorder: "#34d399",
    liveUrl: "https://github.com/user/code-flow",
    illustration: (
      <svg viewBox="0 0 260 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Terminal window */}
        <rect x="30" y="25" width="200" height="115" rx="6" fill="#1a1a1a" stroke="#1a1a1a" strokeWidth="2"/>
        <rect x="30" y="25" width="200" height="24" rx="6" fill="#2d2d2d"/>
        <circle cx="48" cy="37" r="5" fill="#ff5f57"/>
        <circle cx="63" cy="37" r="5" fill="#febc2e"/>
        <circle cx="78" cy="37" r="5" fill="#28c840"/>
        {/* Code lines */}
        <rect x="42" y="58" width="50" height="7" rx="2" fill="#34d399"/>
        <rect x="98" y="58" width="30" height="7" rx="2" fill="#60a5fa"/>
        <rect x="134" y="58" width="55" height="7" rx="2" fill="#fbbf24"/>
        <rect x="42" y="73" width="25" height="7" rx="2" fill="#a78bfa"/>
        <rect x="73" y="73" width="80" height="7" rx="2" fill="#d1fae5"/>
        <rect x="42" y="88" width="65" height="7" rx="2" fill="#34d399"/>
        <rect x="113" y="88" width="45" height="7" rx="2" fill="#60a5fa"/>
        <rect x="42" y="103" width="35" height="7" rx="2" fill="#f87171"/>
        <rect x="83" y="103" width="90" height="7" rx="2" fill="#d1fae5"/>
        {/* Cursor */}
        <rect x="42" y="118" width="8" height="10" rx="1" fill="#34d399" opacity="0.9"/>
        {/* Floating arrow */}
        <path d="M 235 80 L 250 80 L 245 74 M 250 80 L 245 86" stroke="#34d399" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      </svg>
    ),
    commands: [
      "npm install -g code-flow",
      "code-flow init my-project",
      "cd my-project",
      "code-flow run --env development",
    ],
    outputs: {
      3: [
        "  ⚡ Running workflow: development",
        "  [1/3] Installing deps...",
        "  [2/3] Starting services...",
        "  [3/3] Opening editor...",
        "  ✔  All systems ready.",
      ],
    },
  },
  {
    id: 4,
    name: "data-canvas",
    description: "📊 Interactive data visualization dashboard. Connect any CSV/JSON and generate beautiful charts instantly.",
    date: "2025-03-05",
    tech: "react",
    accentBg: "#fce7f3",
    accentBorder: "#f472b6",
    liveUrl: "https://data-canvas.app",
    illustration: (
      <svg viewBox="0 0 260 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Chart bg */}
        <rect x="25" y="20" width="210" height="125" rx="6" fill="#faf5ec" stroke="#1a1a1a" strokeWidth="2"/>
        {/* Grid lines */}
        {[40,65,90,115].map((y,i) => (
          <line key={i} x1="50" y1={y} x2="220" y2={y} stroke="#e8e0d0" strokeWidth="1"/>
        ))}
        {/* Bar chart */}
        <rect x="60" y="80" width="22" height="55" rx="2" fill="#f472b6" stroke="#1a1a1a" strokeWidth="1.5"/>
        <rect x="92" y="55" width="22" height="80" rx="2" fill="#f0c030" stroke="#1a1a1a" strokeWidth="1.5"/>
        <rect x="124" y="68" width="22" height="67" rx="2" fill="#4ecdc4" stroke="#1a1a1a" strokeWidth="1.5"/>
        <rect x="156" y="42" width="22" height="93" rx="2" fill="#ff6b6b" stroke="#1a1a1a" strokeWidth="1.5"/>
        <rect x="188" y="60" width="22" height="75" rx="2" fill="#a78bfa" stroke="#1a1a1a" strokeWidth="1.5"/>
        {/* Line overlay */}
        <polyline points="71,80 103,55 135,68 167,42 199,60" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeDasharray="4 2"/>
        {/* Axis */}
        <line x1="50" y1="135" x2="220" y2="135" stroke="#1a1a1a" strokeWidth="2"/>
        <line x1="50" y1="30" x2="50" y2="135" stroke="#1a1a1a" strokeWidth="2"/>
      </svg>
    ),
    commands: [
      "git clone https://github.com/user/data-canvas",
      "cd data-canvas",
      "npm install",
      "npm run build",
      "npm start",
    ],
    outputs: {
      4: ["  ✔  Built in 2.4s"],
      5: [
        "  ▶  Server: http://localhost:4000",
        "  ▶  Upload a CSV to get started.",
      ],
    },
  },
];

// ─────────────────────────────────────────────
// TECH ICONS
// ─────────────────────────────────────────────
const TechIcon = ({ tech }: { tech: Project["tech"] }) => {
  const icons: Record<Project["tech"], React.ReactNode> = {
    react: (
      <svg viewBox="-11.5 -10.23 23 20.46" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
        <g stroke="#61dafb" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    ),
    python: (
      <svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.9 2C9.1 2 9.3 3.2 9.3 3.2V5.3H12V6H6.8S4 5.7 4 8.5c0 2.8 1.6 2.7 1.6 2.7h1.8V9.4c0-1.9 1.8-1.8 1.8-1.8h4.8s1.7.05 1.7-1.6V3.8S16.1 2 11.9 2zM9.7 3.3c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6z" fill="#3776ab"/>
        <path d="M12 22c2.8 0 2.6-1.2 2.6-1.2V18.7H12V18h5.2s2.8.3 2.8-2.5c0-2.8-1.6-2.7-1.6-2.7H16.6v1.8c0 1.9-1.8 1.8-1.8 1.8H10s-1.7-.05-1.7 1.6v2.2S7.9 22 12 22zm2.3-1.3c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z" fill="#ffd343"/>
      </svg>
    ),
    node: (
      <svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1.8L2 7.2v9.6l10 5.4 10-5.4V7.2L12 1.8z" fill="#339933" stroke="#1a1a1a" strokeWidth="0.5"/>
        <text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fill="white" fontWeight="bold" fontFamily="Arial">JS</text>
      </svg>
    ),
    rust: (
      <svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#ce4a00" stroke="#1a1a1a" strokeWidth="0.5"/>
        <text x="12" y="16" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold" fontFamily="Arial">Rs</text>
      </svg>
    ),
  };
  return <>{icons[tech]}</>;
};

// ─────────────────────────────────────────────
// RETRO PROJECT CARD  (uses your Card component)
// ─────────────────────────────────────────────
interface ProjectCardProps {
  project: Project;
  isSelected: boolean;
  onClick: () => void;
}

const ProjectCard = ({ project, isSelected, onClick }: ProjectCardProps) => {
  return (
    <div
      className="retro-font cursor-pointer group"
      style={{ transition: "transform 0.12s ease" }}
      onClick={onClick}
    >
      <Card
        className={cn(
          "w-full overflow-hidden border-[1.8px] rounded-md transition-all duration-150",
          "border-[#1a1a1a] bg-[#faf5ec]",
        )}
        style={{
          boxShadow: isSelected
            ? `3px 3px 0px ${project.accentBorder}`
            : `5px 5px 0px ${project.accentBorder}`,
          transform: isSelected ? "translate(2px, 2px)" : "translate(0,0)",
        }}
      >
        {/* ── Illustration area ── */}
        <div
          className="relative h-36 w-full overflow-hidden border-b-[1.8px] border-[#1a1a1a]"
          style={{ background: project.accentBg }}
        >
          <div className="w-full h-full p-3">
            {project.illustration}
          </div>
          {/* Selected badge */}
          {isSelected && (
            <div
              className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold border border-[#1a1a1a] rounded"
              style={{ background: project.accentBorder, color: "#1a1a1a" }}
            >
              ▶ active
            </div>
          )}
        </div>

        {/* ── Info area ── */}
        <Card.Content className="p-3">
          {/* Title row */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base" style={{ fontSize: "17px" }}>
              {project.tech === "react" ? "🖥" : project.tech === "python" ? "📦" : project.tech === "node" ? "⚡" : "🦀"}
            </span>
            <Card.Title
              className="text-[15px] font-bold tracking-tight m-0"
              style={{ color: "#1a1a1a", fontFamily: "'Courier Prime', monospace" }}
            >
              {project.name}
            </Card.Title>
          </div>

          {/* Description */}
          <Card.Description
            className="text-[12px] leading-relaxed mb-3"
            style={{ color: "#4a3f30", fontFamily: "'Courier Prime', monospace" }}
          >
            {project.description}
          </Card.Description>

          {/* Footer row */}
          <div className="flex items-center justify-between mt-1">
            <span
              className="text-[11px]"
              style={{ color: "#9a8a70", fontFamily: "'Courier Prime', monospace" }}
            >
              Created on {project.date}
            </span>
            <TechIcon tech={project.tech} />
          </div>
        </Card.Content>
      </Card>
    </div>
  );
};

// ─────────────────────────────────────────────
// MINI TERMINAL (self-contained, resetable)
// ─────────────────────────────────────────────
type TokenType = "command" | "flag" | "string" | "number" | "operator" | "path" | "variable" | "comment" | "default";
interface Token { type: TokenType; value: string; }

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

const tokenColors: Record<TokenType, string> = {
  command: "#2d6a2d", flag: "#1a5276", string: "#8b5e00",
  number: "#6a1a6a", operator: "#922b21", path: "#0e6655",
  variable: "#943126", comment: "#a09070", default: "#2c2c2c",
};

function SyntaxHighlightedText({ text }: { text: string }) {
  return (
    <>
      {tokenizeBash(text).map((token, i) => (
        <span key={i} style={{ color: tokenColors[token.type] }}>{token.value}</span>
      ))}
    </>
  );
}

interface TerminalLine { type: "command" | "output"; content: string; }

interface MiniTerminalProps {
  commands: string[];
  outputs: Record<number, string[]>;
  username?: string;
}

function MiniTerminal({ commands, outputs, username = "dev-machine" }: MiniTerminalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [commandIdx, setCommandIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [outputIdx, setOutputIdx] = useState(-1);
  const [phase, setPhase] = useState<"idle" | "typing" | "executing" | "outputting" | "pausing" | "done">("idle");
  const [cursorVisible, setCursorVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  const currentCommand = commands[commandIdx] || "";
  const currentOutputs = useMemo(() => outputs[commandIdx + 1] || [], [outputs, commandIdx]);
  const isLastCommand = commandIdx === commands.length - 1;

  // Start typing after mount
  useEffect(() => {
    const t = setTimeout(() => setPhase("typing"), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "typing") return;
    if (charIdx < currentCommand.length) {
      const t = setTimeout(() => {
        setCurrentText(currentCommand.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 48 + Math.random() * 28);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setPhase("executing"), 80);
      return () => clearTimeout(t);
    }
  }, [phase, charIdx, currentCommand]);

  useEffect(() => {
    if (phase !== "executing") return;
    setLines((prev) => [...prev, { type: "command", content: currentCommand }]);
    setCurrentText("");
    if (currentOutputs.length > 0) { setOutputIdx(0); setPhase("outputting"); }
    else if (isLastCommand) setPhase("done");
    else setPhase("pausing");
  }, [phase]);

  useEffect(() => {
    if (phase !== "outputting") return;
    if (outputIdx >= 0 && outputIdx < currentOutputs.length) {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, { type: "output", content: currentOutputs[outputIdx] }]);
        setOutputIdx((i) => i + 1);
      }, 140);
      return () => clearTimeout(t);
    } else if (outputIdx >= currentOutputs.length) {
      const t = setTimeout(() => {
        if (isLastCommand) setPhase("done"); else setPhase("pausing");
      }, 250);
      return () => clearTimeout(t);
    }
  }, [phase, outputIdx]);

  useEffect(() => {
    if (phase !== "pausing") return;
    const t = setTimeout(() => {
      setCharIdx(0); setOutputIdx(-1); setCommandIdx((c) => c + 1); setPhase("typing");
    }, 700);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    const i = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
  }, [lines, phase]);

  const handleCopy = () => {
    navigator.clipboard.writeText(commands.join("\n")).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const prompt = (
    <span>
      <span style={{ color: "#1a5276", fontWeight: "bold" }}>{username}</span>
      <span style={{ color: "#6b6b6b" }}>:</span>
      <span style={{ color: "#2d6a2d" }}>~</span>
      <span style={{ color: "#555" }}>$</span>{" "}
    </span>
  );

  return (
    <div
      className="retro-font text-[13px] overflow-hidden rounded-md"
      style={{
        border: "1.8px solid #1a1a1a",
        background: "#faf5ec",
        boxShadow: "5px 5px 0px #f0c030",
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-4 py-2"
        style={{ background: "#f2ead8", borderBottom: "1.8px solid #1a1a1a" }}
      >
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-[#ff5f57]" style={{ border: "1px solid #c0392b" }} />
          <div className="h-3 w-3 rounded-full bg-[#febc2e]" style={{ border: "1px solid #d4930a" }} />
          <div className="h-3 w-3 rounded-full bg-[#28c840]" style={{ border: "1px solid #1e9e30" }} />
        </div>
        <div className="flex-1 text-center">
          <span className="text-[11px]" style={{ color: "#7a6a50" }}>{username} — bash</span>
        </div>
        <button
          onClick={handleCopy}
          title="Copy commands"
          className="flex items-center justify-center rounded p-0.5 transition-colors hover:bg-[#e8dfc8]"
          style={{ border: "1px solid #c0b090" }}
        >
          {copied ? (
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M2 7l3.5 3.5L12 3" stroke="#2d6a2d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="4" width="8" height="9" rx="1" stroke="#7a6a50" strokeWidth="1.2"/>
              <path d="M4 4V3a1 1 0 011-1h6a1 1 0 011 1v8a1 1 0 01-1 1h-1" stroke="#7a6a50" strokeWidth="1.2"/>
            </svg>
          )}
        </button>
      </div>

      {/* Content */}
      <div ref={contentRef} className="h-56 overflow-y-auto p-4" style={{ background: "#faf5ec" }}>
        {lines.map((line, i) => (
          <div key={i} className="leading-relaxed whitespace-pre-wrap">
            {line.type === "command" ? (
              <span>{prompt}<SyntaxHighlightedText text={line.content} /></span>
            ) : (
              <span style={{ color: "#5a5040" }}>{line.content}</span>
            )}
          </div>
        ))}
        {phase === "typing" && (
          <div className="leading-relaxed whitespace-pre-wrap">
            {prompt}
            <SyntaxHighlightedText text={currentText} />
            <span className="ml-0.5 inline-block h-[1em] w-[0.5em] align-middle" style={{ background: "#2c2c2c" }} />
          </div>
        )}
        {(phase === "done" || phase === "pausing" || phase === "outputting") && (
          <div className="leading-relaxed whitespace-pre-wrap">
            {prompt}
            <span
              className="inline-block h-[1em] w-[0.5em] align-middle"
              style={{ background: "#2c2c2c", opacity: cursorVisible ? 1 : 0 }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PROJECT IMAGE PREVIEW
// ─────────────────────────────────────────────
function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className="retro-font overflow-hidden rounded-md mb-4"
      style={{
        border: "1.8px solid #1a1a1a",
        background: project.accentBg,
        boxShadow: `5px 5px 0px ${project.accentBorder}`,
      }}
    >
      {/* Header strip */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ borderBottom: "1.8px solid #1a1a1a", background: "#f2ead8" }}
      >
        <span className="text-[11px] font-bold" style={{ color: "#7a6a50" }}>
          preview — {project.name}
        </span>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] px-2 py-0.5 rounded transition-colors hover:opacity-80"
          style={{
            border: "1px solid #1a1a1a",
            background: project.accentBorder,
            color: "#1a1a1a",
            fontFamily: "'Courier Prime', monospace",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          ↗ view live
        </a>
      </div>
      {/* Illustration */}
      <div className="h-44 p-4 flex items-center justify-center">
        {project.illustration}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN: PROJECT SHOWCASE
// ─────────────────────────────────────────────
export function ProjectShowcase() {
  const [selected, setSelected] = useState<Project>(projects[0]);
  const [terminalKey, setTerminalKey] = useState(0);

  const handleSelect = (p: Project) => {
    setSelected(p);
    setTerminalKey((k) => k + 1); // remount terminal = fresh animation
  };

  return (
    <>
      <FontImport />
      <section className="retro-font w-full px-6 py-10">
        {/* Section heading */}
        <div className="mb-8">
          <h2
            className="text-3xl font-bold mb-1"
            style={{ color: "#1a1a1a", fontFamily: "'Courier Prime', monospace" }}
          >
            my projects
          </h2>
          <p className="text-[13px]" style={{ color: "#7a6a50" }}>
            click a card to explore the project ↓
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* ── LEFT: Preview + Terminal ── */}
          <div className="w-full lg:w-[48%] flex-shrink-0">
            <ProjectPreview project={selected} />
            <MiniTerminal
              key={terminalKey}
              commands={selected.commands}
              outputs={selected.outputs}
              username="dev-machine"
            />
          </div>

          {/* ── RIGHT: Scrollable card list ── */}
          <div className="w-full lg:w-[52%] grid grid-cols-1 sm:grid-cols-2 gap-5">
            {projects.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                isSelected={p.id === selected.id}
                onClick={() => handleSelect(p)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}