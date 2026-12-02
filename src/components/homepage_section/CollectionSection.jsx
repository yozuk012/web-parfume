"use client";

// src/components/homepage_section/CollectionSection.jsx

import { BsArrowUpRight } from "react-icons/bs";
import Image from "next/image";
import { useCollectionFilter } from "@/hooks/useCollectionFilter";
import { products, fragranceCategories } from "@/lib/data-mockups";

export default function CollectionSection({ onSelectProduct = () => {} }) {
  const {
    activeFilter,
    setActiveFilter,
    visibleProducts,
    resetFilter,
  } = useCollectionFilter(products);

  // Memilih produk dan mengarahkan pengunjung ke detail aroma.
  const handleExploreProduct = (product) => {
    onSelectProduct(product);
    document.getElementById("scent-story")?.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  };

  return (
    <section
      id="collections"
      aria-labelledby="collection-title"
      className="pt-[86px] pb-[96px] max-[767px]:pt-[62px] max-[767px]:pb-[70px]"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-48px))] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)]">
        {/* ===== COLLECTION HEADING ===== */}
        <div className="mb-[38px] flex flex-col justify-between gap-8 md:flex-row md:items-end max-[767px]:mb-7">
          <div>
            {/* Section Index */}
            <span className="mb-[15px] block font-editorial text-[15px] font-medium text-bronze">
              02 — Koleksi
            </span>

            <h2
              id="collection-title"
              className="font-editorial text-[clamp(2.45rem,4.5vw,4.25rem)] font-medium leading-none tracking-[-1px] text-obsidian max-[767px]:text-[clamp(2.5rem,11vw,3.5rem)]"
            >
              Temukan karakter aroma.
            </h2>
          </div>

          <p className="max-w-[330px] text-[14px] leading-[1.7] text-taupe max-[767px]:mt-[15px]">
            Kenali keluarga aroma yang paling dekat dengan suasana dan cara Anda menjalani hari.
          </p>
        </div>

        {/* ===== FILTER BUTTONS ===== */}
        <div
          className="mb-[30px] flex flex-wrap gap-2"
          role="group"
          aria-label="Filter keluarga aroma"
        >
          {fragranceCategories.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className="min-h-[44px] border border-sand bg-transparent px-[17px] text-[12px] text-taupe transition-[background-color,color,border-color] duration-150 hover:border-bronze hover:text-obsidian aria-pressed:border-obsidian aria-pressed:bg-obsidian aria-pressed:text-white max-[380px]:px-3"
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* ===== PRODUCT GRID OR EMPTY STATE ===== */}
        {visibleProducts.length > 0 ? (
          <div
            className="grid grid-cols-1 gap-x-[26px] gap-y-12 sm:grid-cols-2 lg:grid-cols-3 max-[767px]:gap-x-3.5 max-[767px]:gap-y-8 max-[380px]:gap-x-2.5"
            aria-live="polite"
          >
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="min-w-0"
              >
                {/* Product Image */}
                <figure className="relative m-0 overflow-hidden bg-limestone" style={{ aspectRatio: "4 / 4.8" }}>
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
                  />
                </figure>

                {/* Product Meta */}
                <div className="mt-[17px] flex items-center justify-between gap-3 text-[11px] text-taupe max-[767px]:text-[10px] max-[380px]:flex-col max-[380px]:items-start max-[380px]:gap-0.5">
                  <span>Eau de parfum · {product.number}</span>
                  <span>{product.family}</span>
                </div>

                {/* Product Title */}
                <h3 className="mt-[7px] font-editorial text-[29px] font-medium leading-[1.05] text-obsidian max-[767px]:text-[25px]">
                  {product.name}
                </h3>

                {/* Product Description */}
                <p className="mt-[9px] mb-[13px] min-h-[48px] max-w-[300px] text-[13px] leading-[1.6] text-taupe max-[767px]:min-h-[65px] max-[767px]:text-[12px]">
                  {product.short}
                </p>

                {/* Product Link */}
                <button
                  type="button"
                  onClick={() => handleExploreProduct(product)}
                  aria-label={`Jelajahi aroma ${product.name}`}
                  className="inline-flex min-h-11 items-center gap-3 border-0 border-b border-obsidian bg-transparent text-[12px] text-obsidian transition-colors hover:text-bronze max-[767px]:text-[11px]"
                >
                  Jelajahi aroma
                  <BsArrowUpRight size={16} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        ) : (
          /* ===== EMPTY STATE ===== */
          <div className="bg-limestone px-6 py-[52px] text-center">
            <h3 className="font-editorial text-[30px] font-medium text-obsidian">
              Belum ada aroma di sini.
            </h3>
            <p className="text-[14px] text-taupe">
              Pilih keluarga aroma lain untuk menjelajahi racikan yang tersedia.
            </p>

            <button
              type="button"
              onClick={resetFilter}
              className="mt-3 inline-flex min-h-[48px] items-center gap-3 border border-obsidian bg-obsidian px-5 text-[12px] text-white transition-colors hover:border-bronze hover:bg-bronze"
            >
              Tampilkan semua koleksi
              <BsArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}