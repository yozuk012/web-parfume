"use client";

import { useState, useSyncExternalStore } from "react";

import Navbar from "@/components/homepage_section/Navbar";
import HeroSection from "@/components/homepage_section/HeroSection";
import BrandPhilosophy from "@/components/homepage_section/BrandPhilosophy";
import CollectionSection from "@/components/homepage_section/CollectionSection";
import FeaturedProductSection from "@/components/homepage_section/FeaturedProductSection";
import AtelierSection from "@/components/homepage_section/AtelierSection";
import ModelsSection from "@/components/homepage_section/ModelsSection";
import ConsultationSection from "@/components/homepage_section/ConsultationSection";
import FooterSection from "@/components/homepage_section/FooterSection";
import CartDrawer from "@/components/homepage_section/CartDrawer";

import { products } from "@/lib/data-mockups";

const cartStorageKey = "maison-de-parfum-cart-v1";
const emptyCartItems = [];

let cartSnapshot = emptyCartItems;
let cartSnapshotJson = null;
const cartListeners = new Set();

/**
 * Memastikan data yang tersimpan hanya berisi:
 * - Produk yang tersedia di katalog
 * - Ukuran produk yang valid
 * - Kuantitas dalam rentang 1–10
 */
function getValidCartItems(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .filter((item) => {
      const productExists = products.some(
        (product) => product.id === item.productId
      );

      const validSize = [50, 100].includes(Number(item.size));
      const validQuantity =
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 10;

      return productExists && validSize && validQuantity;
    })
    .map((item) => ({
      productId: item.productId,
      size: Number(item.size),
      quantity: item.quantity,
    }));
}

/**
 * Membaca snapshot keranjang dari localStorage.
 *
 * Nilai JSON terakhir disimpan agar referensi snapshot tetap stabil
 * selama isi localStorage tidak berubah.
 */
function getCartSnapshot() {
  try {
    const savedCart =
      window.localStorage.getItem(cartStorageKey) ?? "[]";

    if (savedCart !== cartSnapshotJson) {
      cartSnapshot = getValidCartItems(JSON.parse(savedCart));
      cartSnapshotJson = savedCart;
    }
  } catch (error) {
    console.warn(
      "Keranjang tersimpan tidak dapat dibaca.",
      error
    );

    cartSnapshot = emptyCartItems;
    cartSnapshotJson = "unavailable";
  }

  return cartSnapshot;
}

/**
 * Memberikan snapshot kosong ketika halaman dirender di server.
 * Nilai ini harus memiliki referensi stabil untuk proses hidrasi React.
 */
function getServerCartSnapshot() {
  return emptyCartItems;
}

/**
 * Berlangganan terhadap perubahan keranjang:
 * - Perubahan yang dilakukan pada tab aktif
 * - Perubahan localStorage dari tab browser lain
 */
function subscribeToCart(listener) {
  cartListeners.add(listener);

  function handleStorage(event) {
    if (
      event.key !== cartStorageKey &&
      event.key !== null
    ) {
      return;
    }

    cartSnapshotJson = null;
    listener();
  }

  window.addEventListener("storage", handleStorage);

  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

/**
 * Memvalidasi dan menyimpan keranjang ke localStorage,
 * kemudian memberi tahu seluruh subscriber.
 */
function saveCart(items) {
  cartSnapshot = getValidCartItems(items);
  cartSnapshotJson = JSON.stringify(cartSnapshot);

  try {
    window.localStorage.setItem(
      cartStorageKey,
      cartSnapshotJson
    );
  } catch (error) {
    console.warn(
      "Penyimpanan keranjang tidak tersedia.",
      error
    );
  }

  cartListeners.forEach((listener) => listener());
}

export default function Home() {
  const [selectedProductId, setSelectedProductId] =
    useState("bois-daube");

  const cartItems = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);

  /**
   * Menghitung total seluruh botol di dalam keranjang,
   * bukan hanya jumlah jenis produknya.
   */
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  /**
   * Menambahkan satu botol berdasarkan produk dan ukuran.
   *
   * Jika varian sudah tersedia, quantity dinaikkan satu.
   * Maksimal quantity untuk setiap varian adalah 10.
   */
  function handleAddToCart(item) {
    const productId = item.product.id;
    const size = Number(item.size);

    const existingItem = cartItems.find(
      (entry) =>
        entry.productId === productId &&
        entry.size === size
    );

    if (existingItem?.quantity >= 10) {
      return false;
    }

    const nextItems = existingItem
      ? cartItems.map((entry) => {
          const isSelectedVariant =
            entry.productId === productId &&
            entry.size === size;

          return isSelectedVariant
            ? {
                ...entry,
                quantity: entry.quantity + 1,
              }
            : entry;
        })
      : [
          ...cartItems,
          {
            productId,
            size,
            quantity: 1,
          },
        ];

    saveCart(nextItems);

    return true;
  }

  /**
   * Menghapus seluruh item untuk satu kombinasi
   * produk dan ukuran dari keranjang.
   */
  function handleRemoveFromCart(productId, size) {
    saveCart(
      cartItems.filter(
        (item) =>
          item.productId !== productId ||
          item.size !== size
      )
    );
  }

  /**
   * Menutup cart drawer lalu memindahkan pengguna
   * menuju section konsultasi.
   */
  function handleContinueToConsultation() {
    setIsCartOpen(false);

    document
      .getElementById("boutique")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  /**
   * Memilih produk dari CollectionSection untuk ditampilkan
   * pada FeaturedProductSection.
   */
  function handleSelectProduct(product) {
    if (!product?.id) {
      return;
    }

    setSelectedProductId(product.id);
  }

  return (
    <>
      <Navbar
        cartCount={cartCount}
        isCartOpen={isCartOpen}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection />

        <BrandPhilosophy />

        <CollectionSection
          onSelectProduct={handleSelectProduct}
        />

        <FeaturedProductSection
          key={selectedProductId}
          selectedProductId={selectedProductId}
          onAddToCart={handleAddToCart}
        />

        <AtelierSection />

        {/* Section 05 — Wajah Maison */}
        <ModelsSection />

        {/* Section 06 — Butik & konsultasi */}
        <ConsultationSection />
      </main>

      <FooterSection />

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        onOpenChange={setIsCartOpen}
        onRemove={handleRemoveFromCart}
        onContinue={handleContinueToConsultation}
      />
    </>
  );
}