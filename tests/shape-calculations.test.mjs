import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { examples, mainExampleIds, shapeSelectionExamples } from '../examples.js';
import { exampleTopicIds, topicExampleIds } from '../topic-relations.js';
import katex from '../vendor/katex/katex.mjs';

// Resolve the browser import-map entry for Node without editing the model module.
const source = fs.readFileSync(new URL('../surface-models.js', import.meta.url), 'utf8');
const resolved = source.replace("from 'three'", `from '${new URL('../vendor/three.module.js', import.meta.url).href}'`);
const { cylinderDefinition, graphDefinition, createSurfaceModel } = await import(`data:text/javascript;base64,${Buffer.from(resolved).toString('base64')}`);

test('shape calculations keep legacy selection IDs and stay outside the ten main examples', () => {
  assert.deepEqual(mainExampleIds, ['paraboloid-volume', 'cylinder-mass', 'sphere-volume-triple', 'line-circle-work', 'line-parabola', 'surface-sphere-flux', 'green-unit-circle', 'ftli-potential', 'stokes-hemisphere-disk', 'gauss-hemisphere']);
  assert.equal(shapeSelectionExamples['surface-cylinder'], 'surface-cylinder-scalar');
  assert.equal(shapeSelectionExamples['surface-graph'], 'surface-graph-flux');
  for (const id of Object.values(shapeSelectionExamples)) {
    assert.ok(Object.hasOwn(examples, id));
    assert.ok(!mainExampleIds.includes(id));
    for (const topicId of exampleTopicIds[id]) assert.ok(topicExampleIds[topicId].includes(id));
  }
  assert.deepEqual(exampleTopicIds['surface-cylinder-scalar'], ['scalar-surface-integrals', 'surface-parametrization']);
  assert.deepEqual(exampleTopicIds['surface-graph-flux'], ['surface-parametrization', 'surface-normals', 'flux']);
  assert.equal(examples['surface-cylinder-scalar'].modelRoute, '/cylinder');
  assert.equal(examples['surface-graph-flux'].modelRoute, '/graph');
});

test('cylinder dimensions and numerical scalar integral agree with 28π/3', () => {
  assert.deepEqual(cylinderDefinition, { radius: 1, height: 2 });
  const { radius: R, height: h } = cylinderDefinition;
  // Simpson quadrature integrates the substituted quadratic exactly.
  const f = z => 2 * Math.PI * R * (R * R + z * z);
  const integral = h / 6 * (f(0) + 4 * f(h / 2) + f(h));
  assert.ok(Math.abs(integral - 28 * Math.PI / 3) < 1e-12);
  assert.equal(examples['surface-cylinder-scalar'].answer, '28π/3');
  const positions = createSurfaceModel('cylinder').surface.geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    assert.ok(Math.abs(Math.hypot(positions.getX(i), positions.getY(i)) - R) < 1e-6);
    assert.ok(positions.getZ(i) >= 0 && positions.getZ(i) <= h);
  }
});

test('graph equations match the model and upward mesh flux equals projected area 4', () => {
  const { f, fx, fy, min, max } = graphDefinition;
  assert.equal(min, -1); assert.equal(max, 1);
  for (const [x, y] of [[-1,-1], [0,0], [.3,-.6], [1,1]]) {
    assert.ok(Math.abs(f(x,y) - (1 + .3 * Math.sin(1.5*x) * Math.cos(1.2*y) + .15*x)) < 1e-12);
    const step = 1e-5;
    assert.ok(Math.abs(fx(x,y) - (f(x+step,y)-f(x-step,y))/(2*step)) < 1e-9);
    assert.ok(Math.abs(fy(x,y) - (f(x,y+step)-f(x,y-step))/(2*step)) < 1e-9);
  }
  const geometry = createSurfaceModel('graph').surface.geometry;
  const p = geometry.attributes.position, indices = geometry.index.array;
  let flux = 0;
  for (let i = 0; i < indices.length; i += 3) {
    const [a,b,c] = indices.slice(i, i+3);
    const crossZ = (p.getX(b)-p.getX(a))*(p.getY(c)-p.getY(a)) - (p.getY(b)-p.getY(a))*(p.getX(c)-p.getX(a));
    assert.ok(crossZ > 0, 'each mesh triangle faces upward');
    flux += crossZ / 2;
  }
  assert.ok(Math.abs(flux - 4) < 1e-12);
  assert.equal(examples['surface-graph-flux'].answer, '4');
});

test('all new display and inline formulas render with strict local KaTeX', () => {
  let count = 0;
  function formula(tex) { katex.renderToString(tex, {strict:'error',throwOnError:true,trust:false}); count++; }
  function walk(value, key) {
    if (typeof value === 'string') {
      if (['math', 'formulas'].includes(key)) formula(value);
      else for (const match of value.matchAll(/\$([^$]+)\$/g)) formula(match[1]);
    } else if (Array.isArray(value)) value.forEach(v => walk(v, key));
    else if (value && typeof value === 'object') Object.entries(value).forEach(([k,v]) => walk(v,k));
  }
  for (const id of Object.values(shapeSelectionExamples)) walk(examples[id]);
  assert.ok(count >= 20);
});
