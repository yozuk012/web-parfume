"use client";

// src/hooks/useNavbar.js

import { useCallback, useEffect, useRef, useState } from "react";

export function useNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const openMenu = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Membiarkan dialog native mengatur fokus, Escape, dan fokus pemicu.
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    if (isMenuOpen && !drawer.open) drawer.showModal();
    if (!isMenuOpen && drawer.open) drawer.close();
  }, [isMenuOpen]);

  return {
    isMenuOpen,
    menuButtonRef,
    drawerRef,
    openMenu,
    closeMenu,
  };
}