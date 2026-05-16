"use client";

import { motion, useScroll, useTransform } from "framer-motion";

import {
  IconArrowRight,
  IconBrandGithub,
  IconExternalLink,
  IconGlobe,
  IconLayersIntersect,
} from "@tabler/icons-react";

import { Card } from "@/components/retroui/Card";
import { Button } from "@/components/retroui/Button";

const projects = [
  {
    id: 1,
    title: "DevBoard",
    category: "WEB APP",
    description:
      "A developer productivity dashboard with Kanban boards, GitHub activity feed, and a Pomodoro timer that syncs task progress across sessions via WebSockets.",

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",

    skills: [
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },

      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },

      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },

      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },

      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
    ],

    number: "01",
    color: "bg-[#f7df1e]",
  },

  {
    id: 2,
    title: "SwiftCart",
    category: "E-COMMERCE",
    description:
      "High-performance e-commerce storefront with Redis-cached product listings, Stripe checkout, and an admin panel for inventory management.",

    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1400&auto=format&fit=crop",

    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },

      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },

      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },

      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },

      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
    ],

    number: "02",
    color: "bg-[#ffd6cc]",
  },

  {
    id: 3,
    title: "CodeSync",
    category: "REAL-TIME",
    description:
      "Collaborative code editor with real-time multi-cursor support, syntax highlighting, and one-click room sharing powered by Socket.IO.",

    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1400&auto=format&fit=crop",

    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },

      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },

      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },

      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },

      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
    ],

    number: "03",
    color: "bg-[#d8f3dc]",
  },
];

function ProjectCard({
  project,
  reverse,
  
}: {
  project: (typeof projects)[0];
  reverse?: boolean;
}) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      <div
        className={`max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* CARD */}
        <motion.div
          initial={{
            opacity: 0,
            x: reverse ? 120 : -120,
            y: 100,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Card
            className={`rounded-none border-[5px] border-black overflow-hidden shadow-[12px_12px_0px_#000] ${project.color}`}
          >
            {/* TOP */}
            <div className="flex items-center justify-between border-b-[5px] border-black px-7 py-5">
              <div className="flex items-center gap-3">
                <IconLayersIntersect className="w-5 h-5" />

                <span className="uppercase tracking-[0.25em] text-sm ">
                  {project.category}
                </span>
              </div>

              <span className="text-4xl  text-black/10">
                {project.number}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-8 md:p-10">
              <h2 className=" font-head text-5xl  text-black leading-none mb-6">
                {project.title}
              </h2>

              <p className="text-xl leading-relaxed text-black/75 max-w-xl">
                {project.description}
              </p>

              {/* SKILLS */}
              <div className="flex flex-wrap gap-4 mt-10">
                {project.skills.map((skill, index) => (
                  <motion.div
                    
                    className="group w-16 h-16 bg-white border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-center justify-center hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      title={skill.name}
                      className="w-8 h-8 object-contain group-hover:scale-110 transition-transform"
                    />
                  </motion.div>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-5 mt-12">
                <Button className="rounded-none border-[3px] border-black bg-white text-black h-14 px-8  uppercase tracking-[0.15em] shadow-[4px_4px_0px_#000] hover:bg-black hover:text-white hover:translate-x-[3px] hover:translate-y-[3px]">
  <IconBrandGithub className="w-5 h-5 mr-3 " />
  Github
</Button>

                <Button className="rounded-none border-[3px] border-black bg-white text-black h-14 px-8  uppercase tracking-[0.15em] shadow-[4px_4px_0px_#000] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all">
                  <IconExternalLink className="w-5 h-5 mr-3" />
                  Live Demo
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{
            opacity: 0,
            x: reverse ? -120 : 120,
            y: -100,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative"
        >
          {/* BACKGROUND */}
          <div className="absolute inset-0 bg-black rotate-3 rounded-[30px]" />

          {/* IMAGE CARD */}
          <motion.div
            whileHover={{
              y: -8,
            }}
            transition={{
              type: "spring",
              stiffness: 200,
            }}
            className="relative z-10 overflow-hidden rounded-[30px] border-[5px] border-black shadow-[12px_12px_0px_#000]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-[550px] object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* FLOATING BADGE */}
            <div className="absolute top-6 left-6 bg-[#f7df1e] border-[3px] border-black px-5 py-2 shadow-[4px_4px_0px_#000] flex items-center gap-2">
              <IconGlobe className="w-5 h-5" />

              <span className=" uppercase tracking-wider text-sm">
                Featured Project
              </span>
            </div>

            {/* BOTTOM ACTION */}
           
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
export default function ProjectsShowcases() {
  return (
    <div className="">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          reverse={index % 2 !== 0}
        />
      ))}
    </div>
  );
}