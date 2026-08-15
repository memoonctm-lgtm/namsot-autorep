export interface ProductPlaceholder {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  imageAlt: string;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

/** Placeholder products for shop UI — will be replaced by MongoDB/e-commerce in a future phase. */
export const placeholderProducts: ProductPlaceholder[] = [
  {
    id: "1",
    name: "Premium Synthetic Oil (5L)",
    description: "Full synthetic engine oil for modern vehicles.",
    price: 54.99,
    category: "Fluids",
    imageUrl: unsplash("photo-1486262715619-67b85e0b08d3"),
    imageAlt: "Engine oil product",
  },
  {
    id: "2",
    name: "OEM Oil Filter",
    description: "High-quality oil filter for most makes and models.",
    price: 14.99,
    category: "Filters",
    imageUrl: unsplash("photo-1619642755554-eb0aa43c7af6"),
    imageAlt: "Oil filter product",
  },
  {
    id: "3",
    name: "Brake Pad Set (Front)",
    description: "Ceramic brake pads for quiet, reliable stopping.",
    price: 89.99,
    category: "Brakes",
    imageUrl: unsplash("photo-1619642755554-eb0aa43c7af6"),
    imageAlt: "Brake pads product",
  },
  {
    id: "4",
    name: "Battery — Group Size 24",
    description: "Reliable starting power with 3-year warranty.",
    price: 149.99,
    category: "Electrical",
    imageUrl: unsplash("photo-1593941707882-a5bba14938ca"),
    imageAlt: "Car battery product",
  },
];

export function getPlaceholderProducts(): ProductPlaceholder[] {
  return placeholderProducts;
}

export function getFeaturedProducts(count = 3): ProductPlaceholder[] {
  return placeholderProducts.slice(0, count);
}
