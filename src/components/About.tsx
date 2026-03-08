"use client";

import { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { aboutData } from "@/data/portfolio";

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rafHandle: number;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) rafHandle = requestAnimationFrame(animate);
          };
          rafHandle = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafHandle);
    };
  }, [end, duration]);

  return <span ref={ref}>{count}+</span>;
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <h2 className="mb-16 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// ABOUT ME"}
          </h2>
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Avatar side */}
          <ScrollReveal direction="left">
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="h-64 w-64 rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-magenta-500/10 p-1 md:h-80 md:w-80">
                  <div className="flex h-full w-full items-center justify-center rounded-xl bg-black/50">
                    <span className="font-mono text-6xl text-cyan-400">
                      {"{ }"}
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 rounded-lg border border-cyan-400/30 bg-black/80 px-4 py-2 font-mono text-xs text-cyan-400">
                  status: available
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Bio side */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <div className="whitespace-pre-line font-mono text-sm leading-relaxed text-gray-300 md:text-base">
                {aboutData.bio}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {aboutData.stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
                <div className="mb-2 font-mono text-3xl font-bold text-cyan-400 md:text-4xl">
                  <CountUp end={stat.value} />
                </div>
                <div className="font-mono text-xs text-gray-400">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
