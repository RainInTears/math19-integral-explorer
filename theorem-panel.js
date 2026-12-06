import { theoremExamples } from './theorem-examples.js';
import { renderMath } from './math.js';
function text(tag, value, className) {
  const el = document.createElement(tag); el.textContent = value;
  if (className) el.className = className; return el;
}
export function showTheorem(exampleId) {
  const example = theoremExamples[exampleId];
  if (!example) return false;
  const card = document.querySelector('#theorem-panel');
  if (card.dataset.exampleId === exampleId) return true;
  card.replaceChildren(text('p',example.label,'eyebrow'),text('h2',example.title),text('p',example.question),
    text('h3','When to use it'),text('p',example.use),renderMath(example.theorem));
  const steps = document.createElement('ol'); steps.className = 'steps';
  for (const step of example.steps) {
    const li = document.createElement('li');
    li.append(text('h3',step.title),renderMath(step.math),text('p',step.explanation));steps.append(li);
  }
  const result = document.createElement('div'); result.className = 'answer';
  result.append(text('span',example.answerLabel),text('strong',example.answer));
  card.append(steps,result,text('h3','Check the conditions'),text('p',example.conditions),
    text('h3','Common mistake'),text('p',example.mistake));
  if (example.orientation) card.append(text('h3','Stokes vs. Gauss: the disk direction'),text('p',example.orientation));
  card.dataset.exampleId = exampleId; return true;
}
