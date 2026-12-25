// What there is to work towards: a name for yourself, things worth doing once, and one last big order.
// Pure data. `now` counts how far a shop has come and `of` is where it ends.
import { NOTES, REGULARS, SYMPTOMS } from './people.js';

export const RANKS = [
  { name: 'New in town', at: 0 }, { name: 'Known on the street', at: 12 }, { name: 'Trusted', at: 40 }, { name: 'Talk of the town', at: 85 }, { name: 'Best in the city', at: 140 },
];
export const REP = [0, -4, -2, 0, 1, 2]; // reputation for one to five stars
export const GOAL_REP = 3;

export const GOALS = {
  first: { name: 'First of many', text: 'Send back your first PC.', cash: 50, of: 1, now: (s) => s.tally.served },
  streak: { name: 'Five in a row', text: 'Five customers running give you five stars.', cash: 150, of: 5, now: (s) => s.tally.best },
  counter: { name: 'Face to face', text: 'Serve ten people at the counter.', cash: 200, of: 10, now: (s) => s.tally.counter },
  notes: { name: 'His handwriting', text: 'Find every note the old owner left.', cash: 150, of: Object.keys(NOTES).length, now: (s) => Object.keys(NOTES).filter((n) => s.notes.includes(n)).length },
  rush: { name: 'Against the clock', text: 'Finish five rush jobs in time.', cash: 200, of: 5, now: (s) => s.tally.rush },
  flip: { name: 'Second life', text: 'Repair and sell three used PCs.', cash: 200, of: 3, now: (s) => s.tally.flips },
  friends: { name: 'The usual crowd', text: 'Leave four regulars delighted on their latest visit.', cash: 300, of: 4, now: (s) => Object.keys(REGULARS).filter((n) => s.regulars[n]?.last === 5).length },
  show: { name: 'Show-off', text: 'Send back a PC with a style score of 90.', cash: 250, of: 90, now: (s) => s.tally.style },
  faults: { name: 'Seen it all', text: 'Fill the fault pages of your notebook.', cash: 300, of: Object.keys(SYMPTOMS).length, now: (s) => Object.keys(SYMPTOMS).filter((f) => s.notes.includes(`fault:${f}`)).length },
  loop: { name: 'Plumber', text: 'Finish a water loop job.', cash: 300, of: 1, now: (s) => s.tally.loops },
  proper: { name: 'A proper shop', text: 'Own the second bench and the display window.', cash: 300, of: 2, now: (s) => ['bench2', 'window'].filter((id) => s.fit.owned.includes(id)).length },
  fifty: { name: 'Fifty PCs', text: 'Send back fifty PCs.', cash: 500, of: 50, now: (s) => s.tally.served },
};

// The last order, in three parts. R. is the old owner, who left the shop and the notes.
export const FINALE_LEVEL = 8;
export const FINALE = [
  { type: 'build', wants: 'noise', bonus: 400, xp: 250, days: 6, subject: 'R.: a quiet one', text: 'So it is true. They say the best shop in the city is mine. Was mine. I need three PCs, for a room where children will learn to do what you do. The first must be quiet, so they can hear the teacher.',
    thanks: 'Listen to that. Exactly. Nothing at all. I will be back tomorrow for the second one.' },
  { type: 'build', wants: 'style', bonus: 700, xp: 300, days: 6, subject: 'R.: one to stare at', text: 'The second goes by the door. It has to make a ten-year-old let go of a parent\'s hand and walk in. I never could do pretty. You can.',
    thanks: 'Well, look at that. I would have walked in. Tomorrow I will bring you the last one. It is not a new one.' },
  { type: 'double', wants: '', bonus: 0, xp: 500, days: 8, subject: 'R.: my first one', text: 'This is the first PC I ever built. It has not started for years, and I could never bring myself to find out why. Everything that can be wrong with it probably is. Make it start. Just once is fine.',
    thanks: '' },
];
export const ENDING = [
  'He presses the button himself. The lights run down the board, one, two, three, four, and the screen comes on. He does not say anything for a while.',
  'You heard it, didn\'t you? What was wrong. Nobody ever tells you. That\'s the job.',
  'Keep it. Put it where people can see it. The shop was always going to be yours, I was only looking after it.',
];
