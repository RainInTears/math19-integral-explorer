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
let previousModelId;

function updatePanels(modelId) {
  document.querySelector('#sphere-volume-panel').hidden = !['volume-double','volume-triple'].includes(modelId);
  document.querySelector('#theorem-panel').hidden = !['green', 'stokes', 'gauss'].includes(modelId);
  document.querySelector('#circle-modes').hidden = !['circle','green'].includes(modelId);
  document.querySelector('#sphere-modes').hidden = !['sphere','stokes','gauss','volume-double','volume-triple'].includes(modelId);
  for (const link of document.querySelectorAll('.shape-modes a')) {
    if (link.dataset.model === modelId || (link.dataset.model === 'volume' && modelId.startsWith('volume-'))) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#card').hidden = modelId !== 'cube';
  document.querySelector('#circle-panel').hidden = modelId !== 'circle';
  document.querySelector('#sphere-panel').hidden = modelId !== 'sphere';
  for (const id of ['cylinder', 'graph']) document.querySelector(`#${id}-panel`).hidden = modelId !== id;
}
function selectExample(exampleId) {
  document.dispatchEvent(new CustomEvent('integral-example-selected', { detail: { exampleId } }));
  if (['sphere-volume-double','sphere-volume-triple'].includes(exampleId)) {
    const target = document.querySelector('#sphere-volume-panel');
    showExample(exampleId, target);
    if (exampleId === 'sphere-volume-triple') {
      const heading = document.createElement('h3'); heading.textContent = 'Why the spherical volume factor?';
      const note = document.createElement('p'); note.textContent = 'The local side lengths are radial thickness, polar-angle arc length, and azimuthal arc length. Their product gives the volume element.';
      target.append(heading,note,renderMath(String.raw`dV=d\rho\,(\rho\,d\phi)\,(\rho\sin\phi\,d\theta)`));
    }
    appendRelatedTopics(target,exampleId);
    const other = document.createElement('a'); other.className = 'library-back';
    other.href = exampleId.endsWith('double') ? '#/sphere/volume/triple' : '#/sphere/volume/double';
    other.textContent = exampleId.endsWith('double') ? 'Compare with the triple integral →' : 'Compare with the double integral →';
    target.append(other);
  }
  else if (['green-unit-circle','stokes-hemisphere-disk'].includes(exampleId)) showTheorem(exampleId);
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
  const modelId = ({ '/cube': 'cube', '/circle': 'circle', '/sphere': 'sphere', '/cylinder': 'cylinder', '/graph': 'graph', '/circle/green': 'green', '/sphere/stokes': 'stokes', '/sphere/gauss': 'gauss', '/sphere/volume/double': 'volume-double', '/sphere/volume/triple': 'volume-triple' })[route] || null;
  const keepVolumeView = modelId?.startsWith('volume-') && previousModelId?.startsWith('volume-');
  previousModelId = modelId;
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
  const title = { cube: 'Cube', circle: 'Unit circle', sphere: 'Sphere patch', cylinder: 'Cylinder', graph: 'Graph surface', green: 'Circle · Green’s Theorem', stokes: 'Sphere · Stokes’ Theorem', gauss: 'Sphere · Gauss’ Theorem', 'volume-double': 'Sphere · Volume', 'volume-triple': 'Sphere · Volume' }[modelId];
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
    'volume-double': 'The full radius-2 ball: sum vertical heights over its circular xy projection.',
    'volume-triple': 'The same full radius-2 ball: accumulate volume throughout its interior.',
    sphere: 'First octant of a radius-2 sphere: x, y, z ≥ 0.',
  }[modelId];
  if (!viewer) viewer = initScene(selectExample, { onModelChange: updatePanels });
  viewer.setActive(true);
  viewer.showModel(modelId);
  if (!keepVolumeView) {
    document.querySelector('#shape-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
window.addEventListener('hashchange', showRoute);
showRoute();
