"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { skillsData, type Skill } from "@/data/portfolio";

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className="mb-1 flex justify-between font-mono text-xs">
        <span className="text-gray-300">{skill.name}</span>
        <span className="text-gray-500">{skill.level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={prefersReducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
          whileInView={prefersReducedMotion ? undefined : { width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.05, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
        />
      </div>
    </motion.div>
  );
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="perspective-1000 h-24 cursor-pointer"
      onClick={() => setFlipped(!flipped)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.4 }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-4">
          <span className="font-mono text-sm text-gray-300">{skill.name}</span>
        </div>
        {/* Back */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 p-4 [transform:rotateY(180deg)]">
          <span className="font-mono text-lg font-bold text-cyan-400">
            {skill.level}%
          </span>
          <span className="font-mono text-xs text-gray-400">
            {skill.category}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTrack, setActiveTrack] = useState<"engineering" | "security">(
    "engineering"
  );

  const skills =
    activeTrack === "engineering" ? skillsData.engineering : skillsData.security;

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <h2 className="mb-4 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// SKILLS & EXPERTISE"}
          </h2>
        </ScrollReveal>

        {/* Track toggle */}
        <ScrollReveal>
          <div className="mb-12 flex justify-center">
            <div className="inline-flex rounded-lg border border-white/10 bg-white/5 p-1">
              <button
                onClick={() => setActiveTrack("engineering")}
                className={`rounded-md px-6 py-2 font-mono text-sm transition-all ${
                  activeTrack === "engineering"
                    ? "bg-cyan-400/20 text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Software Engineering
              </button>
              <button
                onClick={() => setActiveTrack("security")}
                className={`rounded-md px-6 py-2 font-mono text-sm transition-all ${
                  activeTrack === "security"
                    ? "bg-cyan-400/20 text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Cybersecurity
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Skill bars */}
          <div className="space-y-4">
            <h3 className="mb-6 font-mono text-xs tracking-widest text-gray-500">
              PROFICIENCY
            </h3>
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} index={i} />
            ))}
          </div>

          {/* Skill cards */}
          <div>
            <h3 className="mb-6 font-mono text-xs tracking-widest text-gray-500">
              INTERACTIVE VIEW
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {skills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
