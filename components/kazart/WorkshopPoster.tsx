"use client";

import Image from "next/image";
import { Workshop } from "@/types/workshop";

function formatDateFR(dateISO: string) {
  const d = new Date(dateISO);
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default function WorkshopPoster({ w }: { w: Workshop }) {
  const dateLabel = formatDateFR(w.dateISO);

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-sm backdrop-blur">
      <div className="relative aspect-[3/4] w-full">
        <Image
          src={w.image}
          alt={w.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/5" />
      </div>

      {/* Badge */}
      {w.tag && (
        <div className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {w.tag}
        </div>
      )}

      {/* Texte poster */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="text-xs uppercase tracking-wide text-white/80">
          {dateLabel} • {w.location}{w.duration ? ` • ${w.duration}` : ""}
        </p>

        <h3 className="mt-2 text-xl font-semibold leading-tight">
          {w.title}
        </h3>

        {w.subtitle && (
          <p className="mt-1 text-sm text-white/85">{w.subtitle}</p>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-sm">
            <span className="font-semibold">{w.priceEUR}€</span>
            <span className="text-white/75"> / personne</span>
          </div>

          <a
            href={w.bookingUrl || "#"}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90"
          >
            Réserver
          </a>
        </div>
      </div>
    </article>
  );
}
