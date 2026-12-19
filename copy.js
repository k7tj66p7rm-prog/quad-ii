/*
  Quad II · words
  ----------------
  Everything the intro says lives in this file. Edit the text between the quotes and save.
  Nothing else needs to change.

  philosophy  The cards after the logo, in order. Add, remove or reorder them freely.
              title  The large line. Use \n for a line break.
              body   The smaller line under it.
              visual The small animation above the words. One of:
                     "week"    goals sitting in a week, before the week fills up
                     "ledger"  a goal row whose circle fills to Full
                     "marks"   the Kept and Full circles side by side
                     "empty"   an empty circle drawing itself
                     "devices" iPhone for logging, iPad for planning
                     ""        no visual

  tutorialEnd The last screen of the add-a-goal walkthrough.

  Q2_MARK     How the logo finishes: "cut" (geometric ring with a cut tail)
              or "type" (hands over to the font's own Q).
*/
window.Q2_MARK = "cut";

window.Q2_COPY = {
 philosophy: [
  {
   visual: "week",
   title:  "Important before urgent.",
   body:   "Choose a few goals at the weekend, before the week fills up around them."
  },
  {
   visual: "ledger",
   title:  "A ledger, not a coach.",
   body:   "It records what happened. It never tells you what it means."
  },
  {
   visual: "marks",
   title:  "Kept is complete.\nFull is complete.",
   body:   "Kept means you honoured it. Full means you went all the way. Both count."
  },
  {
   visual: "empty",
   title:  "Empty is an answer.",
   body:   "No streaks, no warnings, no questions. Next week starts clean."
  },
  {
   visual: "devices",
   title:  "Plan when you sit down.\nLog when you’re moving.",
   body:   "The iPad is for the week ahead. The iPhone takes ten seconds each evening."
  }
 ],
 tutorialEnd: {
  title: "That’s your week.",
  body: "Each evening, tap a circle: Kept or Full. Leave it blank if that’s the answer."
 }
};
