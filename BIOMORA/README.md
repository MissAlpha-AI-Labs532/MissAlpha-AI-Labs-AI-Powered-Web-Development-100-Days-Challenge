# BIOMORA X — The Future Is Organic

BIOMORA X is a cinematic, photo-led botanical web experience inspired by editorial art direction and selective procedural WebGL.
It includes a session opening sequence, environmental state, macro discovery, a digital herbarium, interactive pigment canvas, generative botanical art, pinned expeditions, seasonal worlds and a sensory zen garden.
BIOMORA 4.0 adds an ecosystem engine, mycelium navigation, Nature DNA generator, Reality Peel, lifecycle timeline, audio garden, floating worlds, reaction-diffusion canvas, discovery passport and breathing mode.
The X edition adds a living editorial, organic portal, Canvas particle reconstruction, context-aware cursor, persistent ecosystem footprint and the BIOMORA X identity.

## Concept

Technology can feel organic, adaptive and alive. BIOMORA combines procedural 3D plants, seasonal environments, scroll-driven storytelling and interactive customization.

## Features

- Cinematic nature photography and editorial layouts
- Horizontal pinned landscape journey
- Interactive macro botanical magnifier
- Selective procedural Three.js botanical scenes
- Scroll reveals and split-text storytelling
- Interactive plant species and customization
- PNG plant capture
- Four live seasonal environments
- Responsive immersive experience mode
- Reduced-motion support
- Accessible navigation and controls

## Technology

- React and Vite
- Three.js
- React Three Fiber and Drei
- GSAP and ScrollTrigger
- Lenis
- Framer Motion
- Zustand
- Lucide React

## Architecture

- `src/components/three/` contains procedural 3D scenes and botanical geometry
- `src/store/` contains shared plant configuration
- `src/App.jsx` coordinates sections and page interactions
- `src/App.css` defines the editorial visual system
- `public/` contains public metadata and asset directories

## Installation

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build
- `npm run lint` runs Oxlint
- `npm run preview` previews the production build

## Interactive Controls

Use the Growth Studio species thumbnails, growth stage, leaf swatches and advanced controls to customize the procedural plant. Use the seasonal selector to crossfade landscapes. The Hidden World magnifier supports pointer and touch hotspots. The Zen Garden supports ripples, rain, day/night and optional fullscreen.

## Performance

The experience uses procedural geometry, adaptive pixel ratios, limited particle counts, and one primary 3D context per visible canvas. Responsive layouts reduce visual complexity on mobile. Reduced-motion users receive shorter loading and reveal behavior.

## Deployment

Deploy the generated `dist` directory through Vite-compatible static hosting. The included `vercel.json` provides SPA routing for Vercel.

## Screenshots

Screenshots can be captured from a running local instance and placed in `public/screenshots/`.

## Photography and asset sources

The botanical and landscape photographs are served locally from `public/images/` and sourced from Unsplash image collections. Unsplash photography is used under the Unsplash License. Replacing these photographs with assets from a personally licensed stock library is recommended before commercial redistribution.

No external image URLs are required at runtime.

## Future Improvements

- Additional species and procedural seed variations
- Licensed ambient audio packs
- WebXR-compatible immersive mode
- Higher-fidelity environmental shaders
- Offline asset and scene caching

## Attribution

Developed as part of the MissAlpha™ AI Labs AI-Powered Web Development Challenge.

Website: https://missalphaailabs.com
