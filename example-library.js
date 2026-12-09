import { appendRelatedTopics } from './topic-panel.js';
import { examples, mainExampleIds, exampleCategories } from './examples.js';
import { showExample, textElement } from './panel.js';

export const topicLabels = {
  'double-integrals': 'Double integrals', 'triple-integrals': 'Triple integrals',
  'cartesian-coordinates': 'Cartesian coordinates', 'polar-coordinates': 'Polar coordinates',
  'cylindrical-coordinates': 'Cylindrical coordinates', 'spherical-coordinates': 'Spherical coordinates',
  'variable-density': 'Variable density', 'curve-parametrization': 'Curve parametrization',
  'vector-line-integrals': 'Vector line integrals', 'surface-parametrization': 'Surface parametrization',
  'surface-normals': 'Surface normals', flux: 'Flux', 'greens-theorem': 'Green’s Theorem',
  'stokes-theorem': 'Stokes’ Theorem', 'conservative-fields': 'Conservative fields',
  'potential-functions': 'Potential functions', ftli: 'FTLI', 'divergence-theorem': 'Gauss’ Divergence Theorem',
};
export function showLibrary(exampleId) {
  const mount = document.querySelector('#home-examples');
  mount.replaceChildren();
  if (exampleId) {
    const back = textElement('a', '← All worked examples', 'library-back');
    back.href = '#/examples'; mount.append(back);
    const card = document.createElement('article'); mount.append(card);
    if (!Object.hasOwn(examples, exampleId)) {
      card.append(textElement('h2', 'Example not found'), textElement('p', 'Choose an example from the directory.'));
    } else {
      showExample(exampleId, card);
      const example = examples[exampleId];
      if (example.modelRoute) {
        const model = textElement('a', 'Explore the associated shape', 'library-back');
        model.href = `#${example.modelRoute}`; card.append(model);
      }
      appendRelatedTopics(card, exampleId);
    }
  } else {
    mount.append(textElement('h2', 'Worked Examples'));
    for (const category of exampleCategories) {
      const group = document.createElement('section');
      group.append(textElement('h3', category));
      const list = document.createElement('ul'); list.className = 'example-directory';
      for (const id of mainExampleIds.filter(id => examples[id].category === category)) {
        const example = examples[id];
        const li = document.createElement('li');
        const link = textElement('a', example.libraryTitle || example.title);
        link.href = `#/examples/${id}`;
        link.append(textElement('span', example.topicIds.map(id => topicLabels[id]).join(' · '), 'example-topics'));
        li.append(link); list.append(li);
      }
      group.append(list); mount.append(group);
    }
  }
  const heading = mount.querySelector('h2'); heading.tabIndex = -1;
  return heading;
}
