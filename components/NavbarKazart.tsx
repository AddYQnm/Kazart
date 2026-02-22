"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

type Item = { label: string; href: string };

const ITEMS: Item[] = [
  { label: "Planning", href: "/planning" },
  { label: "Réserver", href: "/reservation" },
  { label: "Privatisation", href: "/privatisation" },
  { label: "À propos", href: "/qui-sommes-nous" },
  { label: "Contact", href: "/contact" },
];

export default function NavbarKazart() {
  const pathname = usePathname();
  const [detached, setDetached] = useState(false);
  const [open, setOpen] = useState(false);

  const activeHref = useMemo(() => {
    const exact = ITEMS.find((i) => i.href === pathname);
    if (exact) return exact.href;
    const starts = ITEMS.find((i) => i.href !== "/" && pathname?.startsWith(i.href));
    return starts?.href ?? null;
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setDetached(window.scrollY > 18);
      if (window.scrollY > 40) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      {/* pointer-events-none sur le header, puis on réactive sur la nav */}
      <div className={["transition-all duration-300", detached ? "pt-3" : "pt-0"].join(" ")}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            className={[
              "pointer-events-auto", // réactive les clics
              "relative flex h-14 items-center justify-between gap-4",
              "transition-all duration-300",
              detached
                ? [
                    "rounded-2xl",
                    "bg-black/35",
                    "backdrop-blur-xl",
                    "border border-white/12",
                    "shadow-[0_18px_55px_rgba(0,0,0,0.45)]",
                    "px-4",
                  ].join(" ")
                : [
                    // IMPORTANT : pas de border-b qui “coupe” visuellement le hero
                    "rounded-2xl",
                    "bg-black/20",
                    "backdrop-blur-md",
                    "border border-white/10",
                    "shadow-[0_10px_35px_rgba(0,0,0,0.25)]",
                    "px-4",
                  ].join(" "),
            ].join(" ")}
          >
            {/* Brand */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-7 w-7">
                <Image
                  src="/kazart/logo.png"
                  alt="Kazart"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/90">
                KAZART
              </span>
            </Link>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-6">
              {ITEMS.slice(0, 4).map((it) => {
                const active = activeHref === it.href;
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    className={[
                      "text-[11px] uppercase tracking-[0.22em] transition",
                      active ? "text-white" : "text-white/70 hover:text-white",
                      "relative",
                      "after:absolute after:left-0 after:-bottom-2 after:h-px after:w-full after:bg-white/70 after:origin-left after:transition-transform",
                      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                    ].join(" ")}
                  >
                    {it.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <Link
                href="/reservation"
                className="hidden md:inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 hover:bg-white/15 transition"
              >
                Réserver
              </Link>

              <Link
                href="/contact"
                className="hidden md:inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-white/70 hover:text-white hover:bg-white/10 transition"
              >
                Contact
              </Link>

              <button
                type="button"
                aria-label="Ouvrir le menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="md:hidden inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 hover:bg-white/15 transition"
              >
                Menu
              </button>
            </div>

            {/* Mobile panel */}
            <div
              className={[
                "md:hidden absolute left-0 right-0 top-[calc(100%+10px)]",
                "transition-all duration-300",
                open ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2",
              ].join(" ")}
            >
              <div className="rounded-2xl border border-white/12 bg-black/55 backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.45)] overflow-hidden">
                <div className="p-2">
                  {ITEMS.map((it) => {
                    const active = activeHref === it.href;
                    return (
                      <Link
                        key={it.href}
                        href={it.href}
                        onClick={() => setOpen(false)}
                        className={[
                          "flex items-center justify-between rounded-xl px-4 py-3",
                          "text-[11px] uppercase tracking-[0.22em] transition",
                          active ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white",
                        ].join(" ")}
                      >
                        <span>{it.label}</span>
                        <span className="text-white/40">→</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="h-px bg-white/10" />

                <div className="px-4 py-3 text-[10px] uppercase tracking-[0.22em] text-white/45">
                  Insta · TikTok · Mail
                </div>
              </div>
            </div>
          </div>

          {/* petit spacer quand detached, pour ne pas coller au haut */}
          {!detached && <div className="h-0.5 w-full bg-transparent" />}
        </div>
      </div>
    </header>
  );
}