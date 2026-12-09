import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from '../vendor/three.module.js';
import { examples } from '../examples.js';
import { topics } from '../topics.js';
import { exampleTopicIds, topicExampleIds } from '../topic-relations.js';

const source = fs.readFileSync(new URL('../theorem-models.js', import.meta.url), 'utf8');
const resolved = source.replace("from 'three'", `from '${new URL('../vendor/three.module.js', import.meta.url).href}'`);
const { createTheoremModel } = await import(`data:text/javascript;base64,${Buffer.from(resolved).toString('base64')}`);
const direction = arrow => new THREE.Vector3(0, 1, 0).applyQuaternion(arrow.quaternion);
function close(actual, expected, tolerance = 1e-12) { assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≈ ${expected}`); }

test('Gauss closes with both surfaces and excludes its hidden disk from picking when reopened', () => {
  const model = createTheoremModel('gauss');
  assert.equal(model.getMode(), 'open');
  assert.equal(model.hemisphere.visible, true);
  assert.equal(model.disk.visible, false);
  assert.equal(model.diskNormals.visible, false);
  assert.ok(!model.pickables().includes(model.disk));
  model.setMode('closed');
  assert.equal(model.hemisphere.visible, true);
  assert.equal(model.disk.visible, true);
  assert.equal(model.diskNormals.visible, true);
  assert.ok(model.pickables().includes(model.hemi));
  assert.ok(model.pickables().includes(model.disk));
  model.setMode('open');
  assert.equal(model.hemisphere.visible, true);
  assert.equal(model.disk.visible, false);
  assert.ok(!model.pickables().includes(model.disk));
  assert.throws(() => model.setMode('disk'));
  assert.equal(model.getMode(), 'open');
});

test('Gauss downward disk normals and Stokes upward normals have independent state and materials', () => {
  const gauss = createTheoremModel('gauss'), stokes = createTheoremModel('stokes');
  stokes.setMode('disk'); gauss.setMode('closed');
  for (const arrow of gauss.diskNormals.children) close(direction(arrow).z, -1);
  for (const arrow of stokes.upward.children) close(direction(arrow).z, 1);
  gauss.group.updateMatrixWorld(true); stokes.group.updateMatrixWorld(true);
  const diskDirection = model => new THREE.Vector3(0,0,1).transformDirection(model.disk.matrixWorld);
  close(diskDirection(gauss).z, -1); close(diskDirection(stokes).z, 1);
  for (const arrow of gauss.outward.children) {
    close(direction(arrow).dot(arrow.position.clone().normalize()), 1);
  }
  gauss.setMode('open');
  assert.equal(stokes.getMode(), 'disk');
  assert.equal(stokes.hemisphere.visible, false);
  assert.equal(stokes.disk.visible, true);
  stokes.setMode('hemisphere');
  assert.equal(stokes.hemisphere.visible, true);
  assert.equal(stokes.disk.visible, false);
  assert.equal(gauss.getMode(), 'open');
  assert.notEqual(gauss.disk.material, stokes.disk.material);
  gauss.setSelected(true);
  close(stokes.disk.material.opacity, .23);
  close(gauss.disk.material.opacity, .33);
});

test('Gauss uses identical geometry, grid and styles without Stokes circulation arrows', () => {
  const gauss = createTheoremModel('gauss'), stokes = createTheoremModel('stokes');
  for (const key of ['hemi', 'disk']) {
    assert.deepEqual(gauss[key].geometry.attributes.position.array, stokes[key].geometry.attributes.position.array);
    assert.deepEqual(gauss[key].geometry.index.array, stokes[key].geometry.index.array);
    assert.equal(gauss[key].material.color.getHex(), stokes[key].material.color.getHex());
    assert.equal(gauss[key].material.side, THREE.DoubleSide);
    assert.equal(gauss[key].material.depthWrite, false);
    assert.equal(gauss[key].material.transparent, true);
    close(gauss[key].material.opacity, stokes[key].material.opacity);
  }
  const grids = model => model.hemisphere.children.filter(child => child.isLine);
  assert.equal(grids(gauss).length, 17);
  grids(gauss).forEach((line, i) => {
    assert.deepEqual(line.geometry.attributes.position.array, grids(stokes)[i].geometry.attributes.position.array);
    close(line.material.opacity, .6);
  });
  assert.ok(gauss.boundaryArrows.every(arrow => !arrow.visible));
  assert.ok(stokes.boundaryArrows.every(arrow => arrow.visible));
  assert.equal(gauss.ring.visible, true);
  assert.equal(gauss.field.visible, false);
});

test('ray picking reaches the closed Gauss disk from below and hemisphere from above', () => {
  const model = createTheoremModel('gauss'); model.setMode('closed'); model.group.updateMatrixWorld(true);
  const below = new THREE.Raycaster(new THREE.Vector3(.2, 0, -1), new THREE.Vector3(0,0,1));
  const above = new THREE.Raycaster(new THREE.Vector3(.2, 0, 2), new THREE.Vector3(0,0,-1));
  assert.equal(below.intersectObjects(model.pickables())[0].object, model.disk);
  assert.equal(above.intersectObjects(model.pickables())[0].object, model.hemi);
  model.setMode('open');
  assert.ok(below.intersectObjects(model.pickables()).every(hit => hit.object !== model.disk));
});

test('mesh flux signs approach +π and −π, while existing Gauss routes and relations resolve', () => {
  const model = createTheoremModel('gauss'); model.setMode('closed'); model.group.updateMatrixWorld(true);
  function flux(mesh) {
    const position = mesh.geometry.attributes.position, index = mesh.geometry.index.array;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    let sum = 0;
    for (let i = 0; i < index.length; i += 3) {
      a.fromBufferAttribute(position,index[i]).applyMatrix4(mesh.matrixWorld);
      b.fromBufferAttribute(position,index[i+1]).applyMatrix4(mesh.matrixWorld);
      c.fromBufferAttribute(position,index[i+2]).applyMatrix4(mesh.matrixWorld);
      sum += b.sub(a).cross(c.sub(a)).z / 2;
    }
    return sum;
  }
  close(flux(model.hemi), Math.PI, .01);
  close(flux(model.disk), -Math.PI, .01);
  // Existing sphere and disk use different segment counts; finite mesh errors differ.
  close(flux(model.hemi) + flux(model.disk), 0, .01);
  assert.equal(examples['gauss-hemisphere'].modelRoute, '/sphere/gauss');
  assert.equal(topics['divergence-theorem'].model.route, '/sphere/gauss');
  assert.ok(exampleTopicIds['gauss-hemisphere'].includes('divergence-theorem'));
  assert.ok(topicExampleIds['divergence-theorem'].includes('gauss-hemisphere'));
});
