"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { blogData } from "@/data/portfolio";

export default function Blog() {
  return (
    <section id="blog" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <h2 className="mb-16 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// BLOG & WRITEUPS"}
          </h2>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

                  <h3 className="mb-3 text-lg font-semibold text-white transition-colors group-hover:text-cyan-400">
                    {post.title}
                  </h3>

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

        <ScrollReveal delay={0.5}>
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-block rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-6 py-3 font-mono text-sm text-cyan-400 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(0,255,170,0.15)]"
            >
              View All Posts &rarr;
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
