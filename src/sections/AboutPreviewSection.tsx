import { assetPath } from "@/utils/assetPath";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/company";

export function AboutPreviewSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative pb-4 pl-4 sm:pb-5 sm:pl-5">
            <div
              className="absolute bottom-0 left-0 h-[calc(100%-1.25rem)] w-[calc(100%-1.25rem)] rounded-[28px] border border-[#e5b43b]"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(24,51,38,.14)]">
              <Image
                src={assetPath("/images/cultivo.jpg")}
                alt="Hileras de un cultivo verde en crecimiento"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="absolute bottom-8 left-8 rounded-full bg-[#183326]/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Desde {COMPANY.foundedYear}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#896b4d]">Sobre AGROTAV</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight text-[#183326] sm:text-4xl lg:text-[44px]">
            Cercanía técnica para decisiones de campo
          </h2>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#304737] sm:text-2xl sm:leading-9">
            Somos una empresa dominicana dedicada a la comercialización y distribución de productos y servicios para la protección de cultivos.
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#667269] sm:text-base">
            Desde {COMPANY.foundedYear} acompañamos a productores agrícolas, distribuidores y agropecuarias de toda la {COMPANY.country} con asesoría técnica y atención personalizada, incluyendo visitas de personal a fincas.
          </p>
          <Link
            href="/nosotros"
            className="mt-8 inline-flex text-sm font-bold text-[#183326] underline decoration-[#e5b43b] decoration-2 underline-offset-8 transition-colors hover:text-[#43a536]"
          >
            Conocer nuestra empresa
          </Link>
        </div>
      </div>
    </section>
  );
}
