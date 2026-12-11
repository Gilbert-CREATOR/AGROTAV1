import { assetPath } from "@/utils/assetPath";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Conoce la historia y actividad de ${COMPANY.name}, empresa dominicana fundada en ${COMPANY.foundedYear}.`,
};

export default function NosotrosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#183326] text-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e5b43b]">Conoce AGROTAV</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">Comprometidos con la protección de los cultivos.</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Una empresa dominicana que trabaja junto a productores, distribuidores y agropecuarias.</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative min-h-[330px] overflow-hidden rounded-[28px] sm:min-h-[480px]">
            <Image src={assetPath("/images/cultivo.jpg")} alt="Cultivo agrícola en crecimiento" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183326]/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 rounded-full border border-white/25 bg-[#183326]/75 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm">Desde {COMPANY.foundedYear}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#896b4d]">Nuestra historia</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#183326] sm:text-4xl">Experiencia y cercanía en el sector agrícola.</h2>
            <p className="mt-6 text-base leading-8 text-[#536258]">{COMPANY.name} es una empresa dominicana fundada en {COMPANY.foundedYear}, dedicada a la comercialización y distribución de productos y servicios para la protección de cultivos.</p>
            <p className="mt-4 text-base leading-8 text-[#536258]">Trabajamos con productores agrícolas, distribuidores y agropecuarias de toda la {COMPANY.country}, ofreciendo asesoría técnica y visitas de personal a fincas.</p>
            <a href={buildWhatsAppUrl("Hola AGROTAV, quisiera conocer más sobre la empresa y sus servicios.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-[#43a536] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#183326]">Conocer más por WhatsApp</a>
          </div>
        </section>

        <section className="border-y border-[#183326]/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
            <article className="rounded-2xl bg-[#f5f6f0] p-6"><p className="text-3xl font-bold text-[#43a536]">2019</p><h3 className="mt-2 font-bold text-[#183326]">Año de fundación</h3><p className="mt-2 text-sm leading-6 text-[#667269]">Inicio de nuestra trayectoria como empresa.</p></article>
            <article className="rounded-2xl bg-[#f5f6f0] p-6"><p className="text-3xl font-bold text-[#43a536]">RD</p><h3 className="mt-2 font-bold text-[#183326]">Cobertura nacional</h3><p className="mt-2 text-sm leading-6 text-[#667269]">Atención a clientes en toda la República Dominicana.</p></article>
            <article className="rounded-2xl bg-[#f5f6f0] p-6"><p className="text-3xl font-bold text-[#43a536]">Campo</p><h3 className="mt-2 font-bold text-[#183326]">Asesoría y visitas</h3><p className="mt-2 text-sm leading-6 text-[#667269]">Acompañamiento técnico y visitas de personal a fincas.</p></article>
          </div>
        </section>
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-4 py-12 sm:px-6 sm:py-16 md:flex-row md:items-center md:justify-between lg:px-8">
          <div><h2 className="text-2xl font-bold text-[#183326]">¿Trabajamos juntos?</h2><p className="mt-2 text-sm text-[#667269]">Conoce nuestros productos y servicios para la protección de cultivos.</p></div>
          <Link href="/contacto" className="rounded-full border border-[#183326]/15 px-6 py-3 text-sm font-bold text-[#183326] transition-colors hover:bg-[#183326] hover:text-white">Contactar AGROTAV</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
