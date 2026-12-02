"use client";

// src/components/homepage_section/FeaturedProductSection.jsx

import { BsArrowUpRight } from "react-icons/bs";
import Image from "next/image";
import { useRef, useState } from "react";
import { useProductDetail } from "@/hooks/useProductDetail";
import { formatPrice } from "@/lib/formatters";
import { productOptions } from "@/lib/data-mockups";

export default function FeaturedProductSection({
  selectedProductId,
  onAddToCart,
  onStatusChange = () => {},
}) {
  const {
    selectedProduct,
    selectedSize,
    activeNote,
    activeNoteContent,
    noteTabs,
    handleSizeChange,
    handleNoteChange,
    handleAddToCart,
  } = useProductDetail({
    selectedProductId,
    onAddToCart,
  });
  const tabRefs = useRef([]);
  const [cartFeedback, setCartFeedback] = useState("");

  // Handler tombol "Tambahkan ke tas" — teruskan hasil ke parent untuk toast.
  const handleSubmitAddToCart = () => {
    const { added, message } = handleAddToCart();
    setCartFeedback(message);
    onStatusChange({ added, message, productName: selectedProduct.name });
  };

  const handleNoteKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % noteTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + noteTabs.length) % noteTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = noteTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    handleNoteChange(noteTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="scent-story"
      aria-labelledby="featured-product-title"
      className="bg-limestone pt-[86px] pb-[96px] max-[767px]:pt-[62px] max-[767px]:pb-[70px]"
      style={{ scrollMarginTop: "92px" }}
    >
      <div className="mx-auto grid w-[min(1240px,calc(100%-48px))] grid-cols-1 items-center gap-[clamp(40px,7vw,96px)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-[767px]:w-[min(560px,calc(100%-32px))] max-[767px]:gap-7 max-[380px]:w-[calc(100%-28px)]">
        {/* ===== KOLOM KIRI: Foto produk ===== */}
        <div className="min-w-0">
          <figure className="relative m-0 overflow-hidden bg-[#E8E2D8]" style={{ aspectRatio: "4 / 5" }}>
            <Image
              key={selectedProduct.image}
              src={selectedProduct.image}
              alt={selectedProduct.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
              priority={false}
            />
          </figure>
        </div>

        {/* ===== KOLOM KANAN: Detail produk ===== */}
        <div className="min-w-0 py-5 max-[767px]:py-0">
          {/* Section Index */}
          <span className="font-editorial text-[15px] font-medium text-bronze">
            {selectedProduct.number} — Cerita aroma
          </span>

          {/* Title */}
          <h2
            id="featured-product-title"
            className="mt-[10px] mb-3 font-editorial text-[clamp(2.9rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-1px] text-obsidian max-[767px]:text-[3.4rem]"
          >
            {selectedProduct.name}
          </h2>

          {/* Description */}
          <p className="max-w-[480px] text-[14px] leading-[1.8] text-taupe">
            {selectedProduct.description}
          </p>

          {/* ===== Meta: Ketahanan / Jejak aroma / Keluarga ===== */}
          <div className="my-7 flex flex-wrap gap-6 border-y border-sand py-[18px]">
            <div className="min-w-[108px]">
              <span className="block text-[10px] text-taupe">Ketahanan</span>
              <strong className="mt-1 block font-editorial text-[22px] font-medium leading-none text-obsidian">
                {selectedProduct.longevity}
              </strong>
            </div>
            <div className="min-w-[108px]">
              <span className="block text-[10px] text-taupe">Jejak aroma</span>
              <strong className="mt-1 block font-editorial text-[22px] font-medium leading-none text-obsidian">
                {selectedProduct.sillage}
              </strong>
            </div>
            <div className="min-w-[108px]">
              <span className="block text-[10px] text-taupe">Keluarga</span>
              <strong className="mt-1 block font-editorial text-[22px] font-medium leading-none text-obsidian">
                {selectedProduct.family}
              </strong>
            </div>
          </div>

          {/* ===== Piramida Aroma ===== */}
          <div className="mt-7">
            {/* Pyramid heading */}
            <div className="mb-[13px] flex items-baseline justify-between gap-4">
              <h3 className="m-0 font-editorial text-[27px] font-medium text-obsidian">
                Piramida aroma
              </h3>
              <span className="text-[10px] text-taupe">
                Pilih lapisan untuk mengenalinya
              </span>
            </div>

            {/* Note tabs */}
            <div
              className="grid grid-cols-3 border-b border-[#C9C2B6]"
              role="tablist"
              aria-label="Lapisan piramida aroma"
            >
              {noteTabs.map((tab, index) => {
                const isActive = activeNote === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`featured-tab-${tab.id}`}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleNoteChange(tab.id)}
                    onKeyDown={(event) => handleNoteKeyDown(event, index)}
                    className={`min-h-12 border-0 border-b-2 bg-transparent text-left text-[12px] text-taupe transition-colors ${
                      isActive
                        ? "border-bronze text-obsidian"
                        : "border-transparent"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Note panel */}
            <div
              id="featured-note-panel"
              role="tabpanel"
              aria-labelledby={`featured-tab-${activeNote}`}
              tabIndex={0}
              className="min-h-[110px] py-5 pb-[14px]"
            >
              <p className="m-0 text-[13px] text-taupe">
                {activeNoteContent.copy}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {activeNoteContent.list.map((note) => (
                  <span
                    key={note}
                    className="rounded-[30px] border border-[#D2CABE] px-[11px] py-[7px] text-[11px]"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ===== Size Selector ===== */}
          <div
            className="mt-5 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Pilih ukuran botol"
          >
            <span className="mr-2 text-[12px] text-taupe">Ukuran</span>

            {productOptions.sizes.map((size) => {
              const isActive = selectedSize === size.value;
              return (
                <button
                  key={size.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSizeChange(size.value)}
                  className={`min-h-12 min-w-[78px] border px-[13px] text-[12px] transition-colors ${
                    isActive
                      ? "border-obsidian bg-obsidian text-white"
                      : "border-[#C9C2B6] bg-transparent text-obsidian"
                  }`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>

          {/* ===== Detail Buy: Price + Add to Cart ===== */}
          <div className="mt-[26px] flex items-center justify-between gap-5 max-[767px]:flex-col max-[767px]:items-stretch">
            <div className="detail-price" aria-live="polite">
              <small className="block text-[10px] text-taupe">
                Harga simulasi
              </small>
              <strong className="block font-editorial text-[28px] font-medium leading-[1.1] text-obsidian">
                {formatPrice(selectedProduct.prices[selectedSize])}
              </strong>
            </div>

            <button
              type="button"
              onClick={handleSubmitAddToCart}
              className="inline-flex min-h-[54px] min-w-[190px] items-center justify-center gap-[18px] border border-obsidian bg-obsidian px-[25px] text-[13px] text-white transition-[background-color,border-color,transform] duration-150 hover:border-bronze hover:bg-bronze active:scale-[0.98] motion-reduce:active:scale-100 max-[767px]:w-full"
            >
              Tambahkan ke tas
              <BsArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 min-h-6 text-[14px] text-bronze" role="status" aria-live="polite">
            {cartFeedback}
          </p>
        </div>
      </div>
    </section>
  );
}