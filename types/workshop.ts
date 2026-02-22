export type Workshop = {
  id: string;
  title: string;
  subtitle?: string; // ex: "Bento Cake"
  dateISO: string;   // "2026-02-14T14:00:00+01:00"
  duration?: string; // "2h"
  priceEUR: number;  // 45
  location: string;  // "Rouen"
  image: string;     // URL ou /public/...
  tag?: string;      // "Nouveau", "Complet", etc.
  description?: string;
  bookingUrl?: string; // lien HelloAsso/GoogleForm/etc
};
