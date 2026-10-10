# Primes 01 — Factor Factory

## Objective
Create a lightweight interactive visualizer that helps users understand how composite numbers break down into prime factors. The interface should feel like a polished iPad/tablet app, with a central factor tree on the left and a grouped-block preview on the right for larger screens.

## Core behavior
- The user adjusts a slider for n.
- The app checks whether n is prime.
- If composite, it finds the smallest factor and splits the number into two children.
- The tree continues recursively until only prime leaves remain.
- The final display shows the prime factors in expanded form, such as `2 × 2 × 2`.
- The right-side panel visualizes the same factor structure as grouped blocks.
- The default starting value is 8 for the scripted quiz flow.
- Learning mode shows the automatic factor breakdown; quiz mode hides it until the user selects the next correct factor pair.
- The footer title updates to reflect the active mode: “Learning mode” or “Quiz mode”.
- The slider max can be increased via settings to 25, 100, 200, 500, or 1000.

## Interaction flow

1. The app starts on 8 in the quiz flow.
2. The user chooses the factor pair that breaks 8 into 4 × 2.
3. After a correct choice, the tree reveals the next step for 4 and the user chooses 2.
4. Completing the sequence shows the full factorization as `2 × 2 × 2` and displays “Great job!”.
5. A wrong choice subtracts a life and shows “Try again”.
6. After three wrong attempts, the answer is revealed automatically and the user is shown the correct path.
7. Learning mode keeps the full factor tree visible without the quiz gating.
8. Wide screens show a grouped block preview panel on the right; small/portrait layouts hide the preview to preserve clarity.

## Data model
The app uses a simple tree structure:

- node.value: current number
- node.left: smaller factor branch
- node.right: remaining factor branch
- node.leaf: true when the node is prime

This recursively splits numbers until all leaves are prime numbers.

## Rendering rules
- The tree is rendered with SVG so nodes remain aligned and stable.
- Prime leaves are highlighted with a blue stroke.
- Multiplication markers are placed between sibling branches.
- The tree layout is kept visually centered and does not jump dramatically when the number changes.
- The grouped preview recursively clusters factors into visual blocks, emphasizing nested grouping and equal partitions.

## Layout specification
- Full app width is centered on a dark background.
- Main card is a large white panel with rounded corners.
- Wide layout: tree left, block preview right.
- Narrow layout: tree only, with preview hidden.
- Footer remains minimal and consistent with the app title.

## Example
For the default scripted quiz:

- Start at 8.
- Select 4 to reveal the next split: 4 × 2.
- Select 2 to reveal the final split: 2 × 2 × 2.

Result shown as:

- 8 factors into 2 × 2 × 2.

## Implementation structure
- HTML: page shell, slider, settings, footer
- CSS: card layout, dark theme, responsive split vs stacked presentation
- JavaScript:
  - prime detection
  - smallest-factor extraction
  - recursive tree construction
  - SVG rendering
  - leaf collection for display text
  - block-preview generation
  - settings and initialization logic

## Acceptance criteria
- Starts at 8 by default in quiz mode
- Shows the scripted sequence: 8 → 4 × 2 → 2 × 2 × 2
- Displays “Great job!” on successful progress and “Try again” on a wrong answer
- Resets to three lives and reveals the answer after three wrong attempts
- Tree remains readable for small and large composite numbers
- Wide screens show grouped preview blocks
- Narrow screens hide the preview panel
- Settings allow max values of 25, 100, 200, 500, and 1000
