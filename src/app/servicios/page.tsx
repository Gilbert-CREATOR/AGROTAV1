import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServicesSection } from "@/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Asesoría técnica, acompañamiento a productores y visitas a fincas.",
};

export default function ServiciosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}
