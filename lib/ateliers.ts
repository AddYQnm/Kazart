// app/lib/ateliers.ts
export type Atelier = {
  slug: string;
  title: string;
  dateLabel: string;
  priceLabel: string;
  depositEUR: number; // acompte
  image: string;
  duration?: string;
  location?: string;
};

export const ATELIERS: Atelier[] = [
  {
    slug: "peinture-intuitive",
    title: "Peinture intuitive",
    dateLabel: "Samedi 23 mars",
    priceLabel: "45€",
    depositEUR: 15,
    image: "/kazart/ateliers/11.jpeg",
    duration: "1h30",
    location: "Paris",
  },
  {
    slug: "collage-textures",
    title: "Collage & textures",
    dateLabel: "Mercredi 27 mars",
    priceLabel: "40€",
    depositEUR: 12,
    image: "/kazart/ateliers/12.jpeg",
    duration: "1h30",
    location: "Paris",
  },
  {
    slug: "volume-matiere",
    title: "Volume & matière",
    dateLabel: "Samedi 30 mars",
    priceLabel: "55€",
    depositEUR: 18,
    image: "/kazart/ateliers/13.jpeg",
    duration: "2h",
    location: "Paris",
  },
];

export function getAtelier(slug: string) {
  return ATELIERS.find((a) => a.slug === slug) ?? null;
}