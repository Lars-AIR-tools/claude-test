"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { certificationsData, type Certification } from "@/data/portfolio";

function CertCard({
  cert,
  index,
}: {
  cert: Certification;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-cyan-400/30"
    >
      <div className="mb-3 text-4xl">{cert.badge}</div>
      <h3 className="mb-1 font-mono text-sm font-bold text-white">
        {cert.name}
      </h3>
      <p className="font-mono text-xs text-gray-400">{cert.issuer}</p>
      <p className="mt-1 font-mono text-xs text-gray-500">{cert.year}</p>

      <AnimatePresence>
        {hovered && cert.verifyUrl && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-3"
          >
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-cyan-400 hover:text-cyan-300"
            >
              Verify &rarr;
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <h2 className="mb-16 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// CERTIFICATIONS"}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {certificationsData.map((cert, i) => (
            <CertCard key={cert.name} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
