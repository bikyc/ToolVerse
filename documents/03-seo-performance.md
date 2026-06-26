# ToolVerse — SEO & Performance Requirements

## Every Tool Page Must Have
```ts
// Metadata per tool (in metadata.ts inside each tool folder)
export const toolMeta = {
  title: "JSON Formatter Online — Free Tool | ToolVerse",
  description: "Format and beautify JSON instantly. Free online JSON formatter with syntax highlighting.",
  keywords: ["json formatter", "json beautifier", "format json online"],
  canonical: "https://toolverse.app/tool/json-formatter",
  ogImage: "/og/json-formatter.png",
}
```

### Required Tags Per Page
- `<title>` — includes primary keyword
- `<meta name="description">` — 150–160 chars
- `<link rel="canonical">`
- Open Graph: `og:title`, `og:description`, `og:image`, `og:url`
- Twitter Card: `twitter:card`, `twitter:title`, `twitter:image`
- Schema.org JSON-LD (WebApplication type)
- Breadcrumbs structured data

### Schema.org Template (JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "JSON Formatter",
  "url": "https://toolverse.app/tool/json-formatter",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0" }
}
```

### Sitemap & Robots
- Auto-generate `/sitemap.xml` listing all tool URLs
- `/robots.txt` — allow all, point to sitemap

---

## Performance Requirements

| Metric | Target |
|--------|--------|
| Lighthouse Performance | > 95 |
| Lighthouse Accessibility | > 95 |
| Lighthouse SEO | 100 |
| Lighthouse Best Practices | > 95 |
| First Load JS | < 150 KB |

### Techniques
- Static Site Generation (SSG) for all tool pages
- Lazy load heavy components (Chart.js, image tools)
- Code splitting per tool route
- `next/image` for all images
- No unused packages — audit with `npm ls`
- Font: system fonts or self-hosted (no Google Fonts external request)

---

## URL Structure
```
/                          → Homepage
/tool/[slug]               → Tool page
/category/[slug]           → Category page
/blog/[slug]               → Blog article
/sitemap.xml               → Auto-generated
/robots.txt                → Static
```

## Page Keyword Strategy
Each tool targets exactly **one primary search keyword**.

Examples:
- json-formatter → "json formatter online"
- bmi-calculator → "bmi calculator"
- password-generator → "strong password generator"

Title format: `[Primary Keyword] — Free Online Tool | ToolVerse`
