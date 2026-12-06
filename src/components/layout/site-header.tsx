import { Heart, Search, ShoppingBag, UserRound } from "lucide-react";
import Brand from "@/components/ui/brand";
import { navigation } from "@/lib/design-data";
import MobileMenu from "@/components/layout/mobile-menu";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-primary">
        <MobileMenu />
        <nav className="desktop-nav nav-left" aria-label="Jewellery categories">
          {navigation.slice(0, 4).map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <Brand />
        <nav
          className="desktop-nav nav-right"
          aria-label="Collections and DION"
        >
          {navigation.slice(4).map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions" aria-hidden="true">
          <Search />
          <UserRound />
          <Heart />
          <ShoppingBag />
        </div>
      </div>
    </header>
  );
}
