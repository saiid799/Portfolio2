# Design notes
- Product: portfolio of a developer whose claim is "software that proves it works". Character: evidential, direct.
- Brand (existing, styles.css): navy studio, electric glow, lime accent, Inter Tight + Instrument Serif italic.
- Dials: variance 7, motion 6, density 4.
- Big idea: the page proves its own claim. 685 dots drift behind the hero, then build 500 → 0 → 685 → ✓ on scroll (components/dots.ts, WebGL points with a 2D fallback); a receipt then prints this visit's real measurements (components/Receipt.tsx).
- Every number has a public source, and bad results are shown too.
- Speed: no loading screen, fonts served from the site, no live blur, animation only on transform/opacity.
- Motion: follows the system setting; the Animation switch in Settings overrides it. Calm mode cross-fades the numbers.
- Signature: evidence is visible. Try: each bill shows name / amount / note agreeing or not. Numbers are drawn one dot per unit.
