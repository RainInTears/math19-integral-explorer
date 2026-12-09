# Historical development notes

These notes preserve the earlier implementation history and verification records. Some entries describe older states of the project. For the current website, team responsibilities, and setup, use the [project README](../README.md).

---

# Integral Explorer

An interactive Math 19 study website made with HTML, CSS, JavaScript, and Three.js, with shape explorers, worked examples, and topic cards.

## Public website

[Open Integral Explorer](https://rainintears.github.io/math19-integral-explorer/)

No login is required. The repository is public, and GitHub Pages serves the site from the root of the main branch.

## Open the preview

Requires Python 3 and a modern browser with WebGL enabled. On this Mac, open Terminal and paste these two lines:

```sh
cd '/Users/elenax./Documents/GitHub/math19-integral-explorer'
python3 -m http.server 8000 --bind 127.0.0.1
```

On another Mac, replace the first line with the path where you cloned this repository. You can find that folder in GitHub Desktop using Repository → Show in Finder.

Keep that Terminal window open, then visit http://127.0.0.1:8000 in your browser. Press Control+C in Terminal to stop the preview. If port 8000 is busy, use 8001 in both places. Double-clicking index.html does not work reliably because this project uses JavaScript modules.

This is a static file preview server, not an application backend. It serves a local copy; the public version is linked above. The Three.js files are already in vendor/, so the page needs no CDN or package installation.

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

## Topic cards and cross-navigation (Round 2)

The existing Examples & Topics area now has two collapsible sections. Opening one closes the other; both may be collapsed. Worked Examples retain their blue styling and ten-entry directory. Topic Cards use white cards, sage formula panels and local sage link accents, with one selected category visible at a time. Cards form two columns above 760px and one column on phones. No homepage hero, shape card, geometry, or worked solution content was changed.

`topics.js` contains the nineteen source records: stable ID, title, category, Quick Review fields, flexible Full Details blocks, source example associations, and optional model/diagram metadata. `topic-panel.js` renders these records through the existing text/KaTeX helpers. Source headings and ordered instructions remain semantic sections and lists; implementation notes and diagram instructions are excluded. No source Markdown is fetched at runtime. The requested sage theme takes precedence over the source introduction's older blue-formula styling instruction.

`content-directory.js` owns section/category controls and remembers choices in memory and, when available, session storage. `#/topics` restores the directory selection; `#/topics/<id>` opens a separate topic detail view. `#/examples` explicitly returns to the worked-example directory, while all existing `#/examples/<id>` routes remain valid. Direct loads, reloads, Back and Forward use the existing hash router. Detail pages focus their title, and scrolling keeps the content heading and return link available. Unknown topic/example IDs show a directory recovery link.

`topic-relations.js` reconciles the existing example tags with the source associations once, then derives both navigation directions. `variable-density` aliases to `triple-integrals`; it is not a twentieth card. The source adds normals/flux associations for Stokes and Gauss. Verified cube edge and face calculations are reachable by example route for scalar line and scalar surface integrals, while staying outside the ten main directory entries. Related topics appear only at the end of worked-example detail cards, after all calculations, references and the existing associated-shape link.

| Topic ID | Worked example IDs | Existing visualization route |
| --- | --- | --- |
| `double-integrals` | `paraboloid-volume` | `#/cube` (face area context) |
| `cartesian-coordinates` | `paraboloid-volume` | `#/cube` |
| `polar-coordinates` | `paraboloid-volume` | `#/circle/green` (unit disk context) |
| `triple-integrals` | `cylinder-mass`, `sphere-volume-triple` | `#/cube` (interior context) |
| `cylindrical-coordinates` | `cylinder-mass` | `#/cylinder` (coordinate context, not the mass solid) |
| `spherical-coordinates` | `sphere-volume-triple` | `#/sphere` (angular context, not the full ball) |
| `curve-parametrization` | `line-circle-work`, `line-parabola` | `#/circle` |
| `scalar-line-integrals` | `cube-edge` | `#/cube` |
| `vector-line-integrals` | `line-circle-work`, `line-parabola` | `#/circle` |
| `surface-parametrization` | `surface-sphere-flux` | `#/sphere` |
| `surface-normals` | `surface-sphere-flux`, `stokes-hemisphere-disk`, `gauss-hemisphere` | `#/sphere/stokes` |
| `scalar-surface-integrals` | `cube-face` | `#/cube` |
| `flux` | `surface-sphere-flux`, `gauss-hemisphere` | `#/sphere` |
| `conservative-fields` | `ftli-potential` | Shared static SVG |
| `potential-functions` | `ftli-potential` | None |
| `ftli` | `ftli-potential` | Shared static SVG |
| `greens-theorem` | `green-unit-circle` | `#/circle/green` |
| `stokes-theorem` | `stokes-hemisphere-disk` | `#/sphere/stokes` |
| `divergence-theorem` | `gauss-hemisphere` | None; Gauss visualization deferred |

`assets/path-independence.svg` is the only new diagram. Conservative Fields and FTLI reuse it. It shows A=(0,0), B=(1,2), three paths directed from A to B, and equal work 7 for the existing FTLI field. The graphic has accessible descriptive text and a caption. On narrow screens its own keyboard-accessible scroll region preserves readable label sizes. Compact cards contain no images.

### Round 2 mathematical checks

Quick Review and Full Details retain the supplied mathematics, including vector versus scalar orientation, domain conditions for conservative fields, spherical differential lengths, and the oriented cross-product flux formula. No new substantive mathematical corrections were needed. The source's supplied Stokes lecture citation remains visible without claiming independent verification. Context text explicitly distinguishes the existing open cylinder and sphere patch from the solid mass/volume examples.

### Round 2 tests

Run `node --test tests/topic-content.test.mjs` for source IDs/category counts, retained Quick Review content and complete Full Details prose/display formulas, valid reciprocal associations, the density alias, strict KaTeX parsing of all 153 topic expressions, and permitted model/diagram destinations. No dependencies are installed.

Local browser checks covered all nineteen detail routes with reload; every topic-to-example link and its reverse; all four category controls (6/3/4/6 cards); section expansion/collapse and keyboard activation; directory/category restoration; the twelve linked example destinations including cube edge/face; and mobile widths for all nineteen details and four card categories. At 390 × 844 there was no document-level horizontal overflow. Desktop two-column and mobile single-column layouts and the shared SVG were visually inspected. Existing cube, circle, sphere-patch, Green and Stokes controls were checked again. Browser console reported no errors. Geometry, theorem data and Round 1 worked solutions remain unchanged.

Physical touchscreen gestures and additional browser engines remain untested. Gauss visualization integration is intentionally deferred. Round 2 is not committed, pushed, merged, or submitted as a PR.

## Remaining shape calculations (Round 3)

The Cylinder and Graph Surface explorers now use the existing shared calculation renderer after selection. Their initial panels describe the available calculation, and selection replaces that prompt with the complete three-step solution, answer, explanation, cautions, and related topics. Selection status remains a separate live status element; normal and projection controls are unchanged.

| Existing selection/event ID | Shared example ID and detail route | Related topic IDs | Shape route | Answer |
| --- | --- | --- | --- | --- |
| `surface-cylinder` | `surface-cylinder-scalar` / `#/examples/surface-cylinder-scalar` | `scalar-surface-integrals`, `surface-parametrization` | `#/cylinder` | 28π/3 |
| `surface-graph` | `surface-graph-flux` / `#/examples/surface-graph-flux` | `surface-parametrization`, `surface-normals`, `flux` | `#/graph` | 4 |

`examples.js` adds both records and exports `shapeSelectionExamples` to translate the original scene IDs. `app.js` keeps dispatching the original `integral-example-selected` event and renders into `#cylinder-calculation` / `#graph-calculation` inside the existing panel mounts. The scene's `data-example-id` values stay unchanged. Each calculation has a working associated-shape link on its dedicated detail page. The existing relationship module derives Topic Card, Topic Detail and Related topics links from the new example tags without another mapping. The ten `mainExampleIds` and their content remain unchanged; these are additional shape-specific calculations.

### Round 3 mathematical checks

The existing `cylinderDefinition` has radius 1 and height 2, with an open lateral surface. Its parametrization has unit area factor, so integrating 1 + z² around each horizontal circle and from z=0 to z=2 gives 2π(2 + 8/3) = 28π/3. Only the curved side contributes. This scalar integral uses the magnitude of the cross product and is independent of normal orientation.

The existing `graphDefinition` has f(x,y) = 1 + 0.3 sin(1.5x) cos(1.2y) + 0.15x on [-1,1]². Its derivatives agree with the model, and Xx × Xy = (−fx,−fy,1) points upward. Dotting with the constant field (0,0,1) gives 1, so the upward flux is the projected square's area, 4. The actual graph surface area is generally different. Panel text explicitly identifies the displayed arrows as unit normals, not the field.

No geometry or Stokes code was modified, and no Gauss visualization was added. The classroom attribution supplied for the cylinder is retained; no additional source claims were introduced.

### Round 3 verification

Run `node --test tests/*.test.mjs`: all eight tests pass. The new shape tests verify legacy selection mappings, unchanged main-library IDs, reciprocal topic associations, strict KaTeX rendering, actual model dimensions and equations, graph partial derivatives by finite differences, cylinder scalar integration by Simpson quadrature, and upward graph flux by summing projected mesh triangles.

Local browser checks covered both dedicated routes with reload, direct mesh picking, keyboard/button selection, repeated selections, selection feedback, outward/upward normal switches, and the projection switch. A graph drag did not select the surface. Both new calculations appear through the appropriate compact Topic Cards and Topic Detail links, and each has working reverse topic links. The main library still has ten entries and excludes both additions. Existing cube, circle, sphere patch, Green, and Stokes controls were checked again. At 1280px and 390px widths the panels fit the page; long formulas remain within their own scroll containers. Browser console reported no errors. Syntax and whitespace checks pass.

Round 3 changed `examples.js`, `app.js`, `index.html`, this README, the existing topic relationship test expectation, and added `tests/shape-calculations.test.mjs`. Round 2 pending changes were preserved. Physical touchscreen gestures and additional browser engines remain untested. Nothing has been committed, pushed, merged, or submitted as a PR for Rounds 2–3.

## Gauss hemisphere mode (Round 4)

Open **Gauss · Unit hemisphere** from the Sphere Explorer modes, or load `#/sphere/gauss`. The view opens with the curved unit hemisphere selected and its complete existing `gauss-hemisphere` calculation in the right-hand panel. **Close with bottom disk** adds the base disk without hiding the hemisphere. Press it again to reopen the bottom.

The implementation extends `createTheoremModel()` in `theorem-models.js`; it does not add a separate scene or geometry builder. Gauss uses the same sphere/disk constructors, hemisphere grid, torus rim, material parameters, selection colors/opacity, normal-arrow dimensions, axes, and shared unit-hemisphere camera preset as Stokes. The scene retains its existing renderer, z-up perspective camera, OrbitControls and drag/picking handling. No lights, new palette, stylesheet changes, or additional field arrows were added.

Each factory instance owns its mode and materials. Gauss accepts `open` / `closed` modes; Stokes retains `hemisphere` / `disk` modes and its existing public interface. In Gauss, the hemisphere always stays visible; the disk and its downward normals become visible only when closed. The Gauss disk mesh is rotated 180° about x to give its outward face the downward orientation, while its local geometry buffer stays identical to Stokes. Stokes's disk stays upward. Gauss hides the circulation cones and omits the boundary label C; its equatorial rim remains as the seam of the closed surface. Hidden Gauss disks are excluded from picking; closed mode permits picking either surface.

The existing legend styles display a live, concise flux summary: open mode shows hemisphere flux +π; closed mode also shows bottom disk flux −π and net outward flux 0. Reopening removes the closed-state total from that summary. The complete mathematical derivation remains visible in the calculation card in both states, including its closure argument. The worked solution itself was not rewritten. Normal arrows are identified separately from the field F=(0,0,1), which is described in text.

`examples['gauss-hemisphere'].modelRoute` and the Divergence Theorem topic's model metadata both point to `#/sphere/gauss`. Existing reciprocal topic/example links are retained. Gauss also displays Related topics beneath its calculation in the shared theorem panel. Modes retain their independent choices during same-page route changes; a full reload starts Gauss open. No unrelated sphere-volume demonstration was introduced.

### Round 4 verification

`node --test tests/*.test.mjs` passes all thirteen tests. The eight previous tests continue to pass; the former deferred-Gauss-link assertion now verifies the live route. Five new tests cover open/closed visibility and transitions; downward Gauss versus upward Stokes normals and disk orientation; independent mode/material state; identical geometry buffers, grid and material styles; hidden circulation arrows; ray picking of the closed disk from below and hemisphere from above; and finite-mesh flux signs approaching +π and −π. The different original sphere/disk tessellation counts yield small numerical errors, so these numerical checks use a mesh-appropriate tolerance. The worked example uses exact values.

Browser checks used a fresh local preview origin after detecting cached modules on an older preview port. Open/close/reopen controls, keyboard activation, independent Stokes/Gauss state, complete calculation rendering, associated shape/topic/example links, direct-link reload and Back/Forward navigation passed. Transparency and normal arrows were inspected from several rotated views including the underside. Desktop 1280px and mobile 390px layouts fit the document width. The radius-2 first-octant sphere and its field/normal controls, plus Stokes Hemisphere/Disk controls, retained their original behavior. The current preview reported no console errors. Syntax and whitespace checks passed.

Round 4 changes `theorem-models.js`, `scene.js`, `app.js`, `index.html`, visualization metadata in `examples.js` / `topics.js`, the existing topic-route test, this README, and adds `tests/gauss-model.test.mjs`. Existing mathematical source files, worked solutions, Three.js dependencies, and other geometry modules remain unchanged. Rounds 1–3 were already saved in local checkpoint b95a184 at the start of this work; no pending edits were overwritten. Physical touchscreen gestures and other browser engines remain untested. Round 4 has not been committed, pushed, merged, or submitted as a PR.


## Sphere volume: two methods for the same ball

This feature branches from Kelly’s `feature/topic-content` commit c549730. It retains her catalog, topic cards, Gauss integration, and the existing radius-2 triple-integral calculation.

Open Sphere, then **Volume · R = 2**. The complete ball is x² + y² + z² ≤ 4, including both hemispheres and all eight octants. These are separate from the first-octant flux example and the radius-1 Stokes/Gauss examples.

- `#/sphere/volume/double`: pale yellow disk D is the xy projection. The slate segment extends from −√(4−x²−y²) to +√(4−x²−y²). Move **r** from 0 to 2, or click D, to see the height change from 4 at the center to 0 on the rim. The slider places the sample at θ = π/4; direct disk picking allows any azimuth. Integrate height over area: ∫₀²π ∫₀² 2√(4−r²) r dr dθ = 32π/3.
- `#/sphere/volume/triple`: dots throughout the ball illustrate volume samples, not just a surface. A ray and two arcs indicate ρ, φ, and θ. The existing spherical-coordinate bounds and result are unchanged; an added note explains the local side lengths dρ, ρ dφ, and ρ sinφ dθ. Their product is the volume element ρ² sinφ dρ dφ dθ. Dots are illustrative, not a numerical quadrature rule.

Switching methods keeps the camera angle and page scroll position. Reopening the volume section after visiting another shape restores the standard view. The slider’s current sample is retained while switching methods. Rotation uses the existing drag/click guard; dragging does not move the column. All method buttons work with keyboard activation; the range supports the arrow keys, Home, and End.

`sphere-volume.js` owns the geometry, mode visibility, full-ball samples, and `sphereColumn(x,y)` calculation. `sphere-volume-example.js` owns the new double-integral content. The shared examples registry keeps Kelly’s original ten primary examples intact and adds the companion via related Double Integrals / Polar Coordinates topic links. The existing triple example’s associated-model link now targets the complete ball. Both modes render through Kelly’s shared card renderer in `#sphere-volume-panel` (`data-content-slot="sphere-volume-panel"`). Selected IDs remain `sphere-volume-double` and `sphere-volume-triple` in `#scene.dataset.exampleId` and the standard `integral-example-selected` event.

Verification: all 19 Node tests passed, including six new checks for full-height endpoints, center/rim behavior, geometry updates, all-eight-octant interior sampling, numerical agreement of both integrals with 32π/3, shared routes/relations, and strict TeX rendering. Browser checks covered direct disk picking, keyboard range endpoints, rotation without column movement, method switching, matching answers, direct routes, existing topic/example links, and Gauss regression. Layouts were inspected at 1280 × 900 and 390 × 844, with no horizontal overflow on the checked narrow double-integral page; console errors were absent. Physical phone touch/multi-touch have not been tested. Nothing is deployed or automatically committed/pushed.


## GitHub Pages deployment

GitHub Pages publishes `main` from the repository root (`/`). `.nojekyll` keeps the existing HTML/JavaScript and local vendor files unchanged instead of processing them as a Jekyll site. Changes pushed to `main` trigger a new Pages deployment. Check the Pages build/deployment status before sharing an updated version. Hash routes work under the project path without a backend rewrite.

The earlier ChatGPT Sites deployment was a separate static snapshot. The GitHub Pages URL above is the primary sharing/submission address.
