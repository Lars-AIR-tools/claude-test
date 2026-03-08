"use client";

import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";
import BlogContent from "@/components/blog/BlogContent";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ScrollReveal from "@/components/ScrollReveal";

type Props = {
  slug: string;
};

export default function BlogPostClient({ slug }: Props) {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <h1 className="mb-4 font-mono text-4xl text-cyan-400">404</h1>
          <p className="mb-8 text-gray-400">Post not found.</p>
          <Link
            href="/blog"
            className="font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <ReadingProgress />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link
            href="/blog"
            className="font-mono text-sm text-gray-400 transition-colors hover:text-cyan-400"
          >
            &larr; All Posts
          </Link>
          <span className="font-mono text-xs text-gray-500">
            {post.readTime}
          </span>
        </div>
      </nav>

      <article className="mx-auto max-w-4xl px-6 pt-32 pb-24">
        {/* Post header */}
        <ScrollReveal>
          <header className="mb-12">
            <div className="mb-4 flex items-center gap-4 font-mono text-xs text-gray-500">
              <span>{post.date}</span>
              <span className="text-cyan-400/40">|</span>
              <span>{post.readTime}</span>
            </div>

            <h1
              className="glitch-text mb-6 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl"
              data-text={post.title}
            >
              {post.title}
            </h1>

            <p className="mb-6 text-lg text-gray-400">{post.excerpt}</p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          </header>
        </ScrollReveal>

        {/* Post content */}
        <ScrollReveal delay={0.2}>
          <BlogContent content={post.content} />
        </ScrollReveal>

        {/* Post footer */}
        <footer className="mt-16 border-t border-white/10 pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
          >
            &larr; Back to all posts
          </Link>
        </footer>
      </article>
    </div>
  );
}
