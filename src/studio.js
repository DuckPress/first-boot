// Takes the pictures for the parts shop, the storeroom and the marketplace from the same models you hold in your hands.
import * as THREE from 'three';
import { drawItem } from './models.js';
import { PARTS } from './parts.js';
import { createPcView, free } from './pcview.js';
import { wireEnds } from './benchtop.js';
import { targetOf, placeOf, ringOf } from './plates.js';

export function createStudio(renderer, reflections) {
  const scene = new THREE.Scene(); scene.environment = reflections; scene.environmentIntensity = 0.3;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8b4aa, 0.6));
  const key = new THREE.DirectionalLight(0xfff4e4, 1.25); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd8ecff, 0.7); rim.position.set(5, 2, -2); scene.add(rim);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200);
  const pcView = createPcView(scene, { still: true, desk: false });
  const album = new Map(); const pcs = new WeakMap(); // PCs are remembered by the advert or stand they belong to, because names repeat

  // Draws on the game's own canvas and copies the corner it used. The next frame paints over it before anyone sees.
  function snap(what, cam, w, h, paper = 0) {
    const big = renderer.domElement; const ratio = renderer.getPixelRatio();
    const k = Math.min(2, big.width / w, big.height / h); const pw = Math.floor(w * k); const ph = Math.floor(h * k);
    const old = new THREE.Vector4(); renderer.getViewport(old); const ink = new THREE.Color(); renderer.getClearColor(ink); const alpha = renderer.getClearAlpha();
    renderer.setRenderTarget(null); renderer.setViewport(0, 0, pw / ratio, ph / ratio); renderer.setScissor(0, 0, pw / ratio, ph / ratio); renderer.setScissorTest(true);
    renderer.setClearColor(paper, 1); renderer.clear(); renderer.render(what, cam);
    const page = document.createElement('canvas'); page.width = w; page.height = h; const g = page.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(big, 0, big.height - ph, pw, ph, 0, 0, w, h);
    renderer.setScissorTest(false); renderer.setViewport(old); renderer.setClearColor(ink, alpha);
    return page.toDataURL('image/jpeg', 0.9);
  }
  // Stands back just far enough to fit it all in, a little above and to the left.
  function frame(thing, w, h, inside = false) {
    scene.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(thing); const middle = b.getCenter(new THREE.Vector3()); const size = b.getSize(new THREE.Vector3());
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const far = Math.max((size.y * 0.6 + size.z * 0.25) / tan, (size.x * 0.58 + size.z * 0.28) / tan / camera.aspect) + size.z * 0.5;
    camera.position.copy(middle).add(new THREE.Vector3(...(inside ? [-0.1, 0.12, 1] : [-0.42, 0.34, 1])).normalize().multiplyScalar(far * (inside ? 0.88 : 1.08))); camera.lookAt(middle);
  }
  const PAPER = 0xdfe5e9;
  function photo(id, w = 480, h = 360) { // twice the size it is usually shown at, so it stays sharp on the product page
    if (!album.has(id)) {
      const g = new THREE.Group(); drawItem(g, id); scene.add(g);
      if (PARTS[id]?.type === 'ram') { g.children[0].rotation.y = 1.2; g.rotation.z = Math.PI / 2 - 0.12; } // a stick on its edge is hardly there: lay it down and show its face
      if (PARTS[id]?.type === 'card') g.children[0].rotation.x = -1.15; // the same goes for a small card: show what hangs under it
      if (PARTS[id]?.type === 'case') g.rotation.y = -1.35; // the front is what tells cases apart
      if (PARTS[id]?.type === 'hdd') g.children[0].rotation.x = 0.9;
      g.traverse((o) => { if (o.name === 'lamp') { const { alphaMap, alphaTest } = o.material; o.material = new THREE.MeshBasicMaterial({ color: 0x59cfff, alphaMap, alphaTest }); } });
      frame(g, w, h); album.set(id, snap(scene, camera, w, h, PAPER));
      scene.remove(g); free(g);
    }
    return album.get(id);
  }
  // The same part held up to the light, a quarter turn at a time.
  function closeup(id, side) {
    const key = `${id}@${side}`; if (album.has(key)) return album.get(key); const g = new THREE.Group(); const inner = new THREE.Group(); drawItem(inner, id); const tall = PARTS[id].type;
    if (tall === 'ram') { inner.rotation.y = Math.PI / 2; } else if (tall === 'gpu' || tall === 'card') inner.rotation.x = side === 2 ? 1.2 : -0.9; else if (tall === 'hdd' || tall === 'ssd') inner.rotation.x = side === 2 ? -1.2 : 0.9; else if (tall === 'cooler' && side === 2) inner.rotation.x = -0.5;
    g.add(inner); g.rotation.y = (side * Math.PI) / 2; scene.add(g); frame(g, 640, 420); album.set(key, snap(scene, camera, 640, 420, PAPER)); scene.remove(g); free(g); return album.get(key);
  }
  // `inside` looks straight in from close by, for whoever wants to see what is in it and not which case it is.
  function photoPc(owner, pc, inside = false, w = 440, h = 372) {
    if (!pcs.has(owner)) {
      pcView.set({ ...pc, on: false }); frame((inside && pcView.part('case')) || pcView.group, w, h, inside); pcs.set(owner, snap(scene, camera, w, h, PAPER)); pcView.set(null);
    }
    return pcs.get(owner);
  }
  // A picture for the guides: a PC in some kind of trouble, seen from close by, and where on the picture the rings go, in hundredths of it.
  const bench = createPcView(scene, { still: true, wireEnds }); const plates = new Map(); const W = 720; const H = 440;
  function plate(name, { pc, part, side, light = '', back = false, front = false, at = [], zoom = 1 }) {
    if (plates.has(name)) return plates.get(name);
    if (part) { plates.set(name, { src: closeup(part, side), rings: [] }); return plates.get(name); }
    bench.set(pc, at.map(([spot]) => targetOf(spot)).filter(Boolean), light, null, false, back); if (front) bench.face(-Math.PI / 2 + 0.35);
    bench.pulse(0.8); bench.shine(0); scene.updateMatrixWorld(true);
    for (const [spot] of at) if (spot.startsWith('knob:')) { const { position } = bench.spot(targetOf(spot)); for (const o of bench.group.children) if (o.visible && o.position.equals(position)) o.visible = false; } // the yellow block that lights up in the game would hide the very button
    const whole = new THREE.Box3(); for (const o of bench.group.children) if (o.name !== 'wires' && o.visible) whole.expandByObject(o);
    const spots = at.map(([spot]) => { const t = targetOf(spot); const hit = t && bench.spot(t); const own = /^part:(beside|keyboard|mouse|headset|hen\d)$/.exec(spot); if (own && bench.part(own[1])) return new THREE.Box3().setFromObject(bench.part(own[1])).getCenter(new THREE.Vector3()); // these are smaller than the place kept for them
      return hit ? hit.getWorldPosition(new THREE.Vector3()) : bench.group.localToWorld(new THREE.Vector3(...placeOf(pc, spot))); });
    const middle = whole.getCenter(new THREE.Vector3()); const size = whole.getSize(new THREE.Vector3()); const tan = Math.tan((camera.fov * Math.PI) / 360); camera.aspect = W / H; camera.updateProjectionMatrix();
    const far = (Math.max((size.y * 0.6 + size.z * 0.25) / tan, (size.x * 0.58 + size.z * 0.28) / tan / camera.aspect) + size.z * 0.5) * 1.05;
    const goal = zoom < 1 && spots.length ? spots.reduce((sum, v) => sum.add(v), new THREE.Vector3()).divideScalar(spots.length).lerp(middle, Math.max(0, zoom - 0.4)) : middle; // the closer, the more it is about the spots and not about the PC
    camera.position.copy(goal).add(new THREE.Vector3(-0.3, 0.26, 1).normalize().multiplyScalar(far * zoom)); camera.lookAt(goal); camera.updateMatrixWorld(true);
    const rings = spots.map((v, i) => { const p = v.clone().project(camera); const deep = v.clone().applyMatrix4(camera.matrixWorldInverse).z; return { x: (p.x + 1) * 50, y: (1 - p.y) * 50, r: (100 * ringOf(at[i][0])) / (-deep * tan * camera.aspect) }; });
    plates.set(name, { src: snap(scene, camera, W, H, PAPER), rings }); bench.set(null); return plates.get(name);
  }
  // Everything a picture of a part needs from the graphics card, asked for before the first one.
  const warm = (g) => renderer.compile?.(g, camera, scene);
  return { warm, photo, closeup, has: (id) => album.has(id), photoPc, plate, snap };
}
