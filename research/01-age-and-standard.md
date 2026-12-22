# 01 — At what age do children meet primes?

## Question
At what age do children usually meet prime and composite numbers, and how is the skill worded in standards?

## What I found
- Searched: "Common Core 4.OA.B.4 determine whether a whole number 1-100 is prime or composite grade 4" (WebSearch, 2026-12-21).
- Grade 4 is the usual level. The university resource seen in search says children begin learning about primes in fourth grade, alongside factors and multiples.
- Wording differs by source. California's standards list "determine whether a given whole number in the range 1–100 is prime or composite" under 4.OA.4. Illustrative Mathematics lists only the factor-pair and multiples parts for 4.OA.B.4, so the prime/composite clause may be a state addition, not core text. Alabama's 2019 standards list it as a separate item.
- Definitions the sources agree on: a prime is a whole number greater than 1 with no divisors other than 1 and itself; a composite has more than two factors; 1 is neither prime nor composite; all even numbers above 2 are composite.
- Sources: California CDE 4.OA.4 (https://www2.cde.ca.gov/cacs/id/web/368); Illustrative Mathematics 4.OA.B.4 (https://tasks.illustrativemathematics.org/content-standards/4/OA/B/4.html); Nasco prime and composite PDF (https://resources.nascoeducation.com/wp-content/uploads/2022/04/prime-and-composite-numbers-nasco-education.pdf).

Age is therefore about 9 to 10 (grade 4). The site's child is 8 to 11, so a younger child may need the "what is a prime" card read aloud.

## Options for the site

### Option A — Keep the definition short and on the first screen
- What: a "What is a prime?" card with the two rules (only 1 and itself; 1 is neither) and examples 2, 3, 5, 7, 11 against 4 = 2 × 2 and 1.
- Why it helps: the child reads the rule before the game, in plain words.
- How tested: check the card text against the definitions above; a grown-up reads it with a child and asks "why is 1 not prime?".
- Size: small (one static card). Built in 2.0.0.

### Option B — Put the grade 4 link on the adult page only
- What: state the age and standard in `index_summary.html` for the helper, not the child.
- Why it helps: the adult can judge whether the site fits the class.
- How tested: read-through of the summary page.
- Size: very small.

### Option C — Add a "level" setting (range 1–25 to 1–100)
- What: the existing slider max setting already offers 25, 100, 200, 500, 1000. A "grade 4 range" preset of 100 could be the default for older children.
- Why it helps: matches the 1–100 range named in the standard.
- How tested: check the slider default and the quiz still works at 100.
- Size: small. Judgement: the default stays 25 for now, because the quiz is easier to read at small numbers.

## Judgement notes
- Choosing grade 4 as "the age" is a reading of the sources, not a fixed fact; ages vary by country.
