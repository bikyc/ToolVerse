# ToolVerse — UI/UX & Component Specifications

## Design System
- **Framework:** Tailwind CSS
- **Icons:** Lucide React
- **Dark Mode:** `dark:` Tailwind variants, toggle saved to localStorage
- **Responsive:** Mobile-first, all tools usable on small screens

---

## Homepage Sections (in order)
1. **Hero** — Search bar (live search with autocomplete), tagline
2. **Categories** — Grid of category cards with icon + count
3. **Popular Tools** — Top 8 tools by visit count (hardcoded for MVP)
4. **Recently Added** — Last 4 tools added
5. **Footer** — Links, categories, about

## Search Behavior
- Live search on keystroke (filter from static tools list)
- Autocomplete dropdown (max 8 results)
- Filter by category
- Sort: alphabetical, most popular

---

## Tool Page Layout
```
[Breadcrumb] Home > Developer Tools > JSON Formatter
[H1] JSON Formatter
[Ad — Top Banner]
[Tool Interface]          ← Primary interactive area
[Ad — Below Tool]
[Usage Guide]             ← H2 section
[Examples]                ← H2 section
[FAQ]                     ← Accordion, H2
[Related Tools]           ← Grid of 4–6 cards
[Ad — Footer]
```

## Tool Interface Standard Components
Every tool must include:
- **Reset Button** — clears all inputs
- **Copy Button** — copies output to clipboard (with toast feedback)
- **Share Button** — copies current URL
- **Error State** — clear inline error messages
- **Loading State** — spinner for async operations

---

## Reusable Components

### ToolCard
```tsx
<ToolCard
  title="JSON Formatter"
  description="Format and validate JSON"
  icon={<Code2 />}
  href="/tool/json-formatter"
  category="Developer"
/>
```

### AdSlot
```tsx
<AdSlot position="top-banner" />   // 728×90 or responsive
<AdSlot position="sidebar" />      // 300×250
<AdSlot position="below-tool" />   // 336×280
```
- Never place ads inside the tool input/output area
- Max 1 ad above the fold on mobile

### Breadcrumb
```tsx
<Breadcrumb items={[
  { label: "Home", href: "/" },
  { label: "Developer Tools", href: "/category/developer" },
  { label: "JSON Formatter" }
]} />
```

### FAQ Accordion
```tsx
<FAQ items={[
  { q: "What is JSON?", a: "JSON is..." },
]} />
```

---

## Ad Placements (AdSense)
| Position | Desktop Size | Mobile |
|----------|-------------|--------|
| Top Banner | 728×90 | Responsive (hide or 320×50) |
| Sidebar | 300×250 | Hidden |
| Below Tool | 336×280 | 300×250 |
| Between Sections | 728×90 | Responsive |
| Footer | 728×90 | 320×50 |

Rule: Ads must never overlap or break tool usability. Core Web Vitals must stay green.

---

## Accessibility
- All inputs have `<label>` or `aria-label`
- Keyboard navigable (Tab, Enter, Escape)
- Color contrast ratio ≥ 4.5:1
- Focus ring visible on all interactive elements
- Screen reader friendly (`role`, `aria-live` for dynamic results)
