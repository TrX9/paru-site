# Paru landing page

A standalone, bilingual coming-soon website for Paru. It uses plain HTML, CSS and JavaScript with local images and bundled Inter fonts. There is no build step, package installation, external JavaScript/font service, or application server dependency.

## Files

- `index.html`: page structure and localized footer links to the website legal pages.
- `privacy-policy.html` / `privacy-policy-ru.html`: website privacy review drafts in EN/RU.
- `terms-of-service.html` / `terms-of-service-ru.html`: website terms review drafts in EN/RU.
- `styles.css`: responsive layout, theme and motion.
- `content.js`: English and Russian copy.
- `script.js`: page interactions.
- `assets/logo.png`: the original Paru graduation-cap logo. `assets/favicon.svg` embeds that same artwork in a square viewport for browser tabs, with a versioned URL to refresh old favicon caches; the PNG is also supplied as a fallback.
- `assets/paru-concepts.png`: one generated five-column concept sheet, displayed through CSS background positions for the feature explorer. There are no screenshot detail images or screenshot viewer.
- `assets/paru-concepts.prompt.txt`: exact prompt used with the built-in image-generation tool.
- `assets/fonts/`: local Inter 400/500/600/700 TTFs and `LICENSE.txt`.
- `assets/manifest.json`: source and output hashes, generation details and pixel-preservation checks. PNG copies also embed their source attribution or generation prompt as text metadata.

The imagery illustrates approximate product concepts, not the current app interface. Captions explain that the final app design may differ. No app screenshots are used. Download links are not available yet; the page communicates that Paru is coming soon.

The four restored website legal pages use the same local fonts and brighter teal `#146C63`, with a dedicated reading layout and direct language links. They are review drafts, not a claim that the site is legally ready for public deployment. The separate app policies and consent configuration are unchanged. Across the website, `#146C63` supplies ordinary principal text, the wordmark, headings, primary actions, selected controls and standard focus outlines. Deep teal `#0D514B` remains for darker hover feedback, the campus-life background and principal text over amber; muted and reverse text retain their existing roles. The original logo is unchanged.

## Preview locally

From the repository root, run:

```sh
python -m http.server 8766 --bind 127.0.0.1
```

Open [the local landing page](http://127.0.0.1:8766/landing_page/). Stop the server with `Ctrl+C` when finished. Python is only a convenient local preview tool; the hosted site does not need it.

## Apache hosting

The user confirmed that the website is hosted inside Russia. Operator name/address placeholders remain in the review drafts as requested by the user. The Apache hosting provider, proxy/CDN arrangements, logs, mail providers, backups and retention settings remain unconfirmed. Russian website hosting does not establish the location of every ancillary service.

Before public deployment, complete the operator identity/address, verify working contact mailboxes, and confirm those operational facts. Resolve the review items in [Website legal review](../docs/WEBSITE_LEGAL_REVIEW.md). The draft notices and `noindex` status reflect these outstanding facts.

Once those facts and the website documents are complete, upload the contents of `landing_page/` into the intended Apache document root or a subfolder, preserving the file and asset paths. The page uses relative local URLs, so either location works. Serve `index.html` as the entry page.

The previously generated Apache ZIP was removed with `docs/evidence/`. Upload directly from this directory; neither evidence files nor the local `.impeccable/` design workspace are website dependencies.

No npm, Node.js, PHP, URL rewrites or special `.htaccess` file are required. Upload only this website directory, not the app repository. The README and asset provenance manifest may be retained for maintenance; neither is needed to render the page. Keep `assets/fonts/LICENSE.txt` with the fonts.

After upload, check that the page and local assets load, both languages work, all four legal pages and their footer/language links open, the interactive feature explorer responds, and the layout fits a narrow screen. If the site is hosted in a subfolder, verify that its full path loads correctly.

This handoff does not deploy the site or change hosting, DNS or HTTPS configuration. Before a later public launch, replace coming-soon copy only when actual download destinations and any required public legal documents are ready.

## Historical reference

The original website remains unchanged in `rebuild-planning/landing_page/`. Its old copy, store badges, support addresses and legal pages are historical reference material, not current publication content.
