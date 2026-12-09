import katex from './vendor/katex/katex.mjs';

// Each array entry is a separate display line, so bounds stay readable on phones.
export function renderMath(formula, { displayMode = true } = {}) {
  const block = document.createElement(displayMode ? 'div' : 'span');
  block.className = displayMode ? 'math' : 'math-inline';
  const lines = Array.isArray(formula) ? formula : [formula];
  for (const tex of lines) {
    const line = document.createElement(displayMode ? 'div' : 'span');
    line.className = displayMode ? 'math-line' : 'math-inline-line';
    // Display formulas can be wider than a phone; allow keyboard scrolling.
    if (displayMode) line.tabIndex = 0;
    katex.render(tex, line, {
      displayMode,
      throwOnError: true,
      output: 'htmlAndMathml',
      strict: 'error',
      trust: false,
    });
    block.append(line);
  }
  return block;
}
