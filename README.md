# Integral Explorer

A local Math 19 prototype made with HTML, CSS, JavaScript, and Three.js. Select one representative edge, the top face (z = 1), or the whole interior of the unit cube.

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
- Click the blue edge to turn it blue and reveal the solution.
- Click the top face to highlight its area.
- Or use **Edge**, **Face**, and **Interior**. The buttons use the same selection function as direct picking. Interior selection uses its button.
- Each selection clears the previous highlight and displays its matching example.
- Dots in the interior view represent sample points throughout the volume; they are not extra selectable objects.
- Refresh the page to return to the initial state.
- On a narrow screen, scroll below the cube to read the card.

## Change the example

Open examples.js in a text editor. Change only the words between quotes, and keep the commas and brackets.

- `title`: card title.
- `question`: the problem statement.
- `steps`: solution steps, each with a title, a formula (`math`), and an explanation.
- `answer`: final answer; `answerLabel` optionally changes its heading.

Save, refresh the browser, and select the relevant part again. Formulas now use TeX inside String.raw backticks. Use an array of formula strings for separate lines. Changing the example content does not change the cube geometry.

## What each file does

- index.html: page structure and local library imports.
- style.css: colors, spacing, and phone layout.
- examples.js: editable math content.
- app.js: connects model selections to the solution panel.
- scene.js: model switching, labels, rotation, picking, and highlighting (3d-interaction).
- sphere-patch.js: the radius-2 first-octant curved surface, grid, normals, and field arrows.
- surface-models.js: cylinder and graph geometry; editable graph function and its derivatives.
- panel.js: looks up an example ID and renders its card (example-panel).
- math.js: renders TeX formulas with local KaTeX, including accessible MathML.
- vendor/: pinned Three.js 0.180.0 and KaTeX 0.16.22 with their original licenses and local math fonts.

