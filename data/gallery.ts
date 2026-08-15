export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Engine Bay Service",
    category: "Maintenance",
    imageUrl: unsplash("photo-1486262715619-67b85e0b08d3"),
    imageAlt: "Mechanic servicing an engine bay",
  },
  {
    id: "2",
    title: "Brake System Work",
    category: "Brakes",
    imageUrl: unsplash("photo-1619642755554-eb0aa43c7af6"),
    imageAlt: "Brake system repair in progress",
  },
  {
    id: "3",
    title: "Diagnostic Testing",
    category: "Diagnostics",
    imageUrl: unsplash("photo-1625047509248-ec889cbff17f"),
    imageAlt: "Vehicle diagnostic computer scan",
  },
  {
    id: "4",
    title: "Tire & Wheel Service",
    category: "Tires",
    imageUrl: unsplash("photo-1449965408869-eaa3f722e40d"),
    imageAlt: "Tire and wheel maintenance",
  },
  {
    id: "5",
    title: "Undercarriage Inspection",
    category: "Inspection",
    imageUrl: unsplash("photo-1487754180451-cada2e435949"),
    imageAlt: "Mechanic inspecting under a vehicle",
  },
  {
    id: "6",
    title: "Shop Floor",
    category: "Facility",
    imageUrl: unsplash("photo-1632823471185-fc2b9fbf2fcb"),
    imageAlt: "Professional auto repair shop interior",
  },
  {
    id: "7",
    title: "Battery Service",
    category: "Electrical",
    imageUrl: unsplash("photo-1593941707882-a5bba14938ca"),
    imageAlt: "Car battery replacement",
  },
  {
    id: "8",
    title: "Alignment Service",
    category: "Alignment",
    imageUrl: unsplash("photo-1558618666-fcd25c85cd64"),
    imageAlt: "Vehicle wheel alignment",
  },
  {
    id: "9",
    title: "Climate Control",
    category: "A/C",
    imageUrl: unsplash("photo-1615906650803-4e4c7d1475fe"),
    imageAlt: "Vehicle climate control service",
  },
];

export function getAllGalleryItems(): GalleryItem[] {
  return galleryItems;
}

export const galleryCategories = [
  "All",
  ...Array.from(new Set(galleryItems.map((item) => item.category))),
];
