# Type: every size and style on the site

One typeface (**Inter**), one base size, four steps. If something new needs text, pick one of these.
**Don't add a new size.** If none fits, change a step for everyone instead.

The numbers live in two places:
- the four steps: `assets/shared.css`, at the top (`--sz-l`, `--sz-m`, `--sz-s`, `--sz-cap`)
- the base size and how it grows: `assets/site.css` and `index.html`, at the top (`--size`)
- how many columns the case-study body takes: `assets/site.css` (`--n`)

## The base size

The frame (name, top bar, side nav, landing, work list) always fills the window, and its base size grows with it: 1.16% of the window width, never under 14px.
On phones and tablets (under 1200px wide) it is a fixed 16px.

| screen | frame base (medium) |
|---|---|
| phone, tablet | 16px |
| 1280 laptop | 14.8px |
| 1440 laptop | 16.7px |
| 2048 (Atul's laptop) | 23.8px |
| 2560 monitor | 29.7px |

## The case-study body and its columns

Case studies are drawn on a 1000-unit page. On laptops and up (1200px+) that page **always ends on column 12, under "resume"**,
and takes fewer columns as the window gets wider, so its text stays readable instead of ballooning:

| window | body sits on | body text (small) |
|---|---|---|
| 1200–1899 | columns 4–12 (9) | 12.8–19px |
| 1900–2199 | columns 5–12 (8) | 17–19.5px |
| 2200+ | columns 6–12 (7) | 17.8px at 2300, 19.8px at 2560 |

Columns 1–3 always belong to the side nav, so the body never starts before column 4.
Line length inside the body is about 65 characters at every width (the text column is 460 of 1000 units). To be fixed: aim for 45–60.

## The four steps

The px columns are for the frame. Inside a case study the same steps apply to the body's own size (table above).

| step | × base | at 1440 | at 2048 (frame) | phone | used for |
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
