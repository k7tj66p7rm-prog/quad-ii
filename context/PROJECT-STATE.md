# Quad II · Project state, decisions and history

A hand-over file for continuing in a new chat. It covers what Quad II is, where it stands now (19 Dec 2026), every decision we've made and why, what we tried and dropped, and what's next. Read this with **DESIGN-LANGUAGE.md**, the visual rules.

> **For a new Claude session:** the code is in the public GitHub repo `k7tj66p7rm-prog/quad-ii` (branch `main`), live at https://k7tj66p7rm-prog.github.io/quad-ii/. Read sections 6 (how we work) and 9 (next steps) before changing anything. Never put the user's real calendar events, names or addresses in the repo; it's public.

---

## 1. What Quad II is

A personal **weekly goal ledger** for iPad and iPhone. You choose a few important goals, place them around the events already in your week, and record what happened. The value comes from the person doing the planning and logging, so the app never does the thinking for them. It's named after Covey's Quadrant II (important, not urgent), but the quadrants are never shown in the app.

**Who it's for:** the user, first and only. Friends may get it later, so nothing personal is hard-coded.

### The five principles (from the original build brief, still binding)
1. **Ledger, not coach.** It records and displays. It never asks reflective questions, gives advice, praises or points out patterns.
2. **Important before urgent.** Goals are chosen before the week fills up.
3. **Goals and events are different.** Goals get marked. Calendar events only show the shape of the week and are never marked.
4. **Empty is a valid answer.** An unmarked goal stays blank, with no warning and no question.
5. **Fewer things.** Every screen, button and setting has to justify itself.

### Marks
| State | Meaning | Look |
|---|---|---|
| Empty | Not marked | Outline ring |
| Kept | The commitment was honoured (e.g. got to the gym) | Solid, softer shade |
| Full | Done to a full, satisfying standard | Solid, brightest, faint glow |

- Kept and Full are **both complete**. Nothing may suggest Kept is half done.
- A goal can have one level or two. A one-level goal's single state is **"Done"**, drawn as Full.

### Never include
Streaks, scores, badges, percentages, totals, progress bars, encouragement, "welcome back", week summaries, automatic scheduling, questions about why something was missed, red warnings on empty days, emoji, loud colour, decorative animation. Reminders only ever remind you to **record**, never to **do**.

### Smart, but silent about meaning
**Allowed:** anything that removes effort.
- Remembering a goal's usual section
- Copying last week when asked (Repeat)
- Limiting the voice parser to your own goal names
- Undo instead of "Are you sure?"
- Opening on today / this week

**Never:** anything that comments on how you're doing.

---

## 2. Where things stand right now

### Two live versions of the app (same site)
| Address | What it is | Storage key |
|---|---|---|
| https://k7tj66p7rm-prog.github.io/quad-ii/ | **Main app**: the one-page week (since December 2026). What the user has on their iPad Home Screen. | `localStorage['q2']` |
| https://k7tj66p7rm-prog.github.io/quad-ii/next/ | Former preview address; now forwards to the main app. | (old `q2next` data carried over once) |
| https://k7tj66p7rm-prog.github.io/quad-ii/original/ | **Original design, frozen**: a copy of the main app kept as the golden standard for look and feel. No service worker. Shares the main app's data. | `q2` |

- The preview is linked from the main app's ··· menu ("Try the one-page week (preview)").
- Its own ··· menu has "Bring in my goals from the main app", which copies goals, placements and day notes from `q2`, mapping old time anchors to the new sections.
- **Latest commit:** `6067a1a` "Rebuild one-page week preview from the main app". The preview was rebuilt by **copying the main app** and changing only the structure, after the first preview's visual quality failed (see §5).
- **Status:** tested headless at full iPad size (empty / typical / busy, plus every interaction): no errors. **Not yet tried by the user on the real iPad.** The user's verdict on the rebuild is still pending.

