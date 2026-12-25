// FrameMark: a flight through a neon city, drawn as smoothly as the PC on the bench deserves.
import * as THREE from 'three';
import { saving } from './saving.js';

export function createFrameMark(fps) {
  const renderer = new THREE.WebGLRenderer({ antialias: !saving.on, preserveDrawingBuffer: true }); renderer.setSize(640, 360, false);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x120a2a); scene.fog = new THREE.Fog(0x2a1246, 18, 95);
  const camera = new THREE.PerspectiveCamera(66, 16 / 9, 0.1, 140);
  scene.add(new THREE.HemisphereLight(0x8a7dff, 0x20102a, 1.1)); const sun = new THREE.DirectionalLight(0xff8f5a, 2.4); sun.position.set(-4, 5, -20); scene.add(sun);
  let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // Slow PCs get fewer buildings, as a game with its settings turned down would.
  const many = Math.min(saving.on ? 200 : 520, 120 + fps * 5); const towers = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.4 }), many); const lights = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), many);
  const m = new THREE.Matrix4(); const c = new THREE.Color();
  for (let i = 0; i < many; i++) {
    const side = rnd() < 0.5 ? -1 : 1; const x = side * (4 + rnd() ** 1.6 * 34); const z = -rnd() * 190; const h = 3 + rnd() ** 2 * 20; const w = 1.6 + rnd() * 2.6;
    towers.setMatrixAt(i, m.makeScale(w, h, w).setPosition(x, h / 2, z)); towers.setColorAt(i, c.setHSL(0.68 + rnd() * 0.14, 0.4, 0.2 + rnd() * 0.12));
    lights.setMatrixAt(i, m.makeScale(w * 1.02, 0.12, w * 1.02).setPosition(x, h * (0.3 + rnd() * 0.65), z)); lights.setColorAt(i, c.setHSL([0.5, 0.92, 0.12][Math.floor(rnd() * 3)], 1, 0.6));
  }
  scene.add(towers, lights);
  const road = new THREE.GridHelper(200, 80, 0xff4fa3, 0x5a2f8a); road.position.z = -90; scene.add(road);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(16, 48), new THREE.MeshBasicMaterial({ color: 0xffa45c, fog: false })); scene.add(disc);
  const ship = new THREE.Group(); const hull = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.7, 4), new THREE.MeshStandardMaterial({ color: 0xe9edf0, roughness: 0.3, metalness: 0.6, flatShading: true })); hull.rotation.x = -Math.PI / 2; const wing = new THREE.Mesh(new THREE.BoxGeometry(2, 0.05, 0.5), hull.material); wing.position.z = 0.35; const burn = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), new THREE.MeshBasicMaterial({ color: 0x59e0ff })); burn.position.z = 0.9; ship.add(hull, wing, burn); scene.add(ship);
  let shown = -1; let next = 0;
  const pace = Math.min(60, fps / 2.4); // slow machines visibly drop frames
  return {
    canvas: renderer.domElement,
    // `t` is seconds since the start. Draws only as often as the PC on the bench could.
    draw(t) {
      if (t < next && shown >= 0) return false;
      next = t + (1 / pace) * (pace < 25 ? 0.6 + Math.random() * 0.9 : 1); shown = t;
      const z = -t * 21; const sway = Math.sin(t * 0.9);
      camera.position.set(sway * 1.6, 3.4 + Math.sin(t * 0.6) * 0.9, z + 6); camera.lookAt(sway * 0.8, 3, z - 14); camera.rotation.z = -Math.cos(t * 0.9) * 0.1;
      ship.position.set(sway * 2.3, 2.9 + Math.sin(t * 1.3) * 0.5, z); ship.rotation.z = -Math.cos(t * 0.9) * 0.5; disc.position.set(0, 9, z - 118);
      renderer.render(scene, camera);
      return true;
    },
    dispose() { for (const o of [towers, lights, disc, hull, wing, burn, road]) { o.geometry.dispose(); o.material.dispose(); } renderer.dispose(); renderer.forceContextLoss(); },
  };
}
