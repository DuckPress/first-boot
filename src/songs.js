// Calm songs, made up on the spot. No two are the same, but each one is a real song: a tune that comes back, a middle part, and an end.
// Nothing here makes a sound. `newSong` writes the notes, and sound.js plays them one bar at a time.

const MODES = {
  // Steps of the scale above the home note, and chords that sit well together, by the step they stand on. The last chord always leans back to the first.
  major: { scale: [0, 2, 4, 5, 7, 9, 11], turns: [[0, 5, 3, 4], [0, 3, 5, 4], [0, 2, 3, 4], [0, 4, 5, 3], [3, 0, 1, 4], [5, 3, 0, 4], [0, 5, 1, 4], [3, 4, 2, 5]] },
  minor: { scale: [0, 2, 3, 5, 7, 8, 10], turns: [[0, 5, 2, 6], [0, 3, 5, 6], [0, 2, 5, 6], [0, 5, 3, 4], [5, 6, 0, 2], [3, 0, 5, 6]] },
};
const FORMS = ['AABA', 'ABAB', 'ABAA', 'AABAA'];
// When the notes of a bar start, in beats, for bars of four and of three.
const RHYTHMS = { 4: [[0, 2], [0, 1.5, 2], [0, 1, 2, 3], [0, 3], [1, 2, 3], [0, 2, 2.5, 3]], 3: [[0, 2], [0, 1, 2], [0], [0, 1.5, 2], [1, 2]] };
// How the left hand walks through a chord: which note of it, and on which beat.
const HANDS = {
  4: [[[0, 0], [1, 0.5], [2, 1], [3, 1.5], [2, 2], [3, 2.5], [1, 3], [2, 3.5]], [[0, 0], [1, 1], [2, 1], [3, 1], [1, 3], [2, 3]], [[0, 0], [1, 1], [2, 2], [3, 3]], [[0, 0], [1, 0.08], [2, 0.16], [3, 0.24]]],
  3: [[[0, 0], [1, 1], [2, 1], [1, 2], [3, 2]], [[0, 0], [1, 0.5], [2, 1], [3, 1.5], [2, 2], [1, 2.5]], [[0, 0], [1, 0.08], [2, 0.16], [3, 0.24]]],
};
export const VOICES = ['piano', 'guitar', 'chime', 'flute'];

export function newSong(rng = Math.random) {
  const pick = (list) => list[Math.floor(rng() * list.length)];
  const mode = MODES[rng() < 0.6 ? 'major' : 'minor']; const home = 52 + Math.floor(rng() * 9);
  const beats = rng() < 0.7 ? 4 : 3; const beat = 60 / (beats === 4 ? 58 + rng() * 16 : 66 + rng() * 14);
  const at = (step) => home + 12 * Math.floor(step / 7) + mode.scale[((step % 7) + 7) % 7];
  const lead = pick(VOICES); const back = pick(['piano', 'guitar']); const hand = pick(HANDS[beats]);

  // Three notes and one for colour: the seventh where it is soft, otherwise the ninth, which never rubs against the tune.
  function chord(step) {
    const low = at(step); const colour = at(step + 6) - low === 10 ? at(step + 6) : at(step + 8);
    return [low - 12 - (low > 62 ? 12 : 0), at(step + 4), colour, at(step + 9)].map((n, i) => (i && n > 76 ? n - 12 : n));
  }
  // Four bars that ask and four that answer. The second bar of each half repeats the rhythm of the first, which is what makes a tune easy to remember.
  function part(turn, height) {
    const rhythm = [pick(RHYTHMS[beats]), pick(RHYTHMS[beats])]; let last = height; const lines = [];
    const settle = (step) => { for (const d of [0, -1, 1, -2, 2]) if ([0, 2, 4].includes((((last + d - step) % 7) + 7) % 7)) return last + d; return last; };
    for (let b = 0; b < 8; b++) {
      const step = turn[b % 4];
      if (b === 4 || b === 5) { lines.push(lines[b - 4]); last = lines[b].at(-1)[2]; continue; }
      const starts = b % 4 === 3 ? [0] : rhythm[b % 2]; // every half ends on one long note
      lines.push(starts.map((when, i) => {
        if (i) last += pick(last > height + 3 ? [-1, -1, -2] : last < height - 3 ? [1, 1, 2] : [-1, 1, -1, 1, 2, -2]);
        if (Number.isInteger(when)) last = settle(step);
        return [when, (starts[i + 1] ?? beats) - when, last];
      }));
    }
    return turn.concat(turn).map((step, b) => ({ step, tune: lines[b] }));
  }
  const turn = pick(mode.turns); const parts = { A: part(turn, 9), B: part(pick(mode.turns.filter((t) => t !== turn)), 11) };

  const hold = (when, len, note, loud, voice) => ({ at: when * beat, long: len * beat, note, loud, voice });
  const under = (step, loud) => { const c = chord(step); return hand.map(([n, when]) => hold(when, beats - when + 0.5, c[n], loud * (n ? 0.7 : 1), back)); };
  const bars = turn.map((step) => under(step, 0.8)); // the left hand alone, to begin with
  for (const letter of pick(FORMS)) for (const { step, tune } of parts[letter]) bars.push([...under(step, 1), ...tune.map(([when, len, s]) => hold(when, len + 0.5, at(s), when ? 0.85 : 1, lead))]);
  bars.push(chord(0).map((n, i) => hold(i * 0.15, beats * 2, n, 0.8, back)), [], []); // home, and let it ring until it is quiet
  return { bar: beats * beat, bars };
}
