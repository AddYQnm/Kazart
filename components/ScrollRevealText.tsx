/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { JSX } from "react/jsx-dev-runtime";

type ScrollRevealTextProps = {
  text: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  start?: number; // ex: 0.9
  end?: number; // ex: 0.25
};

export default function ScrollRevealText({
  text,
  className = "",
  as = "h2",
  start = 0.9,
  end = 0.25,
}: ScrollRevealTextProps) {
  const Tag = as as any;
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1

  const chars = useMemo(() => Array.from(text), [text]);
  const n = Math.max(chars.length, 1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    let raf = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const y = rect.top / vh;
      const t = (start - y) / (start - end);
      const clamped = Math.max(0, Math.min(1, t));

      setProgress(clamped);
      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [active, start, end]);

  return (
    <div className="mx-auto max-w-7xl px-6 text-center">
      <Tag ref={ref as any} className={`relative ${className}`} aria-label={text}>
        {/* silhouette très légère (optionnel) */}
        <span className="absolute inset-0 text-white/15" aria-hidden="true">
          {text}
        </span>

        {/* reveal lettre par lettre, sans effets */}
        <span className="relative" aria-hidden="true">
          {chars.map((ch, i) => {
            const letterT = i / (n - 1 || 1);
            const softness = 0.12; // plus haut = plus doux (moins d'effet “cut”)
            const local = (progress - letterT) / softness;
            const o = Math.max(0, Math.min(1, local));

            return (
              <span
                key={`${ch}-${i}`}
                className="inline-block"
                style={{
                  opacity: o,
                  transition: "opacity 0.08s linear",
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            );
          })}
        </span>
      </Tag>
    </div>
  );
}