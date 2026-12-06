import * as THREE from 'three';

// Team notes, pp. 6–7: radius 2, first octant, curved surface only.
export function spherePoint(phi, theta) {
  return new THREE.Vector3(2 * Math.sin(phi) * Math.cos(theta),
    2 * Math.sin(phi) * Math.sin(theta), 2 * Math.cos(phi));
}

export function createSpherePatch() {
  const group = new THREE.Group();
  const positions = [], normals = [], indices = [];
  const segments = 40;
  for (let i = 0; i <= segments; i++) {
    for (let j = 0; j <= segments; j++) {
      const point = spherePoint(i / segments * Math.PI / 2, j / segments * Math.PI / 2);
      positions.push(point.x, point.y, point.z);
      normals.push(point.x / 2, point.y / 2, point.z / 2);
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * (segments + 1) + j;
      const b = a + segments + 1, c = a + 1, d = b + 1;
      // X_phi × X_theta points outward. Skip the collapsed polar triangle.
      if (i > 0) indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  const surface = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    color: 0x94a3b8, transparent: true, opacity: 0.24,
    side: THREE.DoubleSide, depthWrite: false,
  }));
  group.add(surface);

  function curve(points, material) {
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material);
    group.add(line);
    return line;
  }
  const outlineMaterial = new THREE.LineBasicMaterial({ color: 0x475569 });
  const gridMaterial = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });
  // Three boundary arcs; no coordinate-plane caps or base disk are added.
  for (const theta of [0, Math.PI / 2]) {
    curve(Array.from({ length: 65 }, (_, i) => spherePoint(i / 64 * Math.PI / 2, theta)), outlineMaterial);
  }
  curve(Array.from({ length: 65 }, (_, i) => spherePoint(Math.PI / 2, i / 64 * Math.PI / 2)), outlineMaterial);
  for (let k = 1; k < 6; k++) {
    const angle = k / 6 * Math.PI / 2;
    curve(Array.from({ length: 49 }, (_, i) => spherePoint(angle, i / 48 * Math.PI / 2)), gridMaterial);
    curve(Array.from({ length: 49 }, (_, i) => spherePoint(i / 48 * Math.PI / 2, angle)), gridMaterial);
  }

  const normalArrows = new THREE.Group(), fieldArrows = new THREE.Group();
  for (const phi of [Math.PI / 6, Math.PI / 3]) {
    for (const theta of [Math.PI / 6, Math.PI / 3]) {
      const point = spherePoint(phi, theta);
      const normal = point.clone().normalize();
      // A common scale factor preserves |F| = 3 times |n| = 1.
      normalArrows.add(new THREE.ArrowHelper(normal, point, 0.32, 0x5d7599, 0.09, 0.055));
      fieldArrows.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), point,
        0.96, 0x334155, 0.13, 0.07));
    }
  }
  group.add(normalArrows, fieldArrows);
  return {
    group, surface,
    setSelected(selected) {
      surface.material.color.set(selected ? 0x5d7599 : 0x94a3b8);
      surface.material.opacity = selected ? 0.34 : 0.24;
      outlineMaterial.color.set(selected ? 0x5d7599 : 0x475569);
    },
    setNormalsVisible(visible) { normalArrows.visible = visible; },
    setFieldVisible(visible) { fieldArrows.visible = visible; },
  };
}
