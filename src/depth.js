// Draws the 3D world without colouring anything that ends up behind something else. With this many lamps a dot of colour costs a lot, and in a room full of
// shelves and open PCs every second one was painted over again. So everything large and solid is drawn once without any colour, which costs next to nothing,
// and then as always: whatever lies behind that is skipped by the graphics card.
import * as THREE from 'three';

const LAYER = 7; // what takes part in the first round
const LEAST = 0.35; // smaller things hide too little to be worth it
// A hair further away than the real thing, so that the two rounds never argue about which of them is in front.
const SOLID = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });
const solid = (m) => !Array.isArray(m) && m.visible && !m.transparent && !m.alphaTest && m.depthWrite && m.depthTest && m.side !== THREE.BackSide;
const reach = (o) => { const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); return g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis(); };
export const hides = (o) => !!o.isMesh && !o.isInstancedMesh && solid(o.material) && reach(o) > LEAST;

export function drawWorld(renderer, scene, camera) {
  scene.traverseVisible((o) => { if (o.isLight || hides(o)) o.layers.enable(LAYER); else o.layers.disable(LAYER); }); // the lamps come along, or every surface would be set up anew for each round
  const { mask } = camera.layers; const { shadowMap } = renderer; const due = shadowMap.needsUpdate;
  camera.layers.set(LAYER); shadowMap.needsUpdate = false; scene.overrideMaterial = SOLID;
  renderer.render(scene, camera);
  camera.layers.mask = mask; shadowMap.needsUpdate = due; scene.overrideMaterial = null;
  renderer.render(scene, camera);
}
