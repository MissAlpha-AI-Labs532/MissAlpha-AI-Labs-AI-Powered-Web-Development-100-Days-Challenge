# Spotlight UI — Intelligent Hover Experience
A minimal, reusable interactive card collection for the MISSALPHA™ AI LABS 100 Days of AI-Powered Web Development Challenge.

## Features
Pointer-tracked spotlight, subtle 3D tilt, gradient border, icon motion, animated grid, scroll reveal, button ripple, accessible native detail dialogs, responsive layout, and persistent light/dark theme. Reduced-motion preferences are respected.

## Stack
HTML5, CSS3, vanilla JavaScript, Lucide Icons and Google Fonts (Inter and Space Grotesk). External fonts and icons require internet; system fonts and text symbols provide fallbacks.

## Files
- index.html — semantic layout and six cards
- style.css — theme tokens, responsive layout and effects
- script.js — pointer tracking, theme, dialogs and animations
- README.md — documentation
- LICENSE — proposed MIT license; confirm ownership before publishing

## Run locally
Open index.html in a browser, or use VS Code Live Server. Alternatively run `python -m http.server 5500` in this folder and open http://localhost:5500.

## How it works
1. CSS custom properties define colors and the spotlight position.
2. Pointer events measure coordinates relative to each card.
3. requestAnimationFrame batches style updates; CSS radial gradients render the spotlight and border.
4. Normalized coordinates determine a restrained tilt; pointer leave resets it.
5. IntersectionObserver reveals cards once. Keyboard focus reveals a card immediately.
6. Theme preference is stored in localStorage when available.
7. Native dialogs display a real use case for each card.

## Reuse
Copy an article.card, the relevant CSS tokens and card rules, and the pointer-event initialization. Keep the detail dialog and its event handler if using Explore buttons; otherwise replace those buttons with real destination links. Customize the accent token and card content.

## Deploy
Push these files to a GitHub repository. For GitHub Pages, select Settings > Pages > Deploy from a branch > main / root. For Vercel, import the repository, choose Other, leave the build command empty and use the project root as the static output.

## Use cases
Portfolio projects, SaaS features, agency services, educational portals and product categories.

## Future improvements
Extract a standalone component module, add automated browser tests, self-host fonts and icons, and add more card variants.

## Manual acceptance checks
Test desktop and mobile widths; hover and leave each card; tap Explore; close the dialog with Escape; navigate with Tab; toggle theme and reload; enable reduced motion; inspect the browser console. Browser testing has not been performed in the generation environment.

GitHub navigation points to the organization account until a project repository is published.

## Modern Earth edition
Default theme: warm ivory, forest green, pistachio, apricot and mist blue. Dark mode retains midnight surfaces. Theme preference is stored under `spotlight-earth-theme`. The desktop grid uses wide editorial cards; smaller screens adapt automatically.

## Spatial edition
The hero uses six CSS cube faces, perspective, translateZ and a rotating transform. Pointer events rotate the outer sculpture independently. Each card contains a different CSS geometric illustration, with layered content and stronger tilt. The asymmetric desktop grid collapses on smaller screens. No 3D library or image assets are required. Reduced-motion mode freezes the sculpture.

## Spatial Playground 4.0
Six working local labs: text analysis (rule-based), sandboxed HTML/CSS/JS preview, simulated lead workflow, filterable sample analytics, palette generation and simulated cloud scaling. Drag the hero cube or use rotation buttons. Pause motion with the stage control. All sample data is fictional; no real AI inference, emails or cloud operations occur. Serve with `python -m http.server 5500`. Test each lab, theme persistence, keyboard navigation and mobile layout before deployment. The editor runs user code in an isolated iframe with network restrictions; avoid infinite loops.

## Studio additions
Search, saved-only filter, persistent favourites, adjustable spotlight colour/intensity/tilt, standalone HTML clipboard export, visible FAQs, Open Graph metadata and WebApplication JSON-LD. Add the final canonical URL and sitemap after deployment. Search visibility is not guaranteed.

## Refined responsive edition
Updated editorial palette, adaptive bento layout, accessible control sizing and mobile navigation. Browser checks used Chromium at 320, 375, 768, 1024 and 1440 CSS pixels with external resources blocked.

## Spotlight Studio editorial upgrade

The latest version adds sticky navigation, scroll progress, Ctrl/Cmd+K command search, a standalone sandboxed editor, searchable FAQ, copyable palette, educational storytelling and component documentation. The six original local labs remain. The light palette uses ivory, ink, orange, sage and blue; a darker orange is used for readable text. Run with `python -m http.server 5500` and open localhost:5500. Deploy the five files to a static host; configure canonical URL and sitemap only after the public URL is known.

## Verification limitations

JavaScript syntax was checked with Node. Chromium navigation to both file and localhost was blocked by administrator policy in the authoring environment. Responsive widths, interactions, clipboard, accessibility and Lighthouse scores therefore require browser verification. Test at 320, 390, 768, 1024, 1440 and 2560 pixels. External fonts and icons require connectivity; fallback fonts and symbols remain. The included MIT license is proposed for owner approval.
