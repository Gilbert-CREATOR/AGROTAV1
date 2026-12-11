import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getFeaturedProducts, PRODUCTS } from "@/data/catalog";
import { AboutPreviewSection } from "@/sections/AboutPreviewSection";
import { CtaBannerSection } from "@/sections/CtaBannerSection";
import { FeaturedProductsSection } from "@/sections/FeaturedProductsSection";
import { HeroSection } from "@/sections/HeroSection";
import { ValuePropositionSection } from "@/sections/ValuePropositionSection";

export const metadata: Metadata = {
  description:
    "Insumos, asesoría técnica y catálogo de productos para la protección de cultivos en toda la República Dominicana.",
};

export default function HomePage() {
  const featured = getFeaturedProducts(8);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection productCount={PRODUCTS.length} />
        <AboutPreviewSection />
        <FeaturedProductsSection products={featured} total={PRODUCTS.length} />
        <ValuePropositionSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
