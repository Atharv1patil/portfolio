"use client";

import { motion } from "framer-motion";
import { IconCode, IconPalette, IconServer } from "@tabler/icons-react";
import DisplayLottie from "../ui/DisplayLottie";
import Build from "./build.json";
import { Progress } from "@/components/retroui/Progress";

const skills = [
  {
    name: "Frontend / Design",
    percentage: 50,
    icon: IconPalette,
  },
  {
    name: "Backend",
    percentage: 70,
    icon: IconServer,
  },
  {
    name: "Programming",
    percentage: 60,
    icon: IconCode,
  },
];

export default function SkillsProficiency() {
  return (
    <section className="relative py-12 md:py-16 px-4 sm:px-6 overflow-hidden ">
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT - Skills */}
          <div>
            <div className="mb-8 sm:mb-12">
              <div className="inline-block border-[3px] border-black px-4 sm:px-6 py-2 sm:py-3 bg-white shadow-[5px_5px_0px_#000]">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tighter">Proficiency</h1>
              </div>
            </div>

            <div className="space-y-7 sm:space-y-10">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 border-[3px] border-black bg-white flex items-center justify-center shadow-[4px_4px_0px_#000] shrink-0">
                        <skill.icon className="w-5 h-5 sm:w-7 sm:h-7" />
                      </div>
                      <h3 className="text-lg sm:text-2xl font-semibold">{skill.name}</h3>
                    </div>
                  </div>

                  <div className="w-full sm:max-w-[460px]">
                    <Progress
                      value={skill.percentage}
                      className="h-3 sm:h-4 border-[2px] border-black shadow-[4px_4px_0px_#000] bg-white w-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT - Lottie Animation (hidden on mobile) */}
          <div className="hidden lg:flex justify-center lg:justify-end pt-10">
            <div className="w-[560px] h-[560px] lg:w-[680px] lg:h-[680px] flex items-center justify-center">
              <DisplayLottie
                animationData={Build}
                className="w-full h-full scale-140"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}