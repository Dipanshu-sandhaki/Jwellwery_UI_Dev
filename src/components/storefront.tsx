import { BadgeCheck, RefreshCw, Truck } from "lucide-react";
import Hero from "@/components/home/hero";
import Benefits from "@/components/home/benefits";
import CategorySection from "@/components/home/category-section";
import CollectionsSection from "@/components/home/collections-section";
import BestSellers from "@/components/home/best-sellers";
import GiftBanner from "@/components/home/gift-banner";
import Newsletter from "@/components/home/newsletter";
import SiteFooter from "@/components/layout/site-footer";

export default function Storefront() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top" className="announcement">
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
        <Hero />
        <Benefits />
        <CategorySection />
        <CollectionsSection />
        <BestSellers />
        <GiftBanner />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
