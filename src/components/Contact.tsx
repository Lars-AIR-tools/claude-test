"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { siteConfig } from "@/data/portfolio";

type FormState = "idle" | "sending" | "sent" | "error";

function ObfuscatedEmail({ email }: { email: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      onClick={() => setRevealed(true)}
      className="font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
    >
      {revealed ? email : "[click to reveal email]"}
    </button>
  );
}

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: "", // anti-spam
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.honeypot) return;

    setFormState("sending");

    // Simulate sending with encryption effect
    setTimeout(() => {
      setFormState("sent");
      setFormData({ name: "", email: "", message: "", honeypot: "" });
      setTimeout(() => setFormState("idle"), 3000);
    }, 2000);
  };

  const socialLinks = [
    { name: "GitHub", url: siteConfig.social.github, icon: "GH" },
    { name: "LinkedIn", url: siteConfig.social.linkedin, icon: "LI" },
    { name: "Twitter/X", url: siteConfig.social.twitter, icon: "X" },
    { name: "HackTheBox", url: siteConfig.social.hackthebox, icon: "HTB" },
    { name: "TryHackMe", url: siteConfig.social.tryhackme, icon: "THM" },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <h2 className="mb-16 text-center font-mono text-sm tracking-widest text-cyan-400">
            {"// CONTACT"}
          </h2>
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Form */}
          <ScrollReveal direction="left">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot - hidden from users */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={(e) =>
                  setFormData({ ...formData, honeypot: e.target.value })
                }
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="relative">
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="peer w-full rounded-lg border border-white/10 bg-white/5 px-4 pb-2 pt-6 font-mono text-sm text-white outline-none transition-colors focus:border-cyan-400/50"
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className="pointer-events-none absolute left-4 top-2 font-mono text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-400"
                >
                  Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="peer w-full rounded-lg border border-white/10 bg-white/5 px-4 pb-2 pt-6 font-mono text-sm text-white outline-none transition-colors focus:border-cyan-400/50"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="pointer-events-none absolute left-4 top-2 font-mono text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-400"
                >
                  Email
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="peer w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 pb-2 pt-6 font-mono text-sm text-white outline-none transition-colors focus:border-cyan-400/50"
                  placeholder=" "
                />
                <label
                  htmlFor="message"
                  className="pointer-events-none absolute left-4 top-2 font-mono text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-400"
                >
                  Message
                </label>
              </div>

              <button
                type="submit"
                disabled={formState !== "idle"}
                className="w-full rounded-lg bg-cyan-400/20 px-8 py-3 font-mono text-sm font-medium text-cyan-400 ring-1 ring-cyan-400/50 transition-all hover:bg-cyan-400/30 hover:shadow-[0_0_30px_rgba(0,255,170,0.2)] disabled:opacity-50"
              >
                <AnimatePresence mode="wait">
                  {formState === "idle" && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Send Message
                    </motion.span>
                  )}
                  {formState === "sending" && (
                    <motion.span
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2"
                    >
                      <span className="encrypt-text">Encrypting...</span>
                    </motion.span>
                  )}
                  {formState === "sent" && (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Message Sent!
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal direction="right">
            <div className="space-y-8">
              <div>
                <h3 className="mb-2 font-mono text-xs tracking-widest text-gray-500">
                  EMAIL
                </h3>
                <ObfuscatedEmail email={siteConfig.email} />
              </div>

              <div>
                <h3 className="mb-2 font-mono text-xs tracking-widest text-gray-500">
                  LOCATION
                </h3>
                <p className="font-mono text-sm text-gray-300">
                  {siteConfig.location}
                </p>
              </div>

              <div>
                <h3 className="mb-4 font-mono text-xs tracking-widest text-gray-500">
                  CONNECT
                </h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 font-mono text-xs text-gray-400 transition-all hover:border-cyan-400/30 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(0,255,170,0.15)]"
                      title={link.name}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <pre className="font-mono text-xs text-gray-400">
                  <span className="text-cyan-400">const</span>{" "}
                  <span className="text-white">availability</span> = {"{"}
                  {"\n"}
                  {"  "}
                  <span className="text-cyan-400">status</span>:{" "}
                  <span className="text-emerald-400">
                    &quot;open to opportunities&quot;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-cyan-400">remote</span>:{" "}
                  <span className="text-amber-400">true</span>,{"\n"}
                  {"  "}
                  <span className="text-cyan-400">timezone</span>:{" "}
                  <span className="text-emerald-400">&quot;PST&quot;</span>
                  {"\n"}
                  {"}"};
                </pre>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