### December 2026: the one-page week is now the main app
- The user approved the rebuilt design on the iPad and asked for it to replace the old app. `index.html` at the root **is now the one-page week**, reading the real data in `localStorage['q2']` (settings in `q2.settings`). The old 3-page app is retired; a frozen copy stays at `/original/` for reference only.
- `/next/` now just forwards to the root, so old bookmarks still work. On first open, if `q2` held only sample goals and the preview (`q2next`) had real ones, the preview's week is carried over once (flag `q2.fromNext`).
- The day's calendar line (`days[date].ev`, e.g. "Shift 9:00–5:30") shows under the day name and is edited in the opened day. The placeholder sample calendar is gone.
- Inside the week grid the app uses the original design's scale (14px names, 12px line beneath, 22px circles in 36px targets, flat cells, 6px gaps, rows not stretched); everything else follows DESIGN-LANGUAGE.md. Service worker `q2-v7`.

### December 2026: preview rebuilt to the brief
- After a critical design pass (`context/FINDINGS-BANK.md`, about 95 findings), the user decided: **follow DESIGN-LANGUAGE.md everywhere**, even where the main app breaks it, and keep the main app's look as the golden standard (archived at `/original/`).
- `next/index.html` was rewritten from scratch on branch `claude/pensive-fermi-he6v4u`: brief type (17/15/13/12, 34 Light title), 30px marks in 44px targets, card and raised gradients, Settle and Morph motion, grid tracks that animate instead of being replaced, floating Kept/Full picker below the row, Sat/Sun/Both picker, fixed-day state that dims the rest of the week, goal and section drags with ghosts, a working undo ring, matte toasts at the top, measured panels with a scrim, grouped menu.
- Rows stretch to fill the screen and shrink to keep the tray visible; cells that overflow show "+N more", which opens the day. While a day is open, the other columns use 15px names.
- Tested headless at 1180×820, 820×1180, 1366×1024 and 1024×1366, empty, typical and busy, every interaction: no errors. **Not yet tried on the real iPad.** Known limit: in portrait, long one-word goal names hyphenate (Safari) because six columns leave about 56px for a name.

### The one-page week (preview), how it works
- **One screen, no tabs.** Plan and Past are gone. The top glass bar holds **‹ This week ›**. The label changes to "Last week", "Next week", "N weeks ago" or "In N weeks", and tapping it returns to this week. The round button (mic) sits beside the bar; ··· is at top right.
- **Grid:** days across (Mon–Fri plus one **S²** weekend column), **sections** down.
- **Sections:**
  - Everyone starts with **Morning, Day, Evening**.
  - **+ Section** at the bottom adds one (e.g. Bus, After work).
  - **Tap a section name** to open a small in-place editor: rename, **Small / Medium / Large**, Remove. Removed sections' goals move to Day.
  - **Hold a section name and drag** to reorder.
  - **No times shown**; size only conveys roughly how much of the day it is (S 64 / M 100 / L 146 px rows).
- **Work** isn't a section. It shows as a quiet line under the date ("Work 9–5"), and that day's cells get a very faint tint. Days without work show nothing (or "Settled" once the day is settled).
- **Calendar events** are woven into Morning / Day / Evening by start time (before 12 / 12–5 / after 5). They're drawn as quiet lines with no circles. Times appear only when a day is opened. Sections the user adds don't receive events.
- **Placing goals: the goals key** (the tray at the bottom).
  - Tap a goal chip, then tap cells (day × section) to place it; tap again to remove it.
  - The weekend cell asks **Sat / Sun / Both**.
  - Chips show count dots for how many places the goal holds this week.
  - **+ New goal** morphs the round button into the New goal panel. After adding, the new goal is auto-selected, ready to place.
  - **Repeat** (copy last week onto this one, with Undo) shows when relevant.
  - Done, or tap outside, to stop placing.
- **Tap a day** (cell or header) to open it. Its column widens (2.4fr) and shows event times, the day's note, and "Done for the day". Tap again to close.
- **Tap a circle** to mark it: the Kept · Full picker, with × and Clear.
- **Press and hold a day** to **fix** it. The cell sinks slightly (no ring), then triggers. The other days dim, goals in that day show ×, and you can **drag a goal** to another day or section. Done, tap outside or Escape exits.
- **Hold speed** setting in ···: Quick 0.35s / Default 0.52s / Slow 0.8s, like Apple's own touch-and-hold setting.
- **The ··· menu (preview):**
  - Hold speed
  - Show/hide sample calendar
  - Bring in my goals from the main app
  - Load sample weeks
  - Copy backup / Restore from backup
  - Back to the main app
  - Clear preview data

