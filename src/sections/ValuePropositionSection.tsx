import { assetPath } from "@/utils/assetPath";
import Image from "next/image";
import { COMPANY } from "@/data/company";

const points = [
  {
    title: "Protección de cultivos",
    text: "Comercialización y distribución de productos para el trabajo agrícola.",
  },
  {
    title: "Acompañamiento técnico",
    text: "Asesoría y visitas de personal a fincas, con atención personalizada.",
  },
  {
    title: "Presencia nacional",
    text: `Productores, distribuidores y agropecuarias en toda la ${COMPANY.country}.`,
  },
] as const;

export function ValuePropositionSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="overflow-hidden rounded-[32px] bg-[#183326] text-white shadow-[0_24px_70px_rgba(24,51,38,.16)]">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-full">
            <Image
              src={assetPath("/images/suelo-planta.jpg")}
              alt="Plántulas en crecimiento"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183326] via-[#183326]/25 to-transparent lg:bg-gradient-to-r" />
          </div>
          <div className="px-6 py-10 sm:px-10 lg:col-span-7 lg:px-12 lg:py-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e5b43b]">Cobertura nacional</p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
              Atención conectada con el sector agrícola
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              {COMPANY.name} acompaña a productores y distribuidores de toda la {COMPANY.country} mediante comunicación directa y asesoría técnica.
            </p>
            <ul className="mt-8 grid gap-4">
              {points.map((point) => (
                <li key={point.title} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <p className="text-sm font-bold text-[#e5b43b]">{point.title}</p>
                  <p className="mt-1 text-sm leading-6 text-white/80">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
