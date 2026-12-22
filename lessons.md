# Primes — lessons

- **Kit colours on `body`, not `:root`.** kit.css sets its defaults on `:root` and loads after the page CSS, so a `:root` override in style.css loses. Setting `--kit-*` on `body` works because the drawer sits inside `body`.
- **Kit.init must run after kit.js loads.** kit.js is loaded after app.js, so the Kit call happens in the `load` handler, not at parse time.
- **The quiz had a bug for n = 1.** With n = 1 the quiz offered factor choices, and "1" counted as correct. 1 has no factors to find, so the quiz now shows nothing for 1.
- **Old settings used fixed IDs at parse time.** Moving them into a Kit section meant the `getElementById` lookups became lookups made after the section is built.
- **Hidden parts render fine.** The tree is SVG with a fixed viewBox, so it is drawn while its part is hidden and sized correctly when shown.
