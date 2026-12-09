import { examples } from './examples.js';
import { renderMath } from './math.js';

export function textElement(tag, value, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  // Source prose uses $...$ for inline TeX. Never interpret content as HTML.
  String(value).split(/\$([^$]+)\$/g).forEach((part, index) => {
    element.append(index % 2 ? renderMath(part, { displayMode: false }) : document.createTextNode(part));
  });
  return element;
}
function appendContent(target, content) {
  if (!content) return;
  if (typeof content === 'string') target.append(textElement('p', content));
  else for (const block of content) {
    if (block.text) target.append(textElement('p', block.text));
    if (block.math) target.append(renderMath(block.math));
  }
}
function section(card, title, content) {
  if (!content) return;
  card.append(textElement('h3', title));
  appendContent(card, content);
}
// Existing showExample(id) still targets the cube card. Any container is supported.
export function showExample(exampleId, target = document.querySelector('#card')) {
  const example = examples[exampleId];
  if (!example || !target) {
    console.warn(`Unknown example ID or missing target: ${exampleId}`);
    return false;
  }
  target.replaceChildren();
  target.classList.add('worked-example');
  target.dataset.exampleId = exampleId;
  if (example.label) target.append(textElement('p', example.label, 'eyebrow'));
  target.append(textElement('h2', example.libraryTitle || example.title));
  section(target, 'Problem', example.problem || example.question);
  section(target, 'When to use it', example.use);
  if (example.formulas || example.theorem) {
    target.append(textElement('h3', 'Relevant formulas'), renderMath(example.formulas || example.theorem));
  }
  section(target, 'Parameters, region, bounds, and orientation', example.parameters);
  const steps = document.createElement('ol'); steps.className = 'steps';
  for (const step of example.steps) {
    const li = document.createElement('li');
    li.append(textElement('h3', step.title));
    if (step.math) li.append(renderMath(step.math));
    appendContent(li, step.content || step.explanation);
    steps.append(li);
  }
  target.append(steps);
  const answer = document.createElement('div'); answer.className = 'answer';
  answer.append(textElement('span', example.answerLabel || (exampleId === 'cube-edge' ? 'EDGE LENGTH' : 'FINAL ANSWER')), textElement('strong', example.answer));
  target.append(answer);
  section(target, 'Meaning of the answer', example.meaning);
  section(target, 'Check the conditions', example.conditions);
  section(target, 'Common mistake', example.mistake);
  section(target, 'Stokes and Gauss: the disk direction', example.orientation);
  if (example.references) for (const ref of example.references) target.append(textElement('p', ref, 'example-reference'));
  return true;
}
