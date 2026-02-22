/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function HeroFullBg() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  // subtle parallax on mouse (desktop only)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / rect.width; // -0.5..0.5
      const ny = (e.clientY - (rect.top + rect.height / 2)) / rect.height; // -0.5..0.5
      el.style.setProperty("--px", `${nx * 10}px`);
      el.style.setProperty("--py", `${ny * 8}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef as any}
      className="relative min-h-[100svh] w-full overflow-hidden bg-black"
      style={
        {
          // for parallax
          ["--px" as any]: "0px",
          ["--py" as any]: "0px",
        } as React.CSSProperties
      }
    >
      {/* Background image (FULL SCREEN, no right border) */}
      <div
        className={[
          "absolute inset-0",
          "translate-x-[var(--px)] translate-y-[var(--py)]",
          "transition-transform duration-300 ease-out",
        ].join(" ")}
      >
        <Image
          src="/kazart/pdp10.png"
          alt="KAZART — atelier créatif"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* film / contrast */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[100svh] items-end">
        <div className="mx-auto w-full max-w-7xl px-6 pb-14 md:pb-20">
          {/* top micro line */}
          <div
            className={[
              "inline-flex items-center gap-3",
              "text-[10px] uppercase tracking-[0.28em] text-white/70",
              mounted ? "animate-[heroIn_900ms_ease-out_both]" : "",
            ].join(" ")}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            Rouen • Ateliers créatifs • Expériences
          </div>

          {/* headline */}
          <h1
            className={[
              "mt-5 max-w-4xl text-white",
              "font-semibold tracking-tight leading-[0.9]",
              "text-[clamp(40px,6vw,84px)]",
              mounted ? "animate-[heroIn_900ms_ease-out_both] [animation-delay:120ms]" : "",
            ].join(" ")}
          >
            Crée. Respire.
            <span className="text-white/85"> Recommence.</span>
          </h1>

          {/* subtitle */}
          <p
            className={[
              "mt-6 max-w-xl text-white/75",
              "text-[15px] leading-relaxed md:text-[16px]",
              mounted ? "animate-[heroIn_900ms_ease-out_both] [animation-delay:220ms]" : "",
            ].join(" ")}
          >
            Des ateliers pour te ressourcer autrement : une parenthèse créative,
            une vibe, une œuvre à emporter.
          </p>

          {/* CTAs */}
          <div
            className={[
              "mt-9 flex flex-wrap gap-3",
              mounted ? "animate-[heroIn_900ms_ease-out_both] [animation-delay:320ms]" : "",
            ].join(" ")}
          >
            <a
              href="/reservation"
              className="rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-black hover:bg-white/90 transition"
            >
              Réserver un atelier
            </a>
            <a
              href="/planning"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur-md hover:bg-white/10 transition"
            >
              Voir le planning
            </a>
          </div>

          {/* bottom hint */}
          <div className="mt-10 flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">
              KAZART
            </p>

            <a
              href="#next"
              className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/55 hover:text-white/80 transition"
            >
              Scroll
              <span className="inline-block translate-y-[1px] group-hover:translate-y-[3px] transition">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* keyframes */}
      <style jsx>{`
        @keyframes heroIn {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}