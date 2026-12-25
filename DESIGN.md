# Design notes
- Product: portfolio of a developer whose claim is "software that proves it works". Character: evidential, direct.
- Brand (existing, styles.css): navy studio, electric glow, lime accent, Inter Tight + Instrument Serif italic.
- Dials: variance 7, motion 6, density 4.
- Big idea: the page proves its own claim. 685 dots drift behind the hero, then build 500 → 0 → 685 → ✓ on scroll (components/dots.ts, WebGL points with a 2D fallback); a receipt then prints this visit's real measurements (components/Receipt.tsx).
- Every number has a public source, and bad results are shown too.
- Speed: no loading screen, fonts served from the site, no live blur, animation only on transform/opacity.
- Motion: follows the system setting; the Animation switch in Settings overrides it. Calm mode cross-fades the numbers.
- Signature: evidence is visible. Try: each bill shows name / amount / note agreeing or not. Numbers are drawn one dot per unit.

## Living portrait (hero)
- No frame: the photo melts into the night. `portrait3d.ts` draws it with 17,000 dots (3,500 on phones) in the shared canvas.
- Story: dots draw the face → a lime scan line turns them into the real photo → scrolling breaks it into dots that become "500".
- Dots use only site colours; skin colour always comes untouched from the real photo. Nothing opens a hole in or covers the face.
- The plain `<img>` stays in the page for search engines, weak devices and browsers without WebGL, and looks finished by itself.
- Calm mode is a still picture with a "Bring it to life" button.

## Hover and CV
- Hover speaks the portrait's language: `.btn` fills with dots that grow from the pointer until they are the new surface (lime buttons turn blue, the rest turn lime); `.lit` cards show faint dots under the pointer; text links get a dotted lime line. Mouse only; calm mode changes colour at once.
- CV (`cv/cv.html`, export with `node cv/build.mjs`): night header with the photo melting into dots (a dot check mark in the no-photo version), lime contact ribbon, 685 dots for the 685 test cases, white body for printing. One A4 page, real selectable text.
