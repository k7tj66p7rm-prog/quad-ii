# Quad II

A quiet weekly ledger for the goals that matter before the week fills up.
This is the web-app stage: it runs full screen from the iPad Home Screen, works offline and keeps everything on the device.

## Install on iPad
1. Open the site in Safari.
2. Share → **Add to Home Screen**.
3. Open it from the Home Screen icon (not from Safari): that copy is full screen and has its own storage.

## Edit the words
All intro text is in [`copy.js`](copy.js): the philosophy cards, the walkthrough's last screen, and which Q the logo ends on.
On GitHub: open the file → pencil icon → edit → **Commit changes**. The site updates in about a minute; the app picks it up on the next open after that.

## Files
| File | What it is |
|---|---|
| `index.html` | The app: Week, Plan, Past. iPad layout at 760 px and wider. |
| `intro.html` | Logo sequence, philosophy cards, add-a-goal walkthrough. Shown on first open, and from ··· → Replay intro. Add `?dev` to the URL for the Cut Q / Type Q switch. |
| `copy.js` | Every word of the intro. |
| `sw.js` | Offline copy. Raise `VERSION` when a change must reach the app on its next open. |
| `manifest.webmanifest`, `icons/` | Home Screen name and icon. |

## Data
- Stored on this device only (`localStorage`, key `q2`). No account, no server.
- ··· → **Copy backup** puts everything (goals, marks, notes, the event log) on the clipboard as JSON. ··· → **Restore from backup** reads it back.
- Removing the Home Screen icon deletes its data. Take a backup first.

## Not in this stage
Widgets, Apple Calendar, scheduled reminders and iPhone ↔ iPad sync. These come with the native app, or with a small sync service later.
