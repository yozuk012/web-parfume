"use client";

// src/components/homepage_section/Navbar.jsx

import { BsHandbag, BsList, BsXLg } from "react-icons/bs";
import { navigation } from "@/lib/data-mockups";
import { useNavbar } from "@/hooks/useNavbar";

export default function Navbar({
  cartCount = 0,
  isCartOpen = false,
  onOpenCart = () => {},
}) {
  const {
    isMenuOpen,
    menuButtonRef,
    drawerRef,
    openMenu,
    closeMenu,
  } = useNavbar();

  return (
    <>
      {/* ===== SITE HEADER ===== */}
      <header className="sticky top-0 z-30 border-b border-sand bg-alabaster/[.96]">
        <div className="mx-auto flex min-h-[84px] w-[min(1240px,calc(100%-48px))] items-center justify-between gap-6 max-[767px]:min-h-[72px] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)] max-[380px]:gap-2">
          {/* Brand Wordmark — 27px desktop / 24px ≤767 / 22px ≤380 */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Maison de Parfum, beranda"
            className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap font-editorial text-[27px] font-semibold leading-none tracking-[-0.5px] text-obsidian max-[767px]:gap-[9px] max-[767px]:text-[24px] max-[380px]:gap-1.5 max-[380px]:text-[18px]"
          >
            <span className="grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border border-bronze font-editorial text-[14px] font-medium leading-none text-bronze">
              M
            </span>
            <span>Maison de Parfum</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="flex items-center gap-[clamp(20px,3vw,42px)] max-[1023px]:gap-[18px] max-[767px]:hidden"
            aria-label="Navigasi utama"
          >
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={index === 0 ? "page" : undefined}
                className="text-[13px] text-taupe transition-colors duration-150 hover:text-obsidian"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex shrink-0 items-center gap-3 max-[380px]:gap-1">
            {/* Bag Button — padding 14px -> 10px (≤767) -> gap 6px (≤380) */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Buka tas belanja, ${cartCount} item`}
              aria-haspopup="dialog"
              aria-expanded={isCartOpen}
              className="inline-flex min-h-12 min-w-12 items-center justify-center gap-[10px] border border-sand bg-transparent px-[14px] text-[13px] text-obsidian transition-colors hover:bg-limestone max-[767px]:px-[10px] max-[380px]:gap-[6px]"
            >
              <BsHandbag size={19} aria-hidden="true" />
              <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-obsidian px-1 text-[11px] leading-none text-white">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle — hanya muncul ≤767px */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              aria-label="Buka menu navigasi"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="hidden min-h-12 min-w-12 items-center justify-center border border-sand bg-transparent text-obsidian transition-colors hover:bg-limestone max-[767px]:inline-flex"
            >
              <BsList size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ===== MOBILE DRAWER ===== */}
      <dialog
        ref={drawerRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        onCancel={closeMenu}
        onClose={closeMenu}
        className="fixed inset-0 z-[60] m-0 h-dvh max-h-none w-full max-w-none flex-col border-0 bg-alabaster p-6 text-obsidian transition-transform duration-[320ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
      >
        {/* Drawer Top */}
        <div className="flex items-center justify-between border-b border-sand pb-7">
          <a
            href="#home"
            onClick={closeMenu}
            className="inline-flex items-center gap-3 font-editorial text-[27px] font-semibold leading-none tracking-[-0.5px] text-obsidian max-[767px]:gap-[9px] max-[767px]:text-[24px]"
          >
            <span className="grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border border-bronze font-editorial text-[14px] font-medium leading-none text-bronze">
              M
            </span>
            <span id="mobile-menu-title">Maison de Parfum</span>
          </a>
          <button
            type="button"
            onClick={closeMenu}
            autoFocus
            aria-label="Tutup menu navigasi"
            className="grid h-12 w-12 place-items-center border border-sand bg-transparent text-obsidian transition-colors hover:bg-limestone"
          >
            <BsXLg size={19} aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Links */}
        <nav aria-label="Menu navigasi mobile" className="flex flex-col pt-8">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-sand py-[15px] font-editorial text-[32px] font-medium leading-[1.2] text-obsidian"
            >
              {item.mobileLabel}
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
}