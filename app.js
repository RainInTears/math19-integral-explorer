import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { examples } from './examples.js';

const container = document.querySelector('#scene');
const button = document.querySelector('#select-edge');
const card = document.querySelector('#card');
const scene = new THREE.Scene();
// Math convention: z points up. The cube really occupies [0, 1] in each axis.
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
camera.up.set(0, 0, 1);
camera.position.set(2.25, -2.5, 2.1);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.append(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0.5, 0.5, 0.5);
controls.enablePan = false;
controls.enableZoom = false;
controls.update();

const geometry = new THREE.BoxGeometry(1, 1, 1);
const cube = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
  color: 0x77b5ad, transparent: true, opacity: 0.18,
  side: THREE.DoubleSide, depthWrite: false,
}));
cube.position.set(0.5, 0.5, 0.5);
scene.add(cube);
const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry),
  new THREE.LineBasicMaterial({ color: 0x446c62, transparent: true, opacity: 0.65 }));
outline.position.copy(cube.position);
scene.add(outline);

// Only this edge is selectable. A raycaster ignores all faces and other edges.
const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints([
  new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0),
]), new THREE.LineBasicMaterial({ color: 0x225ce0, depthTest: false }));
edge.renderOrder = 3;
scene.add(edge);
// A slim cylinder gives the edge a consistent visible thickness in WebGL.
const edgeBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 12),
  new THREE.MeshBasicMaterial({ color: 0x225ce0, depthTest: false }));
edgeBar.rotation.z = -Math.PI / 2;
edgeBar.position.set(0.5, 0, 0);
edgeBar.renderOrder = 4;
scene.add(edgeBar);

function addLabel(text, position, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.font = text.length === 1 ? 'italic 42px Georgia' : '28px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(text, 128, 32);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(canvas), depthTest: false,
  }));
  sprite.position.copy(position); sprite.scale.set(0.8, 0.2, 1); sprite.renderOrder = 5;
  scene.add(sprite);
}
[
  ['x', new THREE.Vector3(1, 0, 0), 0xb74256, '#a52b42'],
  ['y', new THREE.Vector3(0, 1, 0), 0x288565, '#206b51'],
  ['z', new THREE.Vector3(0, 0, 1), 0x7256ab, '#67429d'],
].forEach(([name, direction, color, cssColor]) => {
  scene.add(new THREE.ArrowHelper(direction, new THREE.Vector3(), 1.36, color, 0.085, 0.045));
  addLabel(name, direction.clone().multiplyScalar(1.5), cssColor);
});
addLabel('(0,0,0)', new THREE.Vector3(-0.08, -0.08, -0.15), '#3e5268');
addLabel('(1,0,0)', new THREE.Vector3(1.04, -0.06, -0.15), '#3e5268');

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}
function showExample(example) {
  card.replaceChildren(textElement('p', example.label, 'eyebrow'),
    textElement('h2', example.title), textElement('p', example.question));
  const steps = document.createElement('ol'); steps.className = 'steps';
  example.steps.forEach(step => {
    const li = document.createElement('li');
    li.append(textElement('h3', step.title), textElement('div', step.math, 'math'),
      textElement('p', step.explanation));
    steps.append(li);
  });
  const answer = document.createElement('div'); answer.className = 'answer';
  answer.append(textElement('span', 'EDGE LENGTH'), textElement('strong', example.answer));
  card.append(steps, answer);
}
function selectEdge() {
  edge.material.color.set(0xe99420);
  edgeBar.material.color.set(0xe99420);
  edgeBar.scale.set(1.6, 1, 1.6);
  button.setAttribute('aria-pressed', 'true');
  showExample(examples.edgeX);
}
button.addEventListener('click', selectEdge);

const raycaster = new THREE.Raycaster();
raycaster.params.Line.threshold = 0.045;
const pointer = new THREE.Vector2();
const activePointers = new Set();
let gesture = null;
// Track maximum movement, not just the final position: dragging out and back is still a drag.
renderer.domElement.addEventListener('pointerdown', event => {
  activePointers.add(event.pointerId);
  if (activePointers.size > 1) { if (gesture) gesture.dragged = true; return; }
  if (event.button !== 0) return;
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragged: false };
});
renderer.domElement.addEventListener('pointermove', event => {
  if (gesture && event.pointerId === gesture.id &&
      Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 5) gesture.dragged = true;
});
renderer.domElement.addEventListener('pointerup', event => {
  activePointers.delete(event.pointerId);
  if (!gesture || gesture.id !== event.pointerId) return;
  const wasDrag = gesture.dragged || Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 5;
  gesture = null;
  if (wasDrag) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.set((event.clientX - rect.left) / rect.width * 2 - 1,
    -(event.clientY - rect.top) / rect.height * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  if (raycaster.intersectObject(edge).length) selectEdge();
}, { capture: true });
function cancelGesture(event) {
  activePointers.delete(event.pointerId);
  if (gesture?.id === event.pointerId) gesture = null;
}
renderer.domElement.addEventListener('pointercancel', cancelGesture);
renderer.domElement.addEventListener('lostpointercapture', cancelGesture);

new ResizeObserver(() => {
  const { width, height } = container.getBoundingClientRect();
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}).observe(container);
document.querySelector('#loading').remove();
button.disabled = false;
renderer.setAnimationLoop(() => renderer.render(scene, camera));