**Not in the preview yet:**
- The guided tour (turned off; it was written for the old layout)
- An iPhone layout
- Real calendar data (placeholder events only)

### The main app (older design, still the live one)
- **Pages:** Week, Plan, Past, with the iPad grid by rough time (Anytime, Before work, Morning, Midday, After work, Evening).
- **Plan page (from the round-1 feedback fixes):**
  - **This week | Next week** switch
  - **Repeat →** with an explanation line and an Undo toast
  - Slim last-week column
  - Tray: tap a goal, then the days; deselect by tapping again, Done, or outside
  - Edit goal button
- **Other pieces:**
  - New-goal panel with sections: name / How it's marked / When
  - Kept/Full picker with × and Clear
  - Typed or dictated logging in the round button panel (simple rules, e.g. "Gym full, legs. Mindfulness kept." → two marks plus a note; unclear words are shown back to you and nothing is guessed)
  - "Done for the day" settles a day
- **First open:** `intro.html` plays (logo → philosophy cards → Begin/Skip), then the app opens with a **guided tour on the real app**. Every later open shows a 1.5s boot logo.
- **··· menu:**
  - Load sample weeks
  - Copy backup / Restore from backup
  - Try the one-page week (preview)
  - Show me around (tour)
  - Replay intro
  - Clear all data

### Intro, tour and words
- **`copy.js`** holds every word of the intro and the tour, so the user can write them personally (they want to). It has:
  - `Q2_MARK = "cut"` (or `"type"`)
  - `Q2_COPY.philosophy`: 5 cards of `{visual, title, body}`. Visuals: week, ledger, marks, empty, devices.
  - `Q2_COPY.tour`: steps plan, add, name, levels, when, save, pick, days, done, end, each `{title, body}`. `{goal}` is replaced with the typed name.
- The user edits it on GitHub (pencil → Commit). The site updates in about a minute; the app shows it on the next open after that.
- **Guided tour (main app):**
  - Spotlight cut-out, no border or glow.
  - Only the prompted control and Skip respond; other taps are blocked and the card nudges.
  - The user **types the goal name themselves** (the keyboard opens via a synchronous focus).
  - It advances when the action has actually happened.
  - It starts with `?tour` (from the intro) or ··· → Show me around.
- The intro artifact (claude.ai) "Quad II intro" also exists with the Cut Q / Type Q toggle, but the repo's `intro.html` is the real one. Add `?dev` to the URL to see the Q switch.

---

## 3. Tech and hosting

- **Type of app:** a full-screen **web app (PWA)** on **GitHub Pages**, added to the iPad Home Screen from Safari (Share → Add to Home Screen; always open it from the icon).
- **Why not TestFlight / native yet:** it's free, there's no 7-day re-signing, it updates instantly, and the design is still moving. Native SwiftUI comes later.
- **Repo:** `k7tj66p7rm-prog/quad-ii`, **public** (GitHub Pages on a free account needs public). Branch `main`, Pages from `/ (root)`. `.nojekyll` is present.
- **Files:**
  - `index.html`: main app
  - `intro.html`
  - `copy.js`: words
  - `sw.js`: service worker, stale-while-revalidate. **Bump `VERSION` on every release**; it's currently `q2-v5`. Users see an update on the **second** open.
  - `manifest.webmanifest`, `icons/` (Cut Q on graphite)
  - `README.md`
  - `next/index.html`: the preview
  - `context/`: these hand-over files
- **Data:** stays on the device only (`localStorage`). No account, no server. Deleting the Home Screen icon deletes the data, so take backups (··· → Copy backup = JSON on the clipboard).
- **iPad layout** applies at ≥760px wide. **The iPad is the only target for now**; the iPhone layout exists in the main app but isn't the focus.
- **Testing:** Playwright headless Chromium at **1180×820, deviceScaleFactor 2**, served with `python3 -m http.server`. iOS opens the keyboard only if `focus()` happens synchronously inside the tap, never in a `setTimeout`.
- **Commits:** author "Claude <noreply@anthropic.com>". The message ends with the Co-Authored-By and Claude-Session lines.

