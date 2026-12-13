
"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "Comment réserver un atelier ?",
    a: "Choisis un atelier puis remplis le formulaire de réservation. L’acompte PayPal permet de confirmer ta place. Tu reçois ensuite une confirmation par email.",
  },
  {
    q: "L’acompte PayPal est-il remboursable ?",
    a: "Sauf mention contraire, l’acompte permet de bloquer ta place. En cas d’empêchement, contacte-nous rapidement : nous étudierons les possibilités selon les places disponibles et la date de l’atelier.",
  },
  {
    q: "Dois-je avoir un niveau en art ?",
    a: "Pas du tout ! Les ateliers sont accessibles aux débutants comme aux personnes déjà créatives. Nous te guidons étape par étape et chacun avance à son rythme.",
  },
  {
    q: "Que faut-il apporter ?",
    a: "Rien de particulier : tout le matériel nécessaire est fourni. Viens simplement avec une tenue confortable, idéalement une tenue qui ne craint pas les petites taches de peinture.",
  },
  {
    q: "Puis-je privatiser un atelier ?",
    a: "Oui ! Pour un anniversaire, un EVJF, un team building ou un événement privé, contacte-nous avec la date souhaitée et le nombre de participants.",
  },
];

export default function KazartFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#F7EEE9]">
      {/* Lumières d'ambiance */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#EE9EB5]/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white/80 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        {/* En-tête */}
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <h2 className="text-[clamp(54px,8vw,112px)] font-semibold leading-[0.86] tracking-[-0.065em] text-[#32090C]">
              Vos
              <br />
              <span className="font-serif font-normal italic text-[#A43C59]">
                questions.
              </span>
            </h2>
          </div>

          <p className="max-w-md pb-2 text-sm leading-7 text-[#54151F]/75 md:justify-self-end">
            Tout ce qu'il faut savoir avant de participer à un atelier KAZART.
            Et si tu ne trouves pas ta réponse, nous sommes là pour t'aider.
          </p>
        </div>

        {/* Questions */}
        <div className="mt-14 border-t border-[#54151F]/15 md:mt-20">
          {FAQ.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={item.q}
                className="border-b border-[#54151F]/15"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-8"
                >
                  <div className="flex items-center gap-5 md:gap-8">
                    <span className="hidden font-serif text-sm italic text-[#A43C59]/60 sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={[
                        "text-base font-medium tracking-tight transition-colors duration-300 md:text-xl",
                        isOpen
                          ? "text-[#A43C59]"
                          : "text-[#32090C] group-hover:text-[#A43C59]",
                      ].join(" ")}
                    >
                      {item.q}
                    </span>
                  </div>

                  <span
                    className={[
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "rotate-45 border-[#A43C59] bg-[#A43C59] text-white"
                        : "border-[#54151F]/20 bg-white/50 text-[#54151F] group-hover:border-[#A43C59] group-hover:text-[#A43C59]",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                    >
                      <path
                        d="M12 5V19M5 12H19"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={[
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-7 pr-12 text-sm leading-7 text-[#54151F]/75 md:pb-9 md:pl-[52px] md:text-[15px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact */}
        <div className="mt-12 flex flex-col gap-6 rounded-[24px] bg-[#54151F] p-7 md:mt-16 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h3 className="font-serif text-2xl italic text-[#F7EEE9] md:text-3xl">
              Une question en particulier ?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F7EEE9]/70">
              Écris-nous, nous serons ravies de te répondre.
            </p>
          </div>

          <a
            href="mailto:kazartunique@gmail.com"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#EE9EB5] px-6 py-3.5 text-sm font-medium text-[#32090C] transition-all duration-300 hover:bg-[#F7EEE9]"
          >
            Nous contacter
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
