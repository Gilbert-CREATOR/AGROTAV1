"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { filterAndSortProducts } from "@/data/catalog";
import type { CatalogFilter } from "@/types/product";

const PAGE_SIZE = 24;

export function CatalogExplorer() {
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] =
    useState<CatalogFilter["sort"]>("name-asc");
  const [page, setPage] = useState(1);

  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(
    () =>
      filterAndSortProducts({
        query: deferredQuery,
        sort,
      }),
    [deferredQuery, sort],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE),
  );

  const safePage = Math.min(page, totalPages);

  const visible = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const hasActiveFilters =
    Boolean(query.trim()) || sort !== "name-asc";

  function reset() {
    setQuery("");
    setSort("name-asc");
    setPage(1);
  }

  return (
    <div>
      <div className="grid gap-3 rounded-[24px] border border-[#183326]/10 bg-white p-4 shadow-[0_16px_50px_rgba(24,51,38,.05)] md:grid-cols-12 md:p-5">
        <div className="md:col-span-9">
          <label
            htmlFor="catalog-search"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#896b4d]"
          >
            Buscar productos
          </label>

          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Nombre o presentación del producto"
            className="w-full rounded-full border border-[#183326]/15 bg-white px-5 py-3 text-sm outline-none focus:border-[#43a536]"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="catalog-sort"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#896b4d]"
          >
            Ordenar
          </label>

          <select
            id="catalog-sort"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as CatalogFilter["sort"]);
              setPage(1);
            }}
            className="w-full rounded-full border border-[#183326]/15 bg-white px-4 py-3 text-sm outline-none"
          >
            <option value="name-asc">Nombre A–Z</option>
            <option value="name-desc">Nombre Z–A</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-[#667269]">
          <strong className="text-[#183326]">{filtered.length}</strong>{" "}
          productos encontrados
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={reset}
            className="text-sm font-bold text-[#896b4d] underline underline-offset-4 hover:text-[#183326]"
          >
            Limpiar búsqueda
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-[24px] border border-dashed border-[#183326]/20 bg-white p-10 text-center">
          <h2 className="text-xl font-bold text-[#183326]">
            Sin resultados
          </h2>

          <p className="mt-2 text-sm text-[#667269]">
            Prueba con otro nombre o presentación.
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex rounded-full bg-[#43a536] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#183326]"
            >
              Mostrar todos los productos
            </button>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          className="mt-8 flex items-center justify-between rounded-[20px] border border-[#183326]/10 bg-white px-4 py-3"
          aria-label="Paginación del catálogo"
        >
          <span className="text-xs font-bold text-[#667269]">
            Página {safePage} de {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => {
                setPage((value) => Math.max(1, value - 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-full border border-[#183326]/15 px-4 py-2 text-xs font-bold disabled:opacity-40"
            >
              Anterior
            </button>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => {
                setPage((value) => Math.min(totalPages, value + 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-full bg-[#183326] px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}