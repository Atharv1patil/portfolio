"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import {
  IconBrandGithub,
  IconExternalLink,
  IconLayersIntersect,
} from "@tabler/icons-react";
import { Tooltip } from "@/components/retroui/Tooltip";
import { Button } from "@/components/retroui/Button";

const projects = [
  {
    id: 1,
     title: "Apni Disha",
    category: "AI / ML",
    shortDescription: "AI-powered career advisory platform — SIH 2025 Grand Finalist.",
    description:
      "A career advisory platform built for Smart India Hackathon 2025 that guides students toward suitable career paths based on interests and aptitude. Built with ReactJS, Flask, MongoDB, and Twilio for real-time notifications.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1400&auto=format&fit=crop",
       github: "https://github.com/Atharv1patil/Apni__Disha1",
    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Flask",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "GCP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
      },
    ],
    
    number: "01",
    color: "bg-[#f7df1e]",
  },
  {
    id: 2,
    title: "Homely Services",
    category: "WEB APP",
    shortDescription: "Full-stack home service booking platform.",
    description:
      "A full-stack web platform enabling seamless home service bookings with a ReactJS frontend and Spring Boot backend. Includes an admin dashboard for real-time management of users, services, and service providers.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1400&auto=format&fit=crop",
       github: "https://github.com/Atharv1patil/Homely-servicers",
    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Spring Boot",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
      },
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
    ],
    number: "02",
    color: "bg-[#ffd6cc]",
  },
  
];

