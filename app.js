import { shapeSelectionExamples } from './examples.js';
import { appendRelatedTopics } from './topic-panel.js';
import { showContent } from './content-directory.js';
import { initScene } from './scene.js';
import { showExample } from './panel.js';
import { renderMath } from './math.js';
import { showTheorem } from './theorem-panel.js';
import { graphDefinition } from './surface-models.js';

// Existing cube math/cards remain owned by the panel module.
document.querySelector('.empty-formula').replaceChildren(renderMath(String.raw`L = \int_C 1\,ds`));
let viewer;

function updatePanels(modelId) {
  document.querySelector('#theorem-panel').hidden = !['green', 'stokes', 'gauss'].includes(modelId);
  document.querySelector('#circle-modes').hidden = !['circle','green'].includes(modelId);
  document.querySelector('#sphere-modes').hidden = !['sphere','stokes','gauss'].includes(modelId);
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
  else if (exampleId === 'gauss-hemisphere') {
    const target = document.querySelector('#theorem-panel');
    showExample(exampleId, target);
    appendRelatedTopics(target, exampleId);
  }
  else if (Object.hasOwn(shapeSelectionExamples, exampleId)) {
    const id = exampleId.slice('surface-'.length);
    const workedId = shapeSelectionExamples[exampleId];
    const target = document.querySelector(`#${id}-calculation`);
    showExample(workedId, target);
    appendRelatedTopics(target, workedId);
    document.querySelector(`#${id}-panel`).dataset.exampleId = workedId;
    document.querySelector(`#${id}-panel-status`).textContent = id === 'cylinder' ? 'Cylinder side selected.' : 'Graph surface selected.';
  }
  else if (exampleId.startsWith('cube-')) showExample(exampleId);
  else if (exampleId === 'line-circle-work') {
    showExample(exampleId, document.querySelector('#circle-panel'));
  } else if (exampleId === 'surface-sphere-flux') {
    showExample(exampleId, document.querySelector('#sphere-panel'));
  }
}

// Hash routes work on a plain static server, including reload, Back, and direct links.
function showRoute() {
  const route = location.hash.replace(/^#/, '') || '/';
  const modelId = ({ '/cube': 'cube', '/circle': 'circle', '/sphere': 'sphere', '/cylinder': 'cylinder', '/graph': 'graph', '/circle/green': 'green', '/sphere/stokes': 'stokes', '/sphere/gauss': 'gauss' })[route] || null;
  const isHome = !modelId;
  const isLibrary = route === '/topics' || route.startsWith('/topics/') || route === '/examples' || route.startsWith('/examples/');
  document.querySelector('#home-view').hidden = !isHome;
  document.querySelector('#shape-view').hidden = isHome;
  const shapesLink = document.querySelector('#nav-shapes');
  const topicsLink = document.querySelector('#nav-topics');
  shapesLink.removeAttribute('aria-current');
  topicsLink.removeAttribute('aria-current');
  if (isLibrary) topicsLink.setAttribute('aria-current', 'page');
  else shapesLink.setAttribute('aria-current', isHome ? 'page' : 'location');
  if (isHome) {
    viewer?.setActive(false);
    document.title = 'Integral Explorer · Math 19';
    const libraryHeading = showContent(route);
    if (route.startsWith('/examples/') || route.startsWith('/topics/')) document.title = `${libraryHeading.textContent} · Integral Explorer`;
    const heading = isLibrary ? libraryHeading : document.querySelector('#home-title');
    heading.focus({ preventScroll: true });
    if (isLibrary) document.querySelector('#home-content').scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  const title = { cube: 'Cube', circle: 'Unit circle', sphere: 'Sphere patch', cylinder: 'Cylinder', graph: 'Graph surface', green: 'Circle · Green’s Theorem', stokes: 'Sphere · Stokes’ Theorem', gauss: 'Sphere · Gauss’ Theorem' }[modelId];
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
    gauss: 'Close the upper unit hemisphere with a downward-oriented bottom disk to apply Gauss’ Theorem.',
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
