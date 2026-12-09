import { theoremExamples } from './theorem-examples.js';
import { showExample } from './panel.js';

// Preserve the theorem-only public interface and its original target.
export function showTheorem(exampleId) {
  if (!theoremExamples[exampleId]) return false;
  return showExample(exampleId, document.querySelector('#theorem-panel'));
}
