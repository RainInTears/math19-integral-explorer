// Edit the question, steps, and answer below. Math uses TeX inside String.raw`...`.
// For several formula lines, use an array of String.raw strings. Refresh after saving.
export const examples = {
  'cube-edge': {
    label: 'EDGE · (0, 0, 0) TO (1, 0, 0)',
    title: 'The length of one edge',
    question: 'Use a line integral to find the length of the edge from (0, 0, 0) to (1, 0, 0).',
    steps: [
      { title: 'Parameterize the edge', math: [String.raw`\mathbf{r}(t) = (t,0,0)`, String.raw`0 \le t \le 1`], explanation: 'As t goes from 0 to 1, we travel along the x-axis from one endpoint to the other.' },
      { title: 'Find the arc-length element', math: [String.raw`\mathbf{r}'(t) = (1,0,0)`, String.raw`\lVert\mathbf{r}'(t)\rVert = 1`, String.raw`ds = dt`], explanation: 'The speed is constant and equal to 1.' },
      { title: 'Integrate', math: String.raw`L = \int_0^1 1\,dt = 1`, explanation: 'The edge has length 1 unit.' },
    ],
    answer: '1 unit',
  },
  'cube-face': {
    label: 'FACE · TOP SQUARE, z = 1',
    title: 'The area of one face',
    question: 'Use a double integral to find the area of the top face of the unit cube.',
    steps: [
      { title: 'Describe the face', math: [String.raw`\mathbf{r}(u,v) = (u,v,1)`, String.raw`0 \le u,v \le 1`], explanation: 'The top face projects onto the unit square in the xy plane.' },
      { title: 'Find the area element', math: [String.raw`\lVert\mathbf{r}_u \times \mathbf{r}_v\rVert = 1`, String.raw`dS = du\,dv`], explanation: 'The face is flat. Each parameter square has the same area on the surface.' },
      { title: 'Integrate', math: String.raw`A = \int_0^1\!\int_0^1 1\,du\,dv = 1`, explanation: 'Accumulate area across the entire top square.' },
    ],
    answerLabel: 'FACE AREA',
    answer: '1 square unit',
  },
  'cube-volume': {
    label: 'INTERIOR · THE UNIT CUBE',
    title: 'The volume inside',
    question: 'Use a triple integral to find the volume of the unit cube.',
    steps: [
      { title: 'Describe the solid', math: [String.raw`W = [0,1]^3`, String.raw`0 \le x,y,z \le 1`], explanation: 'All three coordinates vary independently from 0 to 1.' },
      { title: 'Choose the volume element', math: String.raw`dV = dx\,dy\,dz`, explanation: 'The dots mark equally spaced sample points throughout the solid, not just its shell.' },
      { title: 'Integrate', math: String.raw`V = \int_0^1\!\int_0^1\!\int_0^1 1\,dx\,dy\,dz = 1`, explanation: 'Accumulate volume throughout the whole cube.' },
    ],
    answerLabel: 'CUBE VOLUME',
    answer: '1 cubic unit',
  },
};
