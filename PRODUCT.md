# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML + CSS + vanilla JS, confirmed by the user over Next.js/Astro. **Zero runtime dependencies**: GSAP, ScrollTrigger and Lenis were considered and deliberately not used — the split-flap engine, the scroll rail and every reveal run on IntersectionObserver plus a single `requestAnimationFrame` loop, so the page carries no CDN payload and never flashes. The only external request is the Google Fonts stylesheet (Barlow Condensed + Barlow). No build step; deployable to any static host.

## Users

Two confirmed primary visitors for this landing surface:

1. **Founders and entrepreneurs looking for a digital product** — need an app, system, site or SaaS built. They look at the portfolio before anything else. Job: decide whether Simplix can actually ship the thing they have in their head.
2. **Investors and strategic partners** — assessing solidity. They want the track record since 2012 and the fact that Simplix owns and operates its own products, not just billable hours.

Enterprise SAP buyers (IT directors, C-level at SAP-running companies) are a real part of the business but were *not* selected as the primary visitor for this page. SAP is positioned as proof of depth and longevity rather than as the lead offer.

## Product Purpose

Simplix is a technology company. The landing page exists to establish, in one scroll, that Simplix is (a) battle-tested — SAP consulting continuously since 2012 — and (b) a builder — it ships its own applications, websites and SaaS. Success is a filled contact form from a founder or a partner.

## Positioning

The combination a neighboring agency cannot truthfully copy: **enterprise SAP discipline since 2012, applied to shipping its own consumer and B2B products.** Not an agency that also does SAP; not an SAP firm that also does websites. The same team operates in both worlds, and the owned-product shelf is the receipt.

## Operating Context

Visitors arrive cold, mostly by link or referral, often on mobile. They are comparing Simplix against agencies and freelancers. The evaluation is fast and visual: they scan for evidence that real things were shipped and are live on the internet today. Every portfolio item listed below is a reachable public URL or a shipped app, which is the strongest available proof and should be treated as such.

## Capabilities and Constraints

**Service line — SAP:** SAP consulting, continuously since 2012.

**Owned applications:**
- **BeMyGuest** — event door / guest-list management.
- **Gamma** — aquatic mobility app.
- **RastaHale** — streaming platform for martial-arts classes.

**Websites built and operated:**
- 4utech.com.br
- ntagencia360.com.br (NewTech)
- institutoitamaraty.com.br
- maximussolutions.app
- campanha360.com.br
- faithOn.ai
- zerored.club

**SaaS:**
- HR ERP for Dharma AI.

**Contact:** contato@simplix.digital. The contact form is the single conversion target and posts to FormSubmit (`formsubmit.co`) so it works on static hosting with no backend.

**Explicitly undecided / not yet supplied:** headcount, project count, client count, founding-city, legal entity name, pricing, SLAs, certifications, SAP module specialization, and partner status. None of these may be asserted until the user supplies them.

## Brand Commitments

- Name: **Simplix**.
- A Simplix logo exists and the user will supply the file; the build reserves a marked slot for it at `assets/` and uses a typographic lockup until then.
- Binding visual reference volunteered by the user: **ntagencia360.com.br** — specifically its quality of constant, living motion. The user's words: "simples porém com movimento, parecendo viva o tempo todo."
- Languages: **Brazilian Portuguese and English**, as two separately rendered pages (`/` and `/en/`) linked by `hreflang`, not a JavaScript string swap. The user asked for English because the audience includes investors and partners who may not read Portuguese. Both pages must stay in sync when copy changes.

## Evidence on Hand

- **Real and verifiable now:** the 2012 start date for SAP consulting, three named applications, seven named live websites, one named SaaS client (Dharma AI). These are the page's proof.
- **Ownership is not authorship, and the page must never blur the two.** Simplix *owns* three applications (BeMyGuest, Gamma, RastaHale). It *built and operates, for clients*, the seven websites and the HR ERP for Dharma AI. Any phrasing that counts all eleven as Simplix property — "onze produtos próprios", "nossos produtos", a metric labelled as owned — is a fabricated commercial claim and is forbidden. The shipped copy states the split explicitly.
- **Promised but not yet delivered by the user:** the logo file, screenshots of the apps and sites, and real metrics (project/client/team counts). The user chose to type the metrics and then did not supply them, so the build ships visible `{{PROJETOS}}` / `{{CLIENTES}}` / `{{TIME}}` markers in a dashed pending band, with a line stating no value was estimated. Five of eleven screenshots have since arrived; the other six fall back to a typographic plate reading "imagem ainda não embarcada". **Nothing in these three categories may be invented.** Until screenshots arrive, portfolio items are presented through their real names, real domains and live links.
- **Absent and must not be fabricated:** testimonials, case studies, named enterprise clients, awards, press, certifications, and any performance or revenue claim.

## Product Principles

1. **Proof over adjectives.** Named products with live links beat any sentence about excellence. Every claim on the page traces to something a visitor can click.
2. **Two credentials, one company.** Enterprise longevity (SAP, 2012) and product shipping velocity are presented as the same capability seen from two sides, never as two separate businesses.
3. **Motion is the brand.** The reference the user pinned is about aliveness. Movement is a first-class deliverable here, not decoration — but it never obstructs reading or the form.
4. **Never fill a gap with fiction.** Missing numbers, logos and screenshots stay visibly missing (marked for the user) rather than becoming plausible invented content.
5. **The form is the destination.** Everything on the page is routed toward one contact form going to contato@simplix.digital.

## Accessibility & Inclusion

No standard was specified by the user. Because motion is central and the audience includes mobile visitors, the build must honor `prefers-reduced-motion` with a genuinely static fallback, keep text contrast legible over all animated backgrounds, and keep the form fully keyboard-operable with real labels and error messaging.
