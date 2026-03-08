"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, type Project } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

type Filter = "all" | "software" | "security" | "opensource";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`} className="block h-full">
      <motion.article
        layout
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:border-cyan-400/20 hover:shadow-[0_0_30px_rgba(0,255,170,0.1)]"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        {/* Image area */}
        <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-cyan-400/5 to-magenta-500/5">
          <span className="font-mono text-3xl text-cyan-400/50">
            {project.title[0]}
          </span>
          {project.featured && (
            <div className="absolute right-3 top-3 rounded-full bg-cyan-400/20 px-2 py-0.5 font-mono text-[10px] text-cyan-400 ring-1 ring-cyan-400/30">
              Featured
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h2 className="mb-2 font-mono text-lg font-semibold text-white transition-colors group-hover:text-cyan-400">
            {project.title}
          </h2>
          <p className="mb-4 flex-1 text-sm text-gray-400">
            {project.description}
          </p>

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

          <span className="font-mono text-xs text-cyan-400 transition-colors group-hover:text-cyan-300">
            View Details &rarr;
          </span>
        </div>
      </motion.article>
    </Link>
  );
}

export default function ProjectsListingClient() {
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
    <div className="min-h-screen bg-black">
      {/* Back nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="font-mono text-sm text-gray-400 transition-colors hover:text-cyan-400"
          >
            &larr; Back to Home
          </Link>
          <span className="font-mono text-sm text-cyan-400">
            {"// PROJECTS"}
          </span>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24">
        <ScrollReveal>
          <h1
            className="glitch-text mb-4 text-center text-4xl font-bold md:text-5xl"
            data-text="Projects"
          >
            Projects
          </h1>
          <p className="mb-12 text-center text-gray-400">
            Security tools, developer platforms, and open-source contributions.
          </p>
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
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}
