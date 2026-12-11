
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PRODUCTS, getProductById } from "@/data/catalog";
import { buildProductInquiryUrl } from "@/utils/whatsapp";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));

  return product
    ? {
        title: product.name,
        description: `${product.name}. Consulta información y presentación con AGROTAV.`,
      }
    : { title: "Producto no encontrado" };
}

function ProductLoading() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center justify-center px-4">
      <p className="text-sm text-[#667269]">Cargando producto...</p>
    </main>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) notFound();

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/productos"
        className="inline-flex items-center gap-2 text-xs font-bold text-[#667269] transition-colors hover:text-[#43a536]"
      >
        <span aria-hidden="true">←</span> Volver al catálogo
      </Link>

      <div className="mt-6 grid overflow-hidden rounded-[30px] border border-[#183326]/10 bg-white shadow-[0_22px_70px_rgba(24,51,38,.07)] md:grid-cols-[1.05fr_.95fr]">
        <div className="relative grid min-h-[300px] place-items-center overflow-hidden bg-white p-10 sm:min-h-[470px]">
          <svg
            viewBox="0 0 100 100"
            className="h-40 w-40 text-[#43a536]/45 sm:h-52 sm:w-52"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="20" y="12" width="60" height="76" rx="8" />
            <path d="M34 31h32M34 41h32M34 51h22" />
            <path d="M50 69c0-12 9-20 21-20 0 12-9 20-21 20ZM50 73c0-11-9-19-21-19 0 11 9 19 21 19Z" />
          </svg>

          <p className="absolute bottom-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#896b4d]/80">
            Imagen del producto próximamente
          </p>
        </div>

        <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:p-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#896b4d]">
            Catálogo AGROTAV
          </p>

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#183326] sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#667269]">
            Consulta con AGROTAV para recibir información sobre este producto
            y orientación relacionada con su uso en tu cultivo.
          </p>

          <dl className="mt-8 border-y border-[#183326]/10">
            <div className="flex items-start justify-between gap-5 py-4 text-sm">
              <dt className="font-semibold text-[#896b4d]">
                Presentación
              </dt>
              <dd className="max-w-[60%] text-right font-medium text-[#183326]">
                {product.presentation || "Consulta las presentaciones disponibles"}
              </dd>
            </div>
          </dl>

          <a
            href={buildProductInquiryUrl(product.name, product.presentation)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#43a536] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#183326]"
          >
            Consultar este producto por WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </main>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <Suspense fallback={<ProductLoading />}>
        <ProductContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
