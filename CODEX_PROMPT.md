# Build Task: shopify-variant-image-bulk-editor

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: shopify-variant-image-bulk-editor
HEADLINE: Bulk edit Shopify product variant images instantly
WHAT: Upload CSV + images to automatically assign variant-specific images across thousands of products
WHY: Shopify merchants waste 10+ hours weekly manually assigning variant images one by one
WHO PAYS: Shopify store owners with 100+ SKUs
NICHE: e-commerce-ops
PRICE: $$19/mo

ARCHITECTURE SPEC:
Next.js SaaS app with Shopify API integration for bulk variant image management. Users upload CSV files mapping SKUs to images, then the app automatically assigns variant-specific images via Shopify Admin API. Built with TypeScript, Prisma for data persistence, and Lemon Squeezy for subscriptions.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/upload/page.tsx
- app/api/shopify/connect/route.ts
- app/api/shopify/variants/route.ts
- app/api/upload/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- lib/shopify.ts
- lib/lemonsqueezy.ts
- lib/csv-parser.ts
- lib/image-uploader.ts
- components/csv-uploader.tsx
- components/image-dropzone.tsx
- components/progress-tracker.tsx
- components/shopify-connect.tsx
- prisma/schema.prisma
- middleware.ts

DEPENDENCIES: next, react, typescript, @types/node, @types/react, tailwindcss, prisma, @prisma/client, @shopify/shopify-api, @lemonsqueezy/lemonsqueezy.js, next-auth, papaparse, @types/papaparse, multer, sharp, aws-sdk, zod, react-dropzone, lucide-react

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/shopify-variant-image-bulk-editor
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e05c4-ad29-75d2-a2d2-c5eaaca1be57
--------
user
# Build Task: shopify-variant-image-bulk-editor

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: shopify-variant-image-b
Please fix the above errors and regenerate.