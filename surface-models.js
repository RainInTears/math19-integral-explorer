import * as THREE from 'three';

// Illustrative choices, not a worked problem from the team notes.
// Keep f, fx, and fy consistent when replacing the graph function.
export const graphDefinition = {
  formula: 'z = 1 + 0.3 sin(1.5x) cos(1.2y) + 0.15x',
  min: -1, max: 1,
  f: (x, y) => 1 + 0.3 * Math.sin(1.5 * x) * Math.cos(1.2 * y) + 0.15 * x,
  fx: (x, y) => 0.45 * Math.cos(1.5 * x) * Math.cos(1.2 * y) + 0.15,
  fy: (x, y) => -0.36 * Math.sin(1.5 * x) * Math.sin(1.2 * y),
};
export const cylinderDefinition = { radius: 1, height: 2 };

export function createSurfaceModel(kind) {
  const cylinder = kind === 'cylinder';
  if (!cylinder && kind !== 'graph') throw new Error(`Unknown surface: ${kind}`);
  const group = new THREE.Group(), normalsGroup = new THREE.Group();
  const projection = new THREE.Group();
  const { radius: R, height: H } = cylinderDefinition;
  const { min, max, f, fx, fy } = graphDefinition;
  const point = cylinder
    ? (u, v) => new THREE.Vector3(R * Math.cos(u * 2 * Math.PI), R * Math.sin(u * 2 * Math.PI), H * v)
    : (u, v) => { const x = min + (max - min) * u, y = min + (max - min) * v; return new THREE.Vector3(x, y, f(x, y)); };
  const normal = cylinder
    ? (p) => new THREE.Vector3(p.x / R, p.y / R, 0)
    : (p) => new THREE.Vector3(-fx(p.x, p.y), -fy(p.x, p.y), 1).normalize();
  const positions = [], normals = [], indices = [], count = 48;
  for (let i = 0; i <= count; i++) for (let j = 0; j <= count; j++) {
    const p = point(i / count, j / count), n = normal(p);
    positions.push(...p); normals.push(...n);
  }
  // u then v: X_theta × X_z is outward; X_x × X_y is upward.
  for (let i = 0; i < count; i++) for (let j = 0; j < count; j++) {
    const a = i * (count + 1) + j, b = a + count + 1, c = a + 1, d = b + 1;
    indices.push(a, b, c, b, d, c);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  const surface = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0x94a3b8,
    transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }));
  group.add(surface);
  const outline = new THREE.LineBasicMaterial({ color: 0x475569 });
  const grid = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.55 });
  function line(points, material = grid, parent = group) {
    parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
  }
  function parameterLine(axis, value, material) {
    line(Array.from({ length: 97 }, (_, i) => axis === 'u' ? point(value, i / 96) : point(i / 96, value)), material);
  }
  parameterLine('v', 0, outline); parameterLine('v', 1, outline);
  if (!cylinder) { parameterLine('u', 0, outline); parameterLine('u', 1, outline); }
  for (let k = 1; k < 8; k++) parameterLine('v', k / 8, grid);
  for (let k = cylinder ? 0 : 1; k < (cylinder ? 12 : 8); k++) parameterLine('u', k / (cylinder ? 12 : 8), grid);
  const samples = cylinder ? [[0.08, 0.35], [0.33, 0.7], [0.58, 0.35], [0.83, 0.7]]
    : [[0.25, 0.25], [0.25, 0.75], [0.75, 0.25], [0.75, 0.75]];
  for (const [u, v] of samples) {
    const p = point(u, v);
    normalsGroup.add(new THREE.ArrowHelper(normal(p), p, 0.5, 0x2563eb, 0.12, 0.065));
  }
  group.add(normalsGroup);
  if (!cylinder) {
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(max - min, max - min),
      new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
    plane.position.set((min + max) / 2, (min + max) / 2, 0);
    projection.add(plane);
    const corners = [[min,min],[max,min],[max,max],[min,max],[min,min]].map(([x,y]) => new THREE.Vector3(x,y,0));
    line(corners, outline, projection);
    for (const p of corners.slice(0,4)) {
      const drop = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p, new THREE.Vector3(p.x,p.y,f(p.x,p.y))]),
        new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.07, gapSize: 0.05 }));
      drop.computeLineDistances(); projection.add(drop);
    }
    group.add(projection);
  }
  return { group, surface, normalsGroup, projection,
    setSelected(selected) { surface.material.color.set(selected ? 0x2563eb : 0x94a3b8);
      surface.material.opacity = selected ? 0.34 : 0.26; outline.color.set(selected ? 0x2563eb : 0x475569); },
    setNormalsVisible(visible) { normalsGroup.visible = visible; },
    setProjectionVisible(visible) { projection.visible = visible; },
  };
}
