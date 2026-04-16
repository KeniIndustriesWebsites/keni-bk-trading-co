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
        <span className="kicker">Machinery Catalog</span>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <h1 className="display-heading text-3xl text-(--brand) md:text-5xl">
              Editorial Machinery Catalog
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-8 text-(--ink-1)">
              Curated large-machine options for high-pressure die casting lines,
              organized by machine class and usage profile.
            </p>
          </div>
          <div className="data-panel p-4 text-sm leading-7 text-(--ink-1)">
            <p>
              <span className="font-semibold text-(--brand)">Reference Source:</span>{" "}
              CastForge exhibitor ecosystem + OEM technical pages
            </p>
            <p className="mt-2">
              <a
                href="https://www.messe-stuttgart.de/castforge/en/exhibition/exhibitors-products/exhibitor-index/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-(--signal) underline"
              >
                Open CastForge Exhibitor Index
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-(--brand)">
            Machine Type Filter
            <select
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
              className="tool-input"
            >
              {productTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold text-(--brand)">
            Sort Order
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="tool-input"
            >
              <option value="type-asc">Type: A to Z</option>
              <option value="type-desc">Type: Z to A</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </label>
        </div>

        <p className="mt-5 text-sm text-(--ink-1)">
          Showing {visibleProducts.length} of {products.length} machines.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {visibleProducts.map((product) => (
            <article key={product.id} className="editorial-panel overflow-hidden">
              {product.image ? (
                <div className="relative h-[20rem] w-full overflow-hidden">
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
                <div className="grid h-[20rem] place-items-center bg-(--bg-3) px-5 text-center text-sm font-semibold tracking-wide text-(--ink-1)">
                  Image URL to be added
                </div>
              )}

              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="strip-code">{product.id}</p>
                  <span className="pill-label">{product.type}</span>
                </div>

                <h2 className="display-heading text-2xl leading-tight text-(--brand)">
                  {product.name}
                </h2>

                <p className="text-sm leading-7 text-(--ink-1)">{product.summary}</p>

                <div className="spec-grid">
                  <p>
                    <strong>Clamping Force / Capacity:</strong> {product.capacity}
                  </p>
                  <p>
                    <strong>Ideal Applications:</strong> {product.idealFor}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={product.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-button link-button-ghost"
                  >
                    {product.sourceLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
