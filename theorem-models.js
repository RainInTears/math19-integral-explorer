import * as THREE from 'three';

// Green/Stokes share a unit boundary; Gauss reuses the same hemisphere and disk.
export function createTheoremModel(kind) {
  if (!['green', 'stokes', 'gauss'].includes(kind)) throw new Error(`Unknown theorem model: ${kind}`);
  const group = new THREE.Group(), boundary = new THREE.Group();
  const disk = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({
    color: 0x94a3b8, transparent: true, opacity: 0.23, side: THREE.DoubleSide, depthWrite: false,
  }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 128), new THREE.MeshBasicMaterial({ color: 0x475569 }));
  boundary.add(ring);
  const boundaryArrows = [];
  for (let i = 0; i < 4; i++) {
    const t = i * Math.PI / 2 + Math.PI / 6;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.047, 0.14, 12), ring.material);
    cone.position.set(Math.cos(t), Math.sin(t), 0);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-Math.sin(t), Math.cos(t), 0));
    cone.visible = kind !== 'gauss';
    boundaryArrows.push(cone); boundary.add(cone);
  }
  if (kind === 'gauss') disk.rotation.x = Math.PI; // Outward face of the closing disk is downward.
  group.add(disk, boundary);
  const hemisphere = new THREE.Group(), outward = new THREE.Group(), upward = new THREE.Group();
  // Three.js sphere polar angle starts at +y; rotate it to the mathematical +z axis.
  const hemi = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), disk.material.clone());
  hemi.geometry.rotateX(Math.PI / 2);
  hemisphere.add(hemi);
  const gridMaterial = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.6 });
  function curve(points) { hemisphere.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial)); }
  const point = (p, t) => new THREE.Vector3(Math.sin(p) * Math.cos(t), Math.sin(p) * Math.sin(t), Math.cos(p));
  for (let i = 1; i <= 5; i++) curve(Array.from({length:97}, (_,j) => point(i / 6 * Math.PI / 2,j / 96 * Math.PI * 2)));
  for (let i = 0; i < 12; i++) curve(Array.from({length:33}, (_,j) => point(j / 32 * Math.PI / 2,i / 12 * Math.PI * 2)));
  for (let i = 0; i < 4; i++) {
    const t = i * Math.PI / 2 + Math.PI / 4;
    const p = point(Math.PI / 3, t);
    outward.add(new THREE.ArrowHelper(p.clone().normalize(), p, 0.42, 0x5d7599, 0.1, 0.06));
    upward.add(new THREE.ArrowHelper(new THREE.Vector3(0,0,kind === 'gauss' ? -1 : 1), new THREE.Vector3(0.5*Math.cos(t),0.5*Math.sin(t),0),0.42,0x5d7599,0.1,0.06));
  }
  hemisphere.add(outward); group.add(hemisphere, upward);
  const field = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4, p = new THREE.Vector3(0.65*Math.cos(t),0.65*Math.sin(t),0);
    const f = new THREE.Vector3(-p.y / 2,p.x / 2,0);
    field.add(new THREE.ArrowHelper(f.clone().normalize(),p,f.length(),0x64748b,0.075,0.045));
  }
  field.visible = kind === 'green'; group.add(field);
  let mode = kind === 'gauss' ? 'open' : 'hemisphere';
  function setMode(value) {
    if (kind === 'gauss') {
      if (!['open', 'closed'].includes(value)) throw new Error(`Unknown Gauss surface: ${value}`);
      mode = value;
      hemisphere.visible = true;
      disk.visible = upward.visible = value === 'closed';
      return;
    }
    if (!['hemisphere','disk'].includes(value)) throw new Error(`Unknown Stokes surface: ${value}`);
    mode = value;
    hemisphere.visible = kind === 'stokes' && value === 'hemisphere';
    upward.visible = kind === 'stokes' && value === 'disk';
    disk.visible = kind === 'green' || value === 'disk';
  }
  setMode(mode);
  return {group, disk, hemi, hemisphere, boundary, boundaryArrows, ring, outward, upward, diskNormals: upward, field,
    setMode, getMode: () => mode,
    pickables: () => kind === 'gauss'
      ? [ring, hemi, ...(mode === 'closed' ? [disk] : [])]
      : [ring, kind === 'green' || mode === 'disk' ? disk : hemi],
    setSelected(selected) {
      ring.material.color.set(selected ? 0x5d7599 : 0x475569);
      for (const mesh of [disk,hemi]) { mesh.material.color.set(selected ? 0x5d7599 : 0x94a3b8); mesh.material.opacity = selected ? 0.33 : 0.23; }
    },
  };
}
