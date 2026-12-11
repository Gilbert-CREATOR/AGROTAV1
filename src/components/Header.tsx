import { assetPath } from "@/utils/assetPath";
"use client";

import { assetPath } from "@/utils/assetPath";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/productos", label: "Productos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#183326]/10 bg-[#f5f6f0]/95 shadow-[0_4px_24px_rgba(24,51,38,.04)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <Link
          href="/"
          aria-label="Ir al inicio"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <Image
            src={assetPath("/images/logo-agrotav-v2.png")}
            alt="AGROTAV - Cultivando Resultados Positivos"
            width={240}
            height={95}
            priority
            className="h-auto w-[145px] sm:w-[165px] lg:w-[180px]"
          />
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Navegación principal"
        >
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-3 text-[13px] font-semibold transition-colors duration-200 ${
                  active
                    ? "text-[#183326]"
                    : "text-[#667269] hover:text-[#43a536]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 bottom-1 h-[2px] origin-left rounded-full bg-[#e5b43b] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <a
          href={buildWhatsAppUrl("Hola AGROTAV, quisiera recibir asesoría comercial.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#183326] px-5 py-3 text-xs font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#43a536] lg:inline-flex"
        >
          <span>Hablemos</span>
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-[#183326]/15 bg-white text-[#183326] transition-colors hover:bg-[#edf3e9] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-[#183326]/10 bg-[#f5f6f0] px-4 py-5 shadow-lg lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1" aria-label="Navegación móvil">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#183326] text-white"
                      : "text-[#183326] hover:bg-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href={buildWhatsAppUrl("Hola AGROTAV, quisiera recibir asesoría comercial.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#e5b43b] px-5 py-3.5 text-sm font-bold text-[#183326] transition-colors hover:bg-[#183326] hover:text-white"
            >
              Hablar con AGROTAV <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
