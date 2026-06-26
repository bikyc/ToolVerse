export type ToolCategory =
  | "developer"
  | "image"
  | "pdf"
  | "finance"
  | "health"
  | "utilities";

export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  tags: string[];
  icon: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isPopular?: boolean;
  relatedTools?: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  toolCount?: number;
}
