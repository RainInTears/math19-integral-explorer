// Edit this object to change the question and solution. Refresh the browser to see edits.
export const examples = {
  'cube-edge': {
    label: 'EDGE · (0, 0, 0) TO (1, 0, 0)',
    title: 'The length of one edge',
    question: 'Use a line integral to find the length of the edge from (0, 0, 0) to (1, 0, 0).',
    steps: [
      { title: 'Parameterize the edge', math: 'r(t) = (t, 0, 0),  0 ≤ t ≤ 1', explanation: 'As t goes from 0 to 1, we travel along the x-axis from one endpoint to the other.' },
      { title: 'Find the arc-length element', math: 'r′(t) = (1, 0, 0)\n|r′(t)| = 1,  so ds = dt', explanation: 'The speed is constant and equal to 1.' },
      { title: 'Integrate', math: 'L = ∫₀¹ 1 dt = 1', explanation: 'The edge has length 1 unit.' },
    ],
    answer: '1 unit',
  },
};
