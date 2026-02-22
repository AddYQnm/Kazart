import Link from "next/link";

export default function HeaderKazart() {
  return (
    <header className="bg-black text-white border-b border-white/15">
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-extrabold tracking-tight text-lg">
          KAZART
        </Link>

        <nav className="hidden md:flex gap-8 text-xs uppercase tracking-widest text-white/70">
          <Link href="#sommaire">Sommaire</Link>
          <Link href="/planning">Planning</Link>
          <Link href="/privatisation">Privatisation</Link>
          <Link href="/infos">Info</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link
          href="/planning"
          className="border border-white px-4 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black"
        >
          Réserver
        </Link>
      </div>
    </header>
  );
}