// Days that are not like the others. Plain data; rules.js decides when they come and what they change.
// `types` are the jobs people mostly bring that day, `from` is the first day it can happen, and `level` the shop it needs.
export const DAYS = {
  heat: { name: 'Heatwave', from: 4, level: 3, types: ['hot', 'dust'], extra: 0.2, say: 'It is the hottest day of the year. PCs all over town are cooking.',
    title: 'Phew! City melts', text: 'Shops have sold out of ice, fans and patience. Computers are switching themselves off in protest, and people will pay a little more to have theirs cooled down.' },
  storm: { name: 'After the storm', from: 4, level: 2, types: ['diagnose', 'replace', 'double'], extra: 0, say: 'There was a storm last night. A lot of PCs did not survive it.',
    title: 'Lightning strikes twice, then again', text: 'Last night\'s storm has left half the street without a working computer. The other half had theirs unplugged, and will not stop saying so.' },
  cut: { name: 'Power cut', from: 5, level: 2, types: [], extra: 0, say: 'The power company is digging up the road. The electricity will go off for a while later today.',
    title: 'Street to go dark while road is dug up', text: 'The power will be off for an hour or two around the middle of the day. Anything with a plug will have to wait. Anything with a screwdriver will not.' },
  sale: { name: 'Sale at Parts & Parcel', from: 4, level: 2, types: [], extra: 0, off: 0.15, say: 'Parts & Parcel has 15% off everything, today only.',
    title: 'Parts & Parcel slashes prices', text: 'Fifteen per cent off everything until closing time. “We ordered too much,” says owner. “Please. There is no room to sit down.”' },
  market: { name: 'Market day', from: 6, level: 3, types: [], extra: 0, visitors: 3, tips: 2, say: 'It is market day. The street is full, and everybody is in a good mood.',
    title: 'Biggest market of the year', text: 'Stalls stretch from the church to the red door. Visitors are cheerful, generous, and in some cases carrying a computer.' },
  school: { name: 'The school needs you', from: 7, level: 3, types: [], extra: 0, say: 'Hillside School has written. Five of their PCs need seeing to.',
    title: 'School computers “older than the pupils”', text: 'Hillside School is looking for somebody who can fix five PCs before the exams. There is a bonus in it, paid for by a very large cake sale.' },
};
export const SCHOOL = { name: 'Hillside School', pcs: 5, days: 4, types: ['virus', 'dust', 'tuneup', 'ram', 'storage'] };
