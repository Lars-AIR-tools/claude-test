"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { projectsData, type Project } from "@/data/portfolio";

type Filter = "all" | "software" | "security" | "opensource";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(0,255,170,0.1)]"
    >
      {/* Image area */}
      <div className="flex h-48 items-center justify-center bg-gradient-to-br from-cyan-400/5 to-magenta-500/5 transition-transform duration-300 group-hover:scale-[1.02]">
        <span className="font-mono text-3xl text-cyan-400/50">
          {project.title[0]}
        </span>
      </div>

      {project.featured && (
        <div className="absolute right-3 top-3 rounded-full bg-cyan-400/20 px-2 py-0.5 font-mono text-[10px] text-cyan-400 ring-1 ring-cyan-400/30">
          Featured
        </div>
      )}

      <div className="p-5">
        <h3 className="mb-2 font-mono text-lg font-semibold text-white">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-gray-400">{project.description}</p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Live Demo &rarr;
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-gray-400 transition-colors hover:text-white"
            >
              GitHub &rarr;
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "software", label: "Software" },
    { key: "security", label: "Security" },
    { key: "opensource", label: "Open Source" },
  ];

  const filtered =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <h2 className="mb-4 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// PROJECTS"}
          </h2>
        </ScrollReveal>

        {/* Filter */}
        <ScrollReveal>
          <div className="mb-12 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-lg px-4 py-2 font-mono text-sm transition-all ${
                    filter === f.key
                      ? "bg-cyan-400/20 text-cyan-400 ring-1 ring-cyan-400/30"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
