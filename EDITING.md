# Editing the site, in plain steps

## Every time you want to edit

1. Open **GitHub Desktop**. Check the top bar says **Current branch: editor-preview**.
2. Press **Fetch origin** (and **Pull origin** if it appears). That brings down anything new.
3. In the site folder, double-click **start-editor.bat** (Windows) or **start-editor.command** (Mac).
   A black window opens and Chrome opens the editor. Leave the black window open while you work.
4. First time only: press **connect folder** in the editor and pick the site folder (the one with index.html).

## While editing

- Work list: `work.html?edit` (it opens there). Add projects, set each name's colour, reorder, hide/show.
- A project: press **edit page** next to it.
- **Save** (or Ctrl/⌘ + S) writes your changes into the site folder on your laptop. Nothing goes online yet.
- To look at it like a visitor: **preview** (P), or the small blue **edit** link on any page takes you back.

## Putting it online

1. **Save** in the editor.
2. In GitHub Desktop you'll see your changed files on the left. Type a short summary (e.g. "Narayanpet page"), press **Commit to editor-preview**, then **Push origin**.
   Your work is now backed up on GitHub, but **not live yet**.
3. When you're happy and want it live: in GitHub Desktop, switch the branch to **main**, then
   **Branch → Merge into current branch… → editor-preview → Merge**, then **Push origin**.
   About a minute later it's on atuldgr8.github.io.
4. Switch back to **editor-preview** before you edit again.

## The whole loop, in one picture

`editor-preview` is your sketchbook. `main` is the published site. Merging is the only moment anything goes live.

