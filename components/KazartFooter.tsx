
import Link from "next/link";

const EMAIL = "kazartunique@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/";
const TIKTOK_URL = "https://www.tiktok.com/";

export default function KazartFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#32090C]">
      {/* Ambiance */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#54151F] via-[#32090C] to-[#240609]" />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#A43C59]/15 blur-[130px]" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#EE9EB5]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          {/* Présentation */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-block text-3xl font-semibold tracking-[-0.06em] text-[#F7EEE9] transition-colors hover:text-[#EE9EB5]"
            >
              KAZART<span className="text-[#EE9EB5]">.</span>
            </Link>

            <p className="mt-6 max-w-[42ch] text-sm leading-7 text-[#F7EEE9]/70">
              Des ateliers créatifs, des rencontres et des moments à partager.
              KAZART donne vie à tes idées et t'invite à explorer ta créativité
              à Rouen.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#EE9EB5] px-5 py-3 text-xs font-medium text-[#32090C] transition-all duration-300 hover:bg-[#F7EEE9]"
              >
                Nous écrire
                <span>↗</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram KAZART"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#F7EEE9] transition-all duration-300 hover:border-[#EE9EB5] hover:bg-[#EE9EB5] hover:text-[#32090C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>

              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok KAZART"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#F7EEE9] transition-all duration-300 hover:border-[#EE9EB5] hover:bg-[#EE9EB5] hover:text-[#32090C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M19.6 7.2a5.7 5.7 0 0 1-3.5-1.2v7.1a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.2a2.6 2.6 0 1 0 1.4 2.3V2.5h3.1a5.7 5.7 0 0 0 3.5 3.5v3.2Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3 md:pl-10">
            <div>
              <h3 className="text-xs font-semibold text-[#EE9EB5]">
                Découvrir
              </h3>

              <div className="mt-6 grid gap-4">
                <FooterLink href="/planning" label="Planning" />
                <FooterLink href="/reservation" label="Réservation" />
                <FooterLink href="/privatisation" label="Privatisation" />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#EE9EB5]">
                KAZART
              </h3>

              <div className="mt-6 grid gap-4">
                <FooterLink href="/qui-sommes-nous" label="Notre histoire" />
                <FooterLink href="/contact" label="Contact" />
              </div>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="text-xs font-semibold text-[#EE9EB5]">
                Informations
              </h3>

              <div className="mt-6 grid gap-4 text-sm leading-relaxed text-[#F7EEE9]/65">
                <p>Rouen, Normandie</p>
                <p>Ateliers sur réservation</p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all transition-colors hover:text-[#EE9EB5]"
                >
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div className="mt-16 border-t border-white/15 pt-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#F7EEE9]/50">
              © {new Date().getFullYear()} KAZART. Tous droits réservés.
            </p>

            <Link
              href="/"
              className="text-xs text-[#F7EEE9]/60 transition-colors hover:text-[#EE9EB5]"
            >
              Retour à l'accueil ↑
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="w-fit text-sm text-[#F7EEE9]/65 transition-all duration-300 hover:translate-x-1 hover:text-[#EE9EB5]"
    >
      {label}
    </Link>
  );
}
