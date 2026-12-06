import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function GiftBanner() {
  return (
    <section
      id="dion-promise"
      className="section gift-banner"
      aria-labelledby="gift-title"
    >
      <div className="gift-art">
        <Image
          src="/images/gift-artwork.webp"
          alt="A pink gift box with a satin ribbon and delicate blossoms"
          width={1194}
          height={285}
          sizes="(max-width: 600px) 65vw, 42vw"
        />
      </div>
      <div className="gift-copy">
        <h2 id="gift-title">The DION Promise</h2>
        <p>
          Meaningful Gifts, In Pure Silver
          <br />
          <span>for milestones, emotions, and everything in between.</span>
        </p>
      </div>
      <a className="button" href="#collections">
        Explore gifts <ArrowRight size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
