import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Comunícate con ${COMPANY.name} por WhatsApp, teléfono o Instagram.`,
};

export default function ContactoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#183326] text-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e5b43b]">Estamos para ayudarte</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">Hablemos sobre lo que necesita tu cultivo.</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Comunícate con AGROTAV para solicitar información sobre productos, asesoría técnica o nuestros servicios.</p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#896b4d]">Canales de contacto</p>
            <h2 className="mt-3 text-2xl font-bold text-[#183326]">Estamos a un mensaje de distancia.</h2>
            <p className="mt-3 text-sm leading-7 text-[#667269]">Elige el canal que prefieras para comunicarte con nuestro equipo.</p>
            <div className="mt-7 space-y-3">
              <a href={buildWhatsAppUrl("Hola AGROTAV, quisiera recibir información.")} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-[#183326]/10 bg-white p-5 transition-colors hover:border-[#43a536]/50">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#896b4d]">WhatsApp</span><span className="mt-1 block text-lg font-bold text-[#183326]">{COMPANY.whatsappVisual}</span><span className="mt-1 block text-xs text-[#667269]">Enviar un mensaje</span>
              </a>
              <a href={`tel:${COMPANY.phoneInternational}`} className="block rounded-2xl border border-[#183326]/10 bg-white p-5 transition-colors hover:border-[#43a536]/50">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#896b4d]">Teléfono</span><span className="mt-1 block text-lg font-bold text-[#183326]">{COMPANY.phoneVisual}</span><span className="mt-1 block text-xs text-[#667269]">Llamar a AGROTAV</span>
              </a>
              <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-[#183326]/10 bg-white p-5 transition-colors hover:border-[#43a536]/50">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#896b4d]">Instagram</span><span className="mt-1 block text-lg font-bold text-[#183326]">@agrotav</span><span className="mt-1 block text-xs text-[#667269]">Visitar perfil</span>
              </a>
            </div>
          </div>
          <div>
            <div className="mb-5"><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#896b4d]">Escríbenos</p><h2 className="mt-2 text-2xl font-bold text-[#183326]">Cuéntanos cómo podemos ayudarte.</h2></div>
            <ContactForm />
            <p className="mt-3 text-center text-[11px] text-[#89938b]">El formulario prepara un mensaje y lo abre en WhatsApp. No almacena tus datos en esta página.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
