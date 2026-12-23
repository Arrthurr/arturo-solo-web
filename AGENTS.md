# AGENTS.md

## Project shape

This is a Next.js 16 (App Router), React 19 marketing site for Arturo Solo LLC. Arthur Turnbull builds custom software for small businesses and nonprofits. Visitors start through the contact form with a free conversation or a $500 Workaround Review. The site has no online checkout.

Read version-matched Next.js guidance in `node_modules/next/dist/docs/` before changing framework behavior. Request APIs and page `params`/`searchParams` are async. Lint uses the ESLint CLI with `eslint.config.mjs`; typecheck generates route types before running TypeScript.

Product strategy lives in `STRATEGY.md`. When July 2026 plans, playbooks, or the cutover runbook disagree with `STRATEGY.md` or this file, follow the live files. Those older docs still describe the retired Workflow Assessment, an AI Jumpstart name, and a Vite/Netlify cutover that already happened.

## Homepage

```tsx
<Header />
<Hero />        {/* free conversation CTA, link to #work */}
<Work />        {/* id="work": CampusAccess and Joy for Books stories with sample-data demos */}
<WhyArturo />   {/* solo-founder block, id="team" */}
<Services />    {/* id="process" how it works, id="services" pricing, id="contact" closing CTA */}
<BlogTeaser />  {/* hidden when zero published posts */}
<Footer />
```

Nav is Work (`#work`), About (`#team`), How it works (`#process`), and Pricing (`#services`), plus a contact CTA. Blog is linked from the footer. Contact lives at `/contact` with a warmer, lower-friction tone than the homepage.

## Routes

- `/` homepage
- `/workshop` retired. Redirects to `/`
- `/workshop/confirmed` thank-you page kept for past workshop buyers. Nothing links to it and it sells nothing
- `/contact` lead form. Defaults to the free conversation; `?service=workaround-review` preselects the review
- `/success` post-submit confirmation
- `/blog` published index, or "Posts coming soon" when empty
- `/blog/[slug]` published post
- `/privacy-policy` and `/terms-of-service`
- `/customers` leftover template route. It redirects to `/#team`. Do not rebuild it as a portfolio page.

## Important files

- `app/page.tsx` homepage composition
- `components/Hero.tsx`, `Work.tsx`, `WhyArturo.tsx`, `Services.tsx` section copy. `Demos.tsx` holds the interactive demos
- `docs/asllc-story-arcs.md` owner-approved client facts behind `Work`. Copy may be polished. Facts should not drift.
- `components/ContactForm.tsx` and `app/contact/page.tsx` visitor-facing contact UX
- `app/actions/submit-contact.ts` server-mediated Supabase insert, honeypot, rate limit, Resend notification
- `lib/contact-service-labels.ts` the two services visitors can choose, plus labels for legacy values
- `lib/supabase/admin.ts` `server-only` service-role client. Never import from client components.
- `lib/supabase/server.ts` and `lib/supabase/client.ts` `@supabase/ssr` split for blog reads
- `app/blog/` public blog reads. No `/admin` route. Publish in the Supabase Table Editor.
- `supabase/migrations/` `contact_leads` and `posts` schema
- `docs/runbooks/2026-07-24-prod-contact-smoke.md` live contact smoke after credential or lead-path changes

## Content and positioning

Preserve the hybrid proof model: public products, internal workflows, real client contexts, and AI tools in development. Do not imply unfinished products are finished portfolio items.

