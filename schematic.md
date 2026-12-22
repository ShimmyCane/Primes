# Primes — Factor Factory: design schematic (v2.0.0)

Status: draft for Jimmy's review. The 1.x design is kept in `Archive/V1/schematic.md`.

## 1. Purpose and audience
- Child: about 8 to 11 (grade 4 is where primes come up in the sources; see `research/01-age-and-standard.md`).
- Adult helper: a parent or teacher who sits with the child, reads the first card aloud if needed, and uses `index_summary.html` for the code notes.
- Goal: the child can say what a prime is, find the factors of a small number, and see that a number's prime factors are the "ends" of its factor tree.

## 2. How the site is visited

### 2a. Visit flow (text diagram)

```
arrive (index.html)
   │
   ▼
Start here  ── three large buttons ──────────────────────────┐
   │                                                        │
   ├─► What is a prime?   (one card: rule, examples, 1)      │
   │      └─► "Now watch a number break apart" ──┐           │
   │                                             ▼           │
   ├─► Watch a number break apart  (learning mode)           │
   │      slider n: tree grows, sentence says "12 factors    │
   │      into 2 × 2 × 3", blocks on wide screens            │
   │                                                        │
   ├─► Quiz: find the factors  (quiz mode)                   │
   │      tap a factor pair; "Prime" is always the last      │
   │      choice; 3 wrong = answer shown                     │
   │                                                        │
   └─► For grown-ups: index_summary.html (code notes)        │
                                                            │
return: "← Start" (any part) ◄──────────────────────────────┘
        ⚙️ drawer (any page) for settings, notes and version log
```

### 2b. How a child moves from one idea to the next
```
"what is a prime?"  ──►  "watch 12 break apart"  ──►  "quiz: find the factors of 12"
(rule and examples)      (the tree: 12 = 2 × 6,        (pick 2, then 2, then 3)
                          6 = 2 × 3)                     │
                                                         ▼
                                       "find them with a sieve" (planned, see TODO.md)
```
The "Now watch…" button on the prime card and the "Watch" start button both go to learning mode with n = 8 (the current starting number). The slider takes the child to any n up to the chosen max.

## 3. Strategy for helping the child explore

### 3a. The ladder: look, try, check, explore, remember
1. **Look.** Learning mode shows the whole tree and the sentence. Nothing is asked.
2. **Try.** Quiz mode asks one small question at a time (which pair makes this number).
3. **Check.** A right answer turns green and the next step appears. A wrong answer says "Try again" and costs one of three lives.
4. **Explore.** The slider moves n. The child can go back to "← Start" and try another part.
5. **Remember.** The finished factorization stays on screen ("8 factors into 2 × 2 × 2"). A planned card will hold the three words for each prime idea (TODO.md).

This ladder is a teaching model we chose, not a documented method. It is labelled as such on the grown-up page.

### 3b. Hints
- Hints come only when the child asks (planned: a "Help" button). Nothing is shown by default.
- Wrong answers do not show the answer until three have been tried; then the answer is shown with the path.

### 3c. What the child sees first
- A title, a one-line hint ("Pick one. You can come back here any time."), and three large buttons. Nothing else competes on the first screen.

### 3d. How progress is shown without pressure
- Lives are shown as a red ✕ only after a wrong answer. There is no score and no timer.
- Finished numbers stay on screen; nothing is lost when the child changes part.

## 4. Pages and what each does
| Page | What it does | For |
|---|---|---|
| `index.html` | Start screen, "What is a prime?" card, factor tree (watch and quiz), block preview on wide screens | Child, with helper |
| `index_summary.html` | Code architecture and pedagogy notes (1.x line numbers, banner says so) | Grown-up |

## 5. Settings (the ⚙️ drawer, same on every page)
1. **About this version:** site name, version 2.0.0, date.
2. **Page settings** (index.html): Mode (learning or quiz), Slider max range (25 default; 100, 200, 500, 1000), Animation (on or off), Apply.
3. **Notes for improvement:** write a note, it is saved with the part it was about ("Watch a number (n = 12)"). Stored on this device only.
4. **Version log:** 2.0.0 and the changes listed in `index.html`.

## 6. Files
- `index.html`, `index_summary.html`: pages.
- `js/app.js`: factor logic, tree drawing, quiz, block preview, start screen.
- `js/kit.js`, `css/kit.css`: shared settings drawer (copied, not edited).
- `css/style.css`: site look.
- `research/`: research index and one file per question.
- `TODO.md`, `lessons.md`, `CLAUDE.md`, `convo/`.
- `Archive/V1/`: the 1.x site, copied unchanged.

## 7. Status log (newest first)
- 2026-12-21: Restructured to the house style as 2.0.0. Start screen with three choices; settings in one drawer with notes and version log; files moved into js/ and css/; research written (`research/`). The previous site is archived as `Archive/V1/`. Fixed: the quiz no longer offers answers for 1.
