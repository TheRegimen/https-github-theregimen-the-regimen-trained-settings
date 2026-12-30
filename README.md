# The Regimen Trained

Account-owned search setup, citation cleanup, IndexNow instructions, and the
monthly measurement checklist are documented in
[`SEO-OPERATIONS.md`](./SEO-OPERATIONS.md).

Production website for The Regimen Trained, a coach-led functional fitness gym
at 1141 Bozman Rd, Unit 102, Wylie, TX 75098.

## Stack

- React 19 and React Router
- Vite
- Vercel hosting, Web Analytics, and Speed Insights
- Web3Forms for contact and membership-cancellation requests
- Google Places API for review snapshots

## Local setup

Requirements: Node.js 22 or newer and npm.

```bash
npm ci
copy .env.example .env.local
npm run dev
```

Environment variables:

- `VITE_WEB3FORMS_ACCESS_KEY`: public Web3Forms form key used by the contact and
  cancellation forms. Add the same value to the Vercel project.
- `GOOGLE_MAPS_API_KEY`: server-side Google Places API key used only by the
  review refresh script. Do not prefix this key with `VITE_`.

Never commit `.env.local` or private API keys.

## Quality checks

```bash
npm run verify
npm audit
```

The production build statically renders every route, then creates canonical
metadata, JSON-LD, `robots.txt`, and a branded `404.html`. It generates
`sitemap.xml` only when pages are eligible for indexing. It
finishes by running `scripts/audit-seo.mjs`, which fails the build for empty app
shells, duplicate metadata, invalid schema, orphaned pages, broken internal
routes, inaccurate sitemap fields, or retired business facts.

## Forms

Both forms submit with `fetch` and verify Web3Forms' JSON response before
showing success. Test success and failure states with an intercepted request;
do not send test customer data to the live inbox.

The Web3Forms key is expected through `VITE_WEB3FORMS_ACCESS_KEY`. Configure
Web3Forms domain restrictions and spam controls for
`theregimentrained.com` in the provider dashboard.

## Google reviews

To refresh the checked-in review snapshot:

```bash
npm run fetch:google-reviews
```

The script reads `GOOGLE_MAPS_API_KEY` from the process environment and writes
`src/data/googleReviewsData.js`. The included GitHub Actions workflow runs
monthly when the repository secret `GOOGLE_MAPS_API_KEY` is configured.
Review dates are rendered from the API's absolute `publishTime`; older fallback
records display “Published on Google” instead of a stale relative date.
The refresh excludes reviews that mention programs or events no longer shown
on the site. The original reviews on Google are not edited.

## Images

Runtime content images are responsive WebP variants under `public/media/v1`.
When replacing an image, use a new filename or increment the directory version
so the long-lived immutable cache cannot serve an older image.

For new photographs:

1. Correct orientation and crop.
2. Export widths appropriate to the layout.
3. Create WebP variants near 480, 960, and 1440–1920 pixels as needed.
4. Add intrinsic dimensions and `srcset` through `ResponsiveImage`.
5. Reserve eager loading and `fetchpriority="high"` for the true hero image.

## SEO and local-search maintenance

- Only the production homepage is eligible for indexing. Bing receives
  `noindex` throughout the site, and all other pages are public by direct
  link with a general `noindex` directive.
- Each route has its own title, description, canonical URL, social image, and
  structured data.
- Do not publish operating-hour schema until actual staffed business hours are
  verified. Class times are not assumed to be business hours.
- Keep the name, address, and phone number identical across Google Business
  Profile, social profiles, and business directories.
- Use Emily Geels at `972-310-4674` as the canonical public business phone;
  Logan Collins' number may remain where he is explicitly identified as owner.
- Keep the sitemap and any Google indexing requests limited to the homepage.

Known account-owned follow-ups:

- Correct the old 1225 Bozman Rd address on Yellow Pages and WellnessLiving.
- Request a current Facebook vanity URL to replace the legacy `RejoiceGym`
  handle if Meta makes it available.
- Add the `GOOGLE_MAPS_API_KEY` repository secret for automated review refreshes.

## Deployment

The Vercel project is linked through the local `.vercel` directory. Preview:

```bash
vercel deploy . -y
```

Production deployment should only follow a clean lint, build, route, responsive,
accessibility, and form-state test pass:

```bash
vercel deploy . --prod -y
```

Security and cache headers are maintained in `vercel.json`.
