// src/data/ateliers.ts
export type Atelier = {
  id: string;
  title: string;
  price: string;
  image: string;
  isSoldOut?: boolean;
};

export const ateliersDuMois: Atelier[] = [
  {
    id: "1",
    title: "Pilates & RnB",
    price: "35,00€",
    image: "/kazart/11.jpeg",
  },
  {
    id: "2",
    title: "Initiation Pole Dance",
    price: "32,00€",
    image: "/kazart/12.jpeg",
    isSoldOut: true,
  },
  {
    id: "3",
    title: "Masterclass Catwalk Débutante",
    price: "69,99€",
    image: "/kazart/13.jpeg",
  },
    {
    id: "4",
    title: "Masterclass Catwalk Débutante",
    price: "69,99€",
    image: "/kazart/14.jpeg",
  },
    {
    id: "5",
    title: "Masterclass Catwalk Débutante",
    price: "69,99€",
    image: "/kazart/15.jpeg",
  },
];