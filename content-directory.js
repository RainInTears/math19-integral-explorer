import { exampleCategories } from './examples.js';
import { topics } from './topics.js';
import { showLibrary } from './example-library.js';
import { renderTopicCard, showTopic } from './topic-panel.js';
import { textElement } from './panel.js';

const sections = { examples: document.querySelector('#examples-section'), topics: document.querySelector('#topics-section') };
const state = { section: 'examples', category: exampleCategories[0] };
try {
  const saved = JSON.parse(sessionStorage.getItem('integral-directory'));
  if (saved && ['examples', 'topics', null].includes(saved.section)) state.section = saved.section;
  if (saved && exampleCategories.includes(saved.category)) state.category = saved.category;
} catch { /* Storage is optional; in-memory navigation still works. */ }
let mode = 'directory';
function save() {
  try { sessionStorage.setItem('integral-directory', JSON.stringify(state)); } catch { /* Optional storage. */ }
}
for (const [name, section] of Object.entries(sections)) {
  section.querySelector('summary').addEventListener('click', () => {
    requestAnimationFrame(() => {
      if (mode === 'directory' && section.open) section.querySelector('summary').scrollIntoView({ block: 'start' });
    });
  });
  section.addEventListener('toggle', () => {
    if (mode !== 'directory') return;
    if (section.open) {
      sections[name === 'topics' ? 'examples' : 'topics'].open = false;
      state.section = name;
    } else if (!Object.values(sections).some(item => item.open)) state.section = null;
    save();
  });
}
function renderTopicDirectory() {
  const mount = document.querySelector('#home-topics'); mount.replaceChildren();
  const controls = document.createElement('div'); controls.className = 'topic-categories';
  controls.setAttribute('role', 'group'); controls.setAttribute('aria-label', 'Topic categories');
  const grid = document.createElement('div'); grid.className = 'topic-grid'; grid.id = 'topic-category-cards';
  const heading = textElement('h3', state.category); heading.id = 'topic-category-title';
  grid.setAttribute('aria-labelledby', heading.id);
  function update() {
    heading.textContent = state.category;
    grid.replaceChildren(...Object.values(topics).filter(topic => topic.category === state.category).map(renderTopicCard));
    for (const button of controls.children) button.setAttribute('aria-pressed', String(button.textContent === state.category));
  }
  for (const category of exampleCategories) {
    const button = textElement('button', category); button.type = 'button';
    button.setAttribute('aria-controls', grid.id);
    button.addEventListener('click', () => { state.category = category; save(); update(); });
    controls.append(button);
  }
  update(); mount.append(controls, heading, grid);
}
export function showContent(route) {
  const exampleId = route.startsWith('/examples/') ? route.slice('/examples/'.length) : null;
  const topicId = route.startsWith('/topics/') ? route.slice('/topics/'.length) : null;
  mode = exampleId !== null ? 'example' : topicId !== null ? 'topic' : 'directory';
  for (const [name, section] of Object.entries(sections)) {
    section.hidden = mode !== 'directory' && name !== (mode === 'topic' ? 'topics' : 'examples');
    section.querySelector('summary').hidden = mode !== 'directory';
    section.classList.toggle('detail-view', mode !== 'directory');
  }
  if (mode === 'example') {
    sections.examples.open = true;
    return showLibrary(exampleId);
  }
  if (mode === 'topic') {
    sections.topics.open = true;
    const topic = Object.hasOwn(topics, topicId) ? topics[topicId] : null;
    if (topic) { state.category = topic.category; state.section = 'topics'; save(); }
    return showTopic(topicId);
  }
  if (route === '/examples') { state.section = 'examples'; save(); }
  showLibrary(); renderTopicDirectory();
  for (const [name, section] of Object.entries(sections)) section.open = state.section === name;
  return state.section ? sections[state.section].querySelector('summary') : document.querySelector('#content-title');
}
