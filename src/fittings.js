// What money can do for the shop itself. Paint, floors and lamps are a choice of looks: once bought, switch as often as you like.
// `appeal` is what customers notice. Each point makes them pay 2% more for your work.
export const LOOKS = { paint: 'Paint', floor: 'Floor', lamps: 'Lamps', sleeves: 'Work clothes' };
export const FITTINGS = {
  teal:     { kind: 'paint', name: 'Old teal', tone: 0x5f8c8c, appeal: 0 },
  cream:    { kind: 'paint', name: 'Fresh cream', tone: 0xd8cbb0, price: 150, level: 1, appeal: 1 },
  brick:    { kind: 'paint', name: 'Warm terracotta', tone: 0xa9604a, price: 150, level: 1, appeal: 1 },
  forest:   { kind: 'paint', name: 'Forest green', tone: 0x40614b, price: 200, level: 2, appeal: 1 },
  navy:     { kind: 'paint', name: 'Midnight blue', tone: 0x344a6b, price: 200, level: 2, appeal: 1 },
  slate:    { kind: 'paint', name: 'Charcoal', tone: 0x474b50, price: 300, level: 4, appeal: 2 },

  boards:   { kind: 'floor', name: 'Old floorboards', tex: 'floor', tile: 9, rough: 0.55, appeal: 0 },
  lino:     { kind: 'floor', name: 'Checked lino', tex: 'lino', tile: 6, rough: 0.35, price: 350, level: 2, appeal: 1 },
  concrete: { kind: 'floor', name: 'Polished concrete', tex: 'concrete', tile: 11, rough: 0.3, price: 900, level: 3, appeal: 2 },
  oak:      { kind: 'floor', name: 'Oak herringbone', tex: 'herringbone', tile: 7, rough: 0.45, price: 2600, level: 6, appeal: 3 },

  shades:   { kind: 'lamps', name: 'Old tin shades', tone: 0xffe0b0, bright: 1, appeal: 0 },
  globes:   { kind: 'lamps', name: 'Glass globes', tone: 0xffd9a0, bright: 1.25, price: 300, level: 2, appeal: 1 },
  panels:   { kind: 'lamps', name: 'Studio panels', tone: 0xf2f4ff, bright: 1.6, price: 1800, level: 5, appeal: 2 },

  rolled:   { kind: 'sleeves', name: 'Rolled-up shirt', tone: 0xb8532f, short: true, appeal: 0 },
  denim:    { kind: 'sleeves', name: 'Denim shirt', tone: 0x47678c, price: 40, level: 1, appeal: 0 },
  hoodie:   { kind: 'sleeves', name: 'Grey hoodie', tone: 0x6d7478, price: 40, level: 1, appeal: 0 },
  coat:     { kind: 'sleeves', name: 'White lab coat', tone: 0xe9ebea, price: 80, level: 2, appeal: 0 },
  black:    { kind: 'sleeves', name: 'Smart black shirt', tone: 0x25282c, price: 80, level: 3, appeal: 0 },

  dock:     { kind: 'extra', name: 'Bench dock', text: 'A small box on the bench with one plug on it. Power, screen, keyboard and mouse go in together.', price: 250, level: 3, appeal: 0 },
  surge:    { kind: 'extra', name: 'Surge strip for the bench', text: 'Six sockets with a green light. If lightning strikes, the strip dies and the PC does not. One storm, and you need another.', price: 35, level: 2, appeal: 0 },
  battery:  { kind: 'extra', name: 'Battery box for the shop', text: 'Under the bench, with a wire to the shop computer. When the street goes dark, you do not. Good for two power cuts.', price: 240, level: 5, appeal: 0 },
  bench2:   { kind: 'extra', name: 'Second bench', text: 'Room for one more PC, by the back wall.', price: 1200, level: 3, appeal: 0 },
  front:    { kind: 'extra', name: 'Clean shop front', text: 'Down with the boards and the old newspaper. Clean glass from floor to ceiling, a long shelf behind it with six places for whatever you like, and a sign with your own name.', price: 300, level: 2, appeal: 1 },
  window:   { kind: 'extra', name: 'Display window', text: 'Lamps over the window and in the sign, and two stands for PCs of your own. The better they look, the more people notice.', price: 1800, level: 4, appeal: 1, needs: 'front' },
  // Small things for the shelf in the window. One of each is plenty.
  fern:     { kind: 'decor', name: 'Potted fern', text: 'Forgives almost anything.', price: 25, level: 1, appeal: 0, needs: 'front' },
  robot:    { kind: 'decor', name: 'Tin robot', text: 'Wound up once, in 1961. Still leaning forward.', price: 45, level: 1, appeal: 0, needs: 'front' },
  kettle:   { kind: 'decor', name: 'Neon kettle', text: 'It glows. It makes no tea.', price: 90, level: 1, appeal: 0, needs: 'front' },
  beige:    { kind: 'decor', name: 'Old home computer', text: 'Eight colours, one of them brown.', price: 60, level: 1, appeal: 0, needs: 'front' },
  film:     { kind: 'decor', name: 'Film poster', text: 'Attack of the Cable Snakes, in a frame.', price: 20, level: 1, appeal: 0, needs: 'front' },
  lido:     { kind: 'decor', name: 'Lido fan', text: 'A case fan that has retired to the seaside. It still has the figure for it.', price: 45, level: 2, appeal: 0, needs: 'front', special: true },
  spicerack: { kind: 'decor', name: 'Spice Rack', text: 'A server rack, half the size, with a light for every spice.', price: 150, level: 5, appeal: 0, needs: 'front', special: true },
  lantern:  { kind: 'decor', name: 'Paper lantern', text: 'Warm light, and a very long flex.', price: 30, level: 1, appeal: 0, needs: 'front' },
  // Gear brings in jobs that nobody hands to a shop without it: see `gear` in rules.js.
  solder:   { kind: 'gear', name: 'Soldering station', text: 'Some parts can be saved, not replaced. People with a burnt part they cannot let go of will find you.', price: 900, level: 4, appeal: 0 },
  rig:      { kind: 'gear', name: 'Rescue rig', text: 'It reads drives that nothing else can read, one at a time, and it will not be hurried. People will bring you the ones with their whole life on them.', price: 1500, level: 5, appeal: 0 },
  tuner:    { kind: 'gear', name: 'Tuning kit', text: 'Makes a chip run faster than it says on the box, up to a point. The people who want that will want it from you.', price: 2400, level: 6, appeal: 0 },
  keymat:   { kind: 'gear', name: 'Keyboard mat', text: 'A mat, tweezers, and drawers full of switches. Build keyboards for yourself, and for people who can hear the difference.', price: 350, level: 2, appeal: 0 },
  copier:   { kind: 'gear', name: 'Double Boiler', text: 'Two bays and one button. It copies the drive on the left over the one on the right, and it never asks whether you are sure.', price: 450, level: 4, appeal: 0, special: true },
  heatcam:  { kind: 'gear', name: "Cat's Eyes", text: 'A camera that sees warmth. Hold it over an open PC, and whatever is too hot glows.', price: 650, level: 6, appeal: 0, special: true },
  waker:    { kind: 'gear', name: 'Smelling Salts', text: 'A clip with eight teeth, for boards that fell asleep in the middle of an update.', price: 700, level: 7, appeal: 0, special: true },
  wetbench: { kind: 'gear', name: 'Water bench', text: 'A steel top with a drain, and a hand pump with a needle on it. People who want a loop of separate parts will come to you, and a loop can be tested at once instead of overnight.', price: 1600, level: 8, appeal: 0, needs: 'backroom' },
  // Rooms. The wall is still there when you have paid, and comes down under your own hammer: see `standing` in rules.js.
  backroom: { kind: 'room', name: 'The back room', text: 'There is a store room behind the back wall, and nobody remembers what is in it. Break through for room for two more PCs, and for a bench that can get wet. It adds $150 a week to the rent.', price: 3800, level: 5, appeal: 1, rent: 150, jobs: 2 },
  annex:    { kind: 'room', name: 'The shop next door', text: 'It has stood empty for years. Knock through the back wall for a showroom with four more of your own PCs, and room for two more jobs. It adds $400 a week to the rent.', price: 12000, level: 7, appeal: 2, needs: 'window', rent: 400, jobs: 2 },
  bigfloor: { kind: 'room', name: 'One big floor', text: 'Three rooms, and too many walls between them. Take out the lot and leave two pillars: one workshop from the street to the back, with room for two more PCs. It adds $250 a week to the rent.', price: 9000, level: 9, appeal: 3, needs: ['annex', 'backroom'], rent: 250, jobs: 2 },
};
export const PLACES = { window: 2, annex: 4 }; // PCs of your own that each can show
