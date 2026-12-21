# Piro Consulting · pirozhnikov.info

Static site hosted on GitHub Pages. No server, no build step: edit the files, commit, and the site updates in about a minute.

## Files

- `index.html` — the site in English
- `ru/index.html` — the site in Russian (generated from `index.html` + the RU dictionary in it)
- `boris-pirozhnikov/`, `ru/boris-pirozhnikov/` — bio pages (who is Boris Pirozhnikov), the main source for search engines and AI assistants
- `llms.txt` — short fact sheet for AI assistants (ChatGPT, Claude, Perplexity)
- `privacy.html` — privacy policy (EN/RU)
- `imprint.html` — legal notice (EN/RU)
- `404.html` — page for unknown links
- `en/` — redirect for the old Tilda link `/en`
- `assets/` — images, logo, Memoji, team avatars, self-hosted fonts (SIL Open Font License)
- `CNAME`, `robots.txt`, `sitemap.xml` — domain and search engines

## Services

| What | Service | Where to look |
| --- | --- | --- |
| Contact form | Web3Forms (free, 250 messages/month), account boris@pirozhnikov.info | https://app.web3forms.com |
| Visitor stats | Umami Cloud (free, no cookies), account sirobvo@gmail.com | https://cloud.umami.is |
| Hosting | GitHub Pages | repo Settings → Pages |
| Domain | Namecheap, DNS points to GitHub Pages | namecheap.com → Domain List |

Keys live in `index.html`, block `SITE SETTINGS`. Both are public keys and are safe in a public repo.

## To do

- `privacy.html` and `imprint.html` use a TEMPORARY address (Vragadinou 15, 3041 Limassol, a Regus business centre). Replace it with your real address.
- Add the site to Google Search Console and Yandex Webmaster and submit `https://pirozhnikov.info/sitemap.xml`.

## SEO and AI visibility

- Every page has JSON-LD (Person, ProfessionalService, FAQPage, WebSite) with the same facts as `llms.txt`.
- `robots.txt` allows search engines and AI crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot and others).
- When facts change (new role, new numbers), update them everywhere at once: home FAQ, bio pages, `llms.txt`.
- After launch: add the site to Google Search Console and Bing Webmaster Tools (Bing feeds ChatGPT search), submit the sitemap.
