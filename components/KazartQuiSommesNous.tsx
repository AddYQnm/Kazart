
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function KazartQuiSommesNous() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7EEE9] text-[#54151F]"
    >
      {/* SOFT BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#EE9EB5]/15 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white/70 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">

        {/* TITLE */}
        <div
          className="mb-14 md:mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(25px)",
            transition: "all 900ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <h2 className="text-[clamp(43px,8vw,112px)] font-medium leading-[0.88] tracking-[-0.065em]">
            QUI SOMMES-
            <br />
            <span className="font-serif font-normal italic text-[#A43C59]">
              nous ?
            </span>
          </h2>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-16">

          {/* TEXT */}
          <div
            className="order-2 md:order-1 md:col-span-7"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition:
                "all 900ms cubic-bezier(0.16, 1, 0.3, 1) 150ms",
            }}
          >
            <div className="max-w-[570px]">

              <p className="text-xl font-medium leading-relaxed tracking-tight text-[#54151F] md:text-2xl">
                KAZART, c’est l’envie de faire de la création un moment que
                l’on partage.
              </p>

              <p className="mt-7 text-[15px] leading-8 text-[#54151F]/70 md:text-base">
                Ici, pas besoin d’être artiste ni de maîtriser une technique.
                On vient découvrir, essayer quelque chose de nouveau et surtout
                passer un bon moment.
              </p>

              <p className="mt-5 text-[15px] leading-8 text-[#54151F]/70 md:text-base">
                Chaque atelier est l’occasion de repartir avec une création,
                mais aussi avec une expérience.
              </p>

              {/* CTA */}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/ateliers"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#54151F] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#A43C59] hover:-translate-y-0.5"
                >
                  Découvrir nos ateliers
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>

                <Link
                  href="/reservation"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#54151F]/20 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#54151F] transition-all duration-300 hover:border-[#A43C59] hover:bg-white/60 hover:-translate-y-0.5"
                >
                  Réserver un atelier
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>
              </div>

            </div>
          </div>

          {/* PHOTO */}
          <div
            className="order-1 md:order-2 md:col-span-5"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition:
                "all 1000ms cubic-bezier(0.16, 1, 0.3, 1) 250ms",
            }}
          >
            <div className="relative mx-auto max-w-[480px]">
              {/* SOFT FRAME */}
              <div className="absolute -right-3 -top-3 h-full w-full rounded-[28px] border border-[#A43C59]/20 sm:-right-5 sm:-top-5" />

              <div className="relative overflow-hidden rounded-[24px] bg-[#EE9EB5]/20 shadow-[0_25px_70px_rgba(84,21,31,0.12)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/kazart/group.png"
                    alt="Le groupe KAZART"
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
