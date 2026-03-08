"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { blogData } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function BlogListingClient() {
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
            {"// BLOG & WRITEUPS"}
          </span>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24">
        <ScrollReveal>
          <h1
            className="glitch-text mb-4 text-center text-4xl font-bold md:text-5xl"
            data-text="Blog & Writeups"
          >
            Blog & Writeups
          </h1>
          <p className="mb-16 text-center text-gray-400">
            War stories, technical deep-dives, and opinionated takes on security
            and engineering.
          </p>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogData.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <motion.article
                  className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-cyan-400/20 hover:shadow-[0_0_30px_rgba(0,255,170,0.1)]"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-3 flex items-center justify-between font-mono text-xs text-gray-500">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="mb-3 text-lg font-semibold text-white transition-colors group-hover:text-cyan-400">
                    {post.title}
                  </h2>

                  <p className="mb-4 flex-1 text-sm text-gray-400">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </main>
    </div>
  );
}
