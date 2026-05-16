"use client";
import { useState } from "react";
import { Terminal } from "@/components/ui/terminal";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";

const projects = [
  {
    id: "01",
    title: "CivicPulse",
    description: "Civic issue reporting platform built for Smart India Hackathon.",
    stack: ["React", "Node.js", "MongoDB", "Express", "AWS S3"],
    badge: "SIH 2025 Finalist",
    command: "cd civicpulse && npm run dev",
    image: "/projects/civicpulse.png", // replace with your image
  },
  {
    id: "02",
    title: "DevBoard",
    description: "Developer productivity dashboard with Kanban & Pomodoro.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
    command: "cd devboard && npm run dev",
    image: "/projects/devboard.png",
  },
  {
    id: "03",
    title: "SwiftCart",
    description: "High-performance e-commerce platform with Stripe.",
    stack: ["React", "Node.js", "Redis", "Stripe"],
    command: "cd swiftcart && npm run dev",
    image: "/projects/swiftcart.png",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  const terminalCommands = [
    `cd ${selectedProject.title.toLowerCase()}`,
    "npm install",
    selectedProject.command,
  ];

  return (
    <section id="projects" className="py-24 border-t-4 border-black bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <span className="font-black uppercase tracking-widest text-sm">Portfolio</span>
          <h2 className="font-head text-6xl md:text-7xl tracking-tighter mt-3">
            Selected Work
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          
          {/* Left Side - Terminal */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 flex items-center gap-3">
              <div className="text-sm font-black tracking-widest">TERMINAL</div>
              <div className="h-px flex-1 bg-black/30" />
            </div>
            <Terminal
              commands={terminalCommands}
              typingSpeed={50}
              delayBetweenCommands={900}
            />
          </div>

          {/* Right Side - Retro Cards */}
          <div className="space-y-6">
            {projects.map((project) => (
              <Card
                key={project.id}
                className={`group border-4 border-black p-6 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] ${
                  selectedProject.id === project.id ? "bg-yellow-300" : "bg-white"
                }`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-mono text-xs text-black/50 mb-1">
                      PROJECT {project.id}
                    </div>
                    <h3 className="font-head text-3xl font-black tracking-tight mb-3">
                      {project.title}
                    </h3>
                    <p className="text-zinc-700 leading-snug mb-5">
                      {project.description}
                    </p>
                  </div>

                  {project.badge && (
                    <div className="px-3 py-1 text-xs font-black border-2 border-black bg-black text-white">
                      {project.badge}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-black px-3 py-1 border-2 border-black bg-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}