export const navigation = [
  { label: "New Arrivals", href: "#best-sellers" },
  { label: "Rings", href: "#categories" },
  { label: "Bracelets", href: "#categories" },
  { label: "Necklaces", href: "#categories" },
  { label: "Earrings", href: "#categories" },
  { label: "Collections", href: "#collections" },
  { label: "The DION", href: "#dion-promise" },
] as const;

export const categories = [
  { name: "Rings", image: "category-rings" },
  { name: "Necklaces", image: "category-necklaces" },
  { name: "Earrings", image: "category-earrings" },
  { name: "Bracelets", image: "category-bracelets" },
  { name: "Pendants", image: "category-pendants" },
  { name: "Chains", image: "category-chains" },
  { name: "Diamonds", image: "category-diamonds" },
  { name: "Bangles", image: "category-bangles" },
] as const;

export const collections = [
  {
    name: "Classic Silver",
    description: ["Timeless beauty,", "forever yours."],
    image: "collection-ring",
    variant: "silver",
    width: 435,
    height: 378,
  },
  {
    name: "Diamond Essentials",
    description: ["Brilliance that lasts."],
    image: "collection-earrings",
    variant: "diamond",
    width: 462,
    height: 246,
  },
  {
    name: "Modern Classics",
    description: ["Contemporary elegance", "for today’s you."],
    image: "collection-pendant",
    variant: "modern",
    width: 411,
    height: 378,
  },
] as const;

export const bestSellers = [
  {
    name: "Elegant Infinity Necklace",
    price: "₹2,799",
    reviews: 124,
    image: "product-necklace",
  },
  {
    name: "Diamond Stud Earrings",
    price: "₹1,999",
    reviews: 98,
    image: "product-earrings",
  },
  {
    name: "Classic Tennis Bracelet",
    price: "₹3,499",
    reviews: 112,
    image: "product-bracelet",
  },
  {
    name: "Teardrop Pendant Necklace",
    price: "₹2,499",
    reviews: 87,
    image: "product-pendant",
  },
  {
    name: "Solitaire Ring",
    price: "₹3,999",
    reviews: 73,
    image: "product-ring",
  },
] as const;

export const footerGroups = [
  {
    heading: "Shop",
    items: [
      "New Arrivals",
      "Rings",
      "Necklaces",
      "Earrings",
      "Bracelets",
      "Pendants",
    ],
  },
  {
    heading: "Help",
    items: [
      "FAQs",
      "Shipping",
      "Returns & Exchanges",
      "Size Guide",
      "Contact Us",
    ],
  },
  {
    heading: "About",
    items: ["Our Story", "Our Craft", "Sustainability", "Privacy Policy"],
  },
] as const;
