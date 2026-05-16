"use client";
import { useState } from "react";
import { Card } from "@/components/retroui/Card";

export default function About() {
  const [flipped, setFlipped] = useState(false);

  const skills = [
    { name: "Java",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "HTML5",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "TypeScript",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Python",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "AWS",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Firebase",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "MongoDB",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
    { name: "GCP",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
  ];

  const bullets = [
    "Develop highly interactive Front end / User Interfaces for your web and mobile applications",
    "Progressive Web Applications ( PWA ) in normal and SPA Stacks",
    "Integration of third party services such as Firebase / AWS / Digital Ocean",
  ];

  return (
    <section id="skills" className="py-16 md:py-24  scroll-mt-20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="space-y-6 sm:space-y-8">

  {/* Section heading — aligned with content */}
   <div>
    <div className="flex items-center gap-3 mb-3">
      <div className="h-px w-8 bg-black" />
      <span className="font-black text-[10px] sm:text-xs uppercase tracking-[0.25em] text-black/40">
        SKILLS & EXPERIENCE
      </span>
    </div>
    <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none uppercase">
      <span className="relative inline-block after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-full after:h-2 sm:after:h-3 md:after:h-4 after:bg-yellow-300 after:-z-10">
        SKILLS
      </span>
      <span className="text-black/20">.</span>
    </h2>
  </div>
  </div>

        


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left Side - Interactive Card ── */}
          <div className="flex items-center justify-center lg:justify-start py-6 px-2 sm:px-4">
            <div className="relative rotate-[-6deg] hover:rotate-[-3deg] transition-transform duration-500 w-[200px] sm:w-[280px] md:w-[360px] lg:w-[420px]">

              <div className="absolute -inset-4 sm:-inset-6 md:-inset-8 bg-[#84c8fc] rounded-[2rem] sm:rounded-[2.8rem] border-4 sm:border-8 border-black shadow-2xl -z-10" />

              <div
                className="relative w-full cursor-pointer group/card"
                onClick={() => setFlipped(!flipped)}
              >
                <Card className="border-4 border-black shadow-2xl bg-white overflow-hidden">
                  <Card.Content className="p-3 sm:p-5 md:p-8 relative">

                    {/* GIF */}
                    <img
                      src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bzduZGNiOHFyc2hqeGFrczNxNnFhcmE3Yjh3c2FuMDkwcHdxdG9lcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gXr3j6YAClXFfZABn5/giphy.gif"
                      alt="Fun Animation"
                      className={`w-full h-[180px] sm:h-[240px] md:h-[320px] lg:h-[360px] object-cover transition-opacity duration-500 ${flipped ? "opacity-0" : "opacity-100"}`}
                    />

                    {/* Photo */}
                    <img
                      src="/cat.jpg"
                      alt="Atharv Patil"
                      className={`w-full h-[180px] sm:h-[240px] md:h-[320px] lg:h-[360px] object-cover object-top absolute inset-0 transition-opacity duration-500 ${flipped ? "opacity-100" : "opacity-0"}`}
                    />

                    {/* Hover tooltip */}
                    <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover/card:opacity-100 translate-y-2 group-hover/card:translate-y-0 transition-all duration-300 whitespace-nowrap">
                      <div className="bg-white border-2 border-black rounded-xl px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-head text-black shadow-md">
                        {flipped ? "Glad you are here 👋" : "Click me! 👀"}
                      </div>
                    </div>

                  </Card.Content>
                </Card>
              </div>

              {/* Star badge */}
              <div className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 bg-yellow-300 text-black text-xl sm:text-3xl lg:text-4xl w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center border-2 border-black rotate-12 shadow-xl z-10">
                ★
              </div>
            </div>
          </div>

          {/* ── Right Side ── */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="font-head text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight">
                What can I do
              </h2>
              <p className="text-xs sm:text-sm font-semibold tracking-widest text-zinc-500 uppercase mt-2">
                Crazy Full Stack Developer who wants to explore every tech stack
              </p>
            </div>

            {/* Skills grid — 4 cols on mobile, 6 on sm+ */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4">
              {skills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center gap-1 group">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain grayscale group-hover:grayscale-0 group-hover:-translate-y-1 transition-all duration-200"
                  />
                  <span className="text-[10px] sm:text-xs md:text-[13px] text-zinc-500 text-center leading-tight">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Bullet points */}
            <div className="space-y-3 sm:space-y-4">
              {bullets.map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xl sm:text-2xl leading-none mt-0.5 shrink-0">⚡</span>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}