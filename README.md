# HAMMER — Forge 01

Sneaker storefront built with Next.js, Tailwind CSS, React Three Fiber, Three.js, GSAP ScrollTrigger and Framer Motion.

## Run

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Where to change things

| What | File |
| --- | --- |
| Products, prices, sizes, collections, drop date | `lib/products.js` |
| Colourways and builder finishes | `lib/colorways.js` |
| Scroll camera poses | `components/home/rig.js` |
| Story text | `components/home/Chapters.jsx` |
| Shoe material and region highlighting | `components/three/Sneaker.jsx` |
| Lighting / dust | `components/three/Studio.jsx`, `Dust.jsx` |

## Product photos

The stills in `public/shots` are renders of the 3D shoe. After changing a colourway:

    npm run build && npm start
    python3 scripts/shots.py http://localhost:3000     # needs: pip install playwright pillow, plus Google Chrome

The `/studio` route only exists for this. Delete `app/studio` before going live.

## Before this can sell anything

- Checkout is not connected (see `components/CartDrawer.jsx`). Plug in Shopify, Stripe or similar.
- "Add to my drop list" only toggles in the browser. No email is collected.
- Prices, specs, stock notes and the drop are placeholder copy.
- Run/Court/Street/Training are colourways of one shoe model. Real silhouettes need their own 3D files.
- Check that the name HAMMER is clear to use as a footwear trademark where you plan to sell.

See `CREDITS.md` for the required 3D model attribution.
