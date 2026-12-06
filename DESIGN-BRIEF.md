# Design Brief — Propertiesindi (Static / GitHub Pages)

- **Product in one sentence:** Propertiesindi — a Bengaluru/Karnataka-first portal for big properties — plots, land, warehouses and commercial buildings — for buyers, lessees, sellers and advertisers.
- **Primary action per screen:** Home → search plots & land; Results → open a property / refine filters; Detail → send an enquiry; Post Property → publish a listing; Dashboard → highlight a listing; Advertise → send an ad enquiry; Register → pick a role and create an account; My Account → act in a chosen role (post / advertise prefilled from the profile).
- **Wordmark:** "Properties" in the display serif with "indi" picked out in earth tone — one word, no space — set over a small "Bengaluru · Karnataka" line.
- **Emotional tone:** Grounded, precise, trustworthy — a survey ledger, not a glossy flat portal.
- **Palette direction:** Survey-green + earthy land tones derived from Karnataka soil/survey maps for this build only. OKLCH tokens, 9-step neutral ramp, light + dark themes. Gold is reserved strictly for paid highlight (Featured / Prime / Spotlight) so paid placement reads instantly and never decorates free UI.
- **References:** 99acres (filter depth for commercial/land), Housing.com (clean visual browsing), Zillow (compare + saved-search discipline) — borrow the mechanics, not the look.
- **Must NOT look like:** generic blue SaaS template, emoji-heavy classifieds page, gradient-blob landing page.
- **Audience / devices:** Mobile-first, Indian users on mid-range Android (390px), desktop investors/agents at 1280px+. Keyboard accessible end to end.
- **Type:** Fraunces (display serif, land-ledger voice) + Inter (text) via Google Fonts, with system fallbacks if fonts are blocked.
- **Spacing/radius/motion:** 4px grid, soft 10px radius family, 2 tinted shadow levels, 150–300ms ease-out motion, `prefers-reduced-motion` respected.
- **Icons:** Inline SVG, Lucide-style stroke icons only. No emoji as UI icons.
- **States:** Empty, loading skeletons, success, inline form errors with next steps, and a no-results state that offers an alert — all designed, not stubbed.
- **Feature depth / failure paths:** Filters combinable with chips + clear-all; compare capped at 3 with a clear message; enquiry requires name + valid 10-digit mobile (phone stays masked until a valid enquiry is sent); post-property validates per transaction type (auction needs date + reserve, lease/rent need term/deposit, pre-leased needs yield); dashboard with an unknown mobile shows an empty state with a path to post a property.

## Least-sure decisions (self-review)
1. Serif land-ledger display type for a property portal — distinctive, but may read traditional to younger buyers.
2. Locality-grouped view instead of a real map in the static MVP — honest for no-backend, weaker than map search.
3. Gold strictly for paid highlight — clear monetisation signal, but limits accent colour elsewhere.

First improvement with another pass: seller photo uploads + a real map view once a backend/VPS exists.
