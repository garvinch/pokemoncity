# PokemonCity.com

Static affiliate site: shop catalog + buying guides. No build step, no framework. Upload the folder and it works.

## Structure

```
index.html              Homepage: hero, categories, top picks, guides, newsletter
shop.html               Full catalog with category filters + search (?cat=Plush works)
guides/                 Guide index + 3 article templates
about.html, disclosure.html, privacy.html, thanks.html, 404.html
assets/products.js      ← ALL products + affiliate links live here
assets/app.js           Renders grids, filters, and fills in article links
assets/style.css        Design (light + dark mode)
sitemap.xml, robots.txt, favicon.svg
```

## Adding your affiliate links

1. Open `assets/products.js`.
2. For each product, replace the sample `name`, `blurb`, and set `url` to your affiliate link and `retailer` to the store name.
3. Add/remove entries freely. `featured: true` puts an item in the homepage "Top picks".
4. Guide articles pull links by product id (`<a data-pick="plush-8">`), so updating a link in `products.js` updates it everywhere.

Every product link automatically gets `rel="sponsored nofollow noopener"` (Google's requirement for paid links).

## Affiliate program notes

- **Amazon Associates**: you need 3 qualifying sales within 180 days of approval. Don't show hard-coded prices (that's why buttons say "Check price"). Only use product images from SiteStripe or the Product Advertising API. Add their exact disclosure sentence to `disclosure.html` and the footer.
- **eBay Partner Network**: links can go to specific listings or searches.
- Disclosure: the top bar and footer already disclose affiliate links site-wide (FTC). Keep the line "Contains affiliate links" at the top of each guide.

## Brand & images

Use only product photos you're licensed to use (retailer API images, or your own photos). Don't use official logos, character art or the official logo typeface for site branding. The logo here is an original skyline mark.

## Password gate (on by default)

The whole site sits behind a browser sign-in box until you're ready to launch. Any username works; the password is **garvin**.

- Netlify: `netlify/edge-functions/password-gate.js` + the block in `netlify.toml` (works on the free plan).
- Cloudflare Pages: `functions/_middleware.js`.
- Change the password without editing code: set an environment variable `SITE_PASSWORD` in your host's dashboard, then redeploy.
- While gated, pages send `noindex` so Google won't index the preview.
- **To launch publicly:** delete those files (and the `[[edge_functions]]` block) and redeploy.

Note: Netlify drag-and-drop deploys don't run edge functions. Deploy with the Netlify CLI (`npx netlify-cli deploy --prod`) or connect a GitHub repo.

## Deploy (pick one)

**Netlify (easiest, newsletter form works out of the box)**
1. Connect a GitHub repo, or run `npx netlify-cli deploy --prod` in the folder. (Drag-and-drop skips the password gate.)
2. Site settings → Domain management → add `pokemoncity.com`, then update DNS at your registrar as Netlify shows.
3. Form signups appear under Forms in the Netlify dashboard. Connect them to your email tool (Beehiiv, ConvertKit, Mailchimp).

**Vercel** (note: the included password gate isn't wired up for Vercel; its built-in password protection is a paid add-on)
1. `npx vercel` inside the folder (or import a GitHub repo).
2. Add the domain under Project → Settings → Domains.
3. The newsletter form needs a provider: replace the `<form>` action with your email tool's embed URL.

**Cloudflare Pages**: connect a GitHub repo or run `npx wrangler pages deploy .` so the `functions/` gate is included.

## Preview locally

```
cd pokemoncity
python3 -m http.server 8000
# open http://localhost:8000
```
(Opening the HTML files directly won't load styles because paths start with `/`.)

## Next steps

- Fill in the guide placeholders marked `[...]`. Original, first-hand writing is what ranks.
- Add Google Analytics or Plausible, and submit `sitemap.xml` in Google Search Console.
- Have your lawyers finalize `privacy.html`.
