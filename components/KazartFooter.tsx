// app/components/KazartFooter.tsx
import Link from "next/link";

export default function KazartFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0c]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.95)_85%)] opacity-90" />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[url('/noise.png')] bg-repeat" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/90">
              KAZART
            </div>
            <p className="mt-4 max-w-[48ch] text-white/70 text-sm leading-relaxed">
              Ateliers créatifs & événements pour ajouter un peu de paillettes à la vie.
              Paris et alentours — sur réservation.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:tiegoquenum@gmail.com"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/75 hover:bg-white/10 hover:text-white transition"
              >
                Mail
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/75 hover:bg-white/10 hover:text-white transition"
              >
                Instagram
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/75 hover:bg-white/10 hover:text-white transition"
              >
                TikTok
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                  Site
                </div>
                <div className="mt-4 grid gap-2">
                  <FooterLink href="/planning" label="Planning" />
                  <FooterLink href="/reservation" label="Réservation" />
                  <FooterLink href="/privatisation" label="Privatisation" />
                  <FooterLink href="/qui-sommes-nous" label="Qui sommes-nous" />
                  <FooterLink href="/contact" label="Contact" />
                </div>
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                  Infos
                </div>
                <div className="mt-4 grid gap-2 text-white/70 text-sm">
                  <div>Rouen • Sur réservation</div>
                  <div>Acompte PayPal pour valider</div>
                  <div>Confirmation par email</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-white/10" />

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">
            © {new Date().getFullYear()} KAZART
          </div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">
            Designed with love • Minimal • Fashion
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-white/70 hover:text-white transition text-sm"
    >
      {label}
    </Link>
  );
}