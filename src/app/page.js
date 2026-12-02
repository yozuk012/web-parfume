
"use client";

import { useState, useSyncExternalStore } from "react";

import Navbar from "@/components/homepage_section/Navbar";
import HeroSection from "@/components/homepage_section/HeroSection";
import BrandPhilosophy from "@/components/homepage_section/BrandPhilosophy";
import CollectionSection from "@/components/homepage_section/CollectionSection";
import FeaturedProductSection from "@/components/homepage_section/FeaturedProductSection";
import AtelierSection from "@/components/homepage_section/AtelierSection";
import ConsultationSection from "@/components/homepage_section/ConsultationSection";
import FooterSection from "@/components/homepage_section/FooterSection";
import CartDrawer from "@/components/homepage_section/CartDrawer";
import { products } from "@/lib/data-mockups";

const cartStorageKey = "maison-de-parfum-cart-v1";
const emptyCartItems = [];
let cartSnapshot = emptyCartItems;
let cartSnapshotJson = null;
const cartListeners = new Set();

// Memastikan data tersimpan hanya berisi varian katalog dengan jumlah yang wajar.
function getValidCartItems(items) {
  if (!Array.isArray(items)) return [];

  return items
    .filter(
      (item) =>
        products.some((product) => product.id === item.productId) &&
        [50, 100].includes(Number(item.size)) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 10
    )
    .map((item) => ({
      productId: item.productId,
      size: Number(item.size),
      quantity: item.quantity,
    }));
}

// Membaca snapshot browser dengan nilai server yang stabil untuk hidrasi.
function getCartSnapshot() {
  try {
    const savedCart = window.localStorage.getItem(cartStorageKey) ?? "[]";
    if (savedCart !== cartSnapshotJson) {
      cartSnapshot = getValidCartItems(JSON.parse(savedCart));
      cartSnapshotJson = savedCart;
    }
  } catch (error) {
    console.warn("Keranjang tersimpan tidak dapat dibaca.", error);
    cartSnapshotJson = "unavailable";
  }

  return cartSnapshot;
}

// Memberi snapshot kosong saat server merender halaman.
function getServerCartSnapshot() {
  return emptyCartItems;
}

// Mengabarkan perubahan cart dari tab ini maupun tab browser lain.
function subscribeToCart(listener) {
  cartListeners.add(listener);
  const handleStorage = (event) => {
    if (event.key !== cartStorageKey && event.key !== null) return;
    cartSnapshotJson = null;
    listener();
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

// Menyimpan snapshot valid dan memperbarui semua komponen yang berlangganan.
function saveCart(items) {
  cartSnapshot = getValidCartItems(items);
  cartSnapshotJson = JSON.stringify(cartSnapshot);

  try {
    window.localStorage.setItem(cartStorageKey, cartSnapshotJson);
  } catch (error) {
    console.warn("Penyimpanan keranjang tidak tersedia.", error);
  }

  cartListeners.forEach((listener) => listener());
}

export default function Home() {
  const [selectedProductId, setSelectedProductId] = useState("bois-daube");
  const cartItems = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Menghitung jumlah botol yang telah ditambahkan ke tas.
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Menambahkan satu botol varian terpilih ke keranjang.
  function handleAddToCart(item) {
    const productId = item.product.id;
    const size = Number(item.size);
    const existingItem = cartItems.find(
      (entry) => entry.productId === productId && entry.size === size
    );

    if (existingItem?.quantity >= 10) return false;

    const nextItems = existingItem
      ? cartItems.map((entry) =>
          entry.productId === productId && entry.size === size
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        )
      : [...cartItems, { productId, size, quantity: 1 }];
    saveCart(nextItems);

    return true;
  }

  // Menghapus satu ukuran produk dari keranjang.
  function handleRemoveFromCart(productId, size) {
    saveCart(
      cartItems.filter(
        (item) => item.productId !== productId || item.size !== size
      )
    );
  }

  // Menutup cart lalu mengarahkan pengguna ke formulir konsultasi.
  function handleContinueToConsultation() {
    setIsCartOpen(false);
    document.getElementById("boutique")?.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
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
          onSelectProduct={(product) => {
            setSelectedProductId(product.id);
          }}
        />

        <FeaturedProductSection
          key={selectedProductId}
          selectedProductId={selectedProductId}
          onAddToCart={handleAddToCart}
        />

        <AtelierSection />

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
