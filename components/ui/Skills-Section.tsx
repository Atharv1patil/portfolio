'use client';

import {
  Code2, Layout, Server, Database,
  Cloud, Wrench, Terminal, Cpu,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   Skills data — edit freely
   level: 1–5  (5 = expert)
   label: shown next to the blocks
═══════════════════════════════════════════════════════════ */
const SKILL_CATEGORIES = [
  {
    id: "lang",
    title: "Languages",
    icon: Terminal,
    accent: "bg-yellow-300",
    skills: [
      { name: "JavaScript", level: 5, label: "Expert"     },
      { name: "TypeScript", level: 4, label: "Advanced"   },
      { name: "C++",        level: 4, label: "Advanced"   },
      { name: "Python",     level: 3, label: "Proficient" },
      { name: "HTML & CSS", level: 5, label: "Expert"     },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: Layout,
    accent: "bg-white",
    skills: [
      { name: "React",       level: 5, label: "Expert"     },
      { name: "Next.js",     level: 4, label: "Advanced"   },
      { name: "Tailwind CSS",level: 5, label: "Expert"     },
      { name: "Redux",       level: 3, label: "Proficient" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    accent: "bg-white",
    skills: [
      { name: "Node.js",    level: 5, label: "Expert"     },
      { name: "Express.js", level: 5, label: "Expert"     },
      { name: "REST APIs",  level: 5, label: "Expert"     },
      { name: "WebSockets", level: 4, label: "Advanced"   },
      { name: "JWT & Auth", level: 4, label: "Advanced"   },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: Database,
    accent: "bg-white",
    skills: [
      { name: "MongoDB",    level: 5, label: "Expert"     },
      { name: "PostgreSQL", level: 3, label: "Proficient" },
      { name: "Redis",      level: 3, label: "Proficient" },
      { name: "Mongoose",   level: 4, label: "Advanced"   },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: Cloud,
    accent: "bg-white",
    skills: [
      { name: "AWS S3",      level: 4, label: "Advanced"   },
      { name: "AWS EC2",     level: 3, label: "Proficient" },
      { name: "Docker",      level: 3, label: "Proficient" },
      { name: "Git & GitHub",level: 5, label: "Expert"     },
      { name: "Vercel",      level: 4, label: "Advanced"   },
    ],
  },
  {
    id: "dsa",
    title: "CS Fundamentals",
    icon: Cpu,
    accent: "bg-black",
    accentText: "text-yellow-300",
    skills: [
      { name: "Data Structures", level: 4, label: "Advanced"   },
      { name: "Algorithms",      level: 4, label: "Advanced"   },
      { name: "OOP",             level: 5, label: "Expert"     },
      { name: "System Design",   level: 3, label: "Proficient" },
    ],
  },
];

const TOOLS = [
  "VS Code", "Postman", "Figma", "GitHub",
  "Linux", "Insomnia", "Mongoose Studio", "Vercel",
];

/* ═══════════════════════════════════════════════════════════
   Pixel-block proficiency meter
   Filled blocks are yellow-300 on light cards, yellow on dark.
═══════════════════════════════════════════════════════════ */
function ProficiencyBlocks({
  level,
  dark = false,
}: {
  level: number;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-[3px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`
            block w-[9px] h-[9px] border-[1.5px]
            ${i < level
              ? dark
                ? "bg-yellow-300 border-yellow-300"
                : "bg-black border-black"
              : dark
                ? "bg-transparent border-yellow-300/30"
                : "bg-transparent border-black/20"
            }
          `}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Single skill row inside a card
═══════════════════════════════════════════════════════════ */
function SkillRow({
  name,
  level,
  label,
  dark = false,
}: {
  name: string;
  level: number;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-black/10 last:border-0">
      <span
        className={`font-bold text-sm leading-none ${
          dark ? "text-white" : "text-black"
        }`}
      >
        {name}
      </span>
      <div className="flex items-center gap-2.5 shrink-0">
        <span
          className={`font-black text-[10px] uppercase tracking-widest leading-none ${
            dark ? "text-yellow-300/60" : "text-black/30"
          }`}
        >
          {label}
        </span>
        <ProficiencyBlocks level={level} dark={dark} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Skill category card
═══════════════════════════════════════════════════════════ */
function SkillCard({
  category,
}: {
  category: (typeof SKILL_CATEGORIES)[0];
}) {
  const Icon   = category.icon;
  const isDark = category.accent === "bg-black";

  return (
    <div
      className={`
        flex flex-col
        border-4 border-black
        shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
        hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
        hover:translate-x-[3px] hover:translate-y-[3px]
        transition-all duration-150
        ${category.accent}
      `}
    >
      {/* Card header */}
      <div
        className={`
          flex items-center gap-2.5 px-4 py-3 border-b-4 border-black
          ${isDark ? "bg-yellow-300" : "bg-black"}
        `}
      >
        <Icon
          size={15}
          strokeWidth={2.5}
          className={isDark ? "text-black" : "text-yellow-300"}
        />
        <span
          className={`
            font-black text-xs uppercase tracking-[0.18em] leading-none
            ${isDark ? "text-black" : "text-yellow-300"}
          `}
        >
          {category.title}
        </span>
      </div>

      {/* Skills list */}
      <div className="flex flex-col px-4 py-1 flex-1">
        {category.skills.map((skill) => (
          <SkillRow
            key={skill.name}
            name={skill.name}
            level={skill.level}
            label={skill.label}
            dark={isDark}
          />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Skills Section
═══════════════════════════════════════════════════════════ */
export default function SkillsSection() {
  return (
    <section className="relative bg-white border-b-4 border-black py-20 lg:py-28 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 z-0 opacity-[0.06] [background-image:linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">

        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-black" />
              <span className="font-black text-xs uppercase tracking-[0.25em] text-black/40">
                What I Work With
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-head font-black leading-none">
              MY{" "}
              <span className="
                relative inline-block
                after:content-[''] after:absolute after:bottom-1 after:left-0
                after:w-full after:h-3 after:bg-yellow-300 after:-z-10
              ">
                SKILLS
              </span>
              <span className="text-black/20">.</span>
            </h2>
          </div>

          {/* Legend */}
          <div className="
            self-start md:self-auto
            flex items-center gap-4
            border-4 border-black px-5 py-3
            shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]
            bg-white
          ">
            <span className="font-black text-[10px] uppercase tracking-widest text-black/40">
              Proficiency
            </span>
            <div className="flex items-center gap-3">
              {[
                { label: "Expert",     filled: 5 },
                { label: "Advanced",   filled: 4 },
                { label: "Proficient", filled: 3 },
              ].map((leg) => (
                <div key={leg.label} className="flex items-center gap-1.5">
                  <ProficiencyBlocks level={leg.filled} />
                  <span className="font-bold text-[10px] uppercase tracking-wider text-black/40 hidden sm:block">
                    {leg.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Core stack highlight strip ── */}
        <div className="
          flex flex-wrap items-center gap-0
          border-4 border-black
          shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
          mb-6 overflow-hidden
        ">
          <div className="px-5 py-4 border-r-4 border-black bg-black shrink-0">
            <span className="font-black text-xs uppercase tracking-[0.2em] text-yellow-300 whitespace-nowrap">
              Core Stack
            </span>
          </div>
          {["MongoDB", "Express.js", "React", "Node.js", "AWS"].map((tech, i, arr) => (
            <div
              key={tech}
              className={`
                flex-1 min-w-fit flex items-center justify-center
                px-6 py-4 gap-2
                font-black text-sm uppercase tracking-wider
                ${i % 2 === 0 ? "bg-yellow-300" : "bg-white"}
                ${i < arr.length - 1 ? "border-r-4 border-black" : ""}
              `}
            >
              <Code2 size={13} strokeWidth={3} className="shrink-0" />
              {tech}
            </div>
          ))}
        </div>

        {/* ── Skill cards grid ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {SKILL_CATEGORIES.map((cat) => (
            <SkillCard key={cat.id} category={cat} />
          ))}
        </div>

        {/* ── Tools strip ── */}
        <div className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-2.5 px-5 py-3 border-b-4 border-black bg-black">
            <Wrench size={14} strokeWidth={2.5} className="text-yellow-300" />
            <span className="font-black text-xs uppercase tracking-[0.18em] text-yellow-300">
              Tools & Environment
            </span>
          </div>
          {/* Tool badges */}
          <div className="flex flex-wrap gap-3 px-5 py-5 bg-white">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="
                  inline-flex items-center gap-1.5
                  px-3.5 py-2
                  border-2 border-black
                  bg-white
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                  hover:bg-yellow-300
                  hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]
                  hover:translate-x-[2px] hover:translate-y-[2px]
                  transition-all duration-100
                  font-black text-xs uppercase tracking-widest
                  cursor-default select-none
                "
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}