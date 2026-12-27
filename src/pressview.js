// What pressing a part in looks like: the real part over its real slot, seen from the side, with everything that is in the way left out.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// In the part's own directions: z leads out of the slot. Memory stands along y, and a graphics card along x.
const LOOK = {
  ram: { from: V(3, -0.35, 2.15), at: V(0, 0, 0.2), low: 0.3, along: V(0, 1, 0), thumbs: { at: [-0.5, 0.5], high: 0.45 } },
  gpu: { from: V(1.6, 2.7, 2.5), at: V(1.35, -0.1, 0.2), low: 0.55, along: V(1, 0, 0), thumbs: { at: [0.6, 2], high: 1.3 } },
  slim: { from: V(1.5, 3.7, 0.75), at: V(1.3, 0, 0.3), low: 0.3, along: V(1, 0, 0), thumbs: { at: [0.6, 2], high: 1.2 } }, // a card that hangs from a cable
};

export function createPressView(pcView, { box }) {
  let on = null;
  const ray = new THREE.Raycaster(); let side = 1; const half = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.PI);
  // The notch is a millimetre or two off the middle, and nobody could see that from here. So it is shown larger, on the stick and in the slot.
  function notches(part, home, size) {
    const y = size * 0.17; const cut = box(part, 0.05, 0.05, 0.075, 0x0b0d0e, 0, y, 0.03, { round: 0 }); const mark = box(part, 0.13, 0.05, 0.09, 0xffc83d, 0, y, 0.13, { round: 0.004 }); const key = new THREE.Group(); key.position.copy(home.at); key.quaternion.copy(home.turn);
    const peg = box(key, 0.06, 0.036, 0.06, 0xffc83d, 0, y, 0.075, { round: 0.004 }); cut.castShadow = mark.castShadow = peg.castShadow = false; pcView.group.add(key);
  }
  function view() {
    const { from, at, low } = on.look; pcView.group.updateWorldMatrix(true, false);
    const [p, t] = [from, at].map((v) => { const q = v.clone(); if (on.kind === 'gpu') q.y *= side; return pcView.group.localToWorld(q.multiplyScalar(on.scale).applyQuaternion(on.home.turn).add(on.home.at)); }); t.y -= low * on.scale;
    return [p, t];
  }
  return {
    get on() { return !!on; },
    // Called after every time the PC is drawn, because that makes everything anew.
    show(slot, kind) {
      const part = pcView.part(slot); if (!part || on?.part === part) return;
      const size = kind === 'ram' ? new THREE.Box3().setFromObject(part).getSize(V(0, 0, 0)).toArray().sort((a, b) => b - a)[0] : 1;
      const look = LOOK[kind === 'gpu' && Math.abs(part.rotation.x) > 1 ? 'slim' : kind];
      on = { part, slot, kind, look, home: { at: part.position.clone(), turn: part.quaternion.clone() }, scale: kind === 'ram' ? size / 1.5 : 1, turn: on?.slot === slot ? on.turn : 0, high: on?.slot === slot ? on.high : 0.5, along: on?.slot === slot ? on.along : 0 };
      for (const c of pcView.group.children) if (c !== part && !['board', 'case', ...(kind === 'ram' ? ['ram1', 'ram2'] : [])].includes(c.userData.slot)) c.visible = false;
      if (kind === 'ram') notches(part, on.home, size);
      // In slim cases a card goes into the end of a cable, far from the board.
      else if (look === LOOK.slim) { const end = new THREE.Group(); end.position.copy(on.home.at); end.quaternion.copy(on.home.turn); box(end, 1.02, 0.12, 0.12, 0x59636b, 1.0, 0, -0.07, { round: 0.01 }); box(end, 0.9, 0.03, 0.02, 0x0b0d0e, 1.0, 0, -0.005, { round: 0 }); pcView.group.add(end); }
      // Stand on the side that faces the player, and leave out the case where it hides the slot.
      side = 1; const near = [1, -1].map((s) => { side = s; return view()[0].z; }); side = kind === 'gpu' && near[1] > near[0] ? -1 : 1;
      const shell = pcView.part('case'); const [p] = view(); if (!shell) return; pcView.group.updateWorldMatrix(true, true);
      for (const d of [-0.5, 0, 0.5]) { const to = pcView.group.localToWorld(look.along.clone().multiplyScalar(d * on.scale).add(look.at.clone().multiplyScalar(on.scale)).applyQuaternion(on.home.turn).add(on.home.at)); ray.set(p, to.clone().sub(p).normalize()); ray.far = p.distanceTo(to) - 0.05; if (ray.intersectObject(shell, true).length) shell.visible = false; }
    },
    end() { on = null; },
    // Where to stand, as two points in the room. Looking a little low keeps the slot clear of the bar at the bottom.
    from() { return view().map((v) => v.toArray()); },
    // The way along the slot on the screen, as what one unit is worth in pixels.
    way(camera, w, h) {
      const [a, b] = [0, 0.1].map((d) => { const p = pcView.group.localToWorld(on.look.along.clone().multiplyScalar(d).applyQuaternion(on.home.turn).add(on.home.at)).project(camera); return [(p.x * w) / 2, (-p.y * h) / 2]; });
      return [(b[0] - a[0]) * 10, (b[1] - a[1]) * 10];
    },
    // Where two thumbs go: the ends of the edge away from the slot, on the screen, and which way they push.
    grab(camera) {
      const { along, thumbs } = on.look; const put = (d, z) => on.part.localToWorld(along.clone().multiplyScalar(d * on.scale).add(V(0, 0, z * on.scale))).project(camera); const ends = thumbs.at.map((d) => put(d, thumbs.high)).sort((a, b) => a.x - b.x || b.y - a.y); const [a, b] = [put(0, thumbs.high), put(0, 0)];
      const l = Math.hypot(b.x - a.x, b.y - a.y) || 1; const way = { x: (b.x - a.x) / l, y: (b.y - a.y) / l }; const at = ({ x, y }) => ({ x, y });
      // What goes in sideways is pushed by one thumb in the middle, or the other arm would hide the slot.
      return { ends: Math.abs(way.x) > 0.6 ? [way.x > 0 ? at(a) : null, way.x > 0 ? null : at(a)] : ends.map(at), way };
    },
    pose({ slide, turned, high }, dt) {
      const k = 1 - Math.exp(-dt * 22); on.along += (slide - on.along) * k; on.high += (high - on.high) * k; on.turn += ((turned ? 1 : 0) - on.turn) * (1 - Math.exp(-dt * 12));
      on.part.quaternion.copy(on.home.turn).multiply(new THREE.Quaternion().slerp(half, on.turn));
      on.part.position.copy(on.look.along).multiplyScalar(on.along * on.scale).add(V(0, 0, on.high)).applyQuaternion(on.home.turn).add(on.home.at);
    },
  };
}
