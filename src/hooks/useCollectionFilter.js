"use client";

// src/hooks/useCollectionFilter.js

import { useMemo, useState } from "react";

/**
 * Custom hook untuk mengelola filter koleksi parfum.
 * Mengelola state filter aktif dan menghitung produk yang terlihat.
 *
 * @param {Array} products - Daftar produk lengkap
 * @returns {{
 *   activeFilter: string,
 *   setActiveFilter: (filter: string) => void,
 *   visibleProducts: Array,
 *   resetFilter: () => void
 * }}
 */
export function useCollectionFilter(products = []) {
  const [activeFilter, setActiveFilter] = useState("all");

  // Menampilkan produk sesuai keluarga aroma yang dipilih.
  const visibleProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter, products]);

  // Reset filter ke "Semua".
  const resetFilter = () => setActiveFilter("all");

  return {
    activeFilter,
    setActiveFilter,
    visibleProducts,
    resetFilter,
  };
}