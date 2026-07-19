
# Creapills-style Clone

Rebuild the look & feel of creapills.com (layout, structure, typography vibe) as an original French-language creative-news site. We will not copy their articles, images, or logo — those are placeholder/demo content you can edit.

## Design reference (from the live site)

- Light cream/white background, dark text, deep crimson red accent (`#c8102e`-ish) used for the Newsletter pill button and hover states.
- Top-center wordmark logo + tagline "Média créatif & Agence de publicité".
- Left cluster of social pills (Facebook, LinkedIn, Instagram, X) showing follower counts.
- Top-right rounded "Newsletter" CTA (red pill).
- Floating pill nav under the header: Média · Agence · Newsletter · Contact + search icon, on a translucent/blurred background.
- Article grid: 3 columns of large rounded-corner image cards, big serif-ish bold headline, short excerpt, muted date "Le 17 juillet 2026".
- Occasional full-bleed red promo card in the grid ("Découvrez l'agence créative…").
- Cookie consent banner pinned to bottom.

## Pages (all French)

1. `/` — Home: header, floating nav, article grid (from DB), red promo card inserted mid-grid, footer.
2. `/agence` — Agency presentation: hero, services, approach, CTA.
3. `/newsletter` — Newsletter subscription: hero + email form (writes to `newsletter_subscribers`).
4. `/contact` — Contact form (writes to `contact_messages`) + info block.

Shared `__root.tsx` handles the header (logo, socials, Newsletter CTA) and floating nav so it appears on every page. Footer with legal links.

## Data (Lovable Cloud)

Enable Lovable Cloud, then create 3 tables in one migration:

- `articles` — `id`, `title`, `slug`, `excerpt`, `cover_url`, `published_at`, `created_at`. Public `SELECT` for `anon` + `authenticated`. Insert/update/delete restricted to `authenticated` with an admin role (see below).
- `newsletter_subscribers` — `id`, `email` (unique), `created_at`. `INSERT` open to `anon`; `SELECT` admin-only.
- `contact_messages` — `id`, `name`, `email`, `subject`, `message`, `created_at`. `INSERT` open to `anon`; `SELECT` admin-only.
- `user_roles` table + `app_role` enum + `has_role()` security-definer function (per platform convention) so admin gating is safe.

Seed ~9 demo articles inside the same migration (generic French creative-industry headlines, no real Creapills content) with generated cover images.

Server functions in `src/lib/`:
- `articles.functions.ts` — `listArticles()` (public, publishable key).
- `newsletter.functions.ts` — `subscribe(email)` with Zod validation.
- `contact.functions.ts` — `sendContact(payload)` with Zod validation.

Data fetching uses TanStack Query `ensureQueryData` in loaders + `useSuspenseQuery` in components (public routes only).

## Design system

Update `src/styles.css` tokens:
- `--background`: cream white
- `--foreground`: near-black
- `--primary`: Creapills-style crimson red (used for pill buttons, hover)
- Rounded pill radius token, soft shadow token, translucent nav backdrop.
- Font pairing: bold sans (Space Grotesk / similar via `<link>` in `__root.tsx`) for headlines, clean sans for body. No serif.

Reusable components in `src/components/`: `SiteHeader`, `FloatingNav`, `SocialPill`, `ArticleCard`, `PromoCard`, `SiteFooter`, `CookieBanner` (dismissible, localStorage).

## Head metadata

- Root: generic French title/description for the site.
- Each route: its own `head()` with unique title/description/og tags.
- Home og:image = generated hero image.

## Out of scope

- No admin CMS UI in this pass (rows editable via Cloud dashboard). Can add later.
- No real scraping of creapills.com content — placeholder articles only.
- No auth UI for visitors; only role-guarded write policies exist for future admin use.

## Technical notes

- Stack: TanStack Start + Tailwind v4 + Lovable Cloud (Supabase under the hood).
- Fonts loaded via `<link>` in `__root.tsx` head, never `@import` in CSS.
- All colors via semantic tokens in `src/styles.css` — no hardcoded hex in components.
- Cookie banner is French, matches the site's tone ("Accepter" / "Refuser").
- Images generated with `imagegen` and stored in `src/assets/` for the seeded articles' cover_url (served as static URLs).