### Data model (CloudKit-ready shape, used in both web versions)
- **Goal:** id, name, levels (1 or 2), createdAt, retiredAt (spokenName and defaultAnchor are planned for native)
- **Placement:** id, goalId, date, **section** (preview) / **anchor** (main app), mark ('' / kept / full / done), markedAt, markSource, note, movedFrom, movedAt, removedAt
- **Day:** date, settledAt ("Done for the day"), note
- **Sections (preview):** `[{id, name, size: s|m|l, base?}]`
- **Event log:** append-only, quietly recorded and never shown; included in the backup:
  - Every mark: from/to, seconds deciding, days late, times changed
  - Picker hesitation
  - Settling
  - Every placement or removal, with how far ahead
  - Goals added, renamed or retired
  - Voice text and edits
  - Opens and closes, time on screen, taps (finger or Pencil)
  - Preview only: holds, section add/rename/size/order, imports
- **Anchor → section mapping:** Before work → Morning, Morning → Morning, Midday → Day, Anytime → Day, After work → Evening, Evening → Evening.

---

## 4. Decisions, and why

| # | Decision | Why |
|---|---|---|
| 1 | **Graphite and Bone**, dark by default, no accent colour | From the user's references. Logging happens in the evening. A calm instrument, not an app that shouts. |
| 2 | **Kept · Full as two equal choices**, never a cycle | A range goal (low–high) keeps people re-engaging (Scott & Nowlis 2013). Cycling would make Kept look half done. |
| 3 | **No streaks or scores** | A broken streak turns one miss into "what the hell". A single missed day barely affects habit formation (Lally 2009). |
| 4 | **"Done for the day" settles a day** | It defines when "Log due" stops, and lets data tell "skipped" from "never looked". |
| 5 | **Reminders: once, then at most twice; none on goal-free or settled days** (native) | Response to repeated prompts fell from 93% to 47% in 8 weeks. Hourly nagging is the most coach-like idea in the brief. |
| 6 | **Plan any day, plus Repeat last week** | A missed weekend shouldn't empty the whole week; that's where lapses start. |
| 7 | **Goal separate from Placement** | "Gym" is one goal placed several times. It keeps history and voice matching stable, and is sync-ready. |
| 8 | **Goals are per day only** (no "3 times this week") | The user sets them at a sit-down and wants it to stay reflective. |
| 9 | **iPhone = quick logs on the go, iPad = the sit-down** | The user's own usage. The iPhone never does heavy planning. |
| 10 | **S² weekend cell** | Weekends sometimes have goals. One combined cell keeps the weekday focus. |
| 11 | **Web app on GitHub Pages instead of TestFlight** | Free, instant updates, no Mac build cycle while the design moves. Native comes later. |
| 12 | **iPad only for now; sync later** | The iPhone is convenience. Sync needs a backend (likely a small Supabase) or the native app with iCloud. |
| 13 | **Logo:** ring → press → fill → doughnut → **Cut Q** → "uad II" | The user's vision. Small glow only; the big halo was tacky. |
| 14 | **The user writes all intro/tour words** in `copy.js` | The user wants it to be their voice. |
| 15 | **Tour on the real app, locked to the prompt, real typing** | The phone mock "isn't the way the actual app looks". Coach-mark pattern; only the target and Skip respond. |
| 16 | **One page instead of Week / Plan / Past** | Two versions of the same week (Week vs Plan) was confusing. History is the back arrow. |
| 17 | **Custom sections, starting Morning / Day / Evening** | Universal for anyone. Add your own (Bus, After work). |
| 18 | **Section size S / M / L, no times shown** | Times clutter it. Relative size is enough. |
| 19 | **Work isn't a section**; it's a line under the date plus a faint tint | It isn't every day, so a Work row would be empty on days off. |
| 20 | **Events woven into sections** by start time | Keeps the week's real shape visible without a separate calendar row. |
| 21 | **Tap looks, hold edits** | Stray taps must never add or remove things. |
| 22 | **The goals key places; hold-a-day fixes** | Fast placing (tap Gym, tap Mon/Wed/Fri). Hold is only for correcting, so there aren't two ways to do the same thing. |
| 23 | **Hold = sink, no ring; Quick / Default / Slow** | The user didn't want a filling ring. It mirrors Apple's setting. |
| 24 | **Exit by Done or tapping outside** | The user wanted both. |
| 25 | **Sections arranged in place** (no editing card) | Fewer things. Tap the name to edit; hold the name to drag. |
| 26 | **Build at a separate preview address** (`/next/`) | It's real code (built once), but the live app and its data stay safe until approved. |
| 27 | **Rebuild the preview by copying the main app** | The from-scratch preview broke the design system. Copying keeps the approved look. |
| 28 | **Placeholder calendar events are generic** | The repo is public. A push containing real names and a work address was blocked, rightly. |