The module and controls setup follows the [official Three.js installation guide](https://threejs.org/manual/pages/installation.html).

## Cube selection interface

scene.js reports cube-edge, cube-face, or cube-volume through the existing onSelect callback. app.js forwards the ID to panel.js. The selected edge lies from (0,0,0) to (1,0,0); the selected face is z = 1; the volume is the full [0,1]³ cube. Other edges and faces are not selectable.

examples.js includes short working examples for all three IDs. The optional answerLabel property customizes the result heading; existing edge examples keep the previous default. Kelly can replace these examples or expand their cards without changing the model callback.

## Verification

Actually run with the local Python preview server and checked through the browser:

### Rotation

Dragging visibly changed the cube's orientation. A drag beginning on the selectable edge left the card closed.

### Edge selection

Clicking the blue edge turned it blue and displayed the example. A pointer-capture conflict found in the first check was corrected, and direct selection was retested successfully.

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

Agreed IDs: cube-edge, cube-face, cube-volume, sphere-volume-double, sphere-volume-triple. cube-edge, cube-face, and cube-volume are implemented. The sphere IDs are reserved for later.

Coordinate this initial split with Kelly: commit it on 3d-interaction, open a pull request into main, then have Kelly update her branch from main before editing panel.js. No commit, push, or merge is performed by this refactor itself.

## Cube selection verification

The cube-selection changes were checked in the browser at 1200 × 900 and 390 × 844. Direct edge and top-face picking opened their matching cards. The Edge, Face, and Interior buttons updated the single active selection; keyboard Enter activated Face. Dragging across the top face rotated the cube without opening a card. The volume view displayed sample points throughout the transparent cube. Physical touchscreen and multi-touch behavior were not tested. JavaScript syntax checks and git diff --check passed.

## Formula formatting and neutral/blue theme

Formula strings use TeX, for example:

```js
math: String.raw`A = \int_0^1\int_0^1 1\,du\,dv = 1`
```

Use an array for multiple lines so bounds and derivatives remain readable on phones. math.js uses KaTeX with HTML for display and MathML for accessibility; see the [KaTeX API](https://katex.org/docs/api). Its files and fonts are stored locally, so no CDN is needed at runtime. Interface text uses system sans-serif fonts; mathematical symbols retain standard math fonts.

All 15 example formula lines passed strict KaTeX rendering checks. The double integral was visually checked, and the triple integral fit at a 390-pixel browser viewport. The formulas are not screenshots.

## Unit circle model: scene-only handoff

This branch adds the team notes’ unit-circle work example (Math HW Omega.pdf, pp. 2–3) as a 3D scene. The curve is x² + y² = 1 in z = 0. Dark-blue arrowheads show counterclockwise traversal when viewed from +z; lighter-blue arrows show F(x,y) = (−y,x), with lengths proportional to field magnitude. No filled disk is selected.

Click the circular path or use **Select circular path**. Selection calls the existing callback with `line-circle-work`. app.js also dispatches `integral-example-selected` with `event.detail.exampleId`; #scene exposes the current selection as data-example-id. The optional onModelChange callback reports cube or circle.

No circle explanation, worked solution, or topic directory is authored here. panel.js and examples.js are unchanged. While viewing the circle, the cube card is hidden and the circle-specific content mount is shown. Kelly can connect her card to line-circle-work through that mount.

Returning home and reopening Cube restores the previous cube selection and its existing card. This model is separate from the planned double/triple sphere-volume views.

Unit-circle verification: direct curve picking and keyboard/button selection reported line-circle-work; a drag did not select the curve. Switching to the cube restored its selected top face and card. Browser layouts were inspected at 1200 × 900 and 390 × 844. Numeric checks confirmed that the path tangent matches F on the unit circle and has positive z orientation. Physical phone touch and multi-touch were not tested.

## Home page and separate learning pages

The site now opens on a shape-selection home page. Click a shape card to enter its own learning view; use Back to home or browser Back/Forward to navigate. There are no cube/circle switch buttons inside the model. These are distinct hash routes within the same static site, so no backend or special hosting rewrite is required:

- `#/`: home and shape entries.
- `#/cube`: cube model and existing cube cards.
- `#/circle`: unit circle and its reserved card area.
- `#/sphere`: first-octant sphere surface and its reserved card area.
- `#/cylinder`: open cylinder side and its reserved card area.
- `#/graph`: function graph, xy projection D, and its reserved card area.
- `#/topics`: home scrolled to the examples/topics area.

Kelly owns the contents of these stable mounts:

- `#home-examples`, `data-content-slot="home-examples"`: home example entries.
- `#home-topics`, `data-content-slot="home-topics"`: home topic cards.
- `#card`, `data-content-slot="cube-panel"`: existing cube card renderer.
- `#circle-panel`, `data-content-slot="circle-panel"`: circle examples/topic cards.
- `#sphere-panel`, `data-content-slot="sphere-panel"`: sphere-surface examples/topic cards.

The placeholders reserve layout only; they are not completed topic content. panel.js and examples.js are unchanged by this navigation/UI change. The circle model still reports `line-circle-work`, and document receives `integral-example-selected` with `event.detail.exampleId`. app.js currently updates only selection status in the circle mount.

scene.js now returns `{ showModel, setActive }` from initScene. app.js owns routing; the 3D scene initializes only when a learning page is opened and stops rendering while the home page is visible. The existing callbacks remain available.

Home/navigation verification: inspected the homepage at 1200 × 1000 and 390 × 844, verified both shape entries, Back to home, browser Back/Forward, and a direct Circle-route reload. The home topic link scrolls to its reserved section. Mobile Circle selection reported line-circle-work while the unrelated cube card remained hidden. No horizontal overflow was observed. A fresh homepage creates no WebGL canvas; scene initialization is deferred until opening a shape. JavaScript syntax and diff checks passed. An independent visual review rated the initial design 8.7/10; its arrow-direction and active-navigation findings were corrected. Physical phone touch was not tested.


## First-octant sphere surface

Open `#/sphere` from the home page. The geometry follows the surface example on pp. 6–7 of the team’s Math HW Omega notes: x² + y² + z² = 4 with x, y, z ≥ 0. It shows only the curved surface, without coordinate-plane caps or a solid interior. The three boundary arcs meet at (2,0,0), (0,2,0), and (0,0,2).

Drag to rotate. Click the curved surface or use **Select curved surface** to highlight it. **Outward normals** and **Field F = 3k** independently show/hide two sets of arrows. Blue arrows represent unit normals n = (x,y,z)/2; dark gray arrows represent F = (0,0,3), always pointing along +z. Both use a common display scale, so field arrows have three times the length of the unit normals. Rotation changes their screen projection, not their mathematical direction.

Selection reports `surface-sphere-flux` through the existing `onSelect` callback and the document’s `integral-example-selected` event (`event.detail.exampleId`). `#scene` also receives `data-example-id="surface-sphere-flux"`. Kelly can listen for that ID and render her material into `#sphere-panel`; the current panel only confirms selection. No sphere solution has been added to panel.js or examples.js.

Sphere verification: browser checks covered direct surface picking, selection button, keyboard activation, rotation without accidental selection, independent arrow switches, direct-route reload, home navigation, and existing Cube/Circle selections. Desktop 1200 × 900 and narrow 390 × 844 layouts were inspected; the narrow layout had no horizontal overflow. Numeric geometry checks confirmed all 1,681 vertices lie on the radius-2 first-octant sphere, all 3,160 triangles face outward, normal arrows point radially outward, field arrows point along +z, and no caps are present. Physical phone touch and multi-touch were not tested.


## Cylinder and graph surfaces

These complete the three surface types in the supplied Surface Parametrizations reference: graph, cylinder, and sphere. The cylinder dimensions and graph function are illustrative choices; the reference does not specify a particular graph function or finite cylinder height.

- **Cylinder** (`#/cylinder`): x² + y² = 1, 0 ≤ z ≤ 2. Only the curved side is present; both ends are open. Blue unit normals point radially outward. Click the side or use **Select curved side**; **Outward normals** toggles the arrows.
- **Graph surface** (`#/graph`): z = 1 + 0.3 sin(1.5x) cos(1.2y) + 0.15x, over D = [−1,1] × [−1,1]. Blue unit normals follow (−fx,−fy,1), normalized to length 1. The gray region D lies in the xy plane; dashed boundary drops connect it to the graph. Only the graph is selectable. Use **Upward normals** and **Projection D** to toggle the two displays separately.

Both models support drag rotation without selecting on a drag. They retain their selection when switching between shape pages. They use the same document event as the existing models:

| Route | Example ID | Kelly’s card mount |
| --- | --- | --- |
| `#/cylinder` | `surface-cylinder` | `#cylinder-panel`, data-content-slot="cylinder-panel" |
| `#/graph` | `surface-graph` | `#graph-panel`, data-content-slot="graph-panel" |

The event is `integral-example-selected`, with the ID in `event.detail.exampleId`. These panels currently show selection status only. panel.js and examples.js remain unchanged; worked solutions belong to the content team.

To change the sample graph, edit `graphDefinition` near the top of **surface-models.js**. Update `formula` (the displayed text), `f` (the height), `fx`, and `fy` (its partial derivatives) together. Keep the height above the xy plane if you want the current separated-projection illustration. `min` and `max` set the square domain, but the domain labels in scene.js and index.html must also be updated if those bounds change. The home-card drawings are static SVG illustrations; update those in index.html if the new shape differs substantially. Cylinder radius and height are in `cylinderDefinition`; update the corresponding page/scene labels if changing them.

Verification: direct picking, buttons, keyboard activation, rotation without selection, normal toggles, and the graph projection toggle were checked in the browser. The graph home entry, direct routes, and reload were checked. Desktop 1200 × 1000 and narrow 390 × 844 layouts were inspected; the narrow graph page had no horizontal overflow. Numerical checks validated both meshes (2,401 vertices each), triangle orientation, graph partial derivatives, unit normals, selection color, and visibility controls. A vertical ray through the cylinder axis confirmed no end caps. Physical phone touch and multi-touch remain untested.


## Green and Stokes contributor modes

Source: the supplied four-page **Math HW Omega (1).pdf**, pp. 1–2 (Green) and pp. 3–4 (Stokes). These contributor-owned examples are separate from Kelly’s existing panel and content files.

- Open Circle, then **Green’s Theorem** (`#/circle/green`). The model shades the unit disk D and its counterclockwise boundary C. Gray arrows represent F = (−y/2,x/2), whose scalar curl is 1. The worked circulation is π. The original `#/circle` view retains F = (−y,x); the two fields are intentionally different.
- Open Sphere, then **Stokes · Unit hemisphere** (`#/sphere/stokes`). **Hemisphere** shows the outward-oriented upper unit hemisphere. **Disk** replaces it with an upward-oriented unit disk. The same counterclockwise boundary remains visible. Blue arrows on the surfaces represent unit normals, not F or curl F. Both surfaces give curl flux π for F = (−y/2,x/2,0). The original first-octant sphere remains radius 2 and is a separate example.

Both theorem modes open with their example selected so students can immediately read the complete worked solution. They support drag rotation, geometry picking, buttons, and keyboard activation. Switching the Stokes surface preserves the current camera angle. The explanatory Stokes/Gauss comparison describes the base disk’s opposite roles; this change does not implement Kelly’s Gauss example.

Edit **theorem-examples.js** to change the English questions, use cases, TeX formulas, solution steps, answers, conditions, and common mistakes. Each formula is a String.raw TeX string; use an array for multiple display lines. **theorem-panel.js** renders this content into `#theorem-panel` (`data-content-slot="green-stokes-panel"`). Kelly can later reuse the same content objects in her shared card template. Existing panel.js and examples.js are unchanged.

**theorem-models.js** contains the two models. **scene.js** reports `green-unit-circle` or `stokes-hemisphere-disk` through the existing selection callback. app.js sends the same `integral-example-selected` document event with `event.detail.exampleId`, and `#scene` receives the corresponding `data-example-id`. Shape mode links live in index.html. Topic-directory entries can link directly to the two routes above; the home content placeholders remain reserved for Kelly.

Verification: browser checks covered Green’s entry from Circle and its button, Stokes Hemisphere/Disk buttons and keyboard selection, rotation retaining the chosen Stokes surface, direct-route loading/reloading, correct example IDs, and returning to the original Circle and first-octant sphere modes. Desktop 1200 × 900 and narrow 390 × 844 layouts were inspected; neither theorem route overflowed horizontally at the narrow width, and the mobile solution text and formulas were reviewed. Every theorem TeX expression rendered successfully with local KaTeX. Numerical geometry checks verified the unit upper hemisphere, outward normals and winding, upward disk normals, unchanged boundary object, counterclockwise arrow directions, and Green field directions. Integrating projected mesh triangles gave approximately 3.13655, approaching π at the finite mesh resolution; the worked solution uses the exact integral. Physical phone touch and multi-touch were not tested.


## White watercolor visual design

The visual work on `codex/mathematical-atlas-design` uses a pure white page and the supplied slate / blue-gray / gray / pale lemon / gray-olive palette. The hero artwork is a decorative painterly image; the live title and links remain selectable HTML. Expressive system serif typography is limited to major headings, with sans-serif controls/explanations and the same local KaTeX mathematics.

`assets/watercolor-hero.jpg` is the selected locally stored image (approximately 309 KB); `assets/watercolor-hero.prompt.txt` records its built-in image-generation prompt. No external image/font service is required to load the page. `DESIGN.md` documents the current visual constraints and roles. Shape thumbnails retain native SVG geometry with lightly colored backgrounds; model colors are coordinated in scene.js, sphere-patch.js, surface-models.js, and theorem-models.js.

Desktop model panels remain visible while reading long solutions; narrow layouts stack the model above its card. Existing route, example ID, content-mount, and math interfaces are preserved. Browser checks covered 1280 × 900 and 390 × 844 layouts, cube selection and the Stokes surface switch. Physical phone touch was not tested. This visual branch has not been committed, pushed, merged, or published automatically.

## Unified worked examples library (Round 1)

The Worked Examples mount in Examples & Topics now groups ten complete solutions into four categories. `#/topics` opens the directory; `#/examples/<id>` opens a solution, including on reload. The “All worked examples” link returns to the directory. Native hash history supports Back and Forward. Unknown example IDs show a recovery link. The homepage hero, navigation, shape cards, and geometry are preserved.

`examples.js` is the shared registry, including the three existing cube entries. `mainExampleIds` specifies the ten directory entries; `exampleCategories` defines their grouping. Green and Stokes entries reference the original objects from `theorem-examples.js`; their questions, formulas, steps, answers, and cautions are not rewritten or copied. Their directory titles and related topics are added as metadata.

Main entries support `id`, `title` / `libraryTitle`, `category`, `topicIds`, `problem`, `use`, `formulas`, `parameters`, ordered `steps`, `answer`, `meaning`, `conditions`, `mistake`, `orientation`, `references`, and optional `modelRoute`. Content sections accept text or ordered `{text}` / `{math}` blocks, preserving prose and complete calculations together. Steps support these blocks through `content`, alongside the existing `math` and `explanation` fields. Existing `question`, `theorem`, `label`, and `answerLabel` fields remain compatible. Optional sections are omitted when absent. Inline TeX in prose uses `$...$`; display expressions use the shared strict KaTeX utility, which still defaults to display mode. No source-note Markdown file is fetched at runtime.

`showExample(id, target)` in `panel.js` renders any registered example into an element. Omitting `target` retains the original cube-card interface. `showTheorem(id)` retains the theorem-only interface and delegates to the same renderer. Circle and sphere-patch selections now display their full examples in their existing mounts. `integral-example-selected` and all selection IDs are unchanged. The cylinder mass example has no model link: its solid radius-2, height-3 cylinder differs from the existing open radius-1 side model. Likewise, the full solid sphere is not linked to the first-octant surface model.

| Example ID | Related topic IDs |
| --- | --- |
| `paraboloid-volume` | `double-integrals`, `cartesian-coordinates`, `polar-coordinates` |
| `cylinder-mass` | `triple-integrals`, `cylindrical-coordinates`, `variable-density` |
| `sphere-volume-triple` | `triple-integrals`, `spherical-coordinates` |
| `line-circle-work` | `curve-parametrization`, `vector-line-integrals` |
| `line-parabola` | `curve-parametrization`, `vector-line-integrals` |
| `surface-sphere-flux` | `surface-parametrization`, `surface-normals`, `flux` |
| `green-unit-circle` | `greens-theorem` |
| `ftli-potential` | `conservative-fields`, `potential-functions`, `ftli` |
| `stokes-hemisphere-disk` | `stokes-theorem` |
| `gauss-hemisphere` | `divergence-theorem` |

The reserved `sphere-volume-double` ID remains unimplemented. Cube IDs remain `cube-edge`, `cube-face`, and `cube-volume`, available through their existing model controls.

### Mathematical source and corrections

`WORKED_EXAMPLES_SOURCE.md` is the source for the eight newly authored entries; the existing theorem module remains authoritative for Green and Stokes. Complete display calculations are retained, including both Cartesian and polar paraboloid evaluations, the sphere-patch cross product and substitution, potential-function construction and verification, and each closed-surface / bottom-disk / curved-hemisphere flux calculation. Lecture references are retained without claiming independent verification of the unavailable original lecture files. Diagram production directions and editorial notes are not displayed.

No substantive mathematical correction was required beyond the restorations already recorded in the source file’s editorial notes. In particular, vector line integrals use vector displacement; the parabola uses dy = 2t dt; the sphere-patch cross product is outward; Gauss closes the surface with a downward disk; and spherical bounds cover the entire sphere. The source already includes the completed Cartesian evaluation and the corrected spherical heading. Added method guidance and cautions explain these existing choices.

### Round 1 verification

Local browser checks opened all ten entries and verified their answers and rendered step lists, category grouping, directory return via browser Back, and direct-link reload. All 154 display/inline expressions in the full registry passed strict local KaTeX parsing. At 390 × 844, all ten library cards had document width 390px; longer formulas scrolled inside their own containers. Desktop and mobile screenshots were reviewed. Cube Edge/Face/Interior, keyboard circle selection, sphere-patch selection, Green entry, and Stokes Hemisphere/Disk controls retained their IDs and correct answers. Browser console reported no errors. Syntax and whitespace checks passed. The theorem content and all geometry files remain unchanged.

Physical touch gestures and other browser engines have not been tested. Topic Cards, new 3D models, and a Gauss visualization remain outside this round.
