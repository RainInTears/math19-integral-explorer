# Integral Explorer

An interactive study website for Math 19. Explore a geometric shape, select a curve, surface, or solid, and connect what you see to a worked integral. You can also browse mathematical topics and examples directly.

**[Visit Integral Explorer](https://rainintears.github.io/math19-integral-explorer/)**

The website is public and does not require a login.

## What you can explore

| Shape | Interactive learning views |
| --- | --- |
| Cube | Select an edge, a face, or the interior to connect line, double, and triple integrals to length, area, and volume. |
| Circle | Follow a counterclockwise path and its vector field; use Green’s Theorem to connect boundary circulation to the enclosed disk. |
| Sphere | Explore first-octant surface flux, compare Stokes and Gauss orientations, and calculate the same ball’s volume using double and triple integrals. |
| Cylinder | Select the open curved side and follow a scalar surface-integral calculation. |
| Graph surface | Explore a surface above its xy projection and calculate upward flux. |

The **Examples & topics** directory groups the material into Double & Triple Integrals, Line Integrals, Surface Integrals, and Theorems. Worked examples include the problem, method, bounds or parametrization, orientation when needed, calculation, and interpretation. Topic cards link to related examples and suitable model views.

Drag the models to rotate them. Selection buttons provide an alternative to clicking thin edges or surfaces. On phones, scroll below the model to read the calculation.

## Team and contributions

| Contributor | Main responsibilities |
| --- | --- |
| **Elena Xu** | 3D models and interaction, including rotation, selection, highlighting, projection regions, and direction arrows; website visual design; Green’s and Stokes’ Theorem explanations and examples; sphere-volume method comparison and deployment coordination. |
| **Kelly Chen** | Topic and example directories, shared calculation cards, formula rendering, and connecting mathematical content to model selections; Conservative Fields, Potential Functions, FTLI, and Gauss’ Divergence Theorem explanations and examples. |
| **Megan Liu** | Double & Triple Integrals content and worked examples, including regions, integration order and bounds, Cartesian/polar/cylindrical/spherical coordinates, area and volume elements, volume, and nonconstant-density mass. |
| **Carmen Chen** | Line & Surface Integrals content and worked examples, including scalar versus vector integrals, curve and surface parametrization, arc length, work, circulation, surface area, mass, flux, and orientation. |

## Run a local preview

You need Python 3 and a browser with WebGL enabled. Open a terminal in this repository’s folder and run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000). Keep the terminal running while using the preview; press Control+C to stop it. If port 8000 is busy, use 8001 in both the command and the browser address.

Open the site through this local server rather than double-clicking index.html, because the project uses JavaScript modules. No npm install or application backend is needed. Three.js, KaTeX, and their required fonts are stored locally in `vendor/`.

## Edit the website

| Files | Purpose |
| --- | --- |
| `index.html`, `style.css` | Page structure, navigation, visual design, responsive layout, and contributor footer. |
| `app.js`, `scene.js` | Routes, 3D interaction, model selection, and example IDs. |
| `sphere-patch.js`, `surface-models.js`, `theorem-models.js`, `sphere-volume.js` | Sphere, cylinder, graph, theorem, and volume-comparison geometry. |
| `examples.js`, `theorem-examples.js`, `sphere-volume-example.js` | Worked problems, solution steps, formulas, and answers. |
| `topics.js`, `topic-relations.js` | Knowledge-point content and links between topics and examples. |
| `panel.js`, `theorem-panel.js`, `topic-panel.js`, `math.js` | Shared calculation cards, topic display, and mathematical typesetting. |
| `content-directory.js`, `example-library.js` | Browsing the topic and example directories. |
| `WORKED_EXAMPLES_SOURCE.md`, `TOPIC_CARDS_SOURCE.md` | Source content retained for comparison and maintenance. |
| `DESIGN.md`, `assets/` | Visual conventions, local artwork, and supporting diagrams. |

When editing mathematics, preserve the JavaScript quotes, commas, and brackets. Display formulas use TeX in `math`, `formulas`, or `theorem` fields; existing content uses either `String.raw` strings or escaped backslashes. Some prose uses `$...$` for inline formulas. Save, refresh the preview, and open the relevant example again.

Model selection and card rendering communicate through example IDs, such as `cube-edge`, `surface-sphere-flux`, `gauss-hemisphere`, and `sphere-volume-double`. Keep an existing ID unchanged unless its routes and references are updated together.

For a complete setup and interface history, see [historical development notes](docs/DEVELOPMENT_NOTES.md).

## Checks

With a recent Node.js installation, run:

```sh
node --test tests/*.test.mjs
```

The current suite contains 19 tests covering content relationships, formula rendering, surface geometry and orientation, Gauss/Stokes state, and the sphere-volume comparison. The confirmed release also received desktop and phone-width browser checks. Physical phone touch and multi-touch have not been fully tested.

## Publishing updates

GitHub Pages serves the root of the `main` branch. `.nojekyll` preserves the existing static HTML, JavaScript, and vendor files without Jekyll processing.

Preview and check changes first, then commit them and merge or push them to `main`. GitHub Pages will create a new deployment. Wait for it to succeed, then check the public URL before sharing an updated version.

The GitHub Pages link at the top is the primary address for sharing and submission. The earlier ChatGPT Sites deployment is a separate static snapshot and does not automatically update from this repository.

## Libraries

The project uses HTML, CSS, JavaScript, Three.js, and KaTeX. Third-party licenses are retained in `vendor/` alongside the corresponding libraries.

## Acknowledgments

We thank **OpenAI Codex** for assisting our team in building Integral Explorer, including website implementation, interactive visualizations, visual design, and debugging.
