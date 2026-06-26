import { Category } from "../types/tool";

export const CATEGORIES: Category[] = [
  {
    slug: "developer",
    name: "Developer Tools",
    description: "Format, validate, encode, and generate data utility helpers.",
    icon: "Code",
    color: "blue"
  },
  {
    slug: "image",
    name: "Image Tools",
    description: "Compress, resize, crop, and convert images client-side.",
    icon: "Image",
    color: "green"
  },
  {
    slug: "pdf",
    name: "PDF Tools",
    description: "Merge, split, compress, and convert PDF documents.",
    icon: "FileText",
    color: "red"
  },
  {
    slug: "finance",
    name: "Finance Tools",
    description: "Calculate loans, compound interest, tax, and profit margins.",
    icon: "DollarSign",
    color: "emerald"
  },
  {
    slug: "health",
    name: "Health Tools",
    description: "Calculate BMI, BMR, ideal weight, and body fat percentage.",
    icon: "Heart",
    color: "rose"
  },
  {
    slug: "utilities",
    name: "Daily Utilities",
    description: "Age calculators, unit converters, word counters, and countdowns.",
    icon: "Wrench",
    color: "amber"
  }
];
