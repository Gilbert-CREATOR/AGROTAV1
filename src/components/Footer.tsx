import Link from "next/link";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export function Footer() {
  return (
    <footer className="bg-[#183326] text-[#edf3ef]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-2xl font-bold">{COMPANY.name}</p>
          <p className="mt-2 font-serif text-lg italic text-[#e5b43b]">{COMPANY.slogan}</p>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#c7d4cc]">{COMPANY.description}</p>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#e5b43b]">Navegación</h2>
          <nav className="mt-4 flex flex-col gap-3 text-sm">
            <Link href="/nosotros" className="hover:text-white">Nosotros</Link>
            <Link href="/productos" className="hover:text-white">Productos</Link>
            <Link href="/servicios" className="hover:text-white">Servicios</Link>
            <Link href="/contacto" className="hover:text-white">Contacto</Link>
          </nav>
        </div>
        <div className="lg:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#e5b43b]">Contacto</h2>
          <div className="mt-4 space-y-3 text-sm text-[#c7d4cc]">
            <a
              href={buildWhatsAppUrl("Hola AGROTAV, quisiera obtener información sobre sus productos y servicios.")}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-white"
            >
              WhatsApp: {COMPANY.whatsappVisual}
            </a>
            <a href={`tel:${COMPANY.phoneInternational}`} className="block hover:text-white">
              Teléfono: {COMPANY.phoneVisual}
            </a>
            <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
              Instagram: @agrotav
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-[#aebfb4]">
        © {COMPANY.foundedYear}–2026 {COMPANY.name}. {COMPANY.slogan}.
      </div>
    </footer>
  );
}