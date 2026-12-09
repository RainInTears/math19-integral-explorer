import { examples } from './examples.js';
import { topics } from './topics.js';

// Reconcile the legacy density tag with the source's mass application topic.
export const topicAliases = { 'variable-density': 'triple-integrals' };
export const exampleTopicIds = Object.fromEntries(Object.entries(examples).map(([id, example]) => [id,
  [...new Set((example.topicIds || []).map(topic => topicAliases[topic] || topic))],
]));
// The source adds associations such as surface normals for Stokes and Gauss.
for (const topic of Object.values(topics)) {
  for (const id of topic.exampleIds) {
    if (!Object.hasOwn(examples, id)) throw new Error(`Unknown example: ${id}`);
    if (!exampleTopicIds[id].includes(topic.id)) exampleTopicIds[id].push(topic.id);
  }
}
for (const ids of Object.values(exampleTopicIds)) {
  for (const id of ids) if (!Object.hasOwn(topics, id)) throw new Error(`Unknown topic: ${id}`);
}
export const topicExampleIds = Object.fromEntries(Object.keys(topics).map(topicId => [topicId,
  Object.keys(examples).filter(id => exampleTopicIds[id].includes(topicId)),
]));