`Work` shows two named stories, each built around a question the software answers: CampusAccess for DMDL (published) and Joy for Books (beta, volunteer work for the nonprofit Arthur's wife founded). Keep those status labels accurate, and keep the demos labeled as sample data. Do not revive HG Jones Associates or Texas Head Start Association on the site.

Public offers, as published in `components/Services.tsx`:

- **Free conversation.** The default CTA. If a tool the visitor already has can solve the problem, Arthur says so.
- **Workaround Review, $500.** 90 minutes with the person who does the job, then a written recommendation within three business days: a simpler fix, a tool to buy or configure, or a build worth designing, with a price range if it is. The fee counts toward design if booked within 30 days. Arthur confirms the fit, then sends a Stripe invoice.
- **Application design, $3,500.** Screen sketches, a plan for how the software will work, and a quote to build it. The client can stop there.
- **Design to launch, $15,000–$35,000.** Includes the $3,500 design fee.
- **Ongoing support.** Optional and quoted separately. No public price.

Messaging rules:

- Ask Arthur before adding or changing a price or credit. Keep software ownership, licensing, and revenue-sharing terms off the site; he agrees those privately with each client.
- The $97 workshop, the $1,200 alumni Assessment, and the $3,500 Workflow Assessment are retired. $3,500 is now the application design fee.
- Lead with the everyday question a team can't answer without asking around, not with AI. AI is how Arthur explores ideas, writes code, and tests; he makes the design decisions. Do not lead with "AI consultancy" or the retired names "AI Jumpstart" and "Custom AI Build".
- Audience: small businesses and nonprofits where decision-makers or recommenders are close to the work. Use qualitative time/capacity language only. No guaranteed ROI or savings percentages.

Why Arturo is a visible solo-founder block, not a multi-person grid.

Tonal boundary:

- Homepage sections can be blunt.
- Contact should be warmer, practical, and low-friction.

## Animation

No component currently uses Framer Motion. If you add it, scope it to section components. Every motion wrapper must respect `prefers-reduced-motion: reduce`. Use `usePrefersReducedMotion()` from `lib/motion.ts`.

## Supabase and contact

Contact writes use a `'use server'` action with the admin client (`SUPABASE_SERVICE_ROLE_KEY`). Never use anon-key client inserts for leads.

Form contract:

- Fields: `name`, `email`, `company`, `service`, `message` (`message` is optional)
- Visitor-facing service values: `free-conversation` (default), `workaround-review`. Keep `ai-jumpstart`, `custom-ai-build`, and `not-sure` accepted in validation and the database for legacy submissions. Do not offer them on the form.
- Honeypot: `website`. Silent redirect to `/success`, no DB row.
- Rate limit: 5 submissions/IP/hour via Upstash when configured
- Success: redirect to `/success` with warm confirmation copy
- Operator email: Resend to `LEAD_NOTIFICATION_EMAIL` (defaults to `start@arturosolo.com`)

RLS on `contact_leads`: enabled, no anon/authenticated policies. Blog `posts`: public SELECT where `status = 'published'`.

Separate Supabase projects for Vercel preview vs production.

## Accessibility

Mobile menu toggle must expose `aria-expanded` and `aria-controls` pointing at the mobile nav panel id.

Placeholder links (`href="#"`) are not acceptable in production navigation or footer.

## Deployment

Production is live on Vercel at [arturosolo.com](https://arturosolo.com), with env-scoped Supabase, Resend, and Upstash credentials.

CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, build, and Playwright e2e on pushes and pull requests to `main`.

## Verification

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

Playwright uses Next.js on `127.0.0.1:3000` (`next dev` locally; `next start` in CI after build).

## Cursor Cloud specific instructions

Use Node.js 24.x, as pinned in `package.json` `engines`. CI verifies Node 24. Vercel uses `engines.node` over the project setting, so a range like `>=22` lets Vercel build on its newest major; keep it pinned to `24.x`. Standard commands are in `## Verification` above and `package.json` scripts.

- A `.env.local` is required for `dev`/`build`/`test:e2e` because `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` must be defined. It is gitignored, so it does not persist across fresh VMs. Recreate it with placeholder values (same ones CI uses: `https://placeholder.supabase.co` and `placeholder-anon-key`). All pages, unit tests, and Playwright e2e pass with only these placeholders.
- The site runs and renders fully on placeholders. Real credentials are only needed to actually persist data. Submitting the `/contact` form without a real `SUPABASE_SERVICE_ROLE_KEY` reaches the server action, fails the insert, and shows the graceful banner "Something went wrong. Please try again..." This is expected, not an environment defect. Resend (`RESEND_API_KEY`) and Upstash rate limiting are also inert without their credentials.
- Playwright locally reuses an already-running dev server on `127.0.0.1:3000`. If one is running, `npm run test:e2e` will attach to it instead of spawning its own.
