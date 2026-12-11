import Link from "next/link";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export function CtaBannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#43a536] px-4 py-16 text-white sm:px-6 lg:py-20">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_80%_40%,rgba(229,180,59,.28),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#183326]/70">Asesoría directa</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          ¿Necesitas asesoría para tu cultivo?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
          Contáctanos y recibe orientación sobre los productos y servicios disponibles en toda la {COMPANY.country}.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppUrl("Hola AGROTAV, necesito asesoría para proteger mi cultivo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#183326] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#183326]"
          >
            Contactar por WhatsApp
          </a>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#183326]"
          >
            Escribir un mensaje
          </Link>
        </div>
        <p className="mt-6 text-sm text-white/85">
          También por teléfono{" "}
          <a href={`tel:${COMPANY.phoneInternational}`} className="font-bold underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {COMPANY.phoneVisual}
          </a>
        </p>
      </div>
    </section>
  );
}