---

## 5. History: where we've come from

1. **Brief review and research:** the "Quad II review" artifact. The core was strong; four fixes were made (decisions 4–7), plus the Kept·Full picker, the interactive widget idea, and voice rules-first parsing. Sources on why people quit trackers (Epstein 2015/16, Attig & Franke 2020, UW Fitbit guilt), implementation intentions, fresh-start effect, calm technology.
2. **Design studio:** the "Quad II design studio" artifact. The user's round-1 Pencil notes:
   - Undo and Logged moved into the round button
   - A shorter tab bar
   - Week labels trimmed ("Wed 16", single letters, small dates)
   - S²
   - Collapsed other days
   - Separating the iPhone and iPad roles

   The design rules were tightened (three inks, four sizes, concentric corners, glow from marks only, glass in three places, five motions).
3. **Prototype and test plan:** artifacts. The user asked for:
   - A "This week" jump button
   - An **Anytime** time option
   - Events coming from the calendar automatically, not typed by hand
   - Track every possible data point quietly
   - Develop free for now (a free Apple ID in Xcode works, with a 7-day re-sign and no sync)
4. **Foreseeable problems and a friends' packet:** discussed, not built. Still relevant:
   - A "day ends at" ~4am setting
   - "Before work" on a day off falls back to Morning
   - An optional one-line definition per goal of what Full means
   - A way to clear the rest of the week when sick or travelling
   - Voice mishearings ("read/red")
   - Event-log size
   - The 64-notification iOS limit
   - Calendar permission must be optional
   - A fakeable clock for tests
   - Friends need on-device storage; time labels and week start should be settings

   The friends' packet: one calm "field guide" web page (what it is / install / first weekend / every evening / screens / small questions / privacy / feedback).
