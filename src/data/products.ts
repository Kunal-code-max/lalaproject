import batImg from "@/assets/cat-bats.jpg";
import cbatImg from "@/assets/Cbat.jpg";
import ballImg from "@/assets/cat-balls.jpg";
import padsImg from "@/assets/cat-legguards.jpg";
import glovesImg from "@/assets/cat-gloves.jpg";
import bagsImg from "@/assets/cat-bags.jpg";
import accImg from "@/assets/cat-accessories.jpg";
import protectiveImg from "@/assets/cat-protective.jpg";

export type CategorySlug =
  | "bats"
  | "balls"
  | "leg-guards"
  | "gloves"
  | "kit-bags"
  | "accessories"
  | "protective-gears";

export interface Category {
  name: string;
  slug: CategorySlug;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  images: string[];
  description: string;
  sizes?: string[];
  material?: string;
  warranty?: string;
}

export const categories: Category[] = [
  { name: "Cricket Bats", slug: "bats", image: batImg },
   { name: "Custom bat Bats", slug: "bats", image: cbatImg },
  { name: "Cricket Balls", slug: "balls", image: ballImg },
  { name: "Leg Guards", slug: "leg-guards", image: padsImg },
  { name: "Gloves", slug: "gloves", image: glovesImg },
  { name: "Kit Bags", slug: "kit-bags", image: bagsImg },
  { name: "Cricket Accessories", slug: "accessories", image: accImg },
  { name: "Protective Gears", slug: "protective-gears", image: protectiveImg },
];

export const products: Product[] = [
  {
    id: "p-bat-01",
    slug: "elite-english-willow-bat",
    name: "Elite English Willow Bat",
    price: 11999,
    category: "bats",
    images: [batImg, batImg, batImg],
    description:
      "Hand-selected English willow with a balanced pickup, thick edges, and a pronounced sweet spot for explosive stroke play.",
    sizes: ["SH", "Harrow"],
    material: "Grade 2 English Willow, Singapore cane handle",
    warranty: "6 months manufacturing warranty",
  },
  {
    id: "p-bat-02",
    slug: "street-master-tennis-bat",
    name: "Street Master Tennis Bat",
    price: 2499,
    category: "bats",
    images: [cbatImg],
    description:
      "Lightweight Kashmir willow bat designed for tennis ball cricket with thick profile and easy pickup.",
    sizes: ["SH", "Harrow"],
    material: "Kashmir Willow, cane handle",
    warranty: "6 months manufacturing warranty",
  },
  {
    id: "p-ball-01",
    slug: "pro-match-leather-ball",
    name: "Pro Match Leather Ball",
    price: 899,
    category: "balls",
    images: [ballImg, ballImg],
    description:
      "Four-piece construction, premium alum-tanned leather with machine stitching for consistent seam and swing.",
    material: "Alum-tanned leather, cork & wool core",
    warranty: "3 months manufacturing warranty",
  },
  {
    id: "p-pads-01",
    slug: "lightweight-batting-pads",
    name: "Lightweight Batting Pads",
    price: 3499,
    category: "leg-guards",
    images: [padsImg, padsImg],
    description:
      "Ergonomic fit with high-density foam for superior shock absorption and mobility.",
    sizes: ["Youth", "Men"],
    material: "PU facing, HD foam, cotton lining",
  },
  {
    id: "p-gloves-01",
    slug: "pro-grip-batting-gloves",
    name: "Pro Grip Batting Gloves",
    price: 2799,
    category: "gloves",
    images: [glovesImg, glovesImg],
    description:
      "Multi-section design with reinforced protection and ventilated palms for long innings.",
    sizes: ["Youth", "Men"],
    material: "Premium PU, high-density foam, leather palm",
  },
  {
    id: "p-bag-01",
    slug: "duffel-kit-bag",
    name: "Durable Duffel Kit Bag",
    price: 2599,
    category: "kit-bags",
    images: [bagsImg, bagsImg],
    description:
      "Spacious compartments with reinforced base and ergonomic straps for easy travel.",
    material: "600D polyester, heavy-duty zippers",
  },
  {
    id: "p-acc-01",
    slug: "bat-care-accessories",
    name: "Bat Care Accessories Pack",
    price: 799,
    category: "accessories",
    images: [accImg, accImg],
    description:
      "Complete pack including grips, edge tape, toe guard, and bat oil to extend bat life.",
  },
  {
    id: "p-prot-01",
    slug: "impact-protect-helmet",
    name: "Impact Protect Helmet",
    price: 3499,
    category: "protective-gears",
    images: [protectiveImg, protectiveImg],
    description:
      "Lightweight ABS shell with steel grill and high-density inner padding for maximum safety.",
    sizes: ["S", "M", "L"],
  },
];

export function formatINR(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}
