"use client";

// src/hooks/useProductDetail.js

import { useState } from "react";
import { products, productOptions } from "@/lib/data-mockups";

/**
 * Custom hook untuk mengelola state detail produk (scent story section).
 * Mengelola produk terpilih, ukuran botol, tab piramida aroma, dan aksi "Tambah ke tas".
 *
 * @param {Object} params
 * @param {string} params.selectedProductId - ID produk yang dipilih dari grid koleksi
 * @param {Function} params.onAddToCart - Callback ketika user menekan "Tambahkan ke tas"
 * @returns {{
 *   selectedProduct: Object,
 *   selectedSize: number,
 *   activeNote: string,
 *   activeNoteContent: Object,
 *   noteTabs: Array,
 *   handleSizeChange: (size: number) => void,
 *   handleNoteChange: (note: string) => void,
 *   handleAddToCart: () => { added: boolean, message: string }
 * }}
 */
export function useProductDetail({
  selectedProductId,
  onAddToCart = () => true,
} = {}) {
  // Cari produk berdasarkan ID, fallback ke produk pertama di katalog.
  const selectedProduct =
    products.find((product) => product.id === selectedProductId) ?? products[0];

  const [selectedSize, setSelectedSize] = useState(productOptions.defaultSize);
  const [activeNote, setActiveNote] = useState(productOptions.defaultNote);

  // Konten piramida aroma sesuai tab yang dipilih.
  const activeNoteContent = selectedProduct.notes[activeNote];

  // Label tab yang stabil (di-render sekali, tidak dibuat ulang setiap render).
  const noteTabs = productOptions.notesOrder.map((note) => ({
    id: note,
    label: `${note.charAt(0).toUpperCase() + note.slice(1)} notes`,
  }));

  // Update ukuran botol yang dipilih.
  const handleSizeChange = (size) => setSelectedSize(size);

  // Update tab piramida aroma yang aktif.
  const handleNoteChange = (note) => setActiveNote(note);

  /**
   * Meneruskan produk dan ukuran terpilih ke sistem keranjang.
   * Mengembalikan objek { added, message } untuk ditampilkan sebagai toast.
   */
  const handleAddToCart = () => {
    const result = onAddToCart({
      product: selectedProduct,
      size: selectedSize,
      quantity: 1,
      price: selectedProduct.prices[selectedSize],
    });

    // Jika callback mengembalikan false secara eksplisit, artinya varian sudah maksimum.
    if (result === false) {
      return {
        added: false,
        message: "Maksimal 10 botol untuk setiap varian.",
      };
    }

    return {
      added: true,
      message: `${selectedProduct.name} ${selectedSize} ml ditambahkan ke tas.`,
    };
  };

  return {
    selectedProduct,
    selectedSize,
    activeNote,
    activeNoteContent,
    noteTabs,
    handleSizeChange,
    handleNoteChange,
    handleAddToCart,
  };
}