1. Fetch + Pull (so you have everything)
2. Edit in the editor, press **Save**
3. Commit + Push (to editor-preview)
4. Happy? Merge into main + Push (now it's live)
5. Back to **editor-preview**, repeat

## Before you ask Claude for changes

Claude pushes to the same branch you work on. So first **Save, Commit and Push** your own work, then ask.
When Claude says it's pushed, press **Fetch**, then **Pull**. This stops the two of you overwriting each other
(the likeliest clash is `projects/index.json`).

## After you've gone live and want to edit again

- Switch back to **editor-preview**. It is never deleted by merging in GitHub Desktop, so it's always there.
- Keep editing on it as before. Don't edit while on **main**: anything pushed from main goes live immediately.
- Only if you ever merged on **github.com** (a pull request) instead of in GitHub Desktop: then also use
  **Branch → Update from main** once, so the two branches match. And on github.com, never press
  **Delete branch** after merging, since that removes editor-preview.

## Sections (the side nav on project pages)

- Every page starts as one section, **intro**. Everything belongs to the section above it, until the next one starts.
- Start a new section: select anything and tick **a new section starts here** (in its panel), or press
  **+ new section here** in the page panel (an invisible marker at what you've selected, or where you are).
- Pink dashed lines on the page show where each section starts. The section you're in is tinted pink.
- In the page panel: rename sections, and **↑ ↓** move a whole section with everything in it.
- The side nav only appears once a page has two or more sections.

## Pictures

- Pictures over about 500 KB are shrunk automatically when you add them (max 2400px, saved as .webp).
  GIFs and small pictures are left alone.

## Captions and video

- Select a picture, video or embed: its **Caption** part has the words and an **always show** switch.
  Off: the caption appears when someone points at it (phones always show it). Leave a little room under it.
- **+ video** in the bottom bar: paste a YouTube, Vimeo or Google Drive link, or leave it empty to pick a video file.
  Google Drive videos must be shared as "Anyone with the link".

## Text sizes and the project colour

- Click a text box: **size** has caption, small, medium and large. **Small is for body copy** (paragraphs), **medium bold for headings**, large for a big statement or a number (once or twice a page is plenty), **caption** for grey labels like "my role" and source lines. Captions under pictures get the caption size by themselves. TYPE.md has a table of which style to use for what.
- Every size on the site is listed in **TYPE.md**. Stick to those; if one feels wrong, change it there for everything rather than inventing a new one.
- **colour → project** uses the project's own colour from the work list (Work editor → its colour). Change it there and every "project" bit on the page follows. Boxes have it too.
- The side nav shows the section you're in, in the project's colour.

## Coming soon

- In the work-list editor, press **soon** on a project: its name shows in grey with "(coming soon)" and doesn't open.
  Press it again when the page is ready.

## Fun (behind the asterisk)

- In the work-list editor, press **fun** on a project to move it out of the work list.
- Once there's one, "work" in the top bar becomes **work*** and a footnote under the list opens them.
  Change the footnote's words in the **Fun** box below the list.

## If you don't see a change after pulling

Press **Ctrl + Shift + R** (Mac: **⌘ + Shift + R**) on the page once. That makes Chrome forget its old copy.
(start-editor now tells Chrome not to keep old copies, so this should rarely be needed.)

## Good to know

- Close the tab without saving? Your changes come back as a draft next time.
- Pictures you drop in are copied into `projects/media/<project>/`.
- Files: `projects/index.json` is the work list, `projects/<project>.json` is each page,
  `projects/components.json` holds your saved components.
- Press `?` in the editor for every shortcut. **B** opens the blocks.
- Delete the "Sample project" before the first time you go live.
- Motion (the swell on/off) is at the very bottom of the work-list editor. The blue **swell** button
  (next to **edit**) shows on the visitor pages on your laptop, not inside the editor.

## Reading modes (full · quick · tl;dr)

- Every case study has a switch on the intro, on the one-liner's row at the right: **full** (everything), **quick** (no body paragraphs) and **tl;dr** (also no captions, labels or pull quotes). Pictures, blocks and big statements show in all three. The same switch sits at the foot of the side nav, so you can change mode from any section. Hidden things close up, so there are no holes. A link can open a page straight in one: `project.html?p=spanda&mode=quick`.
- Until you say otherwise, rules decide what shows where. Everything above the first section always shows.
- To change it for one thing: select it in the editor, and under **Shows in** click full / quick / tl;dr on or off. "back to auto" hands it back to the rules.
- The switch's wording is in `project.html` (`MODE_NAMES`, and the "read it:" before it). DRAFT.

## Spacing

- Four gaps, nothing else: **tight 8** (a heading to its text, a caption under what it describes), **close 16** (within one part), **part 48** (before a new heading, or a table), **section 200** (between sections).
- Select something and use **space above** in the panel: it shows the current gap and the four steps. Clicking one moves that thing, whatever sits beside it, and everything below.
- The intro keeps its own layout; tables, divider lines and rows of blocks keep their own rhythm.

## Check (things that drift off the system)

- The **check** button in the editor's toolbar (or **C**) flags things that have drifted off the site's system with a dashed orange outline and a "!". It only warns, it never moves anything.
- It flags four things: anything overlapping something else (captions count), a gap that isn't one of the spacing steps, a colour picked with "any colour" instead of a palette name, and an edge that *almost* lines up with a column or with something next to it but misses by a few units (usually a slip).
- With nothing selected, the page panel lists everything flagged under "Off the system". Click a row to jump to it. With one thing selected, its warnings show at the top of the panel.
- Text sizes can't drift (they're locked to caption / small / medium / large), so they're not checked. Two text boxes side by side are allowed different tops, because that's how their baselines line up.

## Changing several things at once

- Shift-click (or drag a box around) several things **of the same kind**, say four text boxes or three pictures. Under "Change all … at once" in the panel, any setting you change (size, colour, weight, tilt, shadow, caption setting, animation switches…) goes to all of them. Their place, size, file and words stay their own.

## Copying, styling words, carousels

- **Alt-drag** anything to leave a copy behind (like Figma). To drag without snapping, hold **Ctrl** (Cmd on a Mac).
- While typing in a text box, a small black bar appears above it. Select some words, then: **B**, **I**, a colour (ink / grey / faint / project) or a size (S / M / L). Only those words change.
- **Buttons** have small / medium / large, regular / bold, and colours, like text.
- **Carousel**: + blocks → Pictures → Carousel (or a slideshow with "shows: several in a row"). Set how many show at once and the gap. Visitors slide along with arrows or a swipe, and can click any picture to enlarge it.
- **Click to enlarge** now opens the picture fitted inside the window, with × to close (or Esc, or a click beside the picture). Scroll, pinch or + / − to zoom; drag to look around.

## Breaking the grid a little

- Any block: **tilt (degrees)** turns it slightly (try -3 to 3), **drop shadow** gives it a soft shadow that follows its shape. A picture with its background removed (a .png or .webp with see-through background) gets a cut-out shadow.
- Pictures: **click to enlarge** lets visitors click that one picture to see it big. Only the ones you tick.
- Text: **background → project** puts the words on a block of the project's colour.
- Sections panel: **even out the space between sections** puts the same gap (the number above it) before every section.
- Turn off **snap** in the bottom bar when you want something deliberately off the grid.

## Review mode (leaving yourself notes on a page)

- Add `&review` to a project page's address, e.g. `project.html?p=spanda&review` (works on your computer and on the live site). Visitors never see any of this.
- **Click** anything to comment on it. **Shift-click** several things to leave one comment on all of them. **Click empty space** for "something's missing here".
- **Enter** saves, Shift+Enter makes a new line, Esc cancels. Click a red numbered pin to edit or delete that comment.
- The bar at the bottom: **list** shows all comments by section (click one to jump to it), **download** saves them as a Markdown file you can hand to a chat.
- Comments are kept in that browser only, until you delete them.

## The bulb's lines

- All of them live near the bottom of `index.html`, under "the bulb talks": `TOPICS` (the conversation, each line in a lights-off and a lights-on version), `FLIP` (what it says when the lights change), `STROBE` / `CLICKY` (switching like crazy, clicking everything), `HINTS` (what it says about whatever its light lands on while dragged) and `CALLS` (the attention sequence). They're plain text: edit, save, done.
- The bubble uses Press Start 2P. To compare, add `?font=geist` or `?font=bytesized` to the address.

## Kick-ups (the game)

- On the landing, in the dark: drag the bulb onto the figure and hold the light on it for about 3 seconds. The figure turns into pixel you (`assets/me-sheet.png`) with the #OPENTOWORK ring round your head; the ring drops and becomes the ball (it stays that size).
- Click (or tap) the ball to keep it up. Where you hit it decides where it goes: hit its left side and it flies right, hit underneath and it goes higher. Pixel-you runs under it and kicks it back. If he can't reach it, or slips (possible after 8 touches), the visitor wins; if the visitor drops it, he cheers.
- Every touch repaints the room in one of six bright colours (red, yellow, blue, orange, green, purple, at the top of `assets/kickups.js` as `PAL`); the words flip black or white to stay readable. The ball's letters jump about when it's kicked, and each of your touches boings a little higher.
- He's drawn from a strip of poses, `assets/me-sheet.png`: 14 frames side by side, each 40 × 56 pixels, feet on the bottom edge. In order: standing (front), blink, hands on hips, arms crossed, thumbs up, peace, shrug, running (4, facing right), kick, arms up, slip. He stands front-on to start and blinks now and then, puts his hands on his hips while it's your go, gives a thumbs up every 5 touches, jumps with his arms up and then holds a peace sign when you drop it, and shrugs when he misses. If the end screen sits untouched for a few seconds he crosses his arms. Tapping the ball on the end screen starts a new game. The end screen offers "hire me" (an email to you with the subject "congrats! you are hired"), "rematch" and "i’ll think about it" (closes the game); change the wording under `SAY` (`hired`, `leave`). He flips to face left on his own. To change a pose, edit that frame in the strip and keep the size and order.
- The figure on the landing is the standing frame filled in solid (`index.html`, the two `<path>`s inside `#thing`). If you redraw the standing frame, that shape needs regenerating too (ask Claude).
- His size on screen is set by `fit` near the top of `assets/kickups.js` (about a quarter of the screen's height on laptops).
- What it says sits on the right; change the lines under `SAY` at the top of `assets/kickups.js`. The game only loads when someone starts it. Esc, "stop" (phones) or "done" ends it.
