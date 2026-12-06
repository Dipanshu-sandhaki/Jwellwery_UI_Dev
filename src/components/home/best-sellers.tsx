import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { bestSellers } from "@/lib/design-data";

export default function BestSellers() {
  return (
    <section
      id="best-sellers"
      className="section best-sellers-section"
      aria-labelledby="best-sellers-title"
    >
      <SectionHeading id="best-sellers-title">Best Sellers</SectionHeading>
      <div className="products-frame">
        <span className="product-arrow product-arrow--left" aria-hidden="true">
          <ChevronLeft size={20} />
        </span>
        <div className="product-grid">
          {bestSellers.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <Image
                  src={`/images/${product.image}.webp`}
                  alt={product.name}
                  width={522}
                  height={249}
                  sizes="(max-width: 600px) 43vw, (max-width: 900px) 28vw, 18vw"
                />
              </div>
              <div className="product-copy">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <div className="product-rating">
                  <span
                    className="rating-stars"
                    role="img"
                    aria-label="Rated 4.8 out of 5"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={12}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <span className="review-count">({product.reviews})</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <span className="product-arrow product-arrow--right" aria-hidden="true">
          <ChevronRight size={20} />
        </span>
      </div>
    </section>
  );
}
