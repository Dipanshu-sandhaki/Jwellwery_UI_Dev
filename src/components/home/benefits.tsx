import { Gem, Gift, RefreshCw } from "lucide-react";

function CraftIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2C11 6 5 10 5 16a9 9 0 0 0 18 0c0-6-6-10-9-14Z" />
      <path d="M14 9v16m0-9-4-3m4 8-5-3m5-2 4-3m-4 8 5-3" />
    </svg>
  );
}

export default function Benefits() {
  return (
    <section className="benefits" aria-label="The DION difference">
      <div>
        <Gem aria-hidden="true" />
        <span>Exceptional Shine</span>
      </div>
      <div>
        <CraftIcon />
        <span>Crafted for Perfection</span>
      </div>
      <div>
        <Gift aria-hidden="true" />
        <span>Free Shipping Across India</span>
      </div>
      <div>
        <RefreshCw aria-hidden="true" />
        <span>30-Day Easy Returns</span>
      </div>
    </section>
  );
}
