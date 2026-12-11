
import Link from "next/link";
import type { Product } from "@/types/product";
import { buildProductInquiryUrl } from "@/utils/whatsapp";

function ProductPlaceholder() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-20 w-20 text-[#43a536]/45 transition-transform duration-500 group-hover:scale-105"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect x="25" y="14" width="50" height="72" rx="7" />
      <path d="M35 30h30M35 39h30M35 48h19" />
      <path d="M50 69c0-10 8-17 18-17 0 10-8 17-18 17ZM50 73c0-9-8-16-18-16 0 9 8 16 18 16Z" />
    </svg>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#183326]/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#43a536]/40 hover:shadow-[0_22px_55px_rgba(24,51,38,.10)]">
      <Link
        href={`/productos/${product.id}`}
        aria-label={`Ver detalles de ${product.name}`}
        className="absolute inset-0 z-10 rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#43a536]"
      />

      <div className="relative grid aspect-[5/4] place-items-center overflow-hidden bg-white">
        <ProductPlaceholder />

        <span className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-[#43a536] transition-transform duration-300 group-hover:scale-x-100" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3rem] text-[15px] font-bold leading-6 text-[#183326]">
          {product.name}
        </h3>

        <p className="mt-2 min-h-10 text-xs leading-5 text-[#667269]">
          {product.presentation ? (
            <>
              Presentación:{" "}
              <strong className="font-semibold text-[#344b3b]">
                {product.presentation}
              </strong>
            </>
          ) : (
            "Consulta las presentaciones disponibles."
          )}
        </p>

        <div className="relative z-20 mt-auto grid grid-cols-[0.9fr_1.1fr] gap-2 pt-5">
          <Link
            href={`/productos/${product.id}`}
            className="inline-flex items-center justify-center rounded-full border border-[#183326]/15 px-3 py-2.5 text-xs font-bold text-[#183326] transition-colors hover:border-[#43a536] hover:bg-[#f2f7ef]"
          >
            Ver ficha
          </Link>

          <a
            href={buildProductInquiryUrl(product.name, product.presentation)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#43a536] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#183326]"
          >
            Consultar <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}
