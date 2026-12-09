import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { topics } from '../topics.js';
import { examples, mainExampleIds, exampleCategories } from '../examples.js';
import { exampleTopicIds, topicExampleIds, topicAliases } from '../topic-relations.js';
import katex from '../vendor/katex/katex.mjs';

const source = fs.readFileSync(new URL('../TOPIC_CARDS_SOURCE.md', import.meta.url), 'utf8');

test('nineteen source topics retain their IDs, category counts, and mathematical content', () => {
  const ids = [...source.matchAll(/^ID: `([^`]+)`/gm)].map(match => match[1]);
  assert.deepEqual(Object.keys(topics), ids);
  assert.deepEqual(exampleCategories.map(category => Object.values(topics).filter(t => t.category === category).length), [6, 3, 4, 6]);
  const sections = source.split(/^## /m).slice(1);
  for (const section of sections) {
    const id = section.match(/ID: `([^`]+)`/)[1];
    const quick = section.split('### Quick Review\n')[1].split('### Full Details')[0];
    const details = section.split('### Full Details\n')[1].split('### Related examples')[0];
    const record = topics[id];
    for (const value of Object.values(record.quick)) assert.ok(quick.includes(value), `${id}: quick text retained`);
    for (const match of details.matchAll(/\$\$([\s\S]*?)\$\$/g)) {
      assert.ok(record.details.some(block => block.math === match[1].trim()), `${id}: full display formula retained`);
    }
    const normalizeProse = value => value.replace(/\s|:/g, '');
    const sourceProse = details.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\*\*/g, '').replace(/^\d+\.\s/gm, '');
    const storedProse = record.details.map(block => block.text || block.heading || block.items?.join(' ') || '').join(' ');
    assert.equal(normalizeProse(storedProse), normalizeProse(sourceProse), `${id}: complete detail prose retained`);
    assert.ok(!JSON.stringify(record).includes('Diagram / model'));
  }
});

test('every relation resolves and is bidirectional, including legacy density and cube examples', () => {
  for (const [exampleId, ids] of Object.entries(exampleTopicIds)) {
    assert.ok(Object.hasOwn(examples, exampleId));
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) {
      assert.ok(Object.hasOwn(topics, id));
      assert.ok(topicExampleIds[id].includes(exampleId));
    }
  }
  for (const [topicId, ids] of Object.entries(topicExampleIds)) {
    for (const id of ids) assert.ok(exampleTopicIds[id].includes(topicId));
  }
  assert.equal(topicAliases['variable-density'], 'triple-integrals');
  assert.ok(!exampleTopicIds['cylinder-mass'].includes('variable-density'));
  assert.deepEqual(topicExampleIds['scalar-line-integrals'], ['cube-edge']);
  assert.deepEqual(topicExampleIds['scalar-surface-integrals'], ['cube-face', 'surface-cylinder-scalar']);
  assert.equal(mainExampleIds.length, 10);
  assert.ok(!mainExampleIds.includes('cube-face'));
});

test('all topic formulas render under the same strict KaTeX settings as the app', () => {
  let count = 0;
  function formula(tex) {
    katex.renderToString(tex, { throwOnError: true, strict: 'error', trust: false, output: 'htmlAndMathml' }); count++;
  }
  function walk(value, key) {
    if (typeof value === 'string') {
      if (key === 'math') formula(value);
      else if (key === 'formula') formula(value.slice(2, -2));
      else for (const match of value.matchAll(/\$([^$]+)\$/g)) formula(match[1]);
    } else if (Array.isArray(value)) value.forEach(v => walk(v, key));
    else if (value && typeof value === 'object') Object.entries(value).forEach(([k, v]) => walk(v, k));
  }
  walk(topics);
  assert.equal(count, 153);
});

test('visualization routes use existing models and reuse exactly one new SVG', () => {
  const routes = new Set(['/cube', '/circle', '/sphere', '/cylinder', '/graph', '/circle/green', '/sphere/stokes', '/sphere/gauss']);
  for (const topic of Object.values(topics)) {
    if (topic.model) assert.ok(routes.has(topic.model.route));
    if (topic.diagram) assert.ok(fs.existsSync(new URL(`../${topic.diagram}`, import.meta.url)));
  }
  assert.equal(topics['greens-theorem'].model.route, '/circle/green');
  assert.equal(topics['stokes-theorem'].model.route, '/sphere/stokes');
  assert.equal(topics['divergence-theorem'].model.route, '/sphere/gauss');
  assert.equal(topics['conservative-fields'].diagram, topics.ftli.diagram);
  assert.equal(new Set(Object.values(topics).filter(t => t.diagram).map(t => t.diagram)).size, 1);
});
