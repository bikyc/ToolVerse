# ToolVerse — Project Overview & Tech Stack

## What It Is
A free online utility website with 250+ tools (calculators, converters, formatters). No login, no install. Monetized via Google AdSense. Hosted on Vercel Free Tier.

## Goals
- Drive organic search traffic via SEO-optimized tool pages
- Earn revenue through AdSense
- Zero backend database initially
- Each tool is independently deployable

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Hosting | Vercel Free |
| Version Control | GitHub |
| Analytics | Google Analytics + Search Console |
| Ads | Google AdSense |
| Icons | Lucide React |
| Charts | Chart.js (only where needed) |
| CI/CD | GitHub → Vercel auto-deploy |

## Architecture (All Static)
```
Browser → Next.js → Static Pages → Utility Components → No DB → Optional Serverless API
```
- Prefer SSG for all tool pages
- All calculations run in the browser
- Serverless functions only for: QR, image compression, PDF operations
- No ISR unless dynamic content is added later

## Folder Structure
```
app/
components/
lib/
hooks/
public/
styles/
tools/
  json-formatter/
  bmi-calculator/
  loan-calculator/
types/
utils/
constants/
```
Each tool is a self-contained folder.

## Vercel Free Tier Rules
- No long-running functions
- Keep APIs lightweight
- Optimize assets to reduce bandwidth
- Use SSG everywhere possible
