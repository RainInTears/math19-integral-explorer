import katex from './vendor/katex/katex.mjs';

// Each array entry is a separate display line, so bounds stay readable on phones.
export function renderMath(formula) {
  const block = document.createElement('div');
  block.className = 'math';
  const lines = Array.isArray(formula) ? formula : [formula];
  for (const tex of lines) {
    const line = document.createElement('div');
    line.className = 'math-line';
    katex.render(tex, line, {
      displayMode: true,
      throwOnError: true,
      output: 'htmlAndMathml',
      strict: 'error',
      trust: false,
    });
    block.append(line);
  }
  return block;
}
