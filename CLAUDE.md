# Primes — Claude Code pointer

Purpose: a small visual site that helps a child (about 8 to 11, with a grown-up nearby) see what a prime number is, break numbers into factors, and find primes. Site name: Factor Factory.

Track: children's math, house style (shared "genetic makeup" with the other ShimmyCane sites: start screen, one settings drawer, notes and version log).

- Design: `schematic.md` · Open work: `TODO.md`
- Research: `research/README.md` (one file per question)
- Q&A history: `convo/` (never compact an old version; start a new one)
- AI notes: `lessons.md`
- Previous site: `Archive/V1/` (the 1.x files, unchanged)

How to run: open `index.html` in a browser (no server, no build). Tablet landscape 1024x768 and phone 390x844 are the layouts to check. Grown-up page: `index_summary.html`.

Files: `js/app.js` (factor logic and the page), `js/kit.js` and `css/kit.css` (shared settings drawer; same file in every ShimmyCane repo, do not edit per site), `css/style.css` (site look; sets the kit colours on `body`).

Rules:
- No student data is stored or uploaded. Notes from the settings drawer stay on the device (localStorage under `primes.notes`).
- Anything that is a teaching model rather than a fact must be labelled as such in the UI and docs. The quiz order and the factor-tree layout are teaching choices.
- Keep the maths correct: 1 is neither prime nor composite; a prime has exactly two factors, 1 and itself.
- Child-facing text: short sentences, plain words.
- Public repo: no personal data, names or emails in files.
