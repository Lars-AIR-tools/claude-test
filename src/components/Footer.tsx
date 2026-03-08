"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/portfolio";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function Footer() {
  const [easterEgg, setEasterEgg] = useState(false);
  const [konamiIndex, setKonamiIndex] = useState(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[konamiIndex]) {
        const next = konamiIndex + 1;
        if (next === KONAMI_CODE.length) {
          setEasterEgg(true);
          setKonamiIndex(0);
        } else {
          setKonamiIndex(next);
        }
      } else {
        setKonamiIndex(0);
      }
    },
    [konamiIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-mono text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Built with
            secure code.
          </p>

          <button
            onClick={scrollToTop}
            className="font-mono text-xs text-gray-500 transition-colors hover:text-cyan-400"
          >
            Back to top &uarr;
          </button>
        </div>
      </div>

      {/* Easter egg */}
      <AnimatePresence>
        {easterEgg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl"
            onClick={() => setEasterEgg(false)}
          >
            <div className="mx-4 max-w-lg rounded-xl border border-cyan-400/30 bg-black p-8 text-center">
              <pre className="mb-4 font-mono text-sm text-cyan-400">
                {`
 ██████╗  ██████╗
██╔════╝ ██╔════╝
██║  ███╗██║  ███╗
██║   ██║██║   ██║
╚██████╔╝╚██████╔╝
 ╚═════╝  ╚═════╝
                `}
              </pre>
              <p className="font-mono text-sm text-emerald-400">
                &gt; Access granted. You found the secret.
              </p>
              <p className="mt-2 font-mono text-xs text-gray-400">
                &quot;The quieter you become, the more you are able to
                hear.&quot; — Kali Linux
              </p>
              <p className="mt-4 font-mono text-xs text-gray-600">
                Click anywhere to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
