import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createSpherePatch } from './sphere-patch.js';
import { createSurfaceModel } from './surface-models.js';
import { createTheoremModel } from './theorem-models.js';
import { createSphereVolume } from './sphere-volume.js';

// Public interface: report the selected example ID without rendering its card.
export function initScene(onSelect, { onModelChange = () => {} } = {}) {
  const container = document.querySelector('#scene');
  const buttons = {
    'cube-edge': document.querySelector('#select-edge'),
    'cube-face': document.querySelector('#select-face'),
    'cube-volume': document.querySelector('#select-interior'),
  };
  const description = document.querySelector('#selection-description');
  const scene = new THREE.Scene();
  const cubeGroup = new THREE.Group();
  const circleGroup = new THREE.Group();
  circleGroup.visible = false;
  const spherePatch = createSpherePatch();
  spherePatch.group.visible = false;
  scene.add(cubeGroup, circleGroup, spherePatch.group);
  const extraSurfaces = { cylinder: createSurfaceModel('cylinder'), graph: createSurfaceModel('graph') };
  for (const model of Object.values(extraSurfaces)) { model.group.visible = false; scene.add(model.group); }
  const extraSelected = { cylinder: false, graph: false };
  const theoremModels = { green: createTheoremModel('green'), stokes: createTheoremModel('stokes'), gauss: createTheoremModel('gauss') };
  for (const model of Object.values(theoremModels)) { model.group.visible = false; scene.add(model.group); }
  const sphereVolume = createSphereVolume(); sphereVolume.group.visible = false; scene.add(sphereVolume.group);
  let activeModel = 'cube';
  let cubeSelection = null;
  let circleSelected = false;
  let sphereSelected = false;
  const surfaceButton = document.querySelector('#select-sphere');
  const curveButton = document.querySelector('#select-circle');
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
  cubeGroup.add(cube);
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry),
    new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.65 }));
  outline.position.copy(cube.position);
  cubeGroup.add(outline);

  // One representative edge and the top face are selectable; other faces are ignored.
  const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0),
  ]), new THREE.LineBasicMaterial({ color: 0x5d7599, depthTest: false }));
  edge.renderOrder = 3;
  cubeGroup.add(edge);
  // A slim cylinder gives the edge a consistent visible thickness in WebGL.
  const edgeBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 12),
    new THREE.MeshBasicMaterial({ color: 0x5d7599, depthTest: false }));
  edgeBar.rotation.z = -Math.PI / 2;
  edgeBar.position.set(0.5, 0, 0);
  edgeBar.renderOrder = 4;
  cubeGroup.add(edgeBar);

  // PlaneGeometry lies in the xy plane: this is precisely the top face z = 1.
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ color: 0x5d7599, transparent: true, opacity: 0.09,
      side: THREE.DoubleSide, depthWrite: false, polygonOffset: true,
      polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  face.position.set(0.5, 0.5, 1);
  face.renderOrder = 2;
  cubeGroup.add(face);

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
    new THREE.PointsMaterial({ color: 0x5d7599, size: 0.035 }));
  interior.visible = false;
  cubeGroup.add(interior);

  function addLabel(text, position, color, parent = cubeGroup) {
    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.font = text.length === 1 ? '500 38px sans-serif' : '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = color; ctx.fillText(text, 128, 32);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas), depthTest: false,
    }));
    sprite.position.copy(position); sprite.scale.set(0.8, 0.2, 1); sprite.renderOrder = 5;
    parent.add(sprite);
    return sprite;
  }
  [
    ['x', new THREE.Vector3(1, 0, 0), 0x475569, '#475569'],
    ['y', new THREE.Vector3(0, 1, 0), 0x64748b, '#64748b'],
    ['z', new THREE.Vector3(0, 0, 1), 0x5d7599, '#5d7599'],
  ].forEach(([name, direction, color, cssColor]) => {
    cubeGroup.add(new THREE.ArrowHelper(direction, new THREE.Vector3(), 1.36, color, 0.085, 0.045));
    addLabel(name, direction.clone().multiplyScalar(1.5), cssColor);
  });
  addLabel('(0,0,0)', new THREE.Vector3(-0.08, -0.08, -0.15), '#3e5268');
  addLabel('(1,0,0)', new THREE.Vector3(1.04, -0.06, -0.15), '#3e5268');

  function selectExample(exampleId) {
    cubeSelection = exampleId;
    container.dataset.exampleId = exampleId;
    const edgeSelected = exampleId === 'cube-edge';
    const faceSelected = exampleId === 'cube-face';
    const volumeSelected = exampleId === 'cube-volume';
    cube.material.color.set(volumeSelected ? 0x5d7599 : 0x94a3b8);
    cube.material.opacity = volumeSelected ? 0.08 : 0.045;
    outline.material.opacity = 0.35;
    edge.material.color.set(edgeSelected ? 0x5d7599 : 0x94a3b8);
    edgeBar.material.color.copy(edge.material.color);
    edgeBar.scale.set(edgeSelected ? 1.6 : 1, 1, edgeSelected ? 1.6 : 1);
    face.material.color.set(faceSelected ? 0x5d7599 : 0x5d7599);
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

  // Unit circle: x² + y² = 1, z = 0. No disk is selected or filled.
  const circlePoints = [];
  for (let i = 0; i < 160; i++) {
    const t = 2 * Math.PI * i / 160;
    circlePoints.push(new THREE.Vector3(Math.cos(t), Math.sin(t), 0));
  }
  const circleLine = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(circlePoints),
    new THREE.LineBasicMaterial({ color: 0x475569 }));
  const circleTube = new THREE.Mesh(new THREE.TorusGeometry(1, 0.014, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0x475569 }));
  circleGroup.add(circleLine, circleTube);

  // F(x,y) = (-y,x). Arrow length is 0.27 times the field magnitude.
  // At (1,0), the field points in +y, not radially outward.
  for (const radius of [0.5, 1.4]) {
    for (let i = 0; i < 8; i++) {
      const angle = 2 * Math.PI * (i + 0.35) / 8;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      const field = new THREE.Vector3(-y, x, 0);
      const length = 0.27 * field.length();
      circleGroup.add(new THREE.ArrowHelper(field.clone().normalize(),
        new THREE.Vector3(x, y, 0), length, 0x8b96a8, length * 0.28, length * 0.13));
    }
  }
  // Arrowheads lie on the curve and point along r'(t) = (-sin t, cos t, 0).
  for (const angle of [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2]) {
    const tangent = new THREE.Vector3(-Math.sin(angle), Math.cos(angle), 0);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.16, 12),
      new THREE.MeshBasicMaterial({ color: 0x5d7599 }));
    head.position.set(Math.cos(angle), Math.sin(angle), 0);
    head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    circleGroup.add(head);
  }
  const circleAxes = [
    ['x', new THREE.Vector3(1, 0, 0)],
    ['y', new THREE.Vector3(0, 1, 0)],
    ['z', new THREE.Vector3(0, 0, 1)],
  ];
  for (const [name, direction] of circleAxes) {
    // The x and y axes extend through the origin in both directions.
    const origin = name === 'z' ? new THREE.Vector3() : direction.clone().multiplyScalar(-1.7);
    const length = name === 'z' ? 1.15 : 3.4;
    circleGroup.add(new THREE.ArrowHelper(direction, origin, length, 0x94a3b8, 0.09, 0.045));
    addLabel(name, direction.clone().multiplyScalar(name === 'z' ? 1.3 : 1.85), '#64748b', circleGroup);
  }
  addLabel('(1,0)', new THREE.Vector3(1.18, -0.15, 0), '#475569', circleGroup);
  addLabel('(0,1)', new THREE.Vector3(0.05, 1.18, 0), '#475569', circleGroup);

  function selectCircle() {
    circleSelected = true;
    circleLine.material.color.set(0x5d7599);
    circleTube.material.color.set(0x5d7599);
    curveButton.setAttribute('aria-pressed', 'true');
    description.textContent = 'Selected: the unit circle, counterclockwise from +z.';
    container.dataset.exampleId = 'line-circle-work';
    onSelect('line-circle-work');
  }
  curveButton.addEventListener('click', selectCircle);

  // Sphere axes and ticks identify the positive coordinate octant.
  for (const [name, direction] of circleAxes) {
    spherePatch.group.add(new THREE.ArrowHelper(direction, new THREE.Vector3(), 2.65, 0x94a3b8, 0.1, 0.055));
    addLabel(name, direction.clone().multiplyScalar(2.85), '#475569', spherePatch.group).scale.multiplyScalar(1.5);
    const offset = name === 'z' ? new THREE.Vector3(0.15, 0, 0) : new THREE.Vector3(0, 0, -0.12);
    addLabel('2', direction.clone().multiplyScalar(2).add(offset), '#64748b', spherePatch.group).scale.multiplyScalar(1.4);
  }
  function selectSphere() {
    sphereSelected = true;
    spherePatch.setSelected(true);
    surfaceButton.setAttribute('aria-pressed', 'true');
    description.textContent = 'Selected: the curved sphere surface in the first octant.';
    container.dataset.exampleId = 'surface-sphere-flux';
    onSelect('surface-sphere-flux');
  }
  surfaceButton.addEventListener('click', selectSphere);
  const normalButton = document.querySelector('#toggle-sphere-normals');
  const fieldButton = document.querySelector('#toggle-sphere-field');
  normalButton.addEventListener('click', () => {
    const visible = normalButton.getAttribute('aria-pressed') !== 'true';
    normalButton.setAttribute('aria-pressed', String(visible));
    spherePatch.setNormalsVisible(visible);
  });
  fieldButton.addEventListener('click', () => {
    const visible = fieldButton.getAttribute('aria-pressed') !== 'true';
    fieldButton.setAttribute('aria-pressed', String(visible));
    spherePatch.setFieldVisible(visible);
  });

  function selectSurface(id) {
    extraSelected[id] = true;
    extraSurfaces[id].setSelected(true);
    document.querySelector(`#select-${id}`).setAttribute('aria-pressed', 'true');
    description.textContent = id === 'cylinder' ? 'Selected: the cylinder side only. The ends are open.'
      : 'Selected: the graph surface above D. D is its projection, not another surface to select.';
    container.dataset.exampleId = `surface-${id}`;
    onSelect(`surface-${id}`);
  }
  for (const [id, model] of Object.entries(extraSurfaces)) {
    document.querySelector(`#select-${id}`).addEventListener('click', () => selectSurface(id));
    const toggle = document.querySelector(`#toggle-${id}-normals`);
    toggle.addEventListener('click', () => {
      const visible = toggle.getAttribute('aria-pressed') !== 'true';
      toggle.setAttribute('aria-pressed', String(visible)); model.setNormalsVisible(visible);
    });
    const origin = new THREE.Vector3();
    for (const [name, direction] of circleAxes) {
      const length = name === 'z' ? 2.65 : 1.8;
      model.group.add(new THREE.ArrowHelper(direction, origin, length, 0x94a3b8, 0.1, 0.05));
      if (id === 'graph' && name !== 'z') {
        model.group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
          direction.clone().multiplyScalar(-1.5), origin,
        ]), new THREE.LineBasicMaterial({ color: 0xb5bbc4 })));
      }
      addLabel(name, origin.clone().addScaledVector(direction, length + 0.15), '#475569', model.group).scale.multiplyScalar(1.4);
    }
  }
  addLabel('D', new THREE.Vector3(0.4, 0.3, 0.03), '#475569', extraSurfaces.graph.projection).scale.multiplyScalar(1.5);
  const projectionButton = document.querySelector('#toggle-graph-projection');
  projectionButton.addEventListener('click', () => {
    const visible = projectionButton.getAttribute('aria-pressed') !== 'true';
    projectionButton.setAttribute('aria-pressed', String(visible)); extraSurfaces.graph.setProjectionVisible(visible);
  });

  function selectTheorem(id) {
    const model = theoremModels[id]; model.setSelected(true);
    const exampleId = { green: 'green-unit-circle', stokes: 'stokes-hemisphere-disk', gauss: 'gauss-hemisphere' }[id];
    container.dataset.exampleId = exampleId;
    if (id === 'gauss') {
      const closed = model.getMode() === 'closed';
      document.querySelector('#gauss-close-disk').setAttribute('aria-pressed', String(closed));
      document.querySelector('#gauss-flux-summary').textContent = closed
        ? 'Closed surface · Hemisphere flux: +π; bottom disk flux: −π; net outward flux: 0.'
        : 'Open surface · Hemisphere flux: +π. Bottom disk not added.';
      description.textContent = closed
        ? 'The bottom disk closes the hemisphere. Blue normals point outward on the hemisphere and downward on the disk.'
        : 'Curved hemisphere only; the bottom is open. Blue normals point outward.';
    } else description.textContent = id === 'green' ? 'Selected: counterclockwise boundary C and the unit disk D.'
      : model.getMode() === 'hemisphere' ? 'Upper unit hemisphere: outward normals; boundary C is counterclockwise from +z.'
      : 'Replacement disk: upward normals; the same counterclockwise boundary C.';
    onSelect(exampleId);
  }
  for (const [id, model] of Object.entries(theoremModels)) {
    for (const [name, direction] of circleAxes) {
      const length = name === 'z' ? 1.7 : 1.6;
      model.group.add(new THREE.ArrowHelper(direction, new THREE.Vector3(), length, 0x94a3b8, 0.08, 0.04));
      addLabel(name, direction.clone().multiplyScalar(length + 0.15), '#64748b', model.group);
    }
    if (id !== 'gauss') addLabel('C', new THREE.Vector3(1.12,0,0), '#5d7599', model.group);
  }
  document.querySelector('#select-green').addEventListener('click', () => selectTheorem('green'));
  for (const mode of ['hemisphere','disk']) document.querySelector(`#stokes-${mode}`).addEventListener('click', () => {
    theoremModels.stokes.setMode(mode);
    for (const value of ['hemisphere','disk']) document.querySelector(`#stokes-${value}`).setAttribute('aria-pressed', String(value === mode));
    selectTheorem('stokes');
  });

  document.querySelector('#gauss-close-disk').addEventListener('click', () => {
    const model = theoremModels.gauss;
    model.setMode(model.getMode() === 'closed' ? 'open' : 'closed');
    selectTheorem('gauss');
  });

  const volumeRadius = document.querySelector('#volume-radius');
  function updateColumn(x,y) {
    const c = sphereVolume.setColumn(x,y);
    volumeRadius.value = c.r;
    document.querySelector('#volume-column-readout').textContent = `r = ${c.r.toFixed(2)} · top = ${c.top.toFixed(2)} · bottom = ${c.bottom.toFixed(2)} · height = ${c.height.toFixed(2)}`;
    document.querySelector('#volume-radius-value').textContent = c.r.toFixed(2);
  }
  volumeRadius.addEventListener('input', () => {
    const radius = Number(volumeRadius.value);
    updateColumn(radius*Math.SQRT1_2,radius*Math.SQRT1_2);
  });
  updateColumn(Math.SQRT1_2,Math.SQRT1_2);
  for(const method of ['double','triple']) document.querySelector(`#volume-${method}`).addEventListener('click',()=>{
    location.hash = `/sphere/volume/${method}`;
  });
  for(const [name,direction] of circleAxes) {
    sphereVolume.group.add(new THREE.ArrowHelper(direction,new THREE.Vector3(),2.65,0x94a3b8,0.11,0.055));
    sphereVolume.group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([direction.clone().multiplyScalar(-2.5),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xb5bbc4})));
    addLabel(name,direction.clone().multiplyScalar(2.85),'#64748b',sphereVolume.group).scale.multiplyScalar(1.4);
  }
  addLabel('D',new THREE.Vector3(-1,0.8,0.05),'#7d795f',sphereVolume.doubleView).scale.multiplyScalar(1.4);
  addLabel('ρ',new THREE.Vector3(0.85,0.85,0.85),'#465f85',sphereVolume.tripleView).scale.multiplyScalar(1.4);
  addLabel('φ',new THREE.Vector3(0.28,0.28,0.64),'#465f85',sphereVolume.tripleView).scale.multiplyScalar(1.3);
  addLabel('θ',new THREE.Vector3(0.9,0.25,0),'#7d795f',sphereVolume.tripleView).scale.multiplyScalar(1.3);
  function selectVolume() {
    const method = sphereVolume.getMode();
    container.dataset.exampleId = `sphere-volume-${method}`;
    description.textContent = method === 'double'
      ? 'The yellow disk is D in z = 0. The blue segment spans bottom to top; its length is the height.'
      : 'Dots represent samples throughout the full ball. The ray and arcs indicate spherical coordinates, not surface normals.';
    onSelect(`sphere-volume-${method}`);
  }

  function showModel(modelId) {
    const isVolume = modelId.startsWith('volume-');
    const keepVolumeCamera = isVolume && activeModel.startsWith('volume-');
    const unitHemisphereView = { target: [0,0,0.35], camera: [2.5,-3.1,2.5] };
    const models = {
      cube: { title: 'EXPLORE THE UNIT CUBE', domain: '[0, 1]³',
        hint: 'Drag to rotate · Click the edge or top face', label: 'Interactive unit cube',
        target: [0.5, 0.5, 0.5], camera: [2.25, -2.5, 2.1],
        prompt: 'Choose an edge, the top face, or the interior.' },
      circle: { title: 'EXPLORE THE UNIT CIRCLE', domain: 'x² + y² = 1',
        hint: 'Drag to rotate · Click the circular path', label: 'Interactive unit circle',
        target: [0, 0, 0], camera: [2, -2.4, 4.4],
        prompt: 'Follow the arrows counterclockwise, viewed from +z.' },
      cylinder: { title: 'EXPLORE THE CYLINDER', domain: 'R = 1 · 0 ≤ z ≤ 2',
        hint: 'Drag to rotate · Click the curved side', label: 'Interactive open cylinder side',
        target: [0, 0, 1], camera: [4.2, -5.2, 3.7], prompt: 'Curved side only; outward normals point away from the z-axis.' },
      graph: { title: 'EXPLORE A GRAPH SURFACE', domain: 'z = f(x, y)',
        hint: 'Drag to rotate · Click the surface above D', label: 'Interactive graph surface with xy projection',
        target: [0, 0, 0.6], camera: [4.5, -5.5, 4.5], prompt: 'D = [−1, 1] × [−1, 1]; blue unit normals point upward.' },
      green: { title: 'GREEN’S THEOREM', domain: 'Unit circle + disk',
        hint: 'Drag to rotate · Select C and D', label: 'Green theorem boundary and region',
        target: [0,0,0], camera: [1.7,-2.1,3.8], prompt: '' },
      stokes: { title: 'STOKES’ THEOREM', domain: 'R = 1',
        hint: 'Drag to rotate · Switch the spanning surface', label: 'Stokes theorem hemisphere and disk',
        ...unitHemisphereView, prompt: '' },
      gauss: { title: 'GAUSS’ DIVERGENCE THEOREM', domain: 'R = 1',
        hint: 'Drag to rotate · Close the hemisphere with a bottom disk', label: 'Gauss theorem hemisphere and closing disk',
        ...unitHemisphereView, prompt: '' },
      'volume-double': { title: 'SPHERE VOLUME · DOUBLE INTEGRAL', domain: 'R = 2',
        hint: 'Drag to rotate · Move r, or select a point on D', label: 'Sphere volume from vertical heights',
        target:[0,0,0],camera:[6,-7,5],prompt:'' },
      'volume-triple': { title: 'SPHERE VOLUME · TRIPLE INTEGRAL', domain: 'R = 2',
        hint: 'Drag to rotate · Explore the full interior', label: 'Sphere volume in spherical coordinates',
        target:[0,0,0],camera:[6,-7,5],prompt:'' },
      sphere: { title: 'EXPLORE THE SPHERE PATCH', domain: 'R = 2',
        hint: 'Drag to rotate · Click the curved surface', label: 'Interactive first-octant sphere surface',
        target: [0.65, 0.65, 0.85], camera: [4.6, 5.8, 4.6],
        prompt: 'Curved surface only: x, y, z ≥ 0.' },
    };
    const model = models[modelId];
    if (!model) throw new Error(`Unknown model: ${modelId}`);
    activeModel = modelId;
    sphereVolume.group.visible = isVolume;
    document.querySelector('#sphere-volume-controls').hidden = !isVolume;
    document.querySelector('#sphere-volume-legend').hidden = !isVolume;
    document.querySelector('#volume-column-controls').hidden = modelId !== 'volume-double';
    if(isVolume) {
      sphereVolume.setMode(modelId.endsWith('double') ? 'double' : 'triple');
      for(const method of ['double','triple']) document.querySelector(`#volume-${method}`).setAttribute('aria-pressed',String(modelId === `volume-${method}`));
      document.querySelector('#sphere-volume-legend').textContent = modelId === 'volume-double'
        ? 'Pale yellow: xy projection D. Slate segment: the full vertical height. The faint shell locates both hemispheres.'
        : 'Slate dots: interior volume samples. ρ: radial distance; φ: angle from +z; θ: angle from +x in the xy-plane.';
    }
    cubeGroup.visible = modelId === 'cube';
    circleGroup.visible = modelId === 'circle';
    spherePatch.group.visible = modelId === 'sphere';
    for (const [id, extra] of Object.entries(extraSurfaces)) extra.group.visible = id === modelId;
    for (const [id, model] of Object.entries(theoremModels)) model.group.visible = id === modelId;
    for (const id of ['cube', 'circle', 'sphere', 'cylinder', 'graph', 'green', 'stokes', 'gauss']) {
      document.querySelector(`#${id}-controls`).hidden = id !== modelId;
    }
    document.querySelector('#circle-legend').hidden = modelId !== 'circle';
    document.querySelector('#sphere-legend').hidden = modelId !== 'sphere';
    for (const id of ['cylinder', 'graph', 'green', 'stokes', 'gauss']) document.querySelector(`#${id}-legend`).hidden = modelId !== id;
    document.querySelector('#model-title').textContent = model.title;
    document.querySelector('#model-domain').textContent = model.domain;
    document.querySelector('#scene-hint').textContent = model.hint;
    document.querySelector('.explorer').setAttribute('aria-label', model.label);
    if (!keepVolumeCamera) {
      controls.target.set(...model.target);
      camera.position.set(...model.camera);
    }
    controls.update();
    onModelChange(modelId);
    if (isVolume) selectVolume();
    else if (theoremModels[modelId]) selectTheorem(modelId);
    else if (modelId === 'cube' && cubeSelection) selectExample(cubeSelection);
    else if (modelId === 'circle' && circleSelected) selectCircle();
    else if (modelId === 'sphere' && sphereSelected) selectSphere();
    else if (extraSelected[modelId]) selectSurface(modelId);
    else {
      delete container.dataset.exampleId;
      description.textContent = model.prompt;
    }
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
    if (activeModel.startsWith('volume-')) {
      if (activeModel === 'volume-double') {
        const hit = raycaster.intersectObject(sphereVolume.disk)[0];
        if (hit) updateColumn(hit.point.x,hit.point.y);
      }
      return;
    }
    if (activeModel === 'circle') {
      if (raycaster.intersectObject(circleLine).length) selectCircle();
      return;
    }
    if (theoremModels[activeModel]) {
      if (raycaster.intersectObjects(theoremModels[activeModel].pickables()).length) selectTheorem(activeModel);
      return;
    }
    if (extraSurfaces[activeModel]) {
      if (raycaster.intersectObject(extraSurfaces[activeModel].surface).length) selectSurface(activeModel);
      return;
    }
    if (activeModel === 'sphere') {
      if (raycaster.intersectObject(spherePatch.surface).length) selectSphere();
      return;
    }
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
    if (width <= 0 || height <= 0) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }).observe(container);
  document.querySelector('#loading').remove();
  for (const button of [...Object.values(buttons), curveButton, surfaceButton, normalButton, fieldButton]) button.disabled = false;
  document.querySelectorAll('#cylinder-controls button, #graph-controls button, #green-controls button, #stokes-controls button, #gauss-controls button').forEach(button => { button.disabled = false; });
  document.querySelectorAll('#sphere-volume-controls button, #sphere-volume-controls input').forEach(control=>{control.disabled=false;});
  function setActive(active) {
    controls.enabled = active;
    if (!active) { gesture = null; activePointers.clear(); }
    renderer.setAnimationLoop(active ? () => renderer.render(scene, camera) : null);
  }
  setActive(true);
  return { showModel, setActive };
}
