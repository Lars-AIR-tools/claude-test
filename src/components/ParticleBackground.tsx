"use client";

import { useCallback, useEffect, useRef } from "react";

const CHAR_SET = "01";
const FONT_SIZE = 14;
const FADE_ALPHA = 0.05;
const DROP_SPEED_MIN = 0.3;
const DROP_SPEED_MAX = 1.0;
const COLOR = "0, 255, 170";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1, y: -1 });
  const dropsRef = useRef<number[]>([]);
  const speedsRef = useRef<number[]>([]);
  const animRef = useRef<number>(0);

  const initDrops = useCallback((cols: number) => {
    dropsRef.current = Array.from({ length: cols }, () =>
      Math.random() * -100
    );
    speedsRef.current = Array.from({ length: cols }, () =>
      DROP_SPEED_MIN + Math.random() * (DROP_SPEED_MAX - DROP_SPEED_MIN)
    );
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / FONT_SIZE);
      initDrops(cols);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouseMove);

    const draw = () => {
      ctx.fillStyle = `rgba(0, 0, 0, ${FADE_ALPHA})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cols = dropsRef.current.length;
      for (let i = 0; i < cols; i++) {
        const x = i * FONT_SIZE;
        const y = dropsRef.current[i] * FONT_SIZE;
        const dx = Math.abs(x - mouseRef.current.x);
        const dy = Math.abs(y - mouseRef.current.y);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const brightness = dist < 150 ? 1 : 0.3;

        ctx.fillStyle = `rgba(${COLOR}, ${brightness})`;
        ctx.font = `${FONT_SIZE}px monospace`;
        const char = CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)];
        ctx.fillText(char, x, y);

        dropsRef.current[i] += speedsRef.current[i];

        if (
          dropsRef.current[i] * FONT_SIZE > canvas.height &&
          Math.random() > 0.975
        ) {
          dropsRef.current[i] = Math.random() * -20;
          speedsRef.current[i] =
            DROP_SPEED_MIN +
            Math.random() * (DROP_SPEED_MAX - DROP_SPEED_MIN);
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [initDrops]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-30"
      aria-hidden="true"
    />
  );
}
