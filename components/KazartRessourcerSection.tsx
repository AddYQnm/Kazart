
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function KazartRessourcerSection() {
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
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7EEE9] text-[#54151F]"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-[#EE9EB5]/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white/80 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">

        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-16">

          {/* TEXT */}
          <div
            className="order-2 md:order-1 md:col-span-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(25px)",
              transition:
                "opacity 900ms ease, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="max-w-[550px]">

              <h2 className="text-[clamp(36px,5vw,65px)] font-medium leading-[1.05] tracking-[-0.05em]">
                Te ressourcer
                <br />
                <span className="font-serif font-normal italic text-[#A43C59]">
                  différemment.
                </span>
              </h2>

              <p className="mt-8 text-base leading-8 text-[#54151F]/75 md:text-[17px]">
                Fini les sorties ordinaires — shopping, resto, ciné.
                Ici, on ajoute un peu de{" "}
                <span className="font-medium text-[#A43C59]">
                  paillettes
                </span>{" "}
                à ta vie grâce à des ateliers créatifs et des événements
                exclusifs.
              </p>

              <p className="mt-4 text-base leading-8 text-[#54151F]/75 md:text-[17px]">
                Tu viens comme tu es, tu crées à ton rythme et tu repars
                avec bien plus qu'une création : un vrai moment pour toi.
              </p>

              <Link
                href="/ateliers"
                className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#54151F] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#A43C59]"
              >
                Découvrir les ateliers
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>

            </div>
          </div>

          {/* IMAGE */}
          <div
            className="order-1 md:order-2 md:col-span-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition:
                "opacity 1000ms ease 150ms, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) 150ms",
            }}
          >
            <div className="relative mx-auto max-w-[500px]">

              {/* FRAME */}
              <div className="absolute -right-3 -top-3 h-full w-full rounded-[28px] border border-[#A43C59]/20 sm:-right-5 sm:-top-5" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#EE9EB5]/20 shadow-[0_25px_70px_rgba(84,21,31,0.12)]">
                <Image
                  src="/kazart/strip/02.jpeg"
                  alt="Un moment de création chez KAZART"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  sizes="(min-width: 768px) 45vw, 100vw"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
