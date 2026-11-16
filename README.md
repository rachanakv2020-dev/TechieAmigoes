# Techie Amigoes — agency website

Responsive React/Vite website with a complete homepage and 19 supporting pages.

## Local use

Node 22.12+ required. Dependencies are already installed in this workspace.

- `npm.cmd start` — development at http://localhost:3000
- `npm.cmd run build` — production bundle, prerendered HTML, metadata and sitemap
- `npm.cmd run preview` — serve the production build at http://localhost:3000

## Content and routes

`src/content.js` holds six services, three explicitly fictional portfolio concepts, three articles, process steps and FAQs. `src/App.jsx` holds reusable page components. `src/styles.css` contains design tokens, dimensional CSS illustrations, responsive layouts and reduced-motion support. The original logo and email address are retained.

The build generates twenty HTML pages with unique titles, descriptions, canonical URLs and Open Graph metadata, plus a sitemap and robots.txt. Set `SITE_URL` before building when deploying to a different origin. Deploy the entire `dist` folder to a static host with directory index support. Direct visits to each generated route work without a SPA rewrite. Unknown URLs should use the host's 404 response.

## Enquiries

By default, the form validates entries and prepares an email draft to techieamigoes@gmail.com. Visitors choose their email app or Gmail and press Send themselves. The website does not claim delivery or store entries.

For direct delivery, configure `VITE_ENQUIRY_ENDPOINT` at build time. The endpoint must accept JSON fields `name`, `email`, `business`, `service`, `budget`, `details`; return 2xx only once accepted; and handle validation, abuse prevention, CORS, retention and delivery on the server. Non-2xx responses and network failures show an error. Update the privacy notice before enabling a backend. No backend credentials belong in Vite environment variables.

## Content integrity and launch review

Portfolio concepts do not claim real client work or results. No testimonials, social handles, team biographies, client statistics or credentials were invented. The empty testimonial section can be populated when approved feedback exists. Only technologies demonstrated by this build are shown; confirm the team's broader stack before adding more.

Review legal text, service scope and business details with the owner before a public business launch. Hosting logs and Google Fonts are described in the privacy notice. No analytics, accounts or tracking cookies are used.

## Checks

`npm.cmd run build` verifies compilation and prerenders every route. `scripts/browser-qa.mjs` is an optional local Chrome smoke-check helper using the Chrome DevTools protocol; it checks responsive overflow, FAQs, menu, filtering and the email-draft flow and writes local QA artifacts. It requires Chrome at its standard Windows installation path and a server at port 3000.

Light and dark modes are available from the header toggle. Your device preference is used initially; an explicit choice is saved under techieamigoes_theme in browser local storage.

The homepage visual direction takes inspiration from blurays.in: a technology-team hero, alternating Mission and Vision sections, open service rows and a visible technology navigation item. Illustration placement is managed by src/components/Illustration.jsx and Purpose.jsx. No reference-site branding, claims or illustrations are reused.

All interface icons come from the official lucide-react package, routed through src/components/Icon.jsx. Named static imports keep the bundle limited to the icons in use. Navigation, interface controls and decorative motion motifs use Lucide. Generated team scenes remain separate illustrative artwork.

The hero, Mission, Vision and About page use original, generated blue-and-white team illustrations. Responsive WebP assets are in public/illustrations; PNG sources and exact prompts are in assets/illustration-sources/PROMPTS.md. These are conceptual illustrations, not staff photographs.

Scroll-linked effects are implemented in src/hooks/useScrollMotion.js: illustration parallax, Lucide accent movement, a capabilities ribbon, reading progress, section reveals and a filling process timeline. Native page scrolling is preserved. Scroll handlers are passive and updates use requestAnimationFrame; effects stop for prefers-reduced-motion, including when the preference changes during a visit. Content stays visible without JavaScript. Run scripts/scroll-qa.mjs against the local server to check the behavior.

Scroll motion also appears in four connected Lucide illustrations near Services, Industries, the Technology Stack and the final launch CTA. Service, industry and stack icons use small scroll-linked shifts and tilts. All additional motion honours reduced-motion settings and adds no new cards.

## Project folder

This is the single maintained project. The older New Git folder contained no unique files and was consolidated into this current version. Current design, content, generated illustrations, dependencies, build output and useful verification scripts are retained. Obsolete components, temporary browser profiles, screenshots, download caches and the empty parent-directory lockfile were removed.
