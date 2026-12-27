// Takes the pictures for the parts shop, the storeroom and the marketplace from the same models you hold in your hands.
import * as THREE from 'three';
import { drawItem } from './models.js';
import { PARTS } from './parts.js';
import { createPcView, free } from './pcview.js';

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
  function frame(thing, w, h) {
    scene.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(thing); const middle = b.getCenter(new THREE.Vector3()); const size = b.getSize(new THREE.Vector3());
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const far = Math.max((size.y * 0.6 + size.z * 0.25) / tan, (size.x * 0.58 + size.z * 0.28) / tan / camera.aspect) + size.z * 0.5;
    camera.position.copy(middle).add(new THREE.Vector3(-0.42, 0.34, 1).normalize().multiplyScalar(far * 1.08)); camera.lookAt(middle);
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
  function photoPc(owner, pc, w = 440, h = 372) {
    if (!pcs.has(owner)) {
      pcView.set({ ...pc, on: false }); frame(pcView.group, w, h); pcs.set(owner, snap(scene, camera, w, h, PAPER)); pcView.set(null);
    }
    return pcs.get(owner);
  }
  // Everything a picture of a part needs from the graphics card, asked for before the first one.
  const warm = (g) => renderer.compile?.(g, camera, scene);
  return { warm, photo, closeup, has: (id) => album.has(id), photoPc, snap };
}
