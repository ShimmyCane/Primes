# 02 — How can the sieve of Eratosthenes be shown visually?

## Question
How can a child see the sieve of Eratosthenes (cross out multiples until only primes are left), and what do classroom sources recommend?

## What I found
- Searched: "Sieve of Eratosthenes activity for children elementary students prime numbers" (WebSearch, 2026-12-21).
- The common form is a hundred chart. Students mark multiples of 2, 3, 5 and 7 with colour, and the unmarked numbers are the primes. Super Teacher Worksheets (grades 3 to 6) uses this.
- An Alberta planning guide uses a "falling through the sieve" picture: primes stay in, composites fall through. It also asks why 1 is neither prime nor composite.
- A UK-sourced pair activity has children colour a numbered 100-square with coloured pencils.
- A UBC handout gives step-by-step crossing-off (multiples of 2, then 3, and so on).
- A Philippine-sourced activity uses arrays of circles to show that a prime has exactly two factors.
- One source stresses that the teacher should model the activity with the class first. Most sources are for grades 3 to 6.
- Sources: Super Teacher Worksheets sieve (https://superteacherworksheets.com/printable-pdf-worksheets/factors/39893--Sieve-of-Eratosthenes); Alberta planning guide (https://www.learnalberta.ca/content/mepg6/html/pg6_factorsmultiples/docs/sampleactivity2b.doc); UBC handout (https://phas.ubc.ca/~mav/ElementaryMath/Primes.pdf); Lesson Planet interactive table (https://lessonplanet.com/teachers/eratosthenes-prime-number-sieve).

## Options for the site

### Option A — A 1 to 100 hundred chart with "tap a number to cross out its multiples"
- What: a grid of 1 to 100. Tapping a prime-looking number (2, then 3, then 5, then 7) fades its multiples. Survivors stay bright.
- Why it helps: the child does the crossing-out, so the sieve is something they do, not something they are told.
- How tested: a Node test that the bright numbers after all steps equal the primes up to 100 (25 numbers: 2, 3, 5, 7, 11, …, 97). Plus a screenshot check at 390 and 1024 widths.
- Size: medium (one new part, about 150 lines of JS and CSS). Not built in 2.0.0; listed in TODO.md.

### Option B — Step-by-step sieve with a hint on request
- What: the same grid, but each step asks "which multiples of 2 are left?" and a hint button shows the next multiple only when asked.
- Why it helps: fits the rule "hints only on request"; the child can reach the answer alone.
- How tested: same Node test; plus a check that hints do not appear until pressed.
- Size: medium to large. Not built in 2.0.0.

### Option C — Array circles (the "two factors" picture)
- What: for a small number, show circles arranged in rows. A prime makes only one row (1 × n) or one column; a composite makes more.
- Why it helps: shows "exactly two factors" as a shape. The existing block preview already groups tiles this way, so this extends it.
- How tested: the block grid for 7 is a single row or column; for 8 it has more than one arrangement.
- Size: small to medium; mostly reuses `renderGridPreview`.

## Judgement notes
- Which of A, B, C is best is a judgement. A is the most like the classroom method the sources describe.