5. **Web app plus the intro:** chose GitHub Pages; built the logo, the philosophy cards and the boot loader. The logo was reworked to ring → press → fill → doughnut → Cut Q with a small glow.
6. **GitHub setup:** the repo `k7tj66p7rm-prog/quad-ii` was created public; the user enabled Pages. (The first 404 was the URL missing `/quad-ii/`.)
7. **Plan-page feedback fixes** (the user's annotated screenshots): This/Next switch, a clear Repeat, a slim last week, panel hierarchy, deselecting a goal, closing the picker.
8. **Real-app guided tour** replaced the phone-mock walkthrough.
9. **The one-page-week redesign** (discussed over several messages, then built at `/next/`).
10. **The quality failure:** the first `/next/` build looked poor. The user said: "the quality feels like it has taken a dive… find out why we left all the design principles".
    - **What broke:** 11 font sizes instead of 4; 14 corner radii instead of nested 34/26/16/capsule; glass on six things; a side drawer instead of the round-button morph; an undesigned empty state (18 identical dark boxes); a wide label gutter; a floating "+ Section"; a misaligned weekend header; a clipped button; a debug-looking banner; iPad offering "AutoFill Contact" in the goal name field.
    - **Why:** it was built from a blank file instead of the system; it was treated as a feature build (checks measured function, not looks); it was reviewed at half size with sample data instead of full size and empty; and the studio review step was skipped.
    - **Fix to the process (permanent):** build only from the tokens or copy the main app, then check at full iPad size in empty / typical / busy states against the design checklist **before** showing the user. Interaction tests come second.
11. **Rebuilt `/next/` from a copy of the main app** (current state, commit `6067a1a`).

### Dropped or replaced (don't bring back without asking)
- The Plan page and Past page (replaced by the one-page week; still in the main app until it's promoted)
- Time anchors like Before work / Midday / Anytime as fixed rows (replaced by custom sections)
- Section time windows
- A Work section or block
- The ring-filling hold indicator
- The side-drawer goals panel
- The phone-mock walkthrough
- The big gradient halo on the logo
- The original "line that comes in" Q stroke
- Hourly reminders
- Weekly "N times a week" goals
- Typing calendar labels by hand

---

## 6. How we work (rules for any session)

1. **Discuss before building** when the user says "don't make changes, discuss first". They often think aloud across several messages; treat them as one.
2. **Visual quality is the top requirement.** Use DESIGN-LANGUAGE.md. Copy from existing styled parts. Run the checklist at full iPad size (empty / typical / busy) before showing anything, and send the screenshots.
3. **Preview first.** Big changes go to `/next/` with separate data; the live app stays safe.
4. **Privacy:** the repo is public. Generic placeholder events only (Appointment, Dinner out, Party, Late event, Dinner with friends, Catch-up, Church, Family lunch, Work 9–5 Mon–Fri). Never commit real names, places or addresses.
5. **Bump `sw.js` VERSION** on each release; tell the user to close and reopen twice.
6. Be honest about what was tested headless versus on the real iPad.
7. The user reviews by sending iPad screenshots with Pencil annotations.

---

## 7. Native app plan (later)

- SwiftUI with SwiftData, CloudKit-ready (no unique constraints; every property optional or defaulted; every relationship optional). iOS / iPadOS 26 for Liquid Glass and the morphing round button.
- **Build order (stage gates; use each for real before the next):**
  1. Core
  2. Apple Calendar, reminder and interactive widget
  3. Voice: on-device speech, rules first, Apple's on-device model as fallback, limited to the user's goal names
  4. iPad plus iCloud sync
  5. Bus leave-by line from saved departures
- **Free path first:** Xcode with a free Apple ID: the app expires after 7 days, there's no iCloud sync, and the widget may not work. **US$99 Apple Developer Program** when sync, the widget or TestFlight are wanted. Release rings: personal → TestFlight internal → TestFlight external → App Store with manual, phased release.
- **Native-only data (opt-in):** reminder response, widget taps, calendar load, Focus mode; optionally Health (workouts, sleep), saved places. Screen Time isn't available.
- **Apple Intelligence** needs an M1+ iPad and an iPhone 15 Pro+. Rule-based parsing works anywhere.
- **Reminder defaults:** 8:30pm, then 9:30pm, quiet from 10pm, user-settable.
- **Moved or removed goals** are recorded in hidden data (movedFrom, removedAt). Earlier days can be marked any time, with no "late" sign.

---

## 8. Artifacts (claude.ai pages, private to the user)

| Page | Link |
|---|---|
| Quad II review (research, design language v1, wireframes, data model) | https://claude.ai/artifact/FwAkGcVwsAJvedTzam6GDj |
| Quad II design studio (refined rules, motions, Pencil annotation) | https://claude.ai/artifact/27fcpKuZUk2qgUAYCKmyvW |
| Quad II prototype (older; superseded by the GitHub app) | https://claude.ai/artifact/RQu3za2LoVi2sBejS9npvd |
| Quad II test plan | https://claude.ai/artifact/MF9ZKVFeaC9tzFe8swM4E2 |
| Quad II intro (logo with the Cut Q / Type Q toggle) | https://claude.ai/artifact/AGwmRUpL4YqVJ2qp6TtzQ6 |

---

## 9. Open items and next steps

**Waiting on the user**
- [ ] Try the rebuilt `/next/` on the iPad and send annotated screenshots: holding, dragging, sections, naming a new goal (keyboard), the overall look.
- [ ] Write the philosophy and tour words in `copy.js`.

**Next to build (in rough order)**
1. Fix anything from the user's review of `/next/`.
2. Check on the real iPad that AutoFill no longer appears on the goal name field.
3. Rewrite the guided tour for the one-page week (likely: New goal → type name → place on days → open a day → hold to fix).
4. **Promote** `/next/` to the main address, migrate `q2` data into sections, and retire Plan/Past.
5. An iPhone layout for the one-page week (quick logging: today open, mark, voice, Done for the day).
6. **Real calendar source:** options were (a) iCloud public calendar link through a tiny Cloudflare relay (automatic, but anyone with the link could read the calendar), (b) wait for native. Undecided.
7. iPhone ↔ iPad sync (small Supabase backend, or native iCloud).
8. Refine the logo glow in the intro.
9. The friends' field-guide page (when friends are invited).

**Open questions**
- Real calendar: relay now, or wait for native?
- Should holding an event let you drag it into a custom section (and remember that)? Suggested, not decided.
- When do friends get access: a web version before paying, or TestFlight after?