export default function ProjectsExperience() {
  const [activeProject, setActiveProject] = useState(projects[0]);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const [terminalMode, setTerminalMode] = useState<
    "hidden" | "fixed" | "absolute-bottom"
  >("hidden");

  const [terminalRight, setTerminalRight] = useState(0);
  const [terminalWidth, setTerminalWidth] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const updateTerminalPosition = useCallback(() => {
    if (!rightColRef.current) return;

    const rect = rightColRef.current.getBoundingClientRect();

    setTerminalWidth(rect.width);
    setTerminalRight(window.innerWidth - rect.right);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const onScroll = () => {
      // disable floating terminal on mobile/tablet
      if (window.innerWidth < 1024) {
        setTerminalMode("hidden");
        return;
      }

      const rect = section.getBoundingClientRect();

      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const vh = window.innerHeight;

      const nextMode: "hidden" | "fixed" | "absolute-bottom" =
        sectionBottom <= vh
          ? "absolute-bottom"
          : sectionTop <= 0
          ? "fixed"
          : "hidden";

      setTerminalMode((currentMode) => {
        if (currentMode === nextMode) return currentMode;
        return nextMode;
      });

      if (nextMode === "fixed") {
        updateTerminalPosition();
      }
    };

    const handleResize = () => {
      onScroll();
      updateTerminalPosition();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [updateTerminalPosition]);

  // auto project switch
  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = projects.findIndex(
        (p) => p.id === activeProject.id
      );

      const nextIndex = (currentIndex + 1) % projects.length;

      const nextProject = projects[nextIndex];

      setActiveProject(nextProject);
      setExpandedProject(nextProject.id);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeProject.id]);

  const handleProjectClick = useCallback((project: typeof projects[0]) => {
    setActiveProject(project);

    setExpandedProject((prev) =>
      prev === project.id ? null : project.id
    );
  }, []);

  // terminal card
  const TerminalCard = () => (
    <div className="border-[3px] border-black shadow-[6px_6px_0px_#000] lg:shadow-[10px_10px_0px_#000] p-2 aspect-[4/3] rotate-0 lg:rotate-1 bg-white">
      {/* top bar */}
      <div className="flex h-10 sm:h-12 items-center gap-3 border-b-[3px] border-black px-3 sm:px-4">
        <div className="flex gap-2">
          <div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border border-black bg-red-400" />
          <div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border border-black bg-[#FFD028]" />
          <div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border border-black bg-green-400" />
        </div>

        <div className="mx-1 sm:mx-2 flex h-7 sm:h-8 flex-1 items-center rounded-md border-2 border-black px-2 sm:px-4 overflow-hidden">
          <span className="font-mono text-[10px] sm:text-xs text-black/60 truncate">
            http://localhost:3000/
            {activeProject.title.toLowerCase()}
          </span>
        </div>
      </div>

      {/* body */}
      <div className="relative h-[calc(100%-3rem)] overflow-hidden p-3 sm:p-5 lg:p-8">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.12) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.12) 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="relative z-10 h-full flex items-center justify-start"
          >
            <div className="relative w-full max-w-xl">
              <div className="absolute inset-0 bg-black rotate-[2deg]" />

              <div className="relative border-[3px] border-black bg-white overflow-hidden">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-[220px] sm:h-[260px] lg:h-[320px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <Tooltip.Provider>
      <section id = "ProjectsExperience"
        ref={sectionRef}
        className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 overflow-hidden"
      >
        <div className="relative max-w-7xl mx-auto">

  {/* SECTION TITLE */}
  <div className="mb-12 sm:mb-16 lg:mb-20">
    
    {/* top small heading */}
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px w-8 sm:w-10 bg-black" />

      <span
        className="
          font-black
          text-[10px] sm:text-xs
          uppercase
          tracking-[0.25em]
          text-black/40
        "
      >
        Featured Work
      </span>
    </div>

    {/* main title */}
    <h2
      className="
        text-4xl sm:text-5xl md:text-6xl lg:text-7xl
        font-black
        leading-none
        uppercase
      "
    >
      <span
        className="
          relative inline-block
          after:content-['']
          after:absolute
          after:bottom-1
          after:left-0
          after:w-full
          after:h-2 sm:after:h-3 md:after:h-4
          after:bg-yellow-300
          after:-z-10
        "
      >
        PROJECTS
      </span>

      <span className="text-black/20">.</span>
    </h2>
  </div>

  <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
            {/* LEFT */}
            <div className="space-y-6 sm:space-y-8">
              {projects.map((project, index) => {
                const isExpanded = expandedProject === project.id;

                return (
                  <motion.div
                    key={project.id}
                    layout
                    transition={{ duration: 0.45 }}
                  >
                    {!isExpanded ? (
                      <motion.button
                        onClick={() => handleProjectClick(project)}
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.12,
                        }}
                        viewport={{ once: true }}
                        className="w-full text-left border-[3px] border-black p-4 sm:p-6 md:p-7 shadow-[5px_5px_0px_#000] bg-[#f7f6f1] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                      >
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
                          <div className="min-w-12 w-12 h-12 sm:min-w-14 sm:w-14 sm:h-14 border-[3px] border-black flex items-center justify-center text-xl sm:text-2xl bg-white shadow-[4px_4px_0px_#000]">
                            {project.number}
                          </div>

                          <div>
                            <div className="flex items-center gap-3 mb-3">
                              <IconLayersIntersect className="w-5 h-5" />

                              <span className="uppercase tracking-widest text-[10px] sm:text-xs">
                                {project.category}
                              </span>
                            </div>

                            <h3 className="text-2xl sm:text-3xl leading-tight mb-3">
                              {project.title}
                            </h3>

                            <p className="text-sm sm:text-base md:text-lg text-black/55">
                              {project.shortDescription}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    ) : (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`${project.color} border-[5px] border-black shadow-[10px_10px_0px_#000] overflow-hidden`}
                        onClick={() => setExpandedProject(null)}
                      >
                        {/* header */}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b-[5px] border-black px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
                          <div>
                            <p className="uppercase tracking-[0.2em] text-xs sm:text-sm mb-2">
                              {project.category}
                            </p>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-none">
                              {project.title}
                            </h2>
                          </div>
                        </div>

                        {/* body */}
                        <div className="p-4 sm:p-6 lg:p-8">
                          <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-black/70 mb-6 sm:mb-8">
                            {project.description}
                          </p>

                          {/* skills */}
                          <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
                            {project.skills.map((skill) => (
                              <Tooltip key={skill.name}>
                                <Tooltip.Trigger asChild>
                                  <div
                                    className="
                                      w-12 h-12 sm:w-14 sm:h-14
                                      bg-white border-[3px] border-black
                                      shadow-[4px_4px_0px_#000]
                                      flex items-center justify-center
                                      cursor-help hover:scale-110 transition-transform
                                    "
                                  >
                                    <img
                                      src={skill.icon}
                                      alt={skill.name}
                                      className="w-6 h-6 sm:w-7 sm:h-7"
                                    />
                                  </div>
                                </Tooltip.Trigger>

                                <Tooltip.Content
                                  variant="default"
                                  side="top"
                                >
                                  {skill.name}
                                </Tooltip.Content>
                              </Tooltip>
                            ))}
                          </div>

                          {/* buttons */}
                          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                            <a href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  onClick={(e) => e.stopPropagation()}
>
  <Button className="w-full sm:w-auto rounded-none border-[3px] border-black bg-white text-black h-12 sm:h-14 px-5 sm:px-8 shadow-[4px_4px_0px_#000]">
    <IconBrandGithub className="w-5 h-5 mr-3" />
    Github
  </Button>
</a>

                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* RIGHT COLUMN */}
            <div ref={rightColRef} className="block">
              {/* mobile + tablet */}
              <div className="lg:hidden sticky top-6">
                <TerminalCard />
              </div>

              {/* desktop */}
              {terminalMode === "hidden" && (
                <div className="hidden lg:flex items-start justify-start h-full">
                  <div className="w-full">
                    <TerminalCard />
                  </div>
                </div>
              )}

              {terminalMode !== "hidden" && (
                <div
                  style={{ height: "100%" }}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </div>

        {/* fixed desktop terminal */}
        {terminalMode === "fixed" && (
          <div
            className="hidden lg:block fixed z-30"
            style={{
              top: "50%",
              transform: "translateY(-40%)",
              right: terminalRight,
              width: terminalWidth,
            }}
          >
            <TerminalCard />
          </div>
        )}

        {/* bottom desktop terminal */}
        {terminalMode === "absolute-bottom" && (
          <div
            className="hidden lg:absolute lg:block z-30"
            style={{
              bottom: "8rem",
              right:
                "calc((100% - min(100%, 80rem)) / 2 + 1.5rem)",
              width: terminalWidth || "40%",
            }}
          >
            <TerminalCard />
          </div>
        )}
      </section>
    </Tooltip.Provider>
  );
}