import Image from "next/image";
import SectionHeading from "@/components/ui/section-heading";
import { categories } from "@/lib/design-data";

export default function CategorySection() {
  return (
    <section
      id="categories"
      className="section category-section"
      aria-labelledby="category-title"
    >
      <SectionHeading id="category-title" italic>
        Shop by Category
      </SectionHeading>
      <div className="category-grid">
        {categories.map((category) => (
          <figure className="category-card" key={category.name}>
            <div className="category-image">
              <Image
                src={`/images/${category.image}.webp`}
                alt=""
                width={354}
                height={255}
                sizes="(max-width: 600px) 23vw, (max-width: 900px) 22vw, 12vw"
              />
            </div>
            <figcaption>{category.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
