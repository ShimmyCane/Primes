# 03 — Factor rainbows and factor trees

## Question
Should the site use factor rainbows, factor trees, or both, and in what order should a child meet them?

## What I found
- Searched: "factor rainbow or factor tree children math learning prime factorization elementary" (WebSearch, 2026-12-21).
- Factor rainbows list all factor pairs of a number. Worksheets then use the count of pairs to decide prime or composite. Rainbows also appear for greatest common factor in grade 4 resources.
- Factor trees are the standard route to prime factorization. An Ontario lesson says a factor tree is not finished until every branch is prime. A university resource says that starting a tree with different pairs still ends at the same primes, linked to the Fundamental Theorem of Arithmetic.
- Sources: Education.com "Factors over the rainbow" (https://www.education.com/lesson-plan/factors-over-the-rainbow); Ximera Ohio State prime numbers (https://ximera.osu.edu/m4t/elementaryTeachersOne/elementaryReading/FactorsAndMultiples/PrimeNumbers); OISE Prime Factor lesson (https://www.oise.utoronto.ca/robertson/lesson-plans/prime-factor).
- The search did not compare the two methods directly. "Rainbows first, then trees" is my synthesis, not a finding.

## Options for the site

### Option A — Keep the current tree, add a rainbow strip under it
- What: the existing tree stays. Under the number, a row of factor pairs (1×12, 2×6, 3×4) appears, filled as the child finds each pair.
- Why it helps: links the quiz to the pair list the sources use; the child sees all factors, not only the next split.
- How tested: Node check that the pairs for 1 to 25 match the divisors; screenshot check that the strip wraps at 390 px.
- Size: medium. Not built in 2.0.0.

### Option B — A separate "factor rainbow" part, reached from the start screen
- What: a fourth start button "Find all the pairs". The child taps a number and fills the rainbow; a finished rainbow shows the count and so prime or composite.
- Why it helps: a clear first step before the tree, matching the "rainbows first" sequence.
- How tested: same divisor check; the count rule (exactly one pair means prime) is checked for 2 to 25.
- Size: medium. Not built in 2.0.0.

### Option C — Tree in learning mode, with the "finished when all leaves are prime" rule stated
- What: no new part. The learning-mode sentence "12 factors into 2 × 2 × 3" stays, and the card says "the tree is finished when every end is prime".
- Why it helps: uses the existing code and states the rule the source gives.
- How tested: text check against `collectLeaves` output for 12, 18, 30.
- Size: very small. Partly built in 2.0.0 (the "What is a prime?" card and the learning page text).

## Judgement notes
- The order (rainbows first, then trees) is a judgement based on the sources, not a tested result with children.
