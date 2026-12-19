# Quad II · Design language: Graphite and Bone

The current, agreed design system. These are the only values a screen may use. Old styles we replaced aren't listed here; see PROJECT-STATE.md for why things changed.

**The rule that matters most:** build every screen from these tokens, or copy from the main app (`index.html`), which already uses them correctly. Never write a screen from scratch with sizes picked by eye. That's exactly what wrecked the first one-page-week preview (see "The quality failure" in PROJECT-STATE.md).

---

## 1. Character

- It should feel like a well-made instrument: a watch face, or a paper diary under glass. Calm, slow, premium. Never busy, loud or "gamey".
- It started from the user's reference images: a warm charcoal device, a bone-coloured card, soft corners and one thin dial. The second reference added quiet greyscale and the iPad sidebar. From the Laws of UX poster we took the principles, not the colours.
- Dark is the default, because logging happens in the evening.
- There's no accent colour. Weight and brightness do that job.
- The only light in the interface comes from things you've done (the marks).
- The user's own words: "super dialed with good hierarchy, sizing and consistent with premium shapes and animations, good slow paced with glowing subtle and motion design". And: **"if the app is not visually appealing then I won't be able to use it."** Visual quality is a requirement, not a nice-to-have.

## 2. Colour

### Grounds (surfaces, darkest to lightest)
| Token | Hex | Use |
|---|---|---|
| `--g0` | `#0E0D0C` | Page background |
| `--g1` | `#161514` | Lowest surface |
| `--g2` | `#1E1D1B` | Cards, inputs, cells |
| `--g3` | `#2A2826` | Raised: buttons, capsules, chips, today |
| `--g4` | `#3A3734` | Event bars, hairline outlines |

- Cards use a soft vertical gradient, e.g. `linear-gradient(#201F1D, #1A1918)`.
- Raised or selected items use `linear-gradient(#2E2C29, #232120)`.
- Surfaces get one hairline of light on the top edge: `inset 0 1px 0 rgba(255,255,255,.05–.09)`.
- No borders. Surfaces separate by tone, not lines.
- The weekday Work tint is `#1C1B19`: barely there.

### Ink: three levels, nothing else
| Token | Hex | Use |
|---|---|---|
| `--i1` Primary | `#F2EEE6` | Goal names, the selected day, the active tab, titles |
| `--i2` Secondary | `#A39E96` | Rough times, headers, inactive tabs, button labels |
| `--i3` Tertiary | `#6E6A64` | Calendar events, dates, hints, collapsed summaries |

### Marks
| Token | Hex | Meaning |
|---|---|---|
| `--kept` | `#9C968D` | Kept (solid, softer shade) |
| `--full` | `#F4F0E8` | Full (solid, brightest). Also the "primary button" fill, with dark text `#141312` |
| Empty | ring `inset 0 0 0 1.5px #57534D` | Outline only |

- Contrast: Kept on the dark ground is about 6.9:1, above the 3:1 minimum for shapes.
- The remove/destructive tint is used only for "Remove section": text `#ffb4ab` on `#3a2422`.
- Glass: `--glass: rgba(44,42,39,.68)` plus `backdrop-filter: blur(22px) saturate(1.5)`.

## 3. Type

