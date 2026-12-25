// Compatibility mode, for older and slower devices. It is chosen before anything is drawn, so changing it starts the game again.
// Whatever looks at this does less: plain surfaces, no shadows, fewer lamps, a smaller picture and half the frames.
export const saving = { on: false };

// How large to draw, as a share of the screen. It is told how long each picture took, and aims for 30 a second: smaller when the device
// cannot keep up, and larger again after a good while without trouble. Each time it has to shrink, it waits longer before it tries again.
export function createSharpness(most = 0.75, least = 0.45) {
  let now = most; let seen = 0; let sum = 0; let count = 0; let smooth = 0; let wait = 5;
  return (ms) => {
    if (++seen <= 120) return now; // every device stutters while it loads
    sum += ms; if (++count < 60) return now;
    const each = sum / count; sum = count = 0;
    if (each > 42) { now = Math.max(least, Math.round((now - 0.1) * 100) / 100); wait = Math.min(wait * 2, 160); smooth = 0; }
    else if (++smooth >= wait && now < most) { now = Math.min(most, Math.round((now + 0.1) * 100) / 100); smooth = 0; }
    return now;
  };
}

// The same for high quality, but only when the graphics card is what holds it up: `work` is how long the card was busy with a picture, and `each`
// how long it was until the next one. A screen or a browser that shows fewer pictures by itself is no reason to draw them smaller.
export function createPace(least = 0.7) {
  let now = 1; let count = 0; let sum = 0; let busy = 0; let calm = 0; let wait = 8;
  return (each, work) => {
    sum += each; busy += work; if (++count < 45) return now;
    const [gap, load] = [sum / count, busy / count]; count = sum = busy = 0;
    if (gap > 18.5 && load > gap * 0.7) { now = Math.max(least, Math.round((now - 0.1) * 100) / 100); wait = Math.min(wait * 2, 120); calm = 0; }
    else if (load < Math.min(gap, 16.7) * 0.75 && now < 1 && ++calm >= wait) { now = Math.round((now + 0.1) * 100) / 100; calm = 0; }
    return now;
  };
}
