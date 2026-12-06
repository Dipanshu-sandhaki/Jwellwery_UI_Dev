import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { collections } from "@/lib/design-data";

export default function CollectionsSection() {
  return (
    <section
      id="collections"
      className="section collections-section"
      aria-labelledby="collections-title"
    >
      <SectionHeading id="collections-title">
        Our Curated Collections
      </SectionHeading>
      <p className="section-subtitle">Elegance in every detail.</p>
      <div className="collections-grid">
        {collections.map((collection) => (
          <article
            className={`collection-card collection-card--${collection.variant}`}
            key={collection.name}
          >
            <div className="collection-art">
              <Image
                src={`/images/${collection.image}.webp`}
                alt=""
                width={collection.width}
                height={collection.height}
                sizes="(max-width: 600px) 45vw, 16vw"
              />
            </div>
            <div className="collection-copy">
              <h3>{collection.name}</h3>
              <p>
                {collection.description.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
              <a href="#best-sellers">
                Explore Collection <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
