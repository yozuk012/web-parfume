"use client";

// src/components/homepage_section/CartDrawer.jsx

import { BsArrowUpRight, BsXLg } from "react-icons/bs";
import { useCartDrawer } from "@/hooks/useCartDrawer";
import { products, cartConfig } from "@/lib/data-mockups";
import { formatPrice } from "@/lib/formatters";
import { getItemId, getSubtotal } from "@/lib/cart-utils";

export default function CartDrawer({
  isOpen = false,
  cartItems = [],
  onOpenChange = () => {},
  onRemove = () => {},
}) {
  // Hook mengelola semua perilaku drawer (lock, focus, keyboard).
  const { drawerRef, closeButtonRef, closeCart, handleContinue } = useCartDrawer({
    isOpen,
    onOpenChange,
  });

  const subtotal = getSubtotal(cartItems, products);

  return (
    <>
      {/* ===== CART OVERLAY — button fullscreen, z-70 ===== */}
      <button
        type="button"
        aria-label="Tutup tas belanja"
        onClick={closeCart}
        className={`fixed inset-0 z-[70] bg-obsidian/38 ${isOpen ? "block" : "hidden"}`}
      />

      {/* ===== CART DRAWER — aside slide from right, z-71 ===== */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed top-0 right-0 z-[71] flex h-screen h-[100dvh] w-[min(440px,100%)] flex-col bg-alabaster p-7 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-[102%]"
        }`}
      >
        {/* Cart head */}
        <div className="flex items-center justify-between border-b border-sand pb-[22px]">
          <h2
            id="cart-title"
            className="font-editorial text-[34px] font-medium leading-none text-obsidian"
          >
            Tas Anda
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Tutup tas belanja"
            className="grid h-12 w-12 place-items-center border border-sand bg-transparent text-obsidian transition-colors hover:bg-limestone"
          >
            <BsXLg size={19} aria-hidden="true" />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto py-[18px]">
          {cartItems.length === 0 ? (
            <p className="px-[10px] py-10 text-center text-[13px] text-taupe">
              {cartConfig.emptyMessage}
            </p>
          ) : (
            cartItems.map((item) => {
              const itemId = getItemId(item);
              const product = products.find((entry) => entry.id === itemId);
              if (!product) return null;

              return (
                <div
                  key={`${itemId}-${item.size}`}
                  className="grid grid-cols-[1fr_auto] gap-4 border-b border-sand py-[15px]"
                >
                  <div>
                    <strong className="block font-editorial text-[23px] font-medium leading-[1.05] text-obsidian">
                      {product.name}
                    </strong>
                    <span className="mt-[5px] block text-[11px] text-taupe">
                      {item.size} ml · {item.quantity} botol
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(itemId, item.size)}
                      aria-label={`Hapus ${product.name} ${item.size} ml dari tas`}
                      className="mt-2 border-0 bg-transparent text-[10px] text-taupe underline underline-offset-[3px]"
                    >
                      Hapus
                    </button>
                  </div>
                  <div className="text-right text-[12px] text-obsidian">
                    {formatPrice(product.prices[Number(item.size)] * item.quantity)}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Cart total */}
        <div className="border-t border-sand pt-5">
          <div className="mb-4 flex items-center justify-between text-[13px] text-obsidian">
            <span>Subtotal simulasi</span>
            <strong className="font-semibold">{formatPrice(subtotal)}</strong>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-[18px] border border-obsidian bg-obsidian px-[25px] text-[13px] text-white transition-[transform,background-color,border-color] duration-150 hover:border-bronze hover:bg-bronze active:scale-[0.98] motion-reduce:active:scale-100"
          >
            {cartConfig.checkoutLabel}
            <BsArrowUpRight size={16} aria-hidden="true" />
          </button>

          <small className="mt-3 block text-[10px] leading-[1.6] text-taupe">
            {cartConfig.checkoutMessage}
          </small>
        </div>
      </aside>
    </>
  );
}