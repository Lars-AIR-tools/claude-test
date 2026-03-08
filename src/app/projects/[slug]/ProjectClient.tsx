"use client";

import { type ComponentType } from "react";
import Link from "next/link";
import { projectsData } from "@/data/portfolio";
import { getProjectContent } from "@/data/project-content";
import BlogContent from "@/components/blog/BlogContent";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ScrollReveal from "@/components/ScrollReveal";
import SecureVaultMockup from "@/components/projects/mockups/SecureVaultMockup";
import ThreatMapMockup from "@/components/projects/mockups/ThreatMapMockup";
import ShellGuardMockup from "@/components/projects/mockups/ShellGuardMockup";
import CloudFortressMockup from "@/components/projects/mockups/CloudFortressMockup";
import DevFlowMockup from "@/components/projects/mockups/DevFlowMockup";
import NetProbeMockup from "@/components/projects/mockups/NetProbeMockup";

const mockupComponents: Record<string, ComponentType> = {
  securevault: SecureVaultMockup,
  threatmap: ThreatMapMockup,
  shellguard: ShellGuardMockup,
  cloudfortress: CloudFortressMockup,
  devflow: DevFlowMockup,
  netprobe: NetProbeMockup,
};

type Props = {
  slug: string;
};

export default function ProjectClient({ slug }: Props) {
  const project = projectsData.find((p) => p.id === slug);
  const projectContent = getProjectContent(slug);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <h1 className="mb-4 font-mono text-4xl text-cyan-400">404</h1>
          <p className="mb-8 text-gray-400">Project not found.</p>
          <Link
            href="/projects"
            className="font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
          >
            &larr; Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const MockupComponent = mockupComponents[project.id];
  const relatedProjects = projectsData
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 2);

  const categoryLabel = {
    software: "Software Engineering",
    security: "Cybersecurity",
    opensource: "Open Source",
  };

  return (
    <div className="min-h-screen bg-black">
      <ReadingProgress />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/projects"
            className="font-mono text-sm text-gray-400 transition-colors hover:text-cyan-400"
          >
            &larr; All Projects
          </Link>
          <span className="font-mono text-xs text-gray-500">
            {categoryLabel[project.category]}
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-16">
        {/* Animated background elements */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-64 w-64 rounded-full bg-cyan-400/5 blur-3xl" />
          <div className="absolute bottom-20 right-1/4 h-48 w-48 rounded-full bg-magenta-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <div className="mb-4 font-mono text-sm tracking-widest text-cyan-400">
              {`// ${categoryLabel[project.category].toUpperCase()}`}
            </div>

            <h1
              className="glitch-text mb-4 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl"
              data-text={project.title}
            >
              {project.title}
            </h1>

            {projectContent && (
              <p className="mb-6 max-w-2xl text-lg text-gray-400">
                {projectContent.tagline}
              </p>
            )}

            {/* Tech stack badges */}
            <div className="mb-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action links */}
            <div className="flex gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400/10 px-5 py-2.5 font-mono text-sm text-cyan-400 ring-1 ring-cyan-400/30 transition-all hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(0,255,170,0.15)]"
                >
                  Live Demo &rarr;
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-5 py-2.5 font-mono text-sm text-gray-300 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:text-white"
                >
                  GitHub &rarr;
                </a>
              )}
            </div>
          </ScrollReveal>

          <div className="mt-12 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>
      </section>

      {/* Mockup Screenshot */}
      {MockupComponent && (
        <section className="mx-auto max-w-5xl px-6 pb-16">
          <ScrollReveal>
            <MockupComponent />
          </ScrollReveal>
        </section>
      )}

      {/* Content Sections */}
      {projectContent && (
        <article className="mx-auto max-w-4xl px-6 pb-16">
          <ScrollReveal delay={0.2}>
            <BlogContent content={projectContent.content} />
          </ScrollReveal>
        </article>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 pb-24">
          <ScrollReveal>
            <div className="border-t border-white/10 pt-12">
              <h2 className="mb-8 font-mono text-sm tracking-widest text-cyan-400">
                {"// RELATED PROJECTS"}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {relatedProjects.map((rp) => (
                  <Link
                    key={rp.id}
                    href={`/projects/${rp.id}`}
                    className="group rounded-xl border border-white/10 bg-white/5 p-6 transition-all hover:border-cyan-400/20 hover:shadow-[0_0_30px_rgba(0,255,170,0.1)]"
                  >
                    <h3 className="mb-2 font-mono text-lg font-semibold text-white transition-colors group-hover:text-cyan-400">
                      {rp.title}
                    </h3>
                    <p className="mb-3 text-sm text-gray-400">
                      {rp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {rp.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Footer */}
      <footer className="mx-auto max-w-5xl border-t border-white/10 px-6 py-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
        >
          &larr; Back to all projects
        </Link>
      </footer>
    </div>
  );
}