- **Font:** the system font only, `-apple-system, "SF Pro Text"`, with Inter as the web fallback. No custom font, so it scales with Dynamic Type and feels native (Jakob's law).
- **Four sizes, two weights (400 Regular, 500 Medium):**

| Size | Weight | Use |
|---|---|---|
| 17 | Regular | Goal names |
| 15 | Medium | Day labels, chips, strip labels; Regular for body text and inputs |
| 13 | Medium | Tabs, buttons, capsules, section headers |
| 13 | Regular | Times, events, secondary text |
| 12 | Regular | Small dates, eyebrows, "+2 more", hint lines |

- **iPad only** adds one display size for the week heading (e.g. "14–20 December"), Light (300), about 34pt on iPhone scale. It renders larger on the iPad grid.
- Inputs are 16px, so iOS doesn't zoom on focus.
- Times use tabular figures (`font-variant-numeric: tabular-nums`).
- The iPhone has no large title, because the strip already says where you are.
- Copy style: sentence case, plain words, no emoji, no exclamation marks.

## 4. Shape: concentric corners

Each corner is its container's corner minus the gap between them, so nested shapes curve together. Apple calls this concentricity in iOS 26, and it's what makes shapes look machined rather than drawn.

| Level | Radius | Examples |
|---|---|---|
| Panel | **34** | The round button's open panel |
| Card | **26** | Day card, section editor popover, tray |
| Row / cell | **16** | Inputs, grid cells, goal rows, ghost drag item |
| Capsule | **height ÷ 2** | Buttons (36 → 18, 44 → 22), chips, tab pill, picker buttons |
| Round | 50% | Marks, round button, × buttons |

- **Marks:** 30px circle inside a 44px tap target.
- **Spacing:** a 4-point grid (4, 8, 12, 16, 24).
- A minimum 44px tap target for anything tappable on touch.
- iPad grid row heights by section size: **S 64 / M 100 / L 146 px**. The sizes are relative, and no times are ever shown.

## 5. Light: glow comes only from marks

- Full: `box-shadow: 0 0 16px 1px rgba(244,240,232,.28)`.
- Kept: `0 0 14px 0 rgba(156,150,141,.22)`.
- A mark **blooms** when set (a pop from scale .55 → 1.07 → 1), then settles to a faint halo.
- Small mark dots: Full has a tiny `0 0 6px` glow.
- Nothing else glows. No glowing borders and no highlight outlines; the user called the tour's border-and-glow highlight "tacky".
- The "Log due" breathing on the round button is the one exception: a soft inner glow, and only while a log is due.

## 6. Glass: only three places

Glass is used **only** for:
1. The tab bar / week bar (the capsule)
2. The round button
3. The panel that grows out of the round button (and the ··· menu, which is the same family)

Everything else is matte, like paper under glass. The failed preview put glass on six things; don't.

*Web limit:* glass on the web is a blur, not Apple's real refracting Liquid Glass. The real thing comes with the native SwiftUI app (`.glassEffect`, `GlassEffectContainer`).

## 7. Motion: slow, settled, never decorative

Every movement means something. There are five named movements:

| Name | What it's for | Timing |
|---|---|---|
| **Settle** | The day changes, rows expand, things appear | `cubic-bezier(.22,1,.36,1)`, ~0.5–0.6s (SwiftUI spring response 0.52, damping 0.9) |
| **Morph** | The round button grows into the panel and back | `cubic-bezier(.32,1.18,.5,1)`, 0.66s (spring 0.66, damping 0.8) |
| **Glow in** | A mark blooms, then settles to a faint halo | ease-out 0.9s |
| **Breathe** | "Log due" only; stops once the day is settled | 4.8s cycle, ease-in-out |
| **Undo drain** | The ring around the round button empties, then it returns to the mic | 5s linear |

Other rules:
- `rise`: new content fades up 10px with Settle.
- Press-and-hold feedback is a **sink** (scale ~.965) with **no ring**, then it triggers. Web apps can't vibrate, so the sink stands in for haptics.
- No flicker on re-render: don't attach entry animations to elements that re-render on every change.
- With Reduce Motion on, everything becomes quick cross-fades and breathing stops (native app).
- Native haptics: Kept is a soft impact (0.6), Full is solid (0.8). Kept and Full feel different, and both are complete.

## 8. Signature components

- **Round button** (the "action circle"): it sits beside the bar. It shows a mic by default; after a mark, a tick, then an Undo ring that drains for 5s. Tapping it **morphs** it into a panel (radius 34) for voice/typed logging or New goal. New things come out of this button; never invent side drawers or slide-ins from nowhere.
- **Bar:** a glass capsule. On iPhone it's at the bottom; on iPad it floats at the top, centred, with the round button beside it. In the one-page week it holds ‹ This week ›.
- **Kept · Full picker:** tapping a circle opens two **equal** buttons across the row (Kept on `g3`, Full filled bone). The goal name fades and blurs behind them. It has an × to close and Clear when already marked. Never cycle Empty → Kept → Full, because that makes Kept look half-done.
- **One-level goals:** a single tap means "Done", drawn as Full.
- **Chips / goals key:** capsules on `g3` (15 Medium), with tiny count dots showing how many places a goal holds this week. "+ New goal" is an outlined capsule, filled bone when it's the only way in (the empty state).
- **Capsule buttons** `.cap`: 36 tall, radius 18, 13 Medium; `.hi` is bone-filled for the primary action.
- **Segmented choice** `.seg`: 36-tall capsules; the selected one is `i1` filled with dark text.
- **Events:** a quiet line, a 3px `g4` bar plus `i3` text, with no circle. They're never something to tick off. Times are shown only when the day is opened.
- **S²:** Saturday and Sunday share one weekend cell, labelled "S²".
- **Logo / mark:** an empty ring → press (shrink, spring back) → fill to Full → hollow like a doughnut → becomes the **Cut Q** (a geometric ring with a straight slash cut through it, Grok-"G"-style) → slides left as "uad II" comes out from behind it. The alternative is "Type Q" (the ring reshapes into the font's own Q); `copy.js` `Q2_MARK` chooses (currently `"cut"`). Glow on the logo stays small: only a thin edge while full, gone before the doughnut. The user found the big gradient halo "tacky", and it's still flagged to refine.
- **Guided tour spotlight:** dims the screen with a soft cut-out (box-shadow `0 0 0 200vmax rgba(9,8,8,.7)`) that keeps the target's shape and breathes very slightly. No border line and no glow. The card is solid.

## 9. States every screen must design

- **Empty:** designed, not blank. One quiet line and one highlighted way in (e.g. a bone "+ New goal").
- **Typical:** a real week of goals and events.
- **Busy:** overflow is handled on purpose ("+2 more"), never clipped.
- **Open, fixing, placing, editing:** placing shows a faint "+" in cells. Fixing dims the other days to ~.38 and shows × on goals. Settled days dim slightly.

## 10. The pre-ship design checklist

Run this at **full iPad size (1180×820, 2× screenshots)** in the empty, typical and busy states **before the user sees anything**. Interaction tests come second.

- [ ] Only font sizes 17 / 15 / 13 / 12 (+ the iPad display title); only weights 400 / 500 (300 for the display title)
- [ ] Only radii 34 / 26 / 16 / capsule / round, nested concentrically
- [ ] Only the three inks; there's no new colour
- [ ] Glass only on the bar, the round button, its panel and the menu
- [ ] Glow only from marks
- [ ] New things come from the round button (morph), not drawers
- [ ] Empty state designed; busy state overflows gracefully
- [ ] Alignment: headers line up (including the weekend), no gutters, nothing clipped
- [ ] No debug-looking text; labels in plain sentence case
- [ ] No AutoFill on goal names (`name="q2-goal-title"`, `autocomplete="off"`)
- [ ] Motion uses Settle or Morph only; no flicker on re-render

## 11. Laws of UX in play

- **Jakob's law:** system font and platform patterns.
- **Hick's law / fewer things:** four sizes, three inks, one main screen.
- **Fitts's law:** 44px targets; the round button is always in the same place.
- **Aesthetic-usability effect:** the reason visual quality is non-negotiable for this user.
- Deliberately refused: gamification (streaks, badges, the "Zeigarnik nag"), and any summary that turns the ledger into a scoreboard.
