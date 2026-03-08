"use client";

import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { experienceData } from "@/data/portfolio";

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <h2 className="mb-16 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// EXPERIENCE"}
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={prefersReducedMotion ? { height: "100%" } : { height: 0 }}
            whileInView={prefersReducedMotion ? undefined : { height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-4 top-0 w-px bg-gradient-to-b from-cyan-400 to-transparent md:left-1/2"
          />

          {experienceData.map((exp, i) => {
            const isLeft = i % 2 === 0;
            return (
              <ScrollReveal
                key={exp.company}
                direction={isLeft ? "left" : "right"}
                delay={i * 0.1}
              >
                <div
                  className={`relative mb-12 pl-12 md:w-1/2 md:pl-0 ${
                    isLeft
                      ? "md:pr-12 md:text-right"
                      : "md:ml-auto md:pl-12"
                  }`}
                >
                  {/* Dot */}
                  <div
                    className={`absolute top-1 h-3 w-3 rounded-full border-2 border-cyan-400 bg-black ${
                      isLeft
                        ? "left-[10px] md:left-auto md:-right-[6.5px]"
                        : "left-[10px] md:-left-[6.5px]"
                    }`}
                  />

                  <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-cyan-400/20">
                    <span className="mb-1 inline-block font-mono text-xs text-cyan-400">
                      {exp.period}
                    </span>
                    <h3 className="mb-1 text-lg font-semibold text-white">
                      {exp.role}
                    </h3>
                    <p className="mb-4 font-mono text-sm text-gray-400">
                      {exp.company}
                    </p>
                    <ul
                      className={`space-y-2 ${
                        isLeft ? "md:text-right" : ""
                      }`}
                    >
                      {exp.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="text-sm text-gray-300"
                        >
                          <span className="text-cyan-400/60">&#x25B8; </span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
