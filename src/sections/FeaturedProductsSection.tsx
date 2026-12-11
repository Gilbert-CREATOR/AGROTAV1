import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/product";

export function FeaturedProductsSection({
  products,
  total,
}: {
  products: readonly Product[];
  total: number;
}) {
  return (
    <section className="border-y border-[#183326]/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#896b4d]">Catálogo comercial</p>
            <h2 className="mt-3 text-3xl font-bold text-[#183326] sm:text-4xl">Productos registrados</h2>
            <p className="mt-3 text-sm leading-7 text-[#667269] sm:text-base">
              Una muestra de artículos reales, tomada de distintas categorías del catálogo, para consulta y asesoría por WhatsApp.
            </p>
          </div>
          <Link
            href="/productos"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#183326] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#43a536]"
          >
            Ver los {total} artículos
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
