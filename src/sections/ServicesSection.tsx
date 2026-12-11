import Link from "next/link";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

const services = [
  {
    number: "01",
    title: "Asesoría técnica",
    text: "Orientación relacionada con la protección de cultivos y los productos disponibles en el catálogo.",
    detail: "Conversa con el equipo de AGROTAV sobre las necesidades de tu cultivo.",
  },
  {
    number: "02",
    title: "Acompañamiento a productores",
    text: "Atención personalizada para comprender las necesidades de cada productor y cada cultivo.",
    detail: "Un trato cercano para acompañar las consultas del sector agrícola.",
  },
  {
    number: "03",
    title: "Visitas a fincas",
    text: "Acompañamiento directo de personal técnico con presencia en el lugar de producción.",
    detail: "Personal de AGROTAV realiza visitas a fincas como parte de su atención.",
  },
];

export function ServicesSection() {
  return (
    <>
      <section className="bg-[#183326] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e5b43b]">Servicios AGROTAV</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">Acompañamiento para las necesidades del campo.</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Además de comercializar productos para la protección de cultivos, ofrecemos asesoría técnica y atención cercana a productores agrícolas.</p>
          <a href={buildWhatsAppUrl("Hola AGROTAV, quisiera información sobre sus servicios de asesoría técnica.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-[#43a536] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#183326]">Solicitar información</a>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-9 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#896b4d]">Cómo te acompañamos</p>
          <h2 className="mt-3 text-3xl font-bold text-[#183326] sm:text-4xl">Atención técnica y cercana.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.number} className="group rounded-[26px] border border-[#183326]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#43a536]/40 hover:shadow-[0_20px_50px_rgba(24,51,38,.08)] sm:p-8">
              <span className="inline-grid h-11 w-11 place-items-center rounded-full bg-[#edf5e9] text-xs font-bold text-[#43a536]">{service.number}</span>
              <h3 className="mt-8 text-xl font-bold text-[#183326]">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#667269]">{service.text}</p>
              <p className="mt-5 border-t border-[#183326]/10 pt-4 text-xs leading-6 text-[#896b4d]">{service.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-[#183326]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div><h2 className="text-2xl font-bold text-[#183326]">¿Necesitas orientación?</h2><p className="mt-2 text-sm text-[#667269]">Escríbenos y cuéntanos qué necesitas para tu cultivo.</p></div>
          <Link href="/contacto" className="inline-flex rounded-full border border-[#183326]/15 px-6 py-3 text-sm font-bold text-[#183326] transition-colors hover:bg-[#183326] hover:text-white">Ir a contacto</Link>
        </div>
      </section>
    </>
  );
}
