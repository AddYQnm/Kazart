
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function HeroFullBg() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();

      const x = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const y = (e.clientY - (rect.top + rect.height / 2)) / rect.height;

      section.style.setProperty("--px", `${x * 8}px`);
      section.style.setProperty("--py", `${y * 6}px`);
    };

    window.addEventListener("mousemove", onMove);

    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#19090d]"
      style={
        {
          "--px": "0px",
          "--py": "0px",
        } as React.CSSProperties
      }
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-[-10px] translate-x-[var(--px)] translate-y-[var(--py)] transition-transform duration-300 ease-out">
        <Image
          src="/kazart/hero.jpg"
          alt="Atelier créatif KAZART"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#21090e]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#19090d]/85 via-[#19090d]/20 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#32090c]/30 via-transparent to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-[100svh] items-end">
        <div className="mx-auto w-full max-w-7xl px-6 pb-16 md:pb-24">

          {/* HEADLINE */}
          <h1
            className={[
              "max-w-5xl text-white",
              "font-semibold tracking-[-0.055em] leading-[0.91]",
              "text-[clamp(46px,7.5vw,108px)]",
              mounted ? "animate-[heroIn_900ms_ease-out_both]" : "",
            ].join(" ")}
          >
            Une parenthèse
            <br />
            <span className="font-serif font-normal italic text-[#f0b5c5]">
              créative.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className={[
              "mt-7 max-w-lg text-[#fff8f5]/80",
              "text-[15px] leading-7 md:text-base",
              mounted
                ? "animate-[heroIn_900ms_ease-out_both] [animation-delay:150ms]"
                : "",
            ].join(" ")}
          >
            Des ateliers pour te ressourcer autrement : une parenthèse
            créative, une vibe, une œuvre à emporter.
          </p>

          {/* ACTIONS */}
          <div
            className={[
              "mt-9 flex flex-wrap gap-3",
              mounted
                ? "animate-[heroIn_900ms_ease-out_both] [animation-delay:300ms]"
                : "",
            ].join(" ")}
          >
            <a
              href="/reservation"
              className="inline-flex items-center justify-center rounded-full bg-[#ee9eb5] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#32090c] transition duration-300 hover:bg-[#f7eee9] hover:-translate-y-0.5"
            >
              Réserver un atelier
            </a>

            <a
              href="/planning"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md transition duration-300 hover:border-[#ee9eb5] hover:bg-[#ee9eb5]/15 hover:-translate-y-0.5"
            >
              Voir le planning
            </a>
          </div>

        </div>
      </div>

      {/* ANIMATION */}
      <style jsx>{`
        @keyframes heroIn {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
