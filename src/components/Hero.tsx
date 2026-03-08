"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { siteConfig } from "@/data/portfolio";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function useTypingEffect(words: string[], typingSpeed = 100, pauseTime = 2000) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let pauseTimer: ReturnType<typeof setTimeout>;

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.slice(0, text.length + 1));
          if (text.length + 1 === currentWord.length) {
            pauseTimer = setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          setText(currentWord.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? typingSpeed / 2 : typingSpeed
    );

    return () => {
      clearTimeout(timeout);
      clearTimeout(pauseTimer);
    };
  }, [text, wordIndex, isDeleting, words, typingSpeed, pauseTime]);

  return text;
}

function GlitchText({ text }: { text: string }) {
  return (
    <span className="glitch-text relative inline-block" data-text={text}>
      {text}
    </span>
  );
}

export default function Hero() {
  const typedText = useTypingEffect(siteConfig.roles);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 font-mono text-sm tracking-widest text-cyan-400 md:text-base">
            {">"} Hello, World. I&apos;m
          </p>

          <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
            <GlitchText text={siteConfig.name} />
          </h1>

          <div className="mb-8 h-10 font-mono text-xl text-gray-300 md:text-2xl">
            <span className="text-magenta-400">&gt; </span>
            <span>{typedText}</span>
            <span className="animate-blink text-cyan-400">|</span>
          </div>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400">
            {siteConfig.description}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => scrollTo("projects")}
              className="glow-btn rounded-lg bg-cyan-500/20 px-8 py-3 font-mono text-sm font-medium text-cyan-400 ring-1 ring-cyan-400/50 transition-all hover:bg-cyan-500/30 hover:shadow-[0_0_30px_rgba(0,255,170,0.3)]"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="rounded-lg border border-white/20 px-8 py-3 font-mono text-sm font-medium text-gray-300 transition-all hover:border-white/40 hover:text-white"
            >
              Get In Touch
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="h-8 w-5 rounded-full border-2 border-white/30 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-cyan-400" />
        </div>
      </motion.div>
    </section>
  );
}
