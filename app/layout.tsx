import "./globals.css";

import KazartFooter from "../components/KazartFooter";


export const metadata = {
  title: "KAZART — Ateliers créatifs Rouen",
  description: "Association KAZART à Rouen — ateliers créatifs & réservation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-black text-white">
        
        {children}
        <KazartFooter />
      </body>
    </html>
  );
}