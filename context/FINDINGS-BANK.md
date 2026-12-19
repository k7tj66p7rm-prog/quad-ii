# Quad II preview (`/next/`): design findings bank

**Date:** 19 Dec 2026
**Scope:** every state of the one-page week preview, compared side by side with the main app. Nothing has been changed yet.

**How the review was done**
- I captured 64 states at iPad size (1180×820, 2×). There were 41 preview states and 23 main-app states, plus portrait, iPad Pro 13" and phone views.
- I recorded the computed style of every visible element and ran an automatic token audit against DESIGN-LANGUAGE.md.
- Three reviewers worked in parallel: (1) the week grid, (2) everything that opens (panels, picker, menu, toasts, bar), and (3) editing modes plus motion and code.
- I checked their critical claims against the screenshots myself. I removed duplicates and merged everything below.

**Caveats**
- All of this is headless Chromium. Nothing has been checked on the real iPad yet.
- A few full-page captures looked dimmed. That's a capture artifact (the screenshot's resize re-runs the page fade-in), not a real bug, and it's excluded.

---

## 1. Why the preview feels like a different app

The preview reuses main's styles exactly for everything that already existed: colours, glass, marks, `.cap`, `.seg`, chips and the tray. The look can be recovered. The gap comes from five causes:

1. **New states were drawn by eye.** These were never designed against the tokens: placing "+", weekend picker, fixing, drag ghost, section editor, "+ Section", the opened day, the "Preview" badge.
2. **Nothing animates.** `render()` rebuilds the whole page on every tap, so opening a day, fixing, placing and resizing a section all *snap*. Main's calm comes partly from Settle motion, and the preview's signature interactions have none.
3. **The grid lost main's two-line rhythm.** Main shows each goal as "name over a grey time", which anchors the row. The preview's single-line goals float, are centred on their circle, and sit 35px above any event under them. Labels, goals and events start at three different heights.
4. **Proportions changed and nothing was resized to match.**
   - The week-bar pill is stretched to 208px.
   - The panel was cut to 300px but not redesigned.
   - The menu grew to 300px.
   - Six equal columns are too narrow for the Kept · Full picker.
5. **Structure still carries old copy.**
   - "This week" appears three times.
   - There's a "Preview" debug pill.
   - The tray says "this week" on every week.
   - Half the file is dead code (old Plan/Past pages, phone views, the tour). Most of the stray sizes come from there.

---

## 2. Critical: broken, fix first

| ID | Where | What's wrong | Cause |
|---|---|---|---|
| C1 | Round button, after any mark | **Undo ring broken** (also in main). The 5s drain ring shows as a small circle stuck to the button's top-left corner, overlapping the arrow. | `#act .ic svg{20px}` overrides `#act .ring` by specificity |
| C2 | Kept · Full picker on a marked goal | **Picker squeezes.** With × and Clear present, Kept and Full shrink to about 13px each and read "KepFull". In the preview this happens in *every* cell (columns are about 153px). Unmarked, each button is only 45px wide. | The picker lives inside the narrow goal row |
| C3 | Small (S) sections, busy weeks | **Goals vanish.** An S row shows only "+2 more" with no goal and no mark to tap. | Overflow maths in `secCell` (`slice(0, cap-1)` gives 0 items) |
| C4 | Any cell with events | **Events hidden when there's room.** Overflow counts each event as a 46px goal, so Wednesday evening shows "+2 more" above 40px of empty space. | Same function |
| C5 | Opening or closing a day, fixing, placing, S/M/L | **Everything snaps with no motion.** Columns jump to 2.4fr in one frame. Busy rows jump from 64 to 250px. | The whole page is rebuilt each tap, so transitions can't run |
| C6 | Log panel with a typed log | **The panel can clip its own Log button.** It's fixed at 300px tall, so 4 or 5 preview lines push Log out of view. | `body.pad #act.open{height:300px}` |

---

## 3. The week grid

### High
- **G1: Lines don't align across a row.**
  - Row label, goal name and event-only cells start at three heights. On the Day row: label at 372, "Appointment" at 363, "Call home" at 384 (2× pixels).
  - Day headers sit 2px left of the cell content.
  - Fix: one top inset and one left inset for every cell.
- **G2: Goal rows lost main's rhythm.** Goals are single-line and vertically centred. Events sit about 35px below the goal. The weekend's "Read / Sat" sits 8px higher than its neighbours.
  - Fix: align names and marks to the first line and put a fixed small gap before events.
  - Bring the subtitle line back (or a deliberate equivalent) so the rows read like main's.
- **G3: Events are off-system.** They're 12px where the rule says 13. Times and the "Sa/Su" tags use `#57534D`, which is a fourth ink. The weekend mixes "Sat" (on its own line, i2) with "Sa/Su" (inline, the off ink).
- **G4: "Settled" is hidden on any day with work.** The header shows either "Work 9–5" or "Settled", never both. Main always shows Settled.
- **G5: Settled days aren't dimmed** (also in main). Last week looks identical to this week.
- **G6: "Preview" pill.** It has a 10px radius (off-token) and looks like a debug badge.
- **G7: "This week" three times.** It's in the bar, in the eyebrow above the date, and in the tray line. On other weeks the tray still says "this week".
- **G8: "+N more" looks like placeholder text.** It's 12px i3 sitting where an event would. It doesn't look tappable and can appear on its own (C3).
- **G9: Text runs under the mark** (also in main). In portrait, "Mindfulne" is clipped under its circle and "Call home" wraps while its neighbours don't.

### Medium
- **G10: Row label column.**
  - It's 96px wide with about 45px of dead space.
  - Labels are 13 Regular i3, the same as events, even though they're interactive. The rule is 13 Medium.
  - They have no affordance for "tap to edit, hold to drag".
- **G11: "S²" is drawn with `<sup>`**, giving an 8.7px "2" that sits higher than main's "²" glyph. A screen reader says "S 2".
- **G12: Today (the weekend) has a bare header.** Main put a quiet "Done for the day" under today. In the preview you can only settle a day by opening it.
- **G13: Work line repeats five times**, and the Work tint is meaningless when every weekday has work. The tint (#1C1B19) is also *lighter* than a normal cell (#191816), so work days look raised.
- **G14: Dead space.** About 140px is empty below the tray in landscape, about 45% of the screen in portrait, and about 30% on the 13" iPad. Rows are fixed pixel heights.
- **G15: Busy state.** Long names wrap to 3 lines, and the circle centres against all 3. Names should clamp to 2 lines.
- **G16: Grid cells use flat colour, not the card gradient** (also in main). Decide one way.

---

## 4. The opened day

- **D1 (High): It doesn't look opened.** It's only wider: same tone, and the header stays i2. It should get the raised gradient and an i1 header, as the fixed day and today do.
- **D2 (High): Note and "Done for the day" float below the grid**, in the same row as "+ Section", detached from their day.
- **D3 (High): Goal name and circle end up about 270px apart** in the wide column. The row no longer reads as one thing.
- **D4 (High): Opening the weekend pushes the tray off-screen** (the page becomes 914px tall). The order reads Sat label → note → Done → Sun label → note, with labels floating in 12px i3.
- **D5 (High): Opening the weekend *removes* the Sat/Sun tags from events.** Opening should add detail, not take it away.
- **D6 (Medium): Neighbouring columns truncate** ("Dinner with frie…"), and the Work time changes format between "9–5" and "9–5pm".
- **D7 (Medium): No settled state inside the opened day.** A settled day shows only the note box, with no "Settled" line.
- **D8 (Medium): The footer replays its rise animation** on every mark made inside the open day, so it flickers.

---

## 5. Things that open: panels, picker, menu, toasts, bar

### Round button and panels
- **O1 (High): The New goal panel is main's panel cropped**, not a panel designed for what's left in it. There's a 47px dead band, and the marking choice uses 45% of the width. It should size to its content.
- **O2 (Medium): Empty log panel** has about 110px of blank glass.
- **O3 (Medium): The busy grid shows through the panel** (marks, "Late event"). Consider a faint dim behind an open panel.
- **O4 (Medium): Focused inputs get a 2px highlight outline** (also in main). It's the "no highlight outlines" rule, and it pokes 4px out of the text column.
- **O5 (Medium): Panel type and spacing are off-system** (also in main):
  - Buttons are 14px.
  - The two panels use different heading styles (17/500 against 13/500).
  - The "How it's marked" label is 12/500 with letter-spacing.
  - There's a divider line, and the rule is "no lines".
  - Bottom padding is 14 against 18 on the other sides, so it isn't concentric.
- **O6 (Low): Empty states disagree.** "Add goal" is live with an empty name, while "Log" is greyed out at 35%. There are mixed straight and curly apostrophes.

### Kept · Full picker (also see C2)
- **P1 (High): The Full and Done buttons glow before anything is done** (also in main). Glow is only for marks.
- **P2 (Medium): The current choice is shown with an outline ring** (also in main). This is the "tacky" highlight pattern you rejected.
- **P3 (Medium): Shapes are off-system** (also in main). Buttons are 38 tall with radius 16, which isn't a capsule. The × is 36px at weight 300.
- **P4 (Medium): A marked one-level goal shows Clear as the bright primary button.**
- **P5 (Low): The faded goal name leaves a grey smudge under the ×.** The picker opens with a squashing scaleX and auto-closes after 3.5s with no exit motion.

### ··· menu
- **M1 (High): The Hold speed control looks broken.** Quick, Default and Slow are left-aligned with radius 16, not centred capsules.
- **M2 (Medium): Eight items in one stack** with no grouping. The rarely used setting is first, and the destructive Clear sits right under "Back to the main app" with the same styling.
- **M3 (Medium): The menu is 300px wide** (main is 250) only to fit one long label. Its radius is 24, which is off-token (also in main).
- **M4 (Medium): Wording.**
  - "Copy backup (JSON)" is followed by a toast that says "Export copied".
  - "Hide sample calendar" flips its text instead of reading as an on/off setting.
  - The Clear confirmation shows no visual change.
- **M5 (Low): The menu rises in but disappears instantly.**

### Toasts
- **T1 (High): A stale Undo toast.** "Added 9 goals… Undo" stays up after you change week, and its Undo still acts on the other week.
- **T2 (Medium): Toasts are glass**, which makes a fourth glass surface (also in main). They're 14px with radius 20, and the Undo inside doesn't nest with the toast's corners.
- **T3 (Medium): There are two Undo systems.** Marks use the ring on the round button; Repeat uses a bone toast button, which becomes the brightest thing on screen. Pick one.
- **T4 (Medium): The "Stretch added. Tap the places it belongs." toast** repeats the tray line word for word.
- **T5 (Low): Toast copy is techy** ("placements", "Cleared", "Copy was blocked").

### Week bar
- **B1 (High): The label pill is stretched into a 208px lozenge.** Main's pill hugs its text, so the bar no longer feels like main's Week · Plan · Past capsule.
- **B2 (High): The pill always looks pressed.** On This week it isn't tappable but looks lit; on other weeks it's the way home but looks the same.
- **B3 (Medium): ‹ › arrows are 38px** (below 44) and faint.
- **B4 (Low): The bar sits 12px from the round button** against main's separation. It's probably right to keep them paired, but set the gap deliberately.

---

## 6. Editing modes

### Placing (goal chip selected)
- **E1 (High): The placing "+" is muddy and off-token** (20px, weight 300, 55% opacity). It looks the same in cells that already hold the goal, and it collides with "+2 more".
- **E2 (High): Circles stay live while placing.** Tapping a circle opens the picker; tapping the row text places or removes the goal. The same cell has two meanings.
- **E3 (High): The Sat/Sun/Both picker is bolted on.**
  - It runs edge to edge, ignoring the cell padding.
  - Buttons are 40px tall with radius 16.
  - The "+" shows through "Both".
  - There's no ×.
  - It covers the cell's content with no blur.
  - Any re-render silently removes it.
- **E4 (Medium): Repeat.**
  - The button is 32px tall, and its arrow suggests navigating.
  - Main's explanation line ("Nothing is removed") is gone, so you commit blind.
  - It shows almost every week, so it's permanent noise.
- **E5 (Medium): Edit goal row** appears far from its button. It has two bone primaries ("Kept and Full" selected plus "Done").

### Goals tray
- **K1 (High): Chips are 13px and 28px tall.** The rule is 15 Medium, a capsule, and a 44px target (also in main).
- **K2 (Medium): Count dots turn black on the selected chip.** An empty `.cnt` leaves uneven padding, and long names don't truncate.
- **K3 (Medium): The empty-state "+ New goal" is the smallest control on screen** (a 28px chip). Main's empty state used 44px buttons.
- **K4 (Medium): The tray is darker than the cells** and reads as a hole. Its buttons aren't concentric with its 26 corner. The "Goals · tap one…" line is always on and reads like a debug label.

### Fixing (hold a day)
- **F1 (High): The dim is incomplete.**
  - Day headers never dim (the selector matches nothing).
  - Row labels and "+ Section" stay bright.
  - The fixed day's header isn't emphasised.
- **F2 (High): The × replaces the circle**, so you can't see whether a goal was Full while fixing. The × is 30px at weight 300 and looks like a fourth kind of mark.
- **F3 (High): The drag ghost is a chip, not the goal row.**
  - The drop target is invisible inside the dimmed columns.
  - The original row stays at 30% with its × still showing.
  - Nothing settles into place on drop.
  - After moving, the goal lands in a dimmed column and you lose sight of it.
- **F4 (Medium): Tapping a dimmed day inside the grid does nothing.** It should count as "tap outside" and exit.
- **F5 (Medium): Only the touched cell sinks**, but the hold fixes the whole day. The sink starts immediately, so every ordinary tap twitches.
- **F6 (Medium): The tray height jumps** from about 100 to 64px when entering fixing.

### Sections
- **S1 (High): The section editor popover.**
  - It's g2 on top of g2 cells.
  - On low rows it overlaps the tray text.
  - Its input is 15px, so **iOS will zoom** when it's focused.
  - It has a highlight outline.
  - Native blue text selection shows.
  - "Remove section" sits alone with dead space beside it.
- **S2 (High): "+ Section"** creates a *Small* row (which triggers C3). The new label is hidden under its own popover, and the row appears with no motion.
- **S3 (High): Dragging a section** turns the label into a full-height grey slab that looks like an extra cell. It doesn't follow the finger, and it pokes out of the page margin. Rows teleport because the page rebuilds mid-drag.
- **S4 (Medium): "+ Section" looks like bare debug text** at 30px tall. It's the only add action that isn't a capsule.

---

## 7. Motion and code

- **X1 (High): The whole page fades up on every week change**, sample load and import (partly shared with main). Repeated ‹ › presses flicker. Only the grid body should change.
- **X2 (High): The `.fresh` slide-in uses the Morph curve**, which is reserved for the round button. For 1.6s after Repeat, any tap replays it on every new row.
- **X3 (High): Entry animations replay on re-render** for the section popover, the day footer, Edit goal and the weekend picker.
- **X4 (Medium): Reduce Motion kills all motion** instead of turning it into quick cross-fades (also in main).
- **X5 (Medium): Drag listeners aren't cleaned up on `pointercancel`.** On iOS a system gesture can leave a row stuck at 30%.
- **X6 (Medium): Day cells, headers and section labels are plain divs.**
  - VoiceOver and keyboard users can't open a day, place a goal or fix a day.
  - Fix is hold-only, with no button alternative.
- **X7 (Medium): Inputs at 15px zoom on iOS.** That's the day note and the section name.
- **X8 (Medium): Dead code.**
  - Unused: the old Plan/Past pages, the phone views, the whole guided tour, the Firestore paths, the sample "Shift" text.
  - It carries most of the off-token values (radii 10/12/20/22/24, 14px and 19px text).
  - The tour's input listeners still run on every tap.
  - Removing it first makes every later fix safer.

---

## 8. Decisions needed from you

> **Answered:** follow the brief in every case. The rebuilt preview (December 2026) implements the findings in sections 2 to 7 on that basis. The original design is kept at `/original/` for reference.

These are "shared with main": the main app you love *also* breaks the written rules here. Fixing them only in the preview would make the two apps look different, so each one needs a call.

1. **Grid type scale.** Goal names in the grid are 14px (rule 17) and day headers are 14px (rule 15). Keep main's compact 14px grid as a sanctioned exception, or move to 15/17?
2. **Grid circles.** They're 22px in a 36px target (rule 30 in 44). Keep main's smaller circles in the grid?
3. **Grid cells.** Flat `#191816` (main) or the card gradient (rule)?
4. **Settled days.** Dim them in the grid (rule) or not (main)?
5. **Picker glow and current outline.** These are in main but against the rules. Fix in both?
6. **Toast.** Glass in main, against the rules. Make it matte in both?
7. **Undo.** One channel (the round-button ring) or two (ring plus toast)?
8. **Goal subtitle in the grid.** Main shows "Before work" under each goal. The preview dropped it, which is right because it's redundant, but the rhythm went with it. Bring back a quieter second line (e.g. a note, or Sat/Sun), or make single-line rows work?
9. **Work line.** Show it on every weekday, or only when it differs from the usual?
10. **"Done for the day" under today's header** (main) or only inside the opened day (preview)?

Everything not in this list is a straight fix with no taste call.

---

## 9. Keep: what the preview does better than main

- One glass bar, ‹ This week ›, instead of tabs plus a second week control. Tap the label to go home.
- No Calendar row. Events are woven into sections as quiet lines, Work moved under the date, and the grid has 3 rows instead of 6.
- No redundant "Evening" under goals already in the Evening row.
- Row labels line up with the page title's left edge (main's hang 8px out).
- The empty state shows the real week with its events plus one bone way in.
- S/M/L sections and custom sections give the grid real proportion.
- The goals key sits under the week, so you place goals against the week's real shape, with quiet count dots.
- New goal → auto-selected and ready to place. Dropping "When" from New goal is the right call.
- The tray line names the mode in bold: "Placing **Gym**…", "Fixing **Tue 15**…".
- Tap looks and hold edits: a sink with no ring, and Quick / Default / Slow hold speed.
- The fixed column's raised gradient is the right "selected" look. Extend it to the opened day.
- The section editor works in place with the real `.seg` and the correct Remove tint.
- Sat / Sun / Both is asked as a question, not a mode.
- Times are shown only when a day is opened.
- New goal still morphs out of the round button, with no drawers.

---

## 10. Count

About 95 distinct findings after merging duplicates:
- 6 critical
- about 35 high
- about 40 medium
- the rest low
- 10 decisions for you

Screenshots were captured in the review session (headless, 1180×820 at 2×) and are not stored in the repo. Re-capture them before and after each fix.
