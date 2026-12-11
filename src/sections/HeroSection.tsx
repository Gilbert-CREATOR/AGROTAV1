import { assetPath } from "@/utils/assetPath";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export function HeroSection({ productCount }: { productCount: number }) {
  return (
    <section className="relative isolate flex min-h-[690px] overflow-hidden bg-[#183326] text-white sm:min-h-[740px] lg:min-h-[790px]">
      <Image
        src={assetPath("/images/surcos.jpg")}
        alt="Surcos de cultivo agrícola"
        fill
        priority
        sizes="100vw"
        className="agrotav-ken -z-30 object-cover object-[center_58%]"
      />

      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(15,39,27,.96)_0%,rgba(15,39,27,.88)_34%,rgba(15,39,27,.58)_62%,rgba(15,39,27,.18)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#10291c]/55 via-transparent to-[#10291c]/10" />

      <div className="mx-auto flex w-full max-w-[1440px] items-end px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:items-center lg:px-10 lg:pb-20 lg:pt-20">
        <div className="w-full max-w-4xl">
          <p className="agrotav-rise flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#e5b43b] sm:text-xs">
            <span className="h-px w-9 bg-[#e5b43b]" />
            Protección y desarrollo agrícola
          </p>

          <h1 className="agrotav-rise agrotav-delay-1 mt-7 max-w-4xl text-[clamp(3.2rem,8vw,7.4rem)] font-semibold leading-[.94] tracking-[-.055em]">
            Cultivamos
            <span className="mt-2 block font-serif font-normal italic tracking-[-.045em] text-[#e5b43b]">
              resultados positivos.
            </span>
          </h1>

          <p className="agrotav-rise agrotav-delay-2 mt-8 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8 lg:text-lg">
            Insumos, asesoría técnica y acompañamiento para proteger cada cultivo y apoyar a productores de toda la {COMPANY.country}.
          </p>

          <div className="agrotav-rise agrotav-delay-2 mt-9 flex flex-wrap gap-3">
            <Link
              href="/productos"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#e5b43b] px-7 py-4 text-xs font-extrabold text-[#183326] shadow-[0_12px_35px_rgba(0,0,0,.18)] transition duration-300 hover:-translate-y-1 hover:bg-white sm:text-sm"
            >
              Explorar productos <span aria-hidden="true">↗</span>
            </Link>

            <a
              href={buildWhatsAppUrl("Hola AGROTAV, quisiera hablar con un asesor.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-7 py-4 text-xs font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#183326] sm:text-sm"
            >
              Hablar con un asesor
            </a>
          </div>

          <div className="agrotav-rise agrotav-delay-3 mt-14 grid max-w-2xl grid-cols-3 border-t border-white/25 pt-6 sm:mt-20 sm:pt-8">
            <div className="pr-3">
              <p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/55 sm:text-[10px]">
                Trayectoria
              </p>
              <p className="mt-2 text-base font-semibold text-[#e5b43b] sm:text-xl">
                Desde {COMPANY.foundedYear}
              </p>
            </div>

            <div className="border-l border-white/20 px-4 sm:px-6">
              <p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/55 sm:text-[10px]">
                Catálogo
              </p>
              <p className="mt-2 text-base font-semibold text-[#e5b43b] sm:text-xl">
                {productCount} artículos
              </p>
            </div>

            <div className="border-l border-white/20 pl-4 sm:pl-6">
              <p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/55 sm:text-[10px]">
                Cobertura
              </p>
              <p className="mt-2 text-base font-semibold text-[#e5b43b] sm:text-xl">
                Nacional
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 hidden rotate-180 text-[9px] font-bold uppercase tracking-[.3em] text-white/60 [writing-mode:vertical-rl] lg:block">
        AGROTAV · {COMPANY.country}
      </div>
    </section>
  );
}
