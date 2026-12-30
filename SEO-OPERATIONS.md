# The Regimen Trained SEO Operations

This file tracks the search work that requires business-account access or
verified business information. The website-side implementation lives in the
repository and is covered by the normal lint/build checks.

## Current production indexing

Only the homepage is eligible for Google indexing. All other pages and files
serve `noindex` and remain public by direct link. Crawling is allowed so
search engines can read the directive. The sitemap contains only the homepage.
Bing receives `noindex` on the entire site and its temporary blocks are
managed separately. Routine IndexNow submissions are paused.

The account and submission notes below document the earlier indexing setup.
Use Google Search Console for homepage indexing. Any temporary removals for
inner pages should remain in place while Google processes their `noindex` tags.

## November 30, 2026 group-classes-only release

- The live website promotes coach-led Group Classes only. The existing
  functional fitness and group fitness pages explain the same group program.
- The Events page, Resources hub and seven articles, three retired service
  detail pages, and their legacy routes have no live replacements. They
  return the site's not-found page with an HTTP 404.
- The [public pre-change archive](https://the-regimen-trained-archive-2026113.vercel.app/)
  is based on commit `d78d511`. It is hosted separately, serves `noindex`,
  and links to the live site for contact or cancellation requests.
- The Google Business Profile, enrollment and cancellation providers,
  Bing settings, homepage-only Google policy, and sitemap are unchanged.
  The existing follow-up monitors the homepage's Google visibility.
- The runtime dependency audit reports the
  [React Router RSC advisory](https://github.com/remix-run/react-router/security/advisories/GHSA-qwww-vcr4-c8h2).
  The site is statically built with declarative routing and does not use the
  affected React Server Components APIs. Dependency versions were not changed.

## Website-side implementation status

Completed in the repository:

- Static HTML rendering for all public, utility, and error routes
- Unique route titles, descriptions, canonicals, and social metadata
- Valid business, website, group class service, image, and breadcrumb JSON-LD
- Accurate production and preview indexing directives
- Homepage-only XML sitemap in production
- Crawlable internal-link coverage with no orphaned public routes
- Permanent one-to-one redirects for verified legacy Squarespace URLs that
  have clear replacements; a proper 404 for removed content without one
- Responsive images, alt text, intrinsic dimensions, and priority hero loading
- Vercel Web Analytics, contact-form conversion events, and Speed Insights
- Canonical public phone: Emily Geels, `972-310-4674`
- Automated SEO audit included in the production build
- IndexNow verification and submission tooling

Run the complete local deployment gate with:

```powershell
npm run verify
```

## Search Console status and monitoring

Completed:

- DNS-verified domain property for `theregimentrained.com`
- Submission and successful processing of
  `https://www.theregimentrained.com/sitemap.xml`
- One-time indexing requests for the highest-priority public pages until
  Google's daily inspection quota was reached

Full property audit completed July 28, 2026:

- Submitted sitemap status is `Success`; Search Console last read it on July
  27 and reported 20 discovered pages before the July 28 Resources release
  increased the live sitemap to 22 URLs.
- The Page Indexing report showed 10 indexed and 35 not indexed URLs. The
  exclusions were primarily retired Squarespace paths, normal HTTP/canonical
  redirects, an obsolete cart URL, an obsolete calendar-feed URL, and guide
  URLs that now permanently redirect to `/resources`.
- HTTPS reported 11 valid URLs and zero non-HTTPS issues.
- Breadcrumb enhancement data reported 10 valid items and zero invalid items.
- Manual Actions, Security Issues, and Removals reported no issues or active
  requests.
- Both the apex and `www` hosts reported no crawl-host problems; average
  Googlebot response time was 98 ms.
- Core Web Vitals did not yet have enough Chrome UX data, and the Links report
  was still processing.
- Google rejected a July 28 indexing request for `/resources` because the
  daily URL Inspection quota was already exhausted. The Resources hub and two
  new articles remain discoverable through the sitemap and internal links.
- One unused domain-provider ownership token associated with
  `contact@theregimentrained.com` remains intentionally in place by owner
  decision as of July 28, 2026.

Do not repeatedly request indexing for unchanged pages. Continue with:

1. Monitor Page Indexing until the sitemap URLs move from discovered/crawled to
   indexed where appropriate.
2. Inspect a small sample of priority pages after meaningful deployments.
3. Confirm that Google selects the declared canonical URL and sees the corrected
   address: `1141 Bozman Rd, Unit 102, Wylie, TX 75098`.
4. Watch for the retired address and old schedule branding to disappear from
   search-result snippets as Google recrawls the site.
5. Record a monthly baseline for non-branded impressions, clicks, click-through
   rate, and average position.

## Remaining work in priority order

1. Correct stale addresses, phone numbers, domains, and branding across major
   directories and social profiles.
2. Add authentic media, review responses, and a repeatable review-request
   process to the Google Business Profile.
3. Establish monthly Search Console, Business Profile, Speed Insights, and lead
   reporting.
4. Add the property to Bing Webmaster Tools and submit the sitemap.
5. Build local prominence through legitimate Wylie links, partnerships, event
   coverage, community mentions, and useful first-hand content.
6. Add verified hours, pricing, program ages, or credentials to the website and
   schema only after the owner confirms them.

## Google Business Profile audit

Owner-confirmed on July 28, 2026:

- Primary category: Gym
- Address, map pin, public phone, website, and staffed hours are current
- Services are current; Kids Class participation depends on coach approval and
  maturity rather than a fixed published age range
- Appointment link points to the website contact form with GBP attribution
- Business description and applicable attributes are current

Keep the following identical everywhere:

- Name: The Regimen Trained
- Address: 1141 Bozman Rd, Unit 102, Wylie, TX 75098
- Website: https://www.theregimentrained.com/
- Primary public phone: Emily Geels, 972-310-4674

Completed profile integrations:

- Main website link uses:
  `?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- Website review buttons use the verified direct review-request link:
  `https://g.page/r/CRKLO4D_mo8HEBM/review`

Ongoing profile work:

- Upload authentic photos and short videos regularly.
- Publish useful posts for current programs, events, and community updates.
- Respond to every legitimate review without incentives or review gating.

## Citation cleanup

Audit and correct the business name, address, phone, and website on:

- Facebook
- Apple Business Connect
- Bing Places
- Yelp
- Yellow Pages
- WellnessLiving
- MapQuest
- Wylie Area Chamber of Commerce
- Relevant fitness, youth-program, and local-event directories

Known stale-address listings at the time of this checklist:

- https://www.yellowpages.com/wylie-tx/mip/the-regimen-trained-577187228
- https://www.wellnessliving.com/explore/locations/open-gym/us-tx-wylie/theregimentrained/

Avoid bulk directory packages, purchased backlinks, duplicate city pages, and
the term "CrossFit" unless the business is currently authorized to use it.

## Bing and IndexNow

1. Add the site to Bing Webmaster Tools. Importing the verified Search Console
   property is acceptable.
2. Submit `https://www.theregimentrained.com/sitemap.xml`.
3. After a production deployment, run:

   ```powershell
   npm run notify:indexnow
   ```

The command submits all indexable routes and uses the public verification file
at `https://www.theregimentrained.com/regimen-indexnow-2026.txt`.

## Structured information still awaiting verified facts

Do not add these values until the owner confirms them:

- `openingHoursSpecification`
- `priceRange`
- Membership pricing

## Monthly measurement

Record:

- Search Console non-branded clicks and impressions
- Queries containing Wylie, gym, functional fitness, and group classes
- Google Business Profile calls, directions, website clicks, and search terms
- Website contact form completions
- Phone, email, directions, and contact-CTA clicks
- Leads and memberships attributed to organic search

Use those results to check that the homepage accurately represents the gym's
group classes and that visitors can find the schedule and contact form.
