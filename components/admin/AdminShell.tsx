/* eslint-disable react-hooks/static-components */

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

type NavigationItem = {
  label: string;
  href: string;
  icon: string;
};

const navigation: NavigationItem[] = [
  { label: "Vue d'ensemble", href: "/admin", icon: "⌂" },
  { label: "Planning", href: "/admin/planning", icon: "▦" },
  { label: "Ateliers", href: "/admin/ateliers", icon: "✳" },
  { label: "Réservations", href: "/admin/reservations", icon: "▤" },
  { label: "Participants", href: "/admin/participants", icon: "♧" },
  { label: "Finances", href: "/admin/finances", icon: "€" },
];

const secondaryNavigation: NavigationItem[] = [
  { label: "Médiathèque", href: "/admin/medias", icon: "▧" },
  { label: "Paramètres", href: "/admin/parametres", icon: "⚙" },
];

type AdminShellProps = {
  children: ReactNode;
  onLogout: () => void;
};

export function AdminShell({ children, onLogout }: AdminShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  function handleLogout() {
    setMenuOpen(false);
    onLogout();
  }

  function DesktopNav({ items }: { items: NavigationItem[] }) {
    return (
      <nav className="space-y-1">
        {items.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                active
                  ? "bg-[#ee9eb5]/15 text-[#ee9eb5]"
                  : "text-white/55 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-base">
                {item.icon}
              </span>

              <span className="font-medium">{item.label}</span>

              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#ee9eb5]" />
              )}
            </Link>
          );
        })}
      </nav>
    );
  }

  function MobileNav({
    items,
    title,
  }: {
    items: NavigationItem[];
    title: string;
  }) {
    return (
      <div>
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
          {title}
        </p>

        <nav className="space-y-1">
          {items.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all ${
                  active
                    ? "bg-[#ee9eb5]/15 text-[#ee9eb5]"
                    : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-lg">
                  {item.icon}
                </span>

                <span className="flex-1 text-sm font-medium">
                  {item.label}
                </span>

                {active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ee9eb5]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7eee9] text-[#32090c] lg:flex">
      {/* SIDEBAR DESKTOP */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-white/10 bg-[#32090c] text-white lg:flex">
        <div className="flex h-24 shrink-0 items-center border-b border-white/10 px-7">
          <Link href="/admin" className="relative block h-12 w-36">
            <Image
              src="/kazart/logo.png"
              alt="Kazart"
              fill
              priority
              sizes="144px"
              className="object-contain object-left"
            />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
            Espace de travail
          </p>

          <DesktopNav items={navigation} />

          <p className="mb-3 mt-9 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
            Configuration
          </p>

          <DesktopNav items={secondaryNavigation} />
        </div>

        <div className="shrink-0 border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/[0.05] p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ee9eb5] text-sm font-semibold text-[#32090c]">
              K
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                Équipe KAZART
              </p>
              <p className="text-xs text-white/40">Administratrice</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
          >
            <span>↗</span>
            Se déconnecter
          </button>
        </div>
      </aside>

      {/* CONTENU */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        {/* HEADER DESKTOP */}
        <header className="sticky top-0 z-30 hidden border-b border-[#32090c]/10 bg-[#f7eee9]/95 backdrop-blur-xl lg:block">
          <div className="flex min-h-[76px] items-center justify-between gap-4 px-8">
            <div>
              <p className="text-sm font-semibold">Espace de gestion</p>
              <p className="mt-0.5 text-xs text-[#927d7b]">
                Gérez vos activités et votre communauté.
              </p>
            </div>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#32090c]/15 px-4 py-2.5 text-xs font-medium transition hover:bg-[#32090c] hover:text-white"
            >
              Voir le site ↗
            </a>
          </div>
        </header>

        {/* HEADER MOBILE */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#32090c] text-white lg:hidden">
          <div className="flex h-[76px] items-center justify-between px-5">
            <Link href="/admin" className="relative block h-12 w-36">
              <Image
                src="/kazart/logo.png"
                alt="Kazart"
                fill
                priority
                sizes="144px"
                className="object-contain object-left"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] transition hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </header>

        {/* MENU MOBILE */}
        {menuOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-[#160507]/65 backdrop-blur-[3px] animate-[fadeIn_180ms_ease-out]"
            />

            <aside className="absolute inset-y-0 right-0 flex w-[min(88vw,370px)] flex-col bg-[#32090c] text-white shadow-2xl animate-[slideIn_220ms_ease-out]">
              {/* MENU HEADER */}
              <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-5">
                <Link href="/admin" className="relative block h-10 w-32">
                  <Image
                    src="/kazart/logo.png"
                    alt="Kazart"
                    fill
                    sizes="128px"
                    className="object-contain object-left"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-white/75 hover:bg-white/10"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="21"
                    height="21"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  >
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>

              {/* MENU LINKS */}
              <div className="flex-1 overflow-y-auto px-4 py-7">
                <MobileNav
                  items={navigation}
                  title="Espace de travail"
                />

                <div className="my-7 border-t border-white/10" />

                <MobileNav
                  items={secondaryNavigation}
                  title="Configuration"
                />

                <a
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-8 flex items-center justify-between rounded-xl border border-white/10 px-4 py-4 text-sm text-white/70 transition hover:bg-white/[0.05]"
                >
                  <span>Voir le site</span>
                  <span>↗</span>
                </a>
              </div>

              {/* MENU FOOTER */}
              <div className="shrink-0 border-t border-white/10 p-4">
                <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/[0.05] p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ee9eb5] font-semibold text-[#32090c]">
                    K
                  </div>

                  <div>
                    <p className="text-sm font-medium">Équipe KAZART</p>
                    <p className="text-xs text-white/40">Administratrice</p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/55 transition hover:bg-white/[0.05] hover:text-white"
                >
                  <span>↗</span>
                  Se déconnecter
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* PAGE */}
        <main className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-8 sm:py-10 lg:px-10">
          {children}
        </main>

        <footer className="border-t border-[#32090c]/10 px-5 py-5 text-center lg:hidden">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#927d7b]">
            KAZART · Espace de gestion
          </p>
        </footer>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [class*="animate-"] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
