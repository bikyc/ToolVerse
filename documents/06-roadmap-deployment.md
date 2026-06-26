# ToolVerse — MVP Roadmap, Deployment & Success Metrics

## MVP Phases

### Phase 1 — Launch (Week 1–2)
- [ ] Homepage with search, categories, popular tools
- [ ] 10 Developer Tools (see Doc 02 for list)
- [ ] Dark mode toggle
- [ ] Mobile responsive layout
- [ ] Google Analytics setup
- [ ] Deployed to Vercel via GitHub

### Phase 2 — Expand (Week 3–6)
- [ ] Finance Tools (9 tools)
- [ ] Health Tools (8 tools)
- [ ] Daily Utilities (10 tools)
- [ ] Google AdSense integration
- [ ] Ad slots on all tool pages

### Phase 3 — SEO Boost (Week 7–10)
- [ ] Blog section (5 articles per category)
- [ ] FAQ sections on all tools
- [ ] Related tools sections
- [ ] Sitemap.xml auto-generation
- [ ] Structured data (JSON-LD) on all pages
- [ ] Google Search Console submission

### Phase 4 — Full Tool Suite (Month 3–4)
- [ ] Image Tools (9 tools)
- [ ] PDF Tools (9 tools)
- [ ] 100+ total tools live
- [ ] Performance audit (Lighthouse ≥ 95 all metrics)

### Phase 5 — Growth (Month 5–6)
- [ ] 250+ tools
- [ ] AI-assisted features (suggestions, regex gen)
- [ ] Affiliate links in finance/health tools
- [ ] Optional: Supabase for favorites/ratings

---

## Deployment Pipeline

```
Developer pushes to GitHub main branch
         ↓
Vercel detects push (auto webhook)
         ↓
Vercel builds Next.js (next build)
         ↓
Static pages generated (SSG)
         ↓
Deployed to Vercel Edge Network
         ↓
Live at toolverse.app (custom domain later)
```

### Vercel Config (`vercel.json`)
```json
{
  "framework": "nextjs",
  "buildCommand": "next build",
  "outputDirectory": ".next",
  "functions": {
    "app/api/**": { "maxDuration": 10 }
  }
}
```

### Environment Variables
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://toolverse.app
```

---

## Security Checklist
- [ ] HTTPS enforced (Vercel default)
- [ ] All user inputs validated and sanitized client-side
- [ ] XSS protection: never use `dangerouslySetInnerHTML` with user input
- [ ] Content Security Policy headers set in `next.config.ts`
- [ ] Rate limiting on all API routes (Vercel built-in or upstash/ratelimit)
- [ ] No sensitive keys in client bundle

### `next.config.ts` Security Headers
```ts
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
]
```

---

## Success Metrics

### 6-Month Targets
| Metric | Target |
|--------|--------|
| Published tools | 100 |
| Blog articles | 50 |
| Lighthouse score | ≥ 95 all |
| Google AdSense | Approved |
| Google indexed | All pages |
| Monthly organic visitors | 10,000 |

### 12-Month Targets
| Metric | Target |
|--------|--------|
| Total tools | 250+ |
| Blog articles | 100+ |
| Monthly visitors | 100,000 |
| Monthly ad revenue | Positive |
| CI/CD | Fully automated |

---

## Monetization Roadmap
| Phase | Method |
|-------|--------|
| 1 | Google AdSense (display ads) |
| 2 | Affiliate links (finance/health tools) |
| 3 | Premium tools (no ads, extra features) |
| 4 | Sponsored tool listings |
| 5 | Public API access (paid) |
