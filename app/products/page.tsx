"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { products } from "../data/products";

type SortOption = "type-asc" | "type-desc" | "name-asc" | "name-desc";

export default function ProductsPage() {
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("type-asc");

  const productTypes = useMemo(
    () => ["All", ...new Set(products.map((product) => product.type))],
    []
  );

  const visibleProducts = useMemo(() => {
    const filteredProducts =
      selectedType === "All"
        ? products
        : products.filter((product) => product.type === selectedType);

    return [...filteredProducts].sort((a, b) => {
      if (sortBy === "type-asc") {
        return a.type.localeCompare(b.type) || a.name.localeCompare(b.name);
      }
      if (sortBy === "type-desc") {
        return b.type.localeCompare(a.type) || a.name.localeCompare(b.name);
      }
      if (sortBy === "name-desc") {
        return b.name.localeCompare(a.name);
      }
      return a.name.localeCompare(b.name);
    });
  }, [selectedType, sortBy]);

  return (
    <div className="page-shell py-8 md:py-12">
      <section className="surface-card p-6 md:p-9">
        <span className="accent-chip">Products</span>
        <h1 className="display-heading mt-4 text-3xl text-(--ink-0) md:text-4xl">
          Product Portfolio for Die Casting and Forging Lines
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          Browse our machinery categories, then sort or filter by product type to
          find the right fit for your project planning.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-(--ink-0)">
            Filter by Product Type
            <select
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
              className="rounded-xl border border-(--line) bg-(--surface-2) px-3 py-2.5 font-normal text-(--ink-0) outline-none transition focus:border-(--accent)"
            >
              {productTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold text-(--ink-0)">
            Sort Products
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="rounded-xl border border-(--line) bg-(--surface-2) px-3 py-2.5 font-normal text-(--ink-0) outline-none transition focus:border-(--accent)"
            >
              <option value="type-asc">Type: A to Z</option>
              <option value="type-desc">Type: Z to A</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </label>
        </div>

        <p className="mt-4 text-sm text-(--ink-1)">
          Showing {visibleProducts.length} of {products.length} products.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visibleProducts.map((product) => (
            <article key={product.id} className="metal-panel overflow-hidden">
              {product.image ? (
                <div className="relative h-86 w-full md:h-104">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    loader={({ src }) => src}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="grid h-86 place-items-center bg-(--surface-2) px-5 text-center text-sm font-semibold tracking-wide text-(--ink-1) md:h-104">
                  Image URL to be added
                </div>
              )}

              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--ink-1)">
                    {product.id}
                  </p>
                  <span className="rounded-full bg-(--surface-2) px-3 py-1 text-xs font-semibold text-(--ink-0)">
                    {product.type}
                  </span>
                </div>

                <h2 className="display-heading text-2xl leading-tight text-(--ink-0)">
                  {product.name}
                </h2>

                <p className="text-sm leading-7 text-(--ink-1)">{product.summary}</p>

                <div className="grid gap-2 text-sm text-(--ink-1)">
                  <p>
                    <span className="font-semibold text-(--ink-0)">Capacity:</span>{" "}
                    {product.capacity}
                  </p>
                  <p>
                    <span className="font-semibold text-(--ink-0)">Ideal For:</span>{" "}
                    {product.idealFor}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}