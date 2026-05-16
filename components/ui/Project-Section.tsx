'use client';

import { useState } from "react";
import { Button } from "../retroui/Button";
import { IconArrowRight, IconBrandGithub, IconExternalLink, IconGlobe, IconLayersIntersect, IconTrophy } from "@tabler/icons-react";
import { LucidePlugZap } from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   Project data — swap out with your real projects
═══════════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    id: "01",
    title: "Apni Disha",
    category: "AI / ML",
    categoryIcon: IconTrophy,
    featured: true,
    badge: "SIH 2025 — Grand Finalist",
    badgeIcon: IconTrophy,
    description:
      "A career advisory platform built for Smart India Hackathon 2025 that guides students toward suitable career paths based on interests and aptitude. Built with ReactJS, Flask, MongoDB, and Twilio for real-time notifications.",
    stack: ["React", "Flask", "Python", "MongoDB", "Twilio", "GCP"],
    github: "https://github.com/Atharv1patil/Apni__Disha1",
    live: "#",
    accent: "bg-yellow-300",
  },
  {
    id: "02",
    title: "Codes Gate",
    category: "Mobile App",
    categoryIcon: IconLayersIntersect,
    featured: false,
    badge: null,
    badgeIcon: null,
    description:
      "A React Native education app integrating video lectures and a built-in code compiler for hands-on coding practice. Features Google Authentication via Clerk and Strapi as the backend with RESTful API integration.",
    stack: ["React Native", "JavaScript", "Strapi", "MongoDB", "Clerk"],
    github: "https://github.com/Atharv1patil/codes-gate",
    live: "#",
    accent: "bg-white",
  },
  {
    id: "03",
    title: "Homely Services",
    category: "Full Stack",
    categoryIcon: IconGlobe,
    featured: false,
    badge: null,
    badgeIcon: null,
    description:
      "A full-stack web platform enabling seamless home service bookings with a ReactJS frontend and Spring Boot backend. Includes an admin dashboard for real-time management of users, services, and providers.",
    stack: ["React", "Spring Boot", "Java", "MySQL", "Docker"],
    github: "https://github.com/Atharv1patil/homely-services",
    live: "#",
    accent: "bg-white",
  },
];

/* ═══════════════════════════════════════════════════════════
   Tech stack pill
═══════════════════════════════════════════════════════════ */
function StackPill({ label }: { label: string }) {
  return (
    <span className="
      inline-block px-2.5 py-1
      text-[11px] font-black uppercase tracking-widest
      border-2 border-black
      bg-white
      shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
      leading-none
    ">
      {label}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   Featured project card (large, horizontal)
═══════════════════════════════════════════════════════════ */
function FeaturedCard({ project }: { project: typeof PROJECTS[0] }) {
  const BadgeIcon = project.badgeIcon!;
  const CatIcon   = project.categoryIcon;

  return (
    <div className="
      group relative
      border-4 border-black bg-yellow-300
      shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]
      hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
      hover:translate-x-1 hover:translate-y-1
      transition-all duration-150
    ">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b-4 border-black px-6 py-3 bg-black">
        <div className="flex items-center gap-2.5">
          <span className="font-mono font-black text-yellow-300 text-sm">
            /{project.id}
          </span>
          <span className="w-px h-4 bg-yellow-300/40" />
          <CatIcon size={14} strokeWidth={2.5} className="text-yellow-300" />
          <span className="font-bold text-xs uppercase tracking-widest text-yellow-300/80">
            {project.category}
          </span>
        </div>
        {/* Badge */}
        <div className="flex items-center gap-1.5 bg-yellow-300 border-2 border-yellow-300 px-3 py-1">
          <BadgeIcon size={12} strokeWidth={2.5} className="text-black" />
          <span className="font-black text-[11px] uppercase tracking-wider text-black">
            {project.badge}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="grid md:grid-cols-[1fr_auto] gap-0">
        <div className="px-6 py-7 flex flex-col gap-5">
          <h3 className="text-4xl md:text-5xl font-head font-black leading-none text-black">
            {project.title}
          </h3>
          <p className="text-base font-medium leading-relaxed text-black/75 max-w-xl">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((s) => (
              <StackPill key={s} label={s} />
            ))}
          </div>
        </div>

        {/* CTA panel */}
        <div className="flex md:flex-col gap-0 border-t-4 md:border-t-0 md:border-l-4 border-black">
          <a
            href={project.github} target="_blank" rel="noopener noreferrer" 
            className="
              flex-1 flex flex-col items-center justify-center gap-2
              px-8 py-6
              bg-black text-white
              hover:bg-yellow-300 hover:text-black
              transition-colors duration-150
              border-r-4 md:border-r-0 md:border-b-4 border-black
              group/btn
            "
          >
            <IconBrandGithub size={22} strokeWidth={2} />
            <span className="font-black text-xs uppercase tracking-widest">Code</span>
          </a>
          {/* <a
            href={project.live}
            className="
              flex-1 flex flex-col items-center justify-center gap-2
              px-8 py-6
              bg-yellow-300 text-black
              hover:bg-black hover:text-white
              transition-colors duration-150
              group/btn
            "
          >
            <IconExternalLink size={22} strokeWidth={2} />
            <span className="font-black text-xs uppercase tracking-widest">Live</span>
          </a> */}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Regular project card
═══════════════════════════════════════════════════════════ */
function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  const CatIcon = project.categoryIcon;

  return (
    <div className="
      group relative flex flex-col
      border-4 border-black bg-white
      shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
      hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
      hover:translate-x-1 hover:translate-y-1
      transition-all duration-150
    ">
      {/* Card header */}
      <div className="flex items-center justify-between border-b-4 border-black px-5 py-3">
        <div className="flex items-center gap-2">
          <CatIcon size={14} strokeWidth={2.5} className="text-black" />
          <span className="font-bold text-xs uppercase tracking-widest text-black/50">
            {project.category}
          </span>
        </div>
        <span className="font-mono font-black text-2xl text-black/10 leading-none select-none">
          {project.id}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-4 px-5 py-6 flex-1">
        <h3 className="text-2xl font-head font-black leading-tight text-black">
          {project.title}
        </h3>
        <p className="text-sm font-medium leading-relaxed text-black/65 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((s) => (
            <StackPill key={s} label={s} />
          ))}
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex border-t-4 border-black">
        <a
          href={project.github}
          className="
            flex-1 flex items-center justify-center gap-2
            py-3.5 px-4
            font-black text-xs uppercase tracking-widest
            hover:bg-black hover:text-white
            transition-colors duration-150
            border-r-4 border-black
          "
        >
          <IconBrandGithub size={14} strokeWidth={2.5} />
          GitHub
        </a>
        <a
          href={project.live}
          className="
            flex-1 flex items-center justify-center gap-2
            py-3.5 px-4
            font-black text-xs uppercase tracking-widest
            hover:bg-yellow-300
            transition-colors duration-150
          "
        >
          <IconExternalLink size={14} strokeWidth={2.5} />
          Live
        </a>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Projects Section
═══════════════════════════════════════════════════════════ */
export default function ProjectsSection() {
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest     = PROJECTS.filter((p) => !p.featured);

  return (
    <section className="relative bg-white border-b-4 border-black py-20 lg:py-28 overflow-hidden">
      {/* Background grid — same as hero */}
      <div className="absolute inset-0 z-0 opacity-[0.06] [background-image:linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">

        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-4">
            {/* Section label */}
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-black" />
              <span className="font-black text-xs uppercase tracking-[0.25em] text-black/40">
                Selected Work
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-head font-black leading-none">
              MY{" "}
              <span className="
                relative inline-block
                after:content-[''] after:absolute after:bottom-1 after:left-0
                after:w-full after:h-3 after:bg-yellow-300 after:-z-10
              ">
                PROJECTS
              </span>
              <span className="text-black/20">.</span>
            </h2>
          </div>

          {/* View all CTA */}
          <Button
            variant="outline"
            size="lg"
            className="
              self-start md:self-auto
              flex items-center gap-2
              border-4 border-black font-black text-sm uppercase tracking-wider
              shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]
              hover:bg-black hover:text-white
              hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
              hover:translate-x-0.5 hover:translate-y-0.5
              transition-all duration-150
            "
          >
            All Projects
            <IconArrowRight size={16} strokeWidth={2.5} />
          </Button>
        </div>

        {/* ── Featured project ── */}
        <div className="mb-6">
          <FeaturedCard project={featured} />
        </div>

        {/* ── Regular project grid ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* "More coming" teaser card */}
          <div className="
            flex flex-col items-center justify-center gap-4
            border-4 border-dashed border-black/30
            py-12 px-6
            hover:border-black hover:bg-yellow-300/10
            transition-all duration-200
            cursor-default
            group
          ">
            <div className="
              w-12 h-12 flex items-center justify-center
              border-4 border-black/20 group-hover:border-black
              group-hover:bg-yellow-300
              transition-all duration-200
            ">
              <span className="font-mono font-black text-xl text-black/20 group-hover:text-black leading-none">
                +
              </span>
            </div>
            <div className="text-center">
              <p className="font-black text-sm uppercase tracking-widest text-black/30 group-hover:text-black transition-colors">
                More Shipping
              </p>
              <p className="font-medium text-xs text-black/25 mt-1">Stay tuned</p>
            </div>
          </div>
        </div>

        {/* ── Bottom stat strip ── */}
        <div className="mt-14 grid grid-cols-3 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          {[
            { value: "4+",   label: "Projects Shipped" },
            { value: "170+", label: "LeetCode Solved"  },
            { value: "1",    label: "National Finalist" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`
                flex flex-col items-center justify-center py-6 px-4 gap-1
                ${i < 2 ? "border-r-4 border-black" : ""}
                ${i === 1 ? "bg-yellow-300" : "bg-white"}
              `}
            >
              <span className="font-head font-black text-3xl md:text-4xl leading-none text-black">
                {stat.value}
              </span>
              <span className="font-bold text-[10px] uppercase tracking-widest text-black/50 text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}