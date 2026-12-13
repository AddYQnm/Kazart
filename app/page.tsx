"use client";

import { useState } from "react";




import KazartIntro from "@/components/KazartIntro";
import { HeroFullBg } from "@/components/HeroFullBg";

import ScrollRevealText from "@/components/ScrollRevealText";
import KazartImageStrip from "@/components/KazartImageStrip";
import KazartQuiSommesNous from "@/components/KazartQuiSommesNous";
import NavbarKazart from "@/components/NavbarKazart";
import KazartAteliers from "@/components/KazartAteliers";
import KazartRessourcerSection from "@/components/KazartRessourcerSection";
import KazartPhotoMarquee from "@/components/KazartPhotoMarquee";
import KazartFAQ from "@/components/KazartFAQ";
import KazartInstagramSection from "@/components/KazartInstagramSection";
import { Atelier } from "@/data/ateliers";
import KazartFooter from "@/components/KazartFooter";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Atelier | null>(null);

  const onReserve = (atelier: Atelier) => {
    setSelected(atelier);
    setOpen(true);
  };

  return (
    <main id="sommaire" className="min-h-screen bg-black text-white">
      <KazartIntro />
<NavbarKazart />
      {/* HERO (tu dis que tu l’as déjà -> remplace ce bloc) */}
   <HeroFullBg />

      {/* REJOINS NOUS */}

  <section className="bg-[#4a0f12] py-16">
      <p className="mx-auto mb-4 max-w-7xl px-6 text-center text-[11px] tracking-[0.22em] text-white/70">
        À PROPOS DE KAZART
      </p>

      <ScrollRevealText
        as="h2"
        text="KAZART propose des ateliers créatifs pour explorer, apprendre et créer ensemble."
        className="text-white font-semibold uppercase tracking-tight leading-[0.95] text-[clamp(28px,4.4vw,56px)]"
        start={0.9}
        end={0.25}
      />
    </section>
    <KazartImageStrip />
    <KazartQuiSommesNous />
      {/* ATELIERS */}

    <KazartAteliers />

    <KazartRessourcerSection />

   <KazartPhotoMarquee />

    <KazartInstagramSection />

     <KazartFAQ />
     <KazartFooter />
    </main>
    
  );
}