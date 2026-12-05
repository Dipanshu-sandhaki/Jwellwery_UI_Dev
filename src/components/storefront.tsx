"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import HeroCarousel from "@/components/hero-carousel";
import {
  ArrowRight,
  BadgeCheck,
  Heart,
  Menu,
  RefreshCw,
  Search,
  ShoppingBag,
  Truck,
  UserRound,
  X,
} from "lucide-react";

const leftLinks = [
  { label: "New Arrivals", slide: 0 },
  { label: "Rings", slide: 1 },
  { label: "Bracelets", slide: 2 },
  { label: "Necklaces", slide: 0 },
];

const rightLinks = [
  { label: "Earrings", slide: 1 },
  { label: "Collections", slide: 2 },
  { label: "The DION", slide: 0 },
];

export default function Storefront() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [requestedSlide, setRequestedSlide] = useState<number | null>(null);
  const heroShellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

  function handleNavClick(label: string, slideIndex: number) {
    setActiveNav(label);
    setRequestedSlide(slideIndex);
    setMobileMenuOpen(false);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !heroShellRef.current) return;
    const rect = heroShellRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * -10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -6;
    heroShellRef.current.style.setProperty("--mx", `${x.toFixed(2)}px`);
    heroShellRef.current.style.setProperty("--my", `${y.toFixed(2)}px`);
  }

  function handlePointerLeave() {
    if (!heroShellRef.current) return;
    heroShellRef.current.style.setProperty("--mx", "0px");
    heroShellRef.current.style.setProperty("--my", "0px");
  }

  return (
    <div className="landing-page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="announcement">
        <div className="announcement-left">
          <span>
            <Truck size={16} aria-hidden="true" />
            Free Shipping Across India
          </span>
          <i aria-hidden="true" />
          <span>
            <BadgeCheck size={16} aria-hidden="true" />
            Certified Platinum Jewellery
          </span>
        </div>
        <span className="announcement-return">
          <RefreshCw size={16} aria-hidden="true" />
          30-Day Easy Returns
        </span>
      </div>
      <main id="main" tabIndex={-1}>
        <div
          ref={heroShellRef}
          className="hero-shell"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <Image
            src="/images/hero.jpg"
            alt="Rose silver hummingbird and a solitaire ring on pink silk"
            fill
            priority
            sizes="100vw"
            className="hero-art"
          />
          <div className="hero-sparkles" aria-hidden="true">
            <span className="hero-sheen" />
            <span className="sparkle-flare sparkle-ring">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L13.9 10.1L24 12L13.9 13.9L12 24L10.1 13.9L0 12L10.1 10.1L12 0Z" />
              </svg>
            </span>
            <span className="sparkle-flare sparkle-halo">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L13.9 10.1L24 12L13.9 13.9L12 24L10.1 13.9L0 12L10.1 10.1L12 0Z" />
              </svg>
            </span>
            <span className="sparkle-flare sparkle-charm">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L13.9 10.1L24 12L13.9 13.9L12 24L10.1 13.9L0 12L10.1 10.1L12 0Z" />
              </svg>
            </span>
          </div>
          <header className="header">
            <button
              type="button"
              className="icon-button mobile-menu-button"
              aria-label={
                mobileMenuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
            <nav className="nav-left" aria-label="Main navigation">
              {leftLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={activeNav === item.label ? "is-active" : undefined}
                  aria-current={activeNav === item.label ? "page" : undefined}
                  onClick={() => handleNavClick(item.label, item.slide)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <a
              className="brand"
              href="#"
              aria-label="DION home"
              onClick={() => {
                setActiveNav(null);
                setRequestedSlide(0);
              }}
            >
              <span className="brand-inner">
                <Image
                  src="/images/dion-logo.png"
                  alt="DION Fine Silver Jewellery"
                  width={230}
                  height={92}
                  priority
                />
                <span className="brand-shimmer" aria-hidden="true" />
              </span>
            </a>
            <div className="nav-right">
              <nav aria-label="More collections">
                {rightLinks.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className={
                      activeNav === item.label ? "is-active" : undefined
                    }
                    aria-current={activeNav === item.label ? "page" : undefined}
                    onClick={() => handleNavClick(item.label, item.slide)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="header-actions">
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Search jewellery"
                >
                  <Search />
                </button>
                <button
                  type="button"
                  className="icon-button account-button"
                  aria-label="My account"
                >
                  <UserRound />
                </button>
                <button
                  type="button"
                  className="icon-button wishlist-button"
                  aria-label="Wishlist"
                >
                  <Heart />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Shopping bag"
                >
                  <ShoppingBag />
                </button>
              </div>
            </div>
          </header>
          <div
            className={`mobile-nav-backdrop ${mobileMenuOpen ? "is-open" : ""}`}
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav
            id="mobile-navigation"
            className={`mobile-nav-panel ${mobileMenuOpen ? "is-open" : ""}`}
            aria-label="Mobile navigation"
            aria-hidden={!mobileMenuOpen}
            inert={!mobileMenuOpen}
          >
            <p className="mobile-nav-eyebrow">Explore DION</p>
            <div className="mobile-nav-list">
              {[...leftLinks, ...rightLinks].map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  style={{ "--i": index } as React.CSSProperties}
                  className={activeNav === item.label ? "is-active" : undefined}
                  aria-current={activeNav === item.label ? "page" : undefined}
                  onClick={() => handleNavClick(item.label, item.slide)}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="mobile-nav-footer">
              <button type="button" onClick={() => setMobileMenuOpen(false)}>
                <UserRound size={15} aria-hidden="true" />
                <span>Account</span>
              </button>
              <button type="button" onClick={() => setMobileMenuOpen(false)}>
                <Heart size={15} aria-hidden="true" />
                <span>Wishlist</span>
              </button>
            </div>
          </nav>
          <HeroCarousel
            paused={mobileMenuOpen}
            requestedSlide={requestedSlide}
            onShop={() => {}}
            onLearnMore={() => {}}
          />
        </div>
      </main>
    </div>
  );
}
