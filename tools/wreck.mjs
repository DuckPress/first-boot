// Run from the folder of the game: node tools/wreck.mjs 1, with another number for other dice. It takes 40 seconds, so run a few side by side.
// Random legal moves on the PC of a job, then everything put back by hand, then the robot. A job that cannot be finished after that is a soft lock.
const base = '../'; const R = await import(base + 'src/rules.js'); const { robot, sendHome } = await import(base + 'robot.js'); const { PARTS } = await import(base + 'src/parts.js'); const { TREE } = await import(base + 'src/tree.js');
const seed = Number(process.argv[2] || 1); const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; }; const rng = seeded(seed * 7919 + 1); const found = {}; let runs = 0; const t0 = performance.now(); const pick = (l) => l[Math.floor(rng() * l.length)];
while (performance.now() - t0 < 40000) {
  const type = R.JOB_TYPES[runs++ % R.JOB_TYPES.length]; const s = { ...R.newGame(rng), xp: R.LEVELS[Math.min(9, Math.max(R.JOBS[type].level - 1, Math.floor(rng() * 10)))], cash: 50000, inbox: [], later: [], tools: rng() < 0.5 ? Object.keys(TREE) : [] };
  const job = R.makeJob(s, type, rng); if (job.goals.desk || job.goals.keys) continue; s.inbox.push(job); R.accept(s, job.id); const { pc } = job; const log = []; const hung = Object.fromEntries(['cooler', 'gpu'].map((x) => [x, pc.parts[x]?.at]));
  try {
    for (let n = 0; n < 60; n++) {
      if (R.twoSided(pc) && rng() < 0.2) pc.turned = !pc.turned;
      const mode = pick(['remove', 'remove', 'remove', 'install', 'install', 'cable', 'clean', 'back', 'back']); let held = null;
      if (mode === 'install') held = pick([null, 'paste', 'panel', { coolant: 'red' }, ...s.items.filter((i) => !R.isElses(i, job))]);
      if (mode === 'cable') held = pick([null, null, { cable: pick(['main', 'cpu', 'gpu']) }, ...R.targets(pc, 'cable').filter((t) => t.kind === 'end').map((t) => ({ tube: t.slot }))]);
      if (mode === 'back') held = pick([null, ...R.wiresFor(pc).filter((w) => !R.wiredTo(pc, w)).map((wire) => ({ wire }))]);
      const list = R.targets(pc, mode, held); if (!list.length) continue; const t = pick(list); if (t.kind === 'slot' && t.slot === 'panel' && rng() < 0.8) continue; log.push(`${t.kind} ${t.slot} ${t.i}`); R.act(s, pc, t, held);
      if (rng() < 0.1) R.pressPower(pc); if (rng() < 0.03) R.endDay(s, rng); R.checklist(job); if (pc.on) { R.temperature(pc); R.noise(pc); } R.faultCount(pc); R.styleOf(pc, { theme: 'snow' }); JSON.parse(JSON.stringify(s)); if (!s.jobs.includes(job)) throw 'collected';
    }
    // By hand: everything out, and whatever is theirs back in its place.
    const go = (mode, want, held) => { for (const side of [0, 1]) { const t = R.targets(pc, mode, held).find(want); if (t) { R.act(s, pc, t, held); return true; } if (R.twoSided(pc)) pc.turned = !pc.turned; else break; } return false; };
    while (go('remove', (t) => t.kind === 'part' || t.kind === 'screw')); if (Object.keys(pc.parts).length) throw new Error(`will not come apart: ${Object.keys(pc.parts)}`);
    const mixed = Object.values(job.before).some((id) => PARTS[id].metal === 'aluminium') && Object.values(job.before).some((id) => PARTS[id].metal === 'copper');
    const list = Object.entries(job.before); let wait = R.SLOT_IDS.filter((x) => job.before[x]);
    for (let turn = 0; wait.length && turn < 4; turn++) wait = wait.filter((slot) => {
      if (pc.parts[slot]?.id === job.before[slot]) return false; // the board of a mini PC comes back with its case
      const item = s.items.find((i) => i.id === job.before[slot] && R.ownerOf(i) === job.id); if (!item) return true;
      if (slot === 'cooler' && !pc.paste) go('install', (t) => t.kind === 'paste', 'paste');
      const front = ['cooler', 'gpu'].includes(slot) && PARTS[item.id].rad && hung[slot] !== 'top';
      return !go('install', (t) => t.kind === 'slot' && t.slot === slot && (!front || t.i === 1), item) && !go('install', (t) => t.kind === 'slot' && t.slot === slot, item);
    });
    if (wait.length && !mixed) throw new Error(`will not go back: ${wait.map((x) => `${x} ${job.before[x]} ${R.whyNotFit(pc, job.before[x], x)}`)}`);
    if (mixed || pc.lost) continue; // the clash is what they came for, so the wrong radiator stays out. And a team that lost two drives has lost its files: that is a rule
    if (job.type === 'rescue') s.items = s.items.filter((i) => !(i.keep === job.id && i !== s.items.find((x) => x.keep === job.id)));
    s.time = R.OPEN; robot(s, job, { overnight() { pc.coolant.tested = true; } }); if (!sendHome(s, job)) throw new Error('not accepted');
  } catch (e) { if (e === 'collected') continue; const key = `${type}: ${(e.stack || String(e)).split('\n').slice(0, 3).join(' | ').slice(0, 420)}`; (found[key] ??= { n: 0, seed, log: log.slice(-6) }).n++; }
}
console.log(`seed ${seed}: ${runs} jobs`, Object.keys(found).length ? JSON.stringify(found, null, 1) : 'nothing'); process.exitCode = Object.keys(found).length ? 1 : 0;
