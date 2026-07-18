# Steadfast Stallions FC — Website (v2)

A multi-page site for the community: Home, About, Weekly Schedule, How to
Book a Slot, Cancellations & Refunds, Rules of Play, FAQs, Community, and
Contact. Same visual style as v1 — this version restructures content only.

## What changed from v1

- **Removed:** the Google Sheet sign-up embeds ("Play a Game" fixtures with
  capacity bars) and the Past Games photo gallery (`gallery.html`). Booking
  now happens over WhatsApp + Playo, described on its own page.
- **Added:** dedicated pages for Weekly Schedule, How to Book a Slot,
  Cancellations & Refunds, FAQs (placeholder), and Community (Instagram +
  club jerseys). About is now its own full page too.
- **Design/CSS:** untouched design tokens (colors, type, spacing, buttons,
  nav, footer). A few new component styles were added in the same visual
  language — a schedule table, numbered step list, Instagram/jersey grids,
  and an FAQ accordion.

## Files

```
index.html                  Homepage — hero + short teasers linking out
about.html                   About SSFC — full story & philosophy
weekly-schedule.html         Full weekly schedule table
how-to-book.html             Step-by-step booking process (WhatsApp + Playo)
cancellations-refunds.html   Cancellation & refund policy
rules.html                   Rules of Play (game rules + conduct)
faqs.html                    FAQs — placeholder until real Q&As are ready
community.html               Instagram grid + club jerseys (+ jersey form)
contact.html                 Community interest form + WhatsApp + contact form
styles.css                   All visual design (colors, layout, spacing)
config.js                    ← YOU EDIT THIS for links/contact/forms
script.js                    Behaviour/logic — only touch if changing how things work
assets/logo.png              Your crest (used in nav, footer, and metadata)
```

## What to edit, and where

**Most updates happen in `config.js`.** It's heavily commented. You'll find:

- `whatsapp.groupLink` / `whatsapp.adminNumber` / `whatsapp.adminName` —
  your community group invite link and the admin's WhatsApp + display name
- `interestForm.embedUrl` — the **SSFC Community Interest Form** embed link
  (shown on the Contact page)
- `jerseyForm.embedUrl` — the **SSFC Jersey Interest Form** embed link
  (shown on the Community page)
- `contact` — email, phone, location, Instagram handle/link
- `rules.game` / `rules.conduct` — the two rule groups shown on the Rules
  of Play page, each with a title and a list of plain-text points

### Getting a Google Form embed link
Google Forms → your form → **Send** → click the **`<>`** (embed) icon →
copy the URL inside `src="..."` → paste into `config.js`.

### Content that lives directly in the HTML (not config.js)
Prose that rarely changes — the About story, the Weekly Schedule table,
the How to Book steps, the Cancellations policy — is written directly into
each page's HTML rather than pulled from config. Edit those files directly
if the wording or schedule changes. Look for the `<!-- Admin note: ... -->`
comments in `faqs.html` and `community.html` for guidance on filling in
real FAQ content, Instagram posts, and jersey photos when you're ready.

## Running it locally
Open `index.html` in a browser — no build step, no server required.

## Hosting it
Any static host works: GitHub Pages, Netlify, Vercel, or a simple shared
host — just upload all the files keeping the same folder structure
(`assets/` included).

## Colors / branding
The palette is defined once at the top of `styles.css` under `:root`. If
you ever rebrand, that's the only place hex codes live.
