import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Public interface: report the selected example ID without rendering its card.
export function initScene(onSelect) {
  const container = document.querySelector('#scene');
  const buttons = {
    'cube-edge': document.querySelector('#select-edge'),
    'cube-face': document.querySelector('#select-face'),
    'cube-volume': document.querySelector('#select-interior'),
  };
  const description = document.querySelector('#selection-description');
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
    color: 0x94a3b8, transparent: true, opacity: 0.18,
    side: THREE.DoubleSide, depthWrite: false,
  }));
  cube.position.set(0.5, 0.5, 0.5);
  scene.add(cube);
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry),
    new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.65 }));
  outline.position.copy(cube.position);
  scene.add(outline);

  // One representative edge and the top face are selectable; other faces are ignored.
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

  // PlaneGeometry lies in the xy plane: this is precisely the top face z = 1.
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ color: 0x225ce0, transparent: true, opacity: 0.09,
      side: THREE.DoubleSide, depthWrite: false, polygonOffset: true,
      polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  face.position.set(0.5, 0.5, 1);
  face.renderOrder = 2;
  scene.add(face);

  // Equal-volume sample points make the selected interior visible through the shell.
  const samples = [];
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      for (let k = 0; k < 5; k++) samples.push((i + 0.5) / 5, (j + 0.5) / 5, (k + 0.5) / 5);
    }
  }
  const interiorGeometry = new THREE.BufferGeometry();
  interiorGeometry.setAttribute('position', new THREE.Float32BufferAttribute(samples, 3));
  const interior = new THREE.Points(interiorGeometry,
    new THREE.PointsMaterial({ color: 0x2563eb, size: 0.035 }));
  interior.visible = false;
  scene.add(interior);

  function addLabel(text, position, color) {
    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.font = text.length === 1 ? '500 38px sans-serif' : '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = color; ctx.fillText(text, 128, 32);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas), depthTest: false,
    }));
    sprite.position.copy(position); sprite.scale.set(0.8, 0.2, 1); sprite.renderOrder = 5;
    scene.add(sprite);
  }
  [
    ['x', new THREE.Vector3(1, 0, 0), 0x475569, '#475569'],
    ['y', new THREE.Vector3(0, 1, 0), 0x64748b, '#64748b'],
    ['z', new THREE.Vector3(0, 0, 1), 0x2563eb, '#2563eb'],
  ].forEach(([name, direction, color, cssColor]) => {
    scene.add(new THREE.ArrowHelper(direction, new THREE.Vector3(), 1.36, color, 0.085, 0.045));
    addLabel(name, direction.clone().multiplyScalar(1.5), cssColor);
  });
  addLabel('(0,0,0)', new THREE.Vector3(-0.08, -0.08, -0.15), '#3e5268');
  addLabel('(1,0,0)', new THREE.Vector3(1.04, -0.06, -0.15), '#3e5268');

  function selectExample(exampleId) {
    const edgeSelected = exampleId === 'cube-edge';
    const faceSelected = exampleId === 'cube-face';
    const volumeSelected = exampleId === 'cube-volume';
    cube.material.color.set(volumeSelected ? 0x2563eb : 0x94a3b8);
    cube.material.opacity = volumeSelected ? 0.08 : 0.045;
    outline.material.opacity = 0.35;
    edge.material.color.set(edgeSelected ? 0x2563eb : 0x94a3b8);
    edgeBar.material.color.copy(edge.material.color);
    edgeBar.scale.set(edgeSelected ? 1.6 : 1, 1, edgeSelected ? 1.6 : 1);
    face.material.color.set(faceSelected ? 0x2563eb : 0x225ce0);
    face.material.opacity = faceSelected ? 0.62 : 0.025;
    interior.visible = volumeSelected;
    for (const [id, button] of Object.entries(buttons)) {
      button.setAttribute('aria-pressed', String(id === exampleId));
    }
    description.textContent = {
      'cube-edge': 'Selected edge: (0, 0, 0) to (1, 0, 0)',
      'cube-face': 'Selected face: z = 1, 0 ≤ x, y ≤ 1',
      'cube-volume': 'Selected interior: 0 ≤ x, y, z ≤ 1',
    }[exampleId];
    onSelect(exampleId);
  }
  for (const [id, button] of Object.entries(buttons)) {
    button.addEventListener('click', () => selectExample(id));
  }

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
    // Test the edge first, then the supported face. Interior selection uses its button.
    if (raycaster.intersectObject(edge).length) selectExample('cube-edge');
    else if (raycaster.intersectObject(face).length) selectExample('cube-face');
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
  for (const button of Object.values(buttons)) button.disabled = false;
  renderer.setAnimationLoop(() => renderer.render(scene, camera));
}
