import { initScene } from './scene.js';
import { showExample } from './panel.js';
import { renderMath } from './math.js';

// Existing cube math/cards remain owned by the panel module.
document.querySelector('.empty-formula').replaceChildren(renderMath(String.raw`L = \int_C 1\,ds`));
let viewer;

function updatePanels(modelId) {
  document.querySelector('#card').hidden = modelId !== 'cube';
  document.querySelector('#circle-panel').hidden = modelId !== 'circle';
}
function selectExample(exampleId) {
  document.dispatchEvent(new CustomEvent('integral-example-selected', { detail: { exampleId } }));
  if (exampleId.startsWith('cube-')) showExample(exampleId);
  else if (exampleId === 'line-circle-work') {
    document.querySelector('#circle-panel-status').textContent = 'Circular path selected.';
  }
}

// Hash routes work on a plain static server, including reload, Back, and direct links.
function showRoute() {
  const route = location.hash.replace(/^#/, '') || '/';
  const modelId = route === '/cube' ? 'cube' : route === '/circle' ? 'circle' : null;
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
  const title = modelId === 'cube' ? 'Cube' : 'Unit circle';
  document.title = `${title} · Integral Explorer`;
  document.querySelector('#shape-title').textContent = title;
  document.querySelector('#shape-breadcrumb').textContent = title.toUpperCase();
  document.querySelector('#shape-summary').textContent = modelId === 'cube'
    ? 'Explore an edge, a face, and the interior.'
    : 'Explore the curve, its direction, and the vector field.';
  if (!viewer) viewer = initScene(selectExample, { onModelChange: updatePanels });
  viewer.setActive(true);
  viewer.showModel(modelId);
  document.querySelector('#shape-title').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', showRoute);
showRoute();
