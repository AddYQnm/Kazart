"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "Comment réserver un atelier ?",
    a: "Choisis un atelier puis remplis le formulaire. L’acompte PayPal valide ta place. Tu reçois une confirmation par email.",
  },
  {
    q: "L’acompte PayPal est-il remboursable ?",
    a: "Sauf mention contraire, l’acompte permet de bloquer ta place. En cas d’empêchement, contacte-nous rapidement : on fait au mieux selon les places et la date.",
  },
  {
    q: "Dois-je avoir un niveau en art ?",
    a: "Non. Les ateliers sont pensés pour débutants et curieux. On guide étape par étape, et chacun avance à son rythme.",
  },
  {
    q: "Que faut-il apporter ?",
    a: "Rien de particulier : le matériel est fourni. Viens simplement avec une tenue confortable (ou que tu n’as pas peur de salir).",
  },
  {
    q: "Puis-je privatiser un atelier ?",
    a: "Oui. Anniversaire, team building, EVJF/EVG, marque… Écris-nous avec la date et le nombre de personnes.",
  },
];

export default function KazartFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#4a0f12]">
      {/* mood bg */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.75)_85%)] opacity-70" />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[url('/noise.png')] bg-repeat" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
        {/* title style like your editorial */}
        <div className="flex items-end justify-between gap-6">
          <div className="text-white/70">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <path d="M10 10H34V34" stroke="currentColor" strokeWidth="2" />
              <path d="M34 10L10 34" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <div className="hidden md:block text-[10px] uppercase tracking-[0.22em] text-white/55">
            INFOS • KAZART
          </div>
        </div>

        <h2 className="mt-6 text-white/90 font-semibold tracking-tight leading-[0.85] text-[clamp(56px,9vw,140px)]">
          FAQ
        </h2>

        <div className="mt-4 text-[10px] uppercase tracking-[0.22em] text-white/60">
          réponses rapides
        </div>

        <div className="mt-6 h-px w-full bg-white/15" />

        <div className="mt-10 grid gap-3">
          {FAQ.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={f.q}
                className="rounded-3xl border border-white/12 bg-white/5 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-6"
                >
                  <div className="text-white/90 text-[13px] uppercase tracking-[0.16em]">
                    {f.q}
                  </div>
                  <div
                    className={[
                      "shrink-0 h-9 w-9 rounded-full border border-white/12 bg-black/10 grid place-items-center text-white/70 transition",
                      isOpen ? "rotate-45" : "rotate-0",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    +
                  </div>
                </button>

                <div
                  className={[
                    "grid transition-[grid-template-rows,opacity] duration-300",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden px-6 pb-6">
                    <p className="text-white/75 text-[14px] leading-relaxed max-w-[80ch]">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-white/70 text-sm">
          Une question ?{" "}
          <a href="mailto:tiegoquenum@gmail.com" className="text-white underline underline-offset-4">
            tiegoquenum@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}