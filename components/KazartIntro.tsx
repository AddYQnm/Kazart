/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const LETTERS = [
  { src: "/kazart/K.png", alt: "K" },
  { src: "/kazart/A'.png", alt: "A" },
  { src: "/kazart/Z.png", alt: "Z" },
  { src: "/kazart/A''.png", alt: "A" },
  { src: "/kazart/R.png", alt: "R" },
  { src: "/kazart/T.png", alt: "T" },
];

export default function KazartIntro() {
  const introRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const shineRef = useRef<HTMLDivElement | null>(null);

  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false); // évite le flash avant GSAP

  useLayoutEffect(() => {
    if (!introRef.current || !logoRef.current) return;

    // lock scroll
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const introEl = introRef.current;
    const logoEl = logoRef.current;

    // IMPORTANT: hide everything BEFORE first paint (fix the "KAZART already shown" bug)
    const letters = introEl.querySelectorAll<HTMLImageElement>(".letter");
    gsap.set(introEl, { autoAlpha: 1 });
    gsap.set(letters, {
      y: () => gsap.utils.random(-520, -320),
      rotation: () => gsap.utils.random(-14, 14),
      opacity: 0,
      scaleX: 1,
      scaleY: 1,
      transformOrigin: "50% 100%",
    });
    gsap.set(logoEl, { y: 10, x: 0 });
    gsap.set(".enter-btn", { opacity: 0, y: 10 });
    gsap.set(".impact-flash", { opacity: 0 });
    gsap.set(".intro-vignette", { opacity: 0 });

    // now we can display container (no flash)
    setReady(true);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to(".intro-vignette", { opacity: 1, duration: 0.5, ease: "power2.out" }, 0);

      tl.to(letters, {
        opacity: 1,
        duration: 0.18,
        stagger: 0.07,
        ease: "power2.out",
      });

      tl.to(
        letters,
        {
          y: 0,
          rotation: 0,
          duration: 1.25,
          ease: "elastic.out(1, 0.35)",
          stagger: 0.1,
        },
        "<0.05"
      )
        .to(
          letters,
          {
            scaleY: 0.85,
            scaleX: 1.1,
            duration: 0.12,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.3"
        )
        .to(
          letters,
          {
            scaleY: 1.1,
            scaleX: 0.95,
            duration: 0.14,
            ease: "power2.out",
            stagger: 0.1,
          },
          "<0.1"
        )
        .to(
          letters,
          {
            scaleY: 1,
            scaleX: 1,
            duration: 0.2,
            ease: "power3.out",
            stagger: 0.1,
          },
          "<0.1"
        );

      tl.to(logoEl, { x: -7, duration: 0.045, ease: "power2.inOut" }, "-=0.35")
        .to(logoEl, { x: 7, duration: 0.055, ease: "power2.inOut" }, "<")
        .to(logoEl, { x: 0, duration: 0.06, ease: "power2.out" }, "<")
        .to(".impact-flash", { opacity: 0.35, duration: 0.06, ease: "power2.out" }, "-=0.25")
        .to(".impact-flash", { opacity: 0, duration: 0.25, ease: "power2.out" }, "<");

      tl.to(logoEl, { y: 0, duration: 0.35, ease: "power3.out" }, "-=0.25");

      if (shineRef.current) {
        tl.fromTo(
          shineRef.current,
          { x: "-140%", opacity: 0 },
          { x: "140%", opacity: 1, duration: 0.85, ease: "power2.inOut" },
          "-=0.25"
        ).to(shineRef.current, { opacity: 0, duration: 0.2 }, "<0.65");
      }

      tl.to(".enter-btn", { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, "-=0.15");

      // close animation: "rideau" qui remonte (wipe up)
      const close = () => {
        // prevent double close
        (introEl as any).__closing = true;

        gsap
          .timeline({
            defaults: { ease: "power4.inOut" },
            onComplete: () => {
              setHidden(true);
              document.documentElement.style.overflow = prevOverflow;
            },
          })
          // small fade of UI
          .to([".enter-btn", ".helper-line"], { opacity: 0, duration: 0.2, ease: "power2.out" }, 0)
          .to(logoEl, { y: -10, opacity: 0, duration: 0.35, ease: "power2.out" }, 0.05)
          // curtain wipe (from bottom to top)
          .to(
            introEl,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.75,
            },
            0.05
          );
      };

      // expose close
      (introEl as any).__closeIntro = close;

      // close on click anywhere
      const onClick = (e: MouseEvent) => {
        e.preventDefault();
        if ((introEl as any).__closing) return;
        close();
      };

      // skip on space/enter
      const onKey = (e: KeyboardEvent) => {
        if ((introEl as any).__closing) return;
        if (e.code === "Space" || e.code === "Enter") close();
      };

      // subtle parallax
      const onMove = (e: MouseEvent) => {
        if ((introEl as any).__closing) return;
        const rect = introEl.getBoundingClientRect();
        const nx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
        const ny = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
        gsap.to(logoEl, { x: nx * 10, y: ny * 8, duration: 0.4, ease: "power3.out" });
        gsap.to(".intro-glow", { x: nx * 18, y: ny * 14, duration: 0.6, ease: "power3.out" });
      };

      window.addEventListener("keydown", onKey);
      introEl.addEventListener("click", onClick);
      window.addEventListener("mousemove", onMove);

      return () => {
        window.removeEventListener("keydown", onKey);
        introEl.removeEventListener("click", onClick);
        window.removeEventListener("mousemove", onMove);
      };
    }, introEl);

    return () => {
      ctx.revert();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  if (hidden) return null;

  const closeIntro = () => {
    const introEl = introRef.current as any;
    const fn = introEl?.__closeIntro;
    if (typeof fn === "function" && !introEl.__closing) fn();
  };

  return (
    <div
      ref={introRef}
      // clipPath set here so the "curtain" (wipe up) can animate cleanly
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className={[
        "fixed inset-0 z-[9999] grid place-items-center bg-[#070707] overflow-hidden",
        // hide until GSAP has set initial positions (fix flash)
        ready ? "opacity-100" : "opacity-0",
      ].join(" ")}
    >
      {/* cinematic background */}
      <div className="pointer-events-none absolute inset-0">
        {/* glow */}
        <div className="intro-glow absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 bg-red-600/20 blur-[140px]" />
        <div className="absolute -bottom-56 -left-40 h-[520px] w-[520px] bg-red-500/10 blur-[160px]" />
        {/* vignette */}
        <div className="intro-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.9)_85%)] opacity-70" />
        {/* film grain */}
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[url('/noise.png')] bg-repeat" />
        {/* impact flash */}
        <div className="impact-flash absolute inset-0 bg-white opacity-0" />
      </div>

      {/* logo */}
      <div className="relative grid place-items-center">
        <div
          ref={logoRef}
          className="relative flex items-end gap-0 translate-y-[10px] drop-shadow-[0_18px_35px_rgba(0,0,0,.65)]"
        >
          {/* shine overlay */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              ref={shineRef}
              className="absolute -inset-y-10 left-0 w-[55%] opacity-0"
              style={{
                background:
                  "linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.35) 45%, transparent 70%)",
                transform: "skewX(-18deg)",
                filter: "blur(0.5px)",
              }}
            />
          </div>

          {LETTERS.map((l, i) => (
            <Image
              key={l.src}
              src={l.src}
              alt={l.alt}
              width={260}
              height={260}
              priority
              // IMPORTANT: start hidden via CSS too (extra safety)
              className={[
                "letter opacity-0",
                "h-[clamp(92px,18vw,230px)] w-auto will-change-transform",
                i === 0 ? "" : "-ml-[32px]",
              ].join(" ")}
              style={{ zIndex: 10 + i }}
            />
          ))}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            closeIntro();
          }}
          className="enter-btn mt-10 border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md hover:bg-white/15"
        >
          Enter
        </button>

        <div className="helper-line mt-4 text-[11px] uppercase tracking-[0.22em] text-white/55">
          Clique pour entrer · Espace / Entrée
        </div>
      </div>
    </div>
  );
}