# ToolVerse — Data Models & Tool Configuration

## No Database (MVP)
All tool data is defined in static TypeScript config files. No external DB needed.

---

## Tool Config Schema

```ts
// types/tool.ts
export interface Tool {
  slug: string           // URL slug: "json-formatter"
  name: string           // Display name: "JSON Formatter"
  description: string    // Short description (used in cards & meta)
  category: ToolCategory
  tags: string[]         // For search
  icon: string           // Lucide icon name
  isNew?: boolean        // Shows "New" badge
  isFeatured?: boolean   // Shows in homepage featured
  isPopular?: boolean    // Shows in popular section
  relatedTools?: string[] // Array of slugs
}

export type ToolCategory =
  | "developer"
  | "image"
  | "pdf"
  | "finance"
  | "health"
  | "utilities"
```

## Category Config Schema
```ts
export interface Category {
  slug: string
  name: string
  description: string
  icon: string           // Lucide icon name
  color: string          // Tailwind color class e.g. "blue"
  toolCount: number      // Auto-calculated
}
```

---

## Static Data Files

### `/constants/tools.ts`
```ts
export const ALL_TOOLS: Tool[] = [
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Format and beautify JSON data with syntax highlighting.",
    category: "developer",
    tags: ["json", "format", "beautify", "validate"],
    icon: "Code2",
    isPopular: true,
    relatedTools: ["json-validator", "yaml-formatter", "xml-formatter"]
  },
  // ... all tools
]
```

### `/constants/categories.ts`
```ts
export const CATEGORIES: Category[] = [
  {
    slug: "developer",
    name: "Developer Tools",
    description: "Tools for developers — formatters, encoders, generators.",
    icon: "Code",
    color: "blue",
    toolCount: 17
  },
  // ...
]
```

---

## Tool Folder Convention

Each tool lives in `/tools/[slug]/`:
```
tools/
  json-formatter/
    index.tsx       ← Main tool UI component
    metadata.ts     ← SEO metadata
    guide.mdx       ← Usage guide + FAQ content (optional)
```

### `metadata.ts` Template
```ts
export const metadata = {
  title: "JSON Formatter Online — Free Tool | ToolVerse",
  description: "Format, beautify, and validate JSON instantly. Free online tool.",
  keywords: ["json formatter", "json beautifier"],
  canonical: "/tool/json-formatter",
  category: "Developer Tools",
  relatedTools: ["json-validator", "yaml-formatter"],
  faq: [
    {
      q: "What is a JSON Formatter?",
      a: "A JSON Formatter takes raw JSON and formats it with proper indentation."
    }
  ]
}
```

---

## Search Index
Generated at build time from `ALL_TOOLS`:
```ts
// lib/search.ts
export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase()
  return ALL_TOOLS.filter(tool =>
    tool.name.toLowerCase().includes(q) ||
    tool.tags.some(tag => tag.includes(q)) ||
    tool.description.toLowerCase().includes(q)
  ).slice(0, 8)
}
```

---

## Serverless API Routes (Vercel Functions)

Only for operations that require server-side processing:

| Route | Purpose | Method |
|-------|---------|--------|
| `/api/qr` | Generate QR code image | POST |
| `/api/compress-image` | Compress uploaded image | POST |
| `/api/merge-pdf` | Merge PDF files | POST |
| `/api/split-pdf` | Split PDF | POST |

All other tools run 100% client-side.
