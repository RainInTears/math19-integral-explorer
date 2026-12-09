import { examples } from './examples.js';
import { renderMath } from './math.js';

const card = document.querySelector('#card');

// Public interface: Kelly can render any supported example by its ID.
function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}
export function showExample(exampleId) {
  const example = examples[exampleId];
  if (!example) {
    console.warn(`Unknown example ID: ${exampleId}`);
    return false;
  }
  card.replaceChildren(textElement('p', example.label, 'eyebrow'),
    textElement('h2', example.title), textElement('p', example.question));
  const steps = document.createElement('ol'); steps.className = 'steps';
  example.steps.forEach(step => {
    const li = document.createElement('li');
    li.append(textElement('h3', step.title), renderMath(step.math),
      textElement('p', step.explanation));
    steps.append(li);
  });
  const answer = document.createElement('div'); answer.className = 'answer';
  answer.append(textElement('span', example.answerLabel || 'EDGE LENGTH'), textElement('strong', example.answer));
  card.append(steps, answer);
  return true;
}
