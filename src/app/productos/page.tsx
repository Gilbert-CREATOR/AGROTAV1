import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { PRODUCTS } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export const metadata: Metadata = {
  title: "Productos",
  description: `Catálogo de ${PRODUCTS.length} artículos de AGROTAV. Consulta disponibilidad y orientación por WhatsApp.`,
};

export default function ProductosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#183326] text-white">
          <div className="absolute -right-24 -top-36 h-96 w-96 rounded-full border border-white/10" aria-hidden="true" />
          <div className="absolute -right-8 -top-20 h-64 w-64 rounded-full border border-[#e5b43b]/25" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#e5b43b]">Catálogo comercial AGROTAV</p>
            <div className="mt-4 grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">Encuentra los productos que buscas para tu cultivo.</h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                  Explora nuestro catálogo, revisa las presentaciones registradas y consulta con nuestro equipo para recibir información.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-5 backdrop-blur-sm md:min-w-44">
                <p className="text-3xl font-bold text-[#e5b43b]">{PRODUCTS.length}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.13em] text-white/65">Artículos en catálogo</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#explorar-catalogo" className="rounded-full bg-[#43a536] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#183326]">Explorar catálogo</Link>
              <a href={buildWhatsAppUrl("Hola AGROTAV, quisiera recibir orientación sobre sus productos.")} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10">Solicitar orientación</a>
            </div>
          </div>
        </section>

        <section id="explorar-catalogo" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#896b4d]">Explorador de productos</p>
              <h2 className="mt-2 text-2xl font-bold text-[#183326] sm:text-3xl">Catálogo completo</h2>
            </div>
            <p className="max-w-md text-xs leading-5 text-[#667269]"> Busca productos por su nombre o presentación y encuentra lo que necesitas para tu cultivo. </p>
          </div>
          <Suspense fallback={<div className="rounded-[24px] bg-white p-10 text-center text-sm text-[#667269]">Cargando catálogo...</div>}>
            <CatalogExplorer />
          </Suspense>
        </section>
      </main>
      <Footer />
    </div>
  );
}
