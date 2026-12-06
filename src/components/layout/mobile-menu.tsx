"use client";

import Image from "next/image";
import { ArrowRight, Menu, Truck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/design-data";

export default function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    const padding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const currentPadding =
      parseFloat(getComputedStyle(document.body).paddingRight) || 0;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0)
      document.body.style.paddingRight = `${currentPadding + scrollbar}px`;
    const desktop = window.matchMedia("(min-width: 1101px)");
    const handleResize = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", handleResize);
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = padding;
      desktop.removeEventListener("change", handleResize);
    };
  }, [open]);

  function openMenu() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialog.current?.close();
    setOpen(false);
  }

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="menu-trigger"
        onClick={openMenu}
        aria-label="Open navigation"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-haspopup="dialog"
      >
        <Menu size={23} strokeWidth={1.5} />
      </button>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        className="navigation-drawer"
        aria-labelledby="mobile-menu-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            closeMenu();
        }}
      >
        <div className="drawer-header">
          <a href="#top" onClick={closeMenu} aria-label="DION home">
            <Image
              src="/images/dion-logo.png"
              alt="DION Fine Silver Jewellery"
              width={170}
              height={68}
              sizes="170px"
            />
          </a>
          <button
            type="button"
            className="menu-close"
            onClick={closeMenu}
            aria-label="Close navigation"
            autoFocus
          >
            <X size={23} strokeWidth={1.5} />
          </button>
        </div>
        <div className="drawer-intro">
          <h2 id="mobile-menu-title">Explore DION</h2>
          <p>A little silver. A lot of meaning.</p>
        </div>
        <nav className="drawer-links" aria-label="Mobile and tablet navigation">
          {navigation.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              <span>{link.label}</span>
              <ArrowRight size={17} strokeWidth={1.4} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="drawer-footer">
          <p>
            <Truck size={18} strokeWidth={1.5} aria-hidden="true" />
            Free Shipping Across India
          </p>
          <span>Crafted in Pure Silver · Made for Your Moments</span>
        </div>
      </dialog>
    </div>
  );
}
