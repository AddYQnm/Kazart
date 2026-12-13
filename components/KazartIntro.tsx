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

  const closingRef = useRef(false);
  const prevOverflowRef = useRef("");

  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const introEl = introRef.current;
    const logoEl = logoRef.current;

    if (!introEl || !logoEl) return;

    prevOverflowRef.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const ctx = gsap.context((self) => {
      const q = self.selector;

      const letters = q?.(".letter");
      const enterBtn = q?.(".enter-btn");
      const helperLine = q?.(".helper-line");
      const impactFlash = q?.(".impact-flash");
      const vignette = q?.(".intro-vignette");
      const glow = q?.(".intro-glow");

      // reset clean
      gsap.killTweensOf("*");

      // initial states
      gsap.set(introEl, {
        autoAlpha: 1,
        clipPath: "inset(0% 0% 0% 0%)",
      });

      gsap.set(letters, {
        y: () => gsap.utils.random(-520, -320),
        rotation: () => gsap.utils.random(-14, 14),
        opacity: 0,
        scaleX: 1,
        scaleY: 1,
        transformOrigin: "50% 100%",
        force3D: true,
      });

      gsap.set(logoEl, {
        x: 0,
        y: 10,
        opacity: 1,
        force3D: true,
      });

      gsap.set(enterBtn, {
        opacity: 0,
        y: 10,
      });

      gsap.set(impactFlash, {
        opacity: 0,
      });

      gsap.set(vignette, {
        opacity: 0,
      });

      setReady(true);

      // MAIN TIMELINE
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      // vignette fade
      tl.to(
        vignette,
        {
          opacity: 1,
          duration: 0.5,
        },
        0
      );

      // letters fade in
      tl.to(
        letters,
        {
          opacity: 1,
          duration: 0.18,
          stagger: 0.07,
          ease: "power2.out",
        },
        0
      );

      // letters drop
      tl.to(
        letters,
        {
          y: 0,
          rotation: 0,
          duration: 1.25,
          ease: "elastic.out(1, 0.35)",
          stagger: 0.1,
        },
        0.1
      );

      // squash
      tl.to(
        letters,
        {
          scaleY: 0.85,
          scaleX: 1.1,
          duration: 0.12,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.3"
      );

      // overshoot
      tl.to(
        letters,
        {
          scaleY: 1.1,
          scaleX: 0.95,
          duration: 0.14,
          stagger: 0.1,
          ease: "power2.out",
        },
        "<0.08"
      );

      // settle
      tl.to(
        letters,
        {
          scaleY: 1,
          scaleX: 1,
          duration: 0.2,
          stagger: 0.1,
          ease: "power3.out",
        },
        "<0.08"
      );

      // impact shake
      tl.to(
        logoEl,
        {
          x: -7,
          duration: 0.04,
          ease: "power2.inOut",
        },
        "-=0.3"
      )
        .to(
          logoEl,
          {
            x: 7,
            duration: 0.05,
            ease: "power2.inOut",
          },
          "<"
        )
        .to(
          logoEl,
          {
            x: 0,
            duration: 0.06,
            ease: "power2.out",
          },
          "<"
        );

      // impact flash
      tl.to(
        impactFlash,
        {
          opacity: 0.35,
          duration: 0.06,
        },
        "-=0.22"
      ).to(
        impactFlash,
        {
          opacity: 0,
          duration: 0.25,
        },
        "<"
      );

      // logo settle
      tl.to(
        logoEl,
        {
          y: 0,
          duration: 0.35,
        },
        "-=0.2"
      );

      // shine
      if (shineRef.current) {
        tl.fromTo(
          shineRef.current,
          {
            x: "-140%",
            opacity: 0,
          },
          {
            x: "140%",
            opacity: 1,
            duration: 0.85,
            ease: "power2.inOut",
          },
          "-=0.2"
        ).to(
          shineRef.current,
          {
            opacity: 0,
            duration: 0.2,
          },
          "<0.65"
        );
      }

      // button
      tl.to(
        enterBtn,
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
        },
        "-=0.1"
      );

      // CLOSE FUNCTION
      const close = () => {
        if (closingRef.current) return;

        closingRef.current = true;

        gsap.killTweensOf([
          logoEl,
          introEl,
          enterBtn,
          helperLine,
          glow,
        ]);

        gsap.timeline({
          defaults: {
            ease: "power4.inOut",
          },
          onComplete: () => {
            document.documentElement.style.overflow =
              prevOverflowRef.current;

            setHidden(true);
          },
        })
          .to(
            [enterBtn, helperLine],
            {
              opacity: 0,
              duration: 0.2,
            },
            0
          )
          .to(
            logoEl,
            {
              y: -10,
              opacity: 0,
              duration: 0.35,
              ease: "power2.out",
            },
            0.05
          )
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

      // click
      const onClick = () => {
        close();
      };

      // keyboard
      const onKey = (e: KeyboardEvent) => {
        if (e.code === "Space" || e.code === "Enter") {
          e.preventDefault();
          close();
        }
      };

      // parallax
      const onMove = (e: MouseEvent) => {
        if (closingRef.current) return;

        const rect = introEl.getBoundingClientRect();

        const nx =
          (e.clientX - (rect.left + rect.width / 2)) / rect.width;

        const ny =
          (e.clientY - (rect.top + rect.height / 2)) / rect.height;

        gsap.to(logoEl, {
          x: nx * 10,
          y: ny * 8,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(glow, {
          x: nx * 18,
          y: ny * 14,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      // listeners
      introEl.addEventListener("click", onClick);
      window.addEventListener("keydown", onKey);
      window.addEventListener("mousemove", onMove);

      return () => {
        introEl.removeEventListener("click", onClick);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("mousemove", onMove);
      };
    }, introEl);

    return () => {
      ctx.revert();

      if (!closingRef.current) {
        document.documentElement.style.overflow =
          prevOverflowRef.current;
      }
    };
  }, []);

  if (hidden) return null;

  const closeIntro = () => {
    const introEl = introRef.current as any;
    introEl?.__closeIntro?.();
  };

  return (
    <div
      ref={introRef}
      className={[
        "fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-[#070707]",
        ready ? "opacity-100" : "opacity-0",
      ].join(" ")}
      style={{
        clipPath: "inset(0% 0% 0% 0%)",
      }}
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        {/* glow */}
        <div className="intro-glow absolute left-1/2 -top-40 h-[520px] w-[520px] -translate-x-1/2 bg-red-600/20 blur-[140px]" />

        <div className="absolute -bottom-56 -left-40 h-[520px] w-[520px] bg-red-500/10 blur-[160px]" />

        {/* vignette */}
        <div className="intro-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),transparent_60%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.9)_85%)] opacity-70" />

        {/* grain */}
        <div className="absolute inset-0 bg-[url('/noise.png')] bg-repeat opacity-[0.07] mix-blend-overlay" />

        {/* flash */}
        <div className="impact-flash absolute inset-0 bg-white opacity-0" />
      </div>

      {/* CONTENT */}
      <div className="relative grid place-items-center">
        {/* LOGO */}
        <div
          ref={logoRef}
          className="relative flex items-end gap-0 translate-y-[10px] drop-shadow-[0_18px_35px_rgba(0,0,0,.65)]"
        >
          {/* shine */}
          <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
            <div
              ref={shineRef}
              className="absolute left-0 -inset-y-10 w-[55%] opacity-0"
              style={{
                background:
                  "linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.35) 45%, transparent 70%)",
                transform: "skewX(-18deg)",
                filter: "blur(0.5px)",
              }}
            />
          </div>

          {/* letters */}
          {LETTERS.map((letter, i) => (
            <Image
              key={letter.src}
              src={letter.src}
              alt={letter.alt}
              width={260}
              height={260}
              priority
              draggable={false}
              className={[
                "letter opacity-0 select-none will-change-transform",
                "h-[clamp(92px,18vw,230px)] w-auto",
                i === 0 ? "" : "-ml-[32px] max-sm:-ml-[18px]",
              ].join(" ")}
              style={{
                zIndex: 10 + i,
              }}
            />
          ))}
        </div>

        {/* BUTTON */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            closeIntro();
          }}
          className="enter-btn mt-10 border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md transition-all duration-300 hover:bg-white/15"
        >
          Enter
        </button>

        {/* helper */}
        <div className="helper-line mt-4 text-[11px] uppercase tracking-[0.22em] text-white/55">
          Clique pour entrer · Espace / Entrée
        </div>
      </div>
    </div>
  );
}