# One edge, one integral

A local Math 19 prototype made with HTML, CSS, JavaScript, and Three.js. Only the edge from (0,0,0) to (1,0,0) is selectable.

## Open the preview

Requires Python 3 and a modern browser with WebGL enabled. On this Mac, open Terminal and paste these two lines:

```sh
cd '/Users/elenax./Documents/GitHub/math19-integral-explorer'
python3 -m http.server 8000 --bind 127.0.0.1
```

On another Mac, replace the first line with the path where you cloned this repository. You can find that folder in GitHub Desktop using Repository → Show in Finder.

Keep that Terminal window open, then visit http://127.0.0.1:8000 in your browser. Press Control+C in Terminal to stop the preview. If port 8000 is busy, use 8001 in both places. Double-clicking index.html does not work reliably because this project uses JavaScript modules.

This is a static file preview server, not an application backend. Nothing is published. The Three.js files are already in vendor/, so the page needs no CDN or package installation.

## Try it

- Drag inside the cube area to rotate the view.
- Click the blue edge to turn it gold and reveal the solution.
- Or press **Select this edge**. The button uses the same selection function.
- Refresh the page to return to the initial state.
- On a narrow screen, scroll below the cube to read the card.

## Change the example

Open examples.js in a text editor. Change only the words between quotes, and keep the commas and brackets.

- Line 5: card title.
- Line 6: question.
- Lines 8–10: the three solution steps. Each has a title, a formula (`math`), and an explanation.
- Line 12: final answer.

Save, refresh the browser, and select the edge again. `\n` inside a formula starts a new line. Changing these words does not change the cube or the edge geometry.

## What each file does

- index.html: page structure and local library imports.
- style.css: colors, spacing, and phone layout.
- examples.js: editable math content.
- app.js: connects model selections to the solution panel.
- scene.js: the cube, labels, rotation, picking, and highlighting (3d-interaction).
- panel.js: looks up an example ID and renders its card (example-panel).
- vendor/: pinned Three.js 0.180.0 and OrbitControls, with the original MIT license.

The module and controls setup follows the [official Three.js installation guide](https://threejs.org/manual/pages/installation.html).

## Later: add one clickable face

No face selection is implemented yet. When you are ready:

1. Copy the `cube-edge` object inside examples.js, call the copy `cube-face`, and replace its question and solution.
2. In scene.js, create a `THREE.PlaneGeometry(1, 1)` mesh at `(0.5, 0.5, 1)` for the top face, z = 1. Give its material `side: THREE.DoubleSide` so it can be selected from either side.
3. In the existing pointerup handler, keep the drag check first. After checking the edge, raycast against the new face. Test the edge first so it has priority where the two meet.
4. When the face is hit, highlight its material and call `onSelect('cube-face')`. app.js forwards that ID to the panel, reusing the card without copying its rendering code.

## Verification

Actually run with the local Python preview server and checked through the browser:

### Rotation

Dragging visibly changed the cube's orientation. A drag beginning on the selectable edge left the card closed.

### Edge selection

Clicking the blue edge turned it gold and displayed the example. A pointer-capture conflict found in the first check was corrected, and direct selection was retested successfully.

### Button

The button selected the edge and displayed the same solution, including at a 390 × 844 browser viewport.

### Solution card

Verified the parameterization, derivative, ds = dt, integral, and answer. Inspected the card at desktop width (1120 × 850) and phone width (390 × 844).

### Limits

Phone-width testing used desktop browser resizing, not a physical phone. Real touchscreen gestures, multi-touch cancellation, and other browsers were not verified. The JavaScript files passed syntax checks. Use the command above to start a preview from your own clone. The browser verification described here was performed on the source prototype before it was copied into this repository.

## Shared model–panel interface

The model reports an example ID through a callback. It does not import panel.js or examples.js:

```js
// scene.js: after highlighting the selected object
onSelect('cube-edge');
```

The panel exports a function that accepts the same ID:

```js
// panel.js: Kelly can call this without waiting for new model features
showExample('cube-edge');
```

app.js connects them with `initScene(showExample)`. Example content is stored as `examples['cube-edge']` in examples.js. Unknown IDs log a warning and keep the current card unchanged.

Agreed IDs: cube-edge, cube-face, cube-volume, sphere-volume-double, sphere-volume-triple. Only cube-edge is implemented now. Add the content and model support before using the other IDs.

Coordinate this initial split with Kelly: commit it on 3d-interaction, open a pull request into main, then have Kelly update her branch from main before editing panel.js. No commit, push, or merge is performed by this refactor itself.
