"use client";

// src/hooks/useCartDrawer.js

import { useCallback, useEffect, useRef } from "react";

/**
 * Custom hook yang mengelola perilaku drawer cart (mirip dialog/modal):
 * - Mengunci scroll body saat drawer terbuka
 * - Mengelola fokus (simpan & pulihkan previousFocus)
 * - Menangkap tombol Escape untuk menutup drawer
 * - Menjebak fokus (focus trap) di dalam drawer dengan Tab/Shift+Tab
 *
 * @param {Object} params
 * @param {boolean} params.isOpen - State apakah drawer terbuka
 * @param {Function} params.onOpenChange - Callback untuk mengubah state buka/tutup
 * @returns {{ drawerRef: React.RefObject, closeButtonRef: React.RefObject, closeCart: Function, handleContinue: Function }}
 */
export function useCartDrawer({ isOpen = false, onOpenChange = () => {} } = {}) {
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  // Fungsi untuk menutup drawer, dipanggil dari tombol close, overlay, atau Escape.
  const closeCart = useCallback(() => onOpenChange(false), [onOpenChange]);

  // Body lock + manajemen fokus buka/tutup (persis openCart/closeCart di HTML asli).
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      previousFocusRef.current = document.activeElement;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      // Kembalikan fokus ke elemen pemanggil hanya jika drawer sebelumnya terbuka.
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        if (typeof previousFocusRef.current?.focus === "function") {
          previousFocusRef.current.focus();
        }
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Keyboard handling: Escape untuk menutup, Tab/Shift+Tab untuk focus trap.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeCart();
        return;
      }

      if (event.key === "Tab") {
        const controls = [
          ...drawerRef.current.querySelectorAll("button:not([disabled]), a[href]"),
        ];
        const first = controls[0];
        const last = controls[controls.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  /**
   * Handler tombol "Lanjutkan ke konsultasi":
   * Tutup drawer lalu gulir halus ke section boutique.
   */
  const handleContinue = () => {
    closeCart();
    document.getElementById("boutique")?.scrollIntoView({ behavior: "auto" });
  };

  return {
    drawerRef,
    closeButtonRef,
    closeCart,
    handleContinue,
  };
}