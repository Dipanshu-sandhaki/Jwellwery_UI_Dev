import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";
import Brand from "@/components/ui/brand";
import { footerGroups } from "@/lib/design-data";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section footer-columns">
        <Brand footer />
        {footerGroups.map((group) => (
          <div className="footer-column" key={group.heading}>
            <h2>{group.heading}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="footer-column footer-social">
          <h2>Follow us</h2>
          <div
            className="social-icons"
            role="img"
            aria-label="Instagram, Facebook, YouTube and Pinterest"
          >
            <Instagram size={20} aria-hidden="true" />
            <Facebook
              size={19}
              fill="currentColor"
              strokeWidth={0}
              aria-hidden="true"
            />
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <rect
                x="2"
                y="5"
                width="20"
                height="14"
                rx="4"
                fill="currentColor"
              />
              <path d="m10 9 6 3-6 3Z" fill="#fae8ef" />
            </svg>
            <span className="pinterest-icon" aria-hidden="true">
              p
            </span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 DION Fine Jewellery. All rights reserved.</span>
        <i aria-hidden="true" />
        <span>Crafted in Pure Silver</span>
        <i aria-hidden="true" />
        <span>Made for Your Moments</span>
      </div>
      <Image
        src="/images/footer-wave-left.webp"
        alt=""
        width={675}
        height={312}
        className="footer-wave footer-wave--left"
        sizes="25vw"
      />
      <Image
        src="/images/footer-wave-right.webp"
        alt=""
        width={600}
        height={312}
        className="footer-wave footer-wave--right"
        sizes="22vw"
      />
    </footer>
  );
}
