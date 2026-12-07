# Type: every size and style on the site

To **see** all of this (and the colours, grid and the spacing steps 8 / 16 / 48 / 200) open **style.html** on the site: it reads the live values from the code.

One typeface (**Inter**), one base size, four steps. If something new needs text, pick one of these.
**Don't add a new size.** If none fits, change a step for everyone instead.

The numbers live in two places:
- the four steps: `assets/shared.css`, at the top (`--sz-l`, `--sz-m`, `--sz-s`, `--sz-cap`)
- the base size and how it grows: `assets/site.css` and `index.html`, at the top (`--size`)

## The base size

Everything (frame and case-study body) grows with the window, 1.16% of its width, and stops at **2048px** wide.
Past that, the page sits in a 2048px frame in the middle with white bands on the sides. On phones and tablets (under 1200px wide) it is a fixed 16px.

| screen | base (medium) |
|---|---|
| phone, tablet | 16px |
| 1280 laptop | 14.8px |
| 1440 laptop | 16.7px |
| 1728 laptop | 20px |
| 2048 and wider (Atul's laptop) | 23.8px |

## The case-study body

On laptops and up the case-study body always sits on the top bar's **columns 4–12** (it ends under "resume"); columns 1–3 belong to the side nav.
Because it always has the same share of the width, its text is the same four sizes as everything else (a hair under).
Line length: about 65 characters per line at most.

## The four steps

| step | × base | at 1440 | at 2048+ | phone | used for |
|---|---|---|---|---|---|
| **large** `l` | 2.2 | 35px | 52px | 30px | page titles, big statements, big numbers |
| **medium** `m` | 1 | 16px | 24px | 16px | headings in case studies (in bold), top bar, side nav, landing text, work list, buttons |
| **small** `s` | 0.9 | 14.4px | 21px | 14.4px | body copy in case studies |
| **caption** | 0.78 | 12.5px | 18.6px | 12.5px | captions under pictures, slide numbers, the work-list hover blurb, quiet labels |

Nothing is ever smaller than **12px**.

In the editor a text box's **size** is caption / small / medium / large. Captions under pictures get the caption size by themselves.
Selected words inside a text box can also be set S / M / L (the word bar). They use the same steps.

## Which style for what (the roles)

Every case study uses the same handful of combinations. Pick the role, and the size/weight/colour come with it.

| role | size | weight | colour | examples |
|---|---|---|---|---|
| page title | large | bold | project | "Spanda", "The Weave" |
| lead (the one line under the title) | medium | regular | black | "A haptic device that turns zoo visitors…" |
| big statement / HMW / research question | large | bold or regular | project, or black on a project block | "How might we…" |
| big number | large | bold | project | "40", "2M+" |
| heading | medium | bold | black | "What SPANDA is", "Process" |
| key line / insight | medium | bold | project | "Stillness is vigilant mapping." |
| pull quote | medium | regular | black | "“Juries are more stressful than exams.”" |
| body copy | small | regular | black | paragraphs |
| small heading inside a diagram or card | small | bold | black | "Shell", "Energy Orientation" |
| label / caption / source line | caption | regular | grey | "my role", "team", "The working prototype." |
| tag above a key line | caption | regular | project | "insight" (Spanda) |
| section name (beside each section) | medium | regular | grey | "overview", "problem framing" |

If something doesn't fit a role, it is probably one of these in disguise. Ask before inventing a new combination.

## Weight

- **Regular (400)** for almost everything.
- **Bold (700)** for headings, your name, and words picked out on purpose. Nothing in between.

## Line spacing

| where | spacing |
|---|---|
| paragraphs (case-study text, captions) | 1.42 |
| landing: "Hi, I'm / Atul Suresh", the intro | 1.32 |
| landing: the hidden lemon-juice paragraphs | 1.26 |
| large text | 1.08 |
| one-line things (top bar, side nav, labels) | 1.02 |

## Letter spacing

| where | spacing |
|---|---|
| the site's default (top bar, nav, lists, headings) | −0.07em (tight) |
| reading text (paragraphs, intro, captions) | −0.025em |
| large text | −0.045em |

## Colour of text

| name | light | dark | used for |
|---|---|---|---|
| fg | black | near-white | normal text |
| mute | grey #909090 | #7a7a7a | captions, side nav, secondary words |
| faint | light grey #d0d0d0 | #3a3a3a | "coming soon", disabled things |
| accent | the project's own colour | | section highlight in the side nav, picked-out words, colour blocks |

## The exceptions (on purpose)

- **The bulb's speech bubble:** Press Start 2P (pixel font), at about 0.55 × base, never under 10px. It is the bulb's voice, so it gets its own face.
- **"#OPENTOWORK"** on the figure and the ball: 7.6px bold caps, part of the drawing.
- **Review mode** (only you see it): fixed 13px UI.
- **The picture viewer's buttons** (+, −, ×): fixed sizes, so they stay tappable whatever the page size.
