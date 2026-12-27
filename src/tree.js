// The upgrade tree. Things with a price are tools, bought with cash once the shop reaches their level.
// The rest are skills, and each costs one of the points that come with levels.
// There are more skills than points for a long time, so every shop turns out a little different.
export const BRANCHES = { bench: 'At the bench', nose: 'A nose for faults', shop: 'Front of house' };
export const TREE = {
  // The idea borrowed from PC Building Simulator: do the fiddly step by hand, then buy your way out of it.
  quick:    { branch: 'bench', name: 'Power screwdriver', price: 200, level: 2, text: 'Screws turn three times faster.' },
  auto:     { branch: 'bench', needs: 'quick', name: 'Auto screwdriver', price: 700, level: 5, text: 'One click does every screw on a part.' },
  cables:   { branch: 'bench', needs: 'quick', name: 'Cable kit', price: 350, level: 3, text: 'One click plugs in every cable.' },
  neat:     { branch: 'bench', needs: 'cables', name: 'Neat by nature', text: 'Cables find the best way by themselves, and are tied down as soon as the last one is in.' },
  stylist:  { branch: 'bench', needs: 'neat', name: 'Eye for colour', text: 'Customers pay half as much again for a PC that looks great.' },
  sure:     { branch: 'bench', name: 'Sure hands', text: 'Memory and graphics cards click in by themselves. No more lining up and pressing.' },
  prep:     { branch: 'bench', name: 'Second screen', text: 'Virus scans and FrameMark take half as long.' },
  blower:   { branch: 'bench', needs: 'prep', name: 'Air blower', price: 250, level: 4, text: 'One click clears all the dust.' },

  ear:      { branch: 'nose', name: 'Good ear', text: 'When a PC will not run, you can tell how many things are wrong.' },
  tester:   { branch: 'nose', needs: 'ear', name: 'Part tester', price: 300, level: 3, text: 'Shows which parts are faulty when you point at them, and in your stock.' },
  salvage:  { branch: 'nose', needs: 'tester', name: 'Salvage', text: 'Used parts sell for 40% of their price, not 25%.' },
  eye:      { branch: 'nose', needs: 'ear', name: 'Trained eye', text: 'You can tell how many things are wrong with a used PC before you buy it.' },
  restorer: { branch: 'nose', needs: 'eye', name: 'Restorer', text: 'Used PCs you repair sell for 10% more.' },

  charm:    { branch: 'shop', name: 'Warm welcome', text: 'Tips are half as big again.' },
  shelf:    { branch: 'shop', needs: 'charm', name: 'Bigger shelf', price: 400, level: 4, text: 'Take five jobs at once, not four.' },
  word:     { branch: 'shop', needs: 'charm', name: 'Word gets round', text: 'One more email every day.' },
  patience: { branch: 'shop', needs: 'word', name: 'Patient customers', text: 'Every new job gets one more day, except rush jobs.' },
  trade:    { branch: 'shop', name: 'Trade account', text: 'Next-day delivery is free, and right now costs half.' },
  bulk:     { branch: 'shop', needs: 'trade', name: 'Bulk prices', text: 'New parts cost 5% less.' },
};
