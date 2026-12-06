import { initScene } from './scene.js';
import { showExample } from './panel.js';
import { renderMath } from './math.js';
import { showTheorem } from './theorem-panel.js';
import { graphDefinition } from './surface-models.js';

// Existing cube math/cards remain owned by the panel module.
document.querySelector('.empty-formula').replaceChildren(renderMath(String.raw`L = \int_C 1\,ds`));
let viewer;

function updatePanels(modelId) {
  document.querySelector('#theorem-panel').hidden = !['green', 'stokes'].includes(modelId);
  document.querySelector('#circle-modes').hidden = !['circle','green'].includes(modelId);
  document.querySelector('#sphere-modes').hidden = !['sphere','stokes'].includes(modelId);
  for (const link of document.querySelectorAll('.shape-modes a')) {
    if (link.dataset.model === modelId) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#card').hidden = modelId !== 'cube';
  document.querySelector('#circle-panel').hidden = modelId !== 'circle';
  document.querySelector('#sphere-panel').hidden = modelId !== 'sphere';
  for (const id of ['cylinder', 'graph']) document.querySelector(`#${id}-panel`).hidden = modelId !== id;
}
function selectExample(exampleId) {
  document.dispatchEvent(new CustomEvent('integral-example-selected', { detail: { exampleId } }));
  if (['green-unit-circle','stokes-hemisphere-disk'].includes(exampleId)) showTheorem(exampleId);
  else if (['surface-cylinder', 'surface-graph'].includes(exampleId)) {
    const id = exampleId.slice('surface-'.length);
    document.querySelector(`#${id}-panel-status`).textContent = id === 'cylinder' ? 'Cylinder side selected.' : 'Graph surface selected.';
  }
  else if (exampleId.startsWith('cube-')) showExample(exampleId);
  else if (exampleId === 'line-circle-work') {
    document.querySelector('#circle-panel-status').textContent = 'Circular path selected.';
  } else if (exampleId === 'surface-sphere-flux') {
    document.querySelector('#sphere-panel-status').textContent = 'Curved sphere surface selected.';
  }
}

// Hash routes work on a plain static server, including reload, Back, and direct links.
function showRoute() {
  const route = location.hash.replace(/^#/, '') || '/';
  const modelId = ({ '/cube': 'cube', '/circle': 'circle', '/sphere': 'sphere', '/cylinder': 'cylinder', '/graph': 'graph', '/circle/green': 'green', '/sphere/stokes': 'stokes' })[route] || null;
  const isHome = !modelId;
  document.querySelector('#home-view').hidden = !isHome;
  document.querySelector('#shape-view').hidden = isHome;
  const shapesLink = document.querySelector('#nav-shapes');
  const topicsLink = document.querySelector('#nav-topics');
  shapesLink.removeAttribute('aria-current');
  topicsLink.removeAttribute('aria-current');
  if (route === '/topics') topicsLink.setAttribute('aria-current', 'page');
  else shapesLink.setAttribute('aria-current', isHome ? 'page' : 'location');
  if (isHome) {
    viewer?.setActive(false);
    document.title = 'Integral Explorer · Math 19';
    const heading = document.querySelector(route === '/topics' ? '#content-title' : '#home-title');
    heading.focus({ preventScroll: true });
    if (route === '/topics') document.querySelector('#home-content').scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  const title = { cube: 'Cube', circle: 'Unit circle', sphere: 'Sphere patch', cylinder: 'Cylinder', graph: 'Graph surface', green: 'Circle · Green’s Theorem', stokes: 'Sphere · Stokes’ Theorem' }[modelId];
  document.title = `${title} · Integral Explorer`;
  document.querySelector('#shape-title').textContent = title;
  document.querySelector('#shape-breadcrumb').textContent = title.toUpperCase();
  document.querySelector('#shape-summary').textContent = {
    cube: 'Explore an edge, a face, and the interior.',
    circle: 'Explore the curve, its direction, and the vector field.',
    cylinder: 'An open cylinder: x² + y² = 1, with 0 ≤ z ≤ 2.',
    graph: `An illustrative graph above D: ${graphDefinition.formula}.`,
    green: 'A counterclockwise boundary and the scalar curl over its enclosed region.',
    stokes: 'Replace the upper unit hemisphere with a disk. Keep the same oriented boundary.',
    sphere: 'First octant of a radius-2 sphere: x, y, z ≥ 0.',
  }[modelId];
  if (!viewer) viewer = initScene(selectExample, { onModelChange: updatePanels });
  viewer.setActive(true);
  viewer.showModel(modelId);
  document.querySelector('#shape-title').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', showRoute);
showRoute();
