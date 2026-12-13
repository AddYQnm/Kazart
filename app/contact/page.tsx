
"use client";

import { FormEvent, useState } from "react";
import NavbarKazart from "@/components/NavbarKazart";

const faqs = [
  {
    question: "Comment participer à un atelier ?",
    answer:
      "Découvre nos ateliers, choisis celui qui te plaît et réserve directement ta place sur notre site.",
  },
  {
    question: "Peut-on organiser un atelier privé ?",
    answer:
      "Tu souhaites organiser un moment créatif entre amis, en famille ou en équipe ? Écris-nous pour discuter de ton projet.",
  },
  {
    question: "Comment proposer une collaboration ?",
    answer:
      "Nous sommes toujours ravis de découvrir de nouvelles idées et de rencontrer des personnes créatives. Présente-nous ton projet !",
  },
];

function Doodle({
  color = "#32090C",
  className = "",
  type = "flower",
}: {
  color?: string;
  className?: string;
  type?: "flower" | "scribble" | "arrow" | "star" | "wave";
}) {
  return (
    <svg
      viewBox="0 0 160 130"
      fill="none"
      className={`pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {type === "flower" && (
        <>
          <path
            d="M80 10 C91 42 110 43 143 37 C116 57 118 78 145 103 C112 91 94 99 80 125 C67 93 47 88 15 101 C39 75 40 56 15 34 C47 45 67 39 80 10Z"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="67" r="10" stroke={color} strokeWidth="2.5" />
        </>
      )}

      {type === "scribble" && (
        <path
          d="M10 80 C20 15 60 15 52 60 S95 110 102 55 S145 15 150 65 C155 105 115 120 90 91 C65 63 35 120 10 80Z"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {type === "arrow" && (
        <>
          <path
            d="M10 105 C45 95 50 42 119 35"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M95 19 L120 34 L101 56"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {type === "star" && (
        <path
          d="M80 5 C87 43 98 51 143 65 C99 70 88 83 80 125 C71 83 58 71 15 65 C57 55 71 43 80 5Z"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {type === "wave" && (
        <>
          <path
            d="M5 42 C28 5 48 88 75 46 S118 10 155 48"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M5 78 C28 41 48 124 75 82 S118 46 155 84"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function HandUnderline({
  color = "#32090C",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 300 25"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 17 C55 3 98 23 151 12 C207 1 250 13 294 5"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.12em]">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setFeedback("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }

      setSuccess(true);
      setFeedback("Ton message a bien été envoyé. Merci !");
      form.reset();
    } catch (error) {
      setSuccess(false);
      setFeedback(
        error instanceof Error
          ? error.message
          : "Impossible d'envoyer ton message. Réessaie."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="overflow-hidden bg-[#F7EEE9] text-[#32090C]">
        
        <NavbarKazart />

      {/* HERO */}
      <section className="relative flex min-h-[720px] flex-col justify-center overflow-hidden bg-[#32090C] px-6 pb-20 pt-36 text-[#F7EEE9] md:min-h-[850px] md:px-16">

        <div className="absolute -right-36 top-12 h-[420px] w-[420px] rounded-full border border-[#EE9EB5]/30 md:-right-20 md:top-0 md:h-[700px] md:w-[700px]" />

        <div className="absolute -right-10 top-36 h-[300px] w-[300px] rounded-full bg-[#54151F] md:right-20 md:top-24 md:h-[500px] md:w-[500px]" />

        <Doodle
          color="#EE9EB5"
          type="flower"
          className="absolute right-[13%] top-[15%] z-10 w-24 rotate-12 md:w-40"
        />

        <Doodle
          color="#EE9EB5"
          type="scribble"
          className="absolute bottom-28 right-[7%] z-10 w-32 -rotate-12 md:w-48"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1450px]">

          <p className="mb-10 text-xs tracking-wide text-[#EE9EB5]">
            Une envie de nous écrire ?
          </p>

          <h1 className="max-w-6xl text-[17vw] font-black uppercase leading-[0.8] tracking-[-0.09em] md:text-[11vw]">
            ON A
            <br />
            QUELQUE
            <br />
            <span className="relative inline-block font-serif font-normal italic text-[#EE9EB5]">
              chose
              <HandUnderline
                color="#EE9EB5"
                className="absolute -bottom-3 left-0 w-full"
              />
            </span>
            <br />
            À SE DIRE ?
          </h1>

          <div className="mt-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

            <p className="max-w-sm text-sm leading-7 text-[#F7EEE9]/70 md:text-base">
              Une question, une idée ou un projet ?
              On adore les nouvelles rencontres.
              Raconte-nous ce que tu as en tête.
            </p>

            <a
              href="#formulaire"
              className="group flex w-fit items-center gap-5 rounded-full bg-[#EE9EB5] px-8 py-5 text-xs font-bold uppercase tracking-wider text-[#32090C] transition hover:-translate-y-1 hover:bg-[#F7EEE9]"
            >
              ÉCRIRE UN MESSAGE
              <span className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>

          </div>
        </div>

        <div className="absolute bottom-8 left-6 text-[10px] tracking-widest text-[#EE9EB5]/60 md:left-16">
          ROUEN · FRANCE
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#EE9EB5] px-6 py-28 md:px-16 md:py-40">

        <Doodle
          color="#54151F"
          type="wave"
          className="absolute right-8 top-12 w-28 rotate-12 md:right-24 md:top-20 md:w-48"
        />

        <Doodle
          color="#54151F"
          type="star"
          className="absolute bottom-12 left-6 w-20 -rotate-12 md:left-20 md:w-32"
        />

        <div className="relative mx-auto max-w-[1300px]">

          <h2 className="max-w-6xl text-[13vw] font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-[8vw]">
            LES BELLES
            <br />
            HISTOIRES
            <br />
            <span className="font-serif font-normal italic text-[#54151F]">
              commencent
            </span>
            <br />
            PAR UN MESSAGE.
          </h2>

          <div className="mt-16 flex flex-col justify-between gap-10 md:flex-row md:items-end">

            <p className="max-w-md text-sm leading-8 text-[#32090C]/75 md:text-base">
              Chez KAZART, nous croyons aux rencontres, aux idées
              spontanées et aux moments qui nous rapprochent.
              Chaque projet mérite qu'on prenne le temps d'en parler.
            </p>

            <p className="max-w-xs text-sm leading-7 text-[#32090C]/65">
              Alors, que tu souhaites participer à un atelier,
              collaborer avec nous ou simplement dire bonjour,
              notre porte est ouverte.
            </p>

          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section
        id="formulaire"
        className="relative overflow-hidden bg-[#54151F] px-6 py-24 text-[#F7EEE9] md:px-16 md:py-36"
      >

        <div className="absolute -left-52 top-24 h-[500px] w-[500px] rounded-full bg-[#A43C59] opacity-40 blur-[2px] md:-left-72 md:h-[800px] md:w-[800px]" />

        <div className="absolute -right-48 bottom-[-200px] h-[500px] w-[500px] rounded-full border border-[#EE9EB5]/30 md:h-[700px] md:w-[700px]" />

        <Doodle
          color="#EE9EB5"
          type="flower"
          className="absolute right-8 top-10 z-10 w-24 rotate-12 md:right-24 md:top-16 md:w-36"
        />

        <Doodle
          color="#EE9EB5"
          type="scribble"
          className="absolute bottom-12 left-8 z-10 w-32 -rotate-12 md:left-24 md:w-48"
        />

        <div className="relative z-10 mx-auto grid max-w-[1350px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <div className="flex flex-col justify-between">

            <div>
              <h2 className="text-[17vw] font-black uppercase leading-[0.8] tracking-[-0.09em] md:text-[9vw] lg:text-[7vw]">
                ALORS,
                <br />
                <span className="font-serif font-normal italic text-[#EE9EB5]">
                  raconte
                </span>
                <br />
                NOUS !
              </h2>

              <HandUnderline
                color="#EE9EB5"
                className="mt-5 w-48 md:w-64"
              />

              <p className="mt-10 max-w-sm text-sm leading-8 text-[#F7EEE9]/70 md:text-base">
                On est tout ouïe. Remplis les quelques champs
                ci-contre et envoie-nous ton message.
                On a hâte de te lire !
              </p>
            </div>

            <div className="mt-16 border-t border-[#F7EEE9]/20 pt-8">

              <p className="mb-4 text-xs text-[#EE9EB5]">
                Tu peux aussi nous écrire directement :
              </p>

              <a
                href="mailto:kazartunique@gmail.com"
                className="text-base underline decoration-[#EE9EB5]/50 underline-offset-8 transition hover:text-[#EE9EB5] md:text-lg"
              >
                kazartunique@gmail.com ↗
              </a>

            </div>
          </div>

          {/* CARTE FORMULAIRE */}
          <div className="relative rounded-[30px] bg-[#F7EEE9] p-7 text-[#32090C] shadow-2xl md:rounded-[42px] md:p-12 lg:p-14">

            <Doodle
              color="#A43C59"
              type="star"
              className="absolute -right-7 -top-9 w-20 rotate-12 md:-right-10 md:-top-12 md:w-28"
            />

            <h3 className="mb-12 max-w-md text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              On t'écoute !
            </h3>

            <form onSubmit={handleSubmit} className="space-y-9">

              <div className="grid gap-8 sm:grid-cols-2">

                <Field label="Ton nom *">
                  <input
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Nom et prénom"
                    className="w-full border-b border-[#32090C]/30 bg-transparent py-4 text-sm outline-none placeholder:text-[#32090C]/40 transition focus:border-[#A43C59]"
                  />
                </Field>

                <Field label="Ton adresse e-mail *">
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    placeholder="ton@email.com"
                    className="w-full border-b border-[#32090C]/30 bg-transparent py-4 text-sm outline-none placeholder:text-[#32090C]/40 transition focus:border-[#A43C59]"
                  />
                </Field>

              </div>

              <Field label="Le sujet *">
                <input
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  placeholder="De quoi souhaites-tu parler ?"
                  className="w-full border-b border-[#32090C]/30 bg-transparent py-4 text-sm outline-none placeholder:text-[#32090C]/40 transition focus:border-[#A43C59]"
                />
              </Field>

              <Field label="Ton message *">
                <textarea
                  name="message"
                  required
                  maxLength={5000}
                  rows={5}
                  placeholder="Écris-nous quelques mots..."
                  className="w-full resize-y border-b border-[#32090C]/30 bg-transparent py-4 text-sm outline-none placeholder:text-[#32090C]/40 transition focus:border-[#A43C59]"
                />
              </Field>

              <div className="flex flex-col gap-5 pt-3 sm:flex-row sm:items-center sm:justify-between">

                <p className="max-w-[200px] text-xs leading-5 text-[#32090C]/50">
                  Nous te répondrons dès que possible.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex items-center justify-center gap-5 rounded-full bg-[#32090C] px-8 py-5 text-xs font-bold uppercase tracking-widest text-white transition hover:-translate-y-1 hover:bg-[#54151F] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "ENVOI EN COURS..." : "ENVOYER LE MESSAGE"}
                  <span className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </button>

              </div>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-4 text-sm ${
                    success
                      ? "bg-green-100 text-green-900"
                      : "bg-red-100 text-red-900"
                  }`}
                >
                  {feedback}
                </p>
              )}

            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative overflow-hidden bg-[#F7EEE9] px-6 py-28 md:px-16 md:py-36">

        <Doodle
          color="#A43C59"
          type="scribble"
          className="absolute right-8 top-12 w-28 rotate-12 md:right-24 md:w-44"
        />

        <div className="mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <h2 className="text-[16vw] font-black uppercase leading-[0.8] tracking-[-0.09em] md:text-[8vw]">
              DES
              <br />
              QUESTIONS
              <br />
              <span className="font-serif font-normal italic text-[#A43C59]">
                ?
              </span>
            </h2>

            <p className="mt-10 max-w-sm text-sm leading-8 text-[#32090C]/60">
              Tu trouveras peut-être déjà ta réponse ici.
              Sinon, n'hésite surtout pas à nous écrire.
            </p>
          </div>

          <div className="space-y-4">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-[#54151F]/25 py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold md:text-lg">
                  {faq.question}

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#54151F]/30 text-xl transition group-open:rotate-45 group-open:bg-[#54151F] group-open:text-white">
                    +
                  </span>
                </summary>

                <p className="max-w-xl pb-3 pt-6 text-sm leading-8 text-[#32090C]/65">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>
        </div>
      </section>

      {/* DERNIÈRE SECTION */}
      <section className="relative overflow-hidden bg-[#EE9EB5] px-6 py-28 text-center md:px-16 md:py-40">

        <Doodle
          color="#32090C"
          type="flower"
          className="absolute left-8 top-10 w-20 -rotate-12 md:left-24 md:top-16 md:w-36"
        />

        <Doodle
          color="#32090C"
          type="wave"
          className="absolute bottom-8 right-6 w-32 rotate-12 md:right-24 md:w-48"
        />

        <div className="relative mx-auto max-w-5xl">

          <h2 className="text-[17vw] font-black uppercase leading-[0.8] tracking-[-0.09em] md:text-[10vw]">
            À TRÈS
            <br />
            <span className="font-serif font-normal italic">
              bientôt !
            </span>
          </h2>

          <p className="mx-auto mt-10 max-w-md text-sm leading-8 text-[#32090C]/70 md:text-base">
            En attendant de te lire, viens découvrir
            nos prochains ateliers et nos univers créatifs.
          </p>

          <a
            href="/ateliers"
            className="mt-10 inline-flex items-center gap-5 rounded-full bg-[#32090C] px-9 py-5 text-xs font-bold uppercase tracking-widest text-white transition hover:-translate-y-1 hover:bg-[#54151F]"
          >
            DÉCOUVRIR LES ATELIERS
            <span>↗</span>
          </a>

        </div>
      </section>

    </main>
  );
}
