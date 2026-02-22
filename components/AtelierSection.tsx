"use client";

import Image from "next/image";
import { useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { ateliersDuMois, type Atelier } from "@/data/ateliers";

export function AteliersSection() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Atelier | null>(null);

  const onClick = (atelier: Atelier) => {
    if (atelier.isSoldOut) return;
    setSelected(atelier);
    setOpen(true);
  };

  return (
    <section id="ateliers" className="w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        {/* Titre section (discret, comme une boutique) */}
        <h2 className="mb-10 text-2xl font-medium tracking-tight">
          Ateliers
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4">
          {ateliersDuMois.map((atelier) => (
            <div key={atelier.id} className="space-y-3">
              {/* IMAGE / AFFICHE */}
              <button
                onClick={() => onClick(atelier)}
                className="group relative w-full overflow-hidden bg-black"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={atelier.image}
                    alt={atelier.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* BADGE ÉPUISÉ */}
                {atelier.isSoldOut && (
                  <span className="absolute left-2 top-2 bg-black px-2 py-1 text-[10px] uppercase tracking-wider text-white">
                    Épuisé
                  </span>
                )}

                {/* OVERLAY hover (léger) */}
                {!atelier.isSoldOut && (
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                )}
              </button>

              {/* TITRE */}
              <p className="text-sm font-normal text-white">
                {atelier.title}
              </p>

              {/* PRIX */}
              <p className="text-sm text-white/70">
                {atelier.price}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL EXISTANT */}
      <BookingModal
        open={open}
        onClose={() => setOpen(false)}
        atelier={selected}
      />
    </section>
  );
}