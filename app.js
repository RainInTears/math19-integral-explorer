import { initScene } from './scene.js';
import { showExample } from './panel.js';
import { renderMath } from './math.js';

// Use the same typesetter for the introduction and the example cards.
document.querySelector('.empty-formula').replaceChildren(renderMath(String.raw`L = \int_C 1\,ds`));

// Connect model selections to the card using a shared example ID.
initScene(showExample);
