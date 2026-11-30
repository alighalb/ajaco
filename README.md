# AJA Company website

Arabic (RTL), single-page marketing site for AJA Company. Next.js (App Router), TypeScript, Tailwind CSS v4, Radix UI primitives, exported as a static site.

Live: https://alighalb.github.io/ajaco/

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in out/
npm run typecheck
```

## Edit content

All text, products, gallery items, FAQ and contact details are in [`content/site.ts`](content/site.ts).

- A contact value that starts with `TODO` is hidden on the site until you replace it.
- Testimonials and stat counters stay hidden until `flags.testimonials` / `flags.stats` are `true`. Use real data only.
- Gallery items have a `kind`: `built` (finished AJA project), `design` (AJA 3D design) or `sample` (illustrative image, not AJA work).

## Add a photo

1. Put the original in `assets/`.
2. Add one line to `scripts/optimize-images.mjs`.
3. Run `npm run images` and commit the files it writes to `public/images/`.
4. Reference the photo by name (no extension) in `content/site.ts`.

## Deploy

### GitHub Pages

Every push to `master` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repository settings, **Pages → Source** must be **GitHub Actions**.

### Custom domain (`aja-iq.com`) on GitHub Pages

1. **Settings → Pages → Custom domain**: enter `aja-iq.com`.
2. At the DNS provider, add the `A` records GitHub lists in its custom domain documentation, and a `CNAME` for `www` pointing to `alighalb.github.io`.
3. Re-run the deploy workflow. The base path and public URL are read from the Pages settings.
4. Enable **Enforce HTTPS**.

### Vercel (alternative)

Import the repository, set `NEXT_PUBLIC_SITE_URL` to `https://aja-iq.com`, leave `NEXT_PUBLIC_BASE_PATH` unset, and add the domain in the project settings.

## Notes

- `robots.txt` is only honoured at a domain root, so it takes effect once a custom domain (or Vercel) is used. Submit `sitemap.xml` in Google Search Console until then.
- The site is light mode only.
- The previous static site is preserved at the git tag `legacy-v1`.
