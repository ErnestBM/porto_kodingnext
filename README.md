# Personal Portfolio Website

A clean, minimal portfolio site built with plain HTML, CSS, and JavaScript — no frameworks, no build tools.

---

## Structure

Four sections, each with a clear goal:

- **Navbar** : sticky, stays visible while scrolling. Links highlight to show the active section.
- **Profile** : headline and subtitle with two CTA buttons to guide the user.
- **Content** : project cards in a grid and an about section with a short bio.
- **Footer** : my name and a label.

---

## JavaScript

Two behaviors, both exist because CSS alone cannot handle them:

**Back to Top** : a single `scrollTo({ top: 0, behavior: "smooth" })` call.

**Active nav highlight** : compares `scrollY` against each section's `offsetTop` on scroll. Includes a near-bottom edge case: when the user is close to the bottom of the page, the last section is marked active even if its `offsetTop` hasn't been passed, otherwise the last nav link would never highlight on shorter screens.
