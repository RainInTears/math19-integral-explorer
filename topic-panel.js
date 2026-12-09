import { topics } from './topics.js';
import { examples } from './examples.js';
import { topicExampleIds, exampleTopicIds } from './topic-relations.js';
import { renderMath } from './math.js';
import { textElement } from './panel.js';

function link(label, href) {
  const a = textElement('a', label); a.href = href; return a;
}
export function appendExampleLinks(target, topicId) {
  const ids = topicExampleIds[topicId];
  if (!ids.length) return;
  const nav = document.createElement('nav'); nav.className = 'topic-example-links';
  nav.setAttribute('aria-label', `Worked examples for ${topics[topicId].title}`);
  for (const id of ids) nav.append(link(`View example: ${examples[id].libraryTitle || examples[id].title}`, `#/examples/${id}`));
  target.append(nav);
}
export function appendRelatedTopics(target, exampleId) {
  const ids = exampleTopicIds[exampleId];
  if (!ids?.length) return;
  const section = document.createElement('section'); section.className = 'related-topics';
  section.append(textElement('h3', 'Related topics'));
  const list = document.createElement('ul');
  for (const id of ids) {
    const li = document.createElement('li');
    li.append(link(topics[id].title, `#/topics/${id}`)); list.append(li);
  }
  section.append(list); target.append(section);
}
export function renderTopicCard(topic) {
  const card = document.createElement('article'); card.className = 'topic-card'; card.dataset.topicId = topic.id;
  card.append(textElement('h3', topic.title), textElement('p', topic.quick.idea, 'topic-idea'));
  const formula = topic.quick.formula.match(/^\$\$([\s\S]*)\$\$$/)[1];
  card.append(renderMath(formula));
  const method = textElement('p', topic.quick.method); method.prepend(textElement('strong', 'Method: '));
  const caution = textElement('p', topic.quick.caution); caution.prepend(textElement('strong', 'Keep in mind: '));
  card.append(method, caution);
  const details = link('View details →', `#/topics/${topic.id}`);
  details.setAttribute('aria-label', `View details: ${topic.title}`);
  card.append(details); appendExampleLinks(card, topic.id);
  return card;
}
export function showTopic(topicId) {
  const mount = document.querySelector('#home-topics'); mount.replaceChildren();
  mount.append(link('← All topic cards', '#/topics'));
  const article = document.createElement('article'); article.className = 'topic-detail';
  mount.append(article);
  const topic = Object.hasOwn(topics, topicId) ? topics[topicId] : null;
  const heading = textElement('h2', topic?.title || 'Topic not found'); heading.tabIndex = -1;
  article.append(heading);
  if (!topic) {
    article.append(textElement('p', 'Choose a topic from the directory.')); return heading;
  }
  article.dataset.topicId = topicId;
  const formula = topic.quick.formula.match(/^\$\$([\s\S]*)\$\$$/)[1];
  const normalize = value => value.replace(/\s/g, '').replace(/[.,]$/, '');
  if (!topic.details.some(block => block.math && normalize(block.math) === normalize(formula))) article.append(renderMath(formula));
  for (const block of topic.details) {
    if (block.heading) article.append(textElement('h3', block.heading));
    if (block.text) article.append(textElement('p', block.text));
    if (block.math) article.append(renderMath(block.math));
    if (block.items) {
      const list = document.createElement('ol');
      for (const item of block.items) list.append(textElement('li', item));
      article.append(list);
    }
  }
  if (topic.diagram) {
    const figure = document.createElement('figure'); const img = document.createElement('img');
    img.src = topic.diagram;
    img.alt = 'Three directed paths from A = (0, 0) to B = (1, 2). For F = (2x + y, 2y + x), each path has work integral 7.';
    img.width = 720; img.height = 360;
    const viewport = document.createElement('div'); viewport.className = 'topic-diagram';
    viewport.tabIndex = 0; viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-label', 'Path independence diagram; scroll horizontally on narrow screens');
    viewport.append(img);
    figure.append(viewport, textElement('figcaption', 'For F = (2x + y, 2y + x), every path from A = (0, 0) to B = (1, 2) gives the same work: 7.'));
    article.append(figure);
  }
  appendExampleLinks(article, topicId);
  if (topic.model) {
    article.append(textElement('p', topic.model.context), link('Explore the associated shape →', `#${topic.model.route}`));
  }
  return heading;
}
