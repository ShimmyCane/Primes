# Primes — Q&A v0.1 (2026-12-21)

Record of what the restructure decided, and what Jimmy must answer.

## Decided by the agent (2.0.0)
1. **Archive first.** The 1.x site was copied (not moved) to `Archive/V1/` before any edit. The copy was checked with a diff.
2. **Start screen.** Three large buttons: What is a prime?, Watch a number break apart, Quiz: find the factors. A small link goes to the grown-up page.
3. **One settings button.** The ⚙️ drawer (shared kit) holds Page settings, Notes for improvement and the Version log. The old floating panel was removed.
4. **Files.** App and style moved to `js/` and `css/`. Kit copied, not edited.
5. **Quiz fix.** The quiz no longer offers answers for 1.
6. **Not built yet.** Sieve, factor rainbow and array parts are researched (`research/`) and listed in `TODO.md`, not built.

## Questions for Jimmy
1. Which start button should be first? The current order puts "What is a prime?" first, for a child who has not met the idea. Is that right, or should the quiz come first?
2. Should the slider default be 25 (current) or 100 (the grade 4 range named in the standard)? See `research/01-age-and-standard.md`.
3. Is a "Help" button (hints only when pressed) wanted now, or later after the sieve part?
4. Which of the three research options should be built next: the hundred-chart sieve, the factor rainbow, or the array circles? See `research/`.
5. Should `index_summary.html` be refreshed for 2.0.0 now, or left as the 1.x reference until the next pass?
