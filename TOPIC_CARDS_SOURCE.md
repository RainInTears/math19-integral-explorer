# Integral Explorer — Topic Cards Source

Website-ready English content, condensed from the supplied group notes. Quick Review is for the directory; Full Details is for a separate topic page. Related example IDs refer to the Round 1 registry. Do not display IDs or diagram instructions as prose. No contributor labels. Use white backgrounds, pale blue formula panels, and existing Mathematical Atlas typography. Preserve existing navigation and use the established example routes. No new 3D models in this round.

# Double & Triple Integrals

## Double Integrals
ID: `double-integrals`

### Quick Review
- **Big idea:** Accumulate a function over a two-dimensional region.
- **Formula:** $$\iint_D f(x,y)\,dA$$
- **Method:** Sketch the region, choose coordinates, and set the integration bounds.
- **Keep in mind:** Evaluate the inner integral first; include the correct area element.

### Full Details
A double integral accumulates values over a planar region $D$. For a nonnegative height function, thin slices under the graph have cross-sectional area times thickness; their limiting sum gives volume.

**Applications**
$$A=\iint_D1\,dA,\qquad V_{\text{signed}}=\iint_D f\,dA$$
$$M=\iint_D\rho(x,y)\,dA$$
Here $\rho$ is mass per unit area. Negative heights contribute negative signed volume.

**Method:** Identify boundary equations, sketch them, find intersections, and shade the desired region. Choose an order and coordinate system that simplify its description. See Cartesian Coordinates and Polar Coordinates for bounds and area elements.

### Related examples
- `paraboloid-volume`

### Diagram / model
No new diagram. Link to existing cube face for area, if the route is verified.

## Cartesian Coordinates
ID: `cartesian-coordinates`

### Quick Review
- **Big idea:** Describe regions using perpendicular coordinate axes.
- **Formula:** $$dA=dx\,dy,\qquad dV=dx\,dy\,dz$$
- **Method:** Use vertical or horizontal slices in 2D; project onto a coordinate plane in 3D.
- **Keep in mind:** Changing integration order requires new bounds, not just swapping differentials.

### Full Details
Cartesian coordinates are convenient for rectangles, triangles, plane-bounded solids, and boundaries easily expressed in $x,y,z$.

**Double integrals:** Vertical slices run bottom to top; horizontal slices run left to right.
$$\iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx$$
$$\iint_D f\,dA=\int_c^d\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\,dy$$
Use either representation when it describes the whole region; split the region when necessary. For the triangle bounded by $x=0$, $y=0$, and $x+y=1$, both orders are possible:
$$\int_0^1\int_0^{1-x}f(x,y)\,dy\,dx=\int_0^1\int_0^{1-y}f(x,y)\,dx\,dy.$$

**Triple integrals:** A small rectangular box has volume $dx\,dy\,dz$. Choose an order appropriate to the bounding surfaces; see Triple Integrals for a projected-region setup.

### Related examples
- `paraboloid-volume`

### Diagram / model
No new diagram; existing cube is a suitable conceptual illustration.

## Polar Coordinates
ID: `polar-coordinates`

### Quick Review
- **Big idea:** Describe planar points by distance and angle.
- **Formula:** $$x=r\cos\theta,\quad y=r\sin\theta,\quad dA=r\,dr\,d\theta$$
- **Method:** Use for disks, annuli, sectors, or expressions involving $x^2+y^2$.
- **Keep in mind:** Convert the integrand, bounds, and area element together.

### Full Details
Here $r$ is distance from the origin and $\theta$ is the angle from the positive $x$-axis. Since $x^2+y^2=r^2$, circular boundaries often simplify.

A small polar patch has radial thickness $dr$ and approximate arc length $r\,d\theta$, giving $dA=r\,dr\,d\theta$.

**Bounds:** The angle describes the angular range; radial bounds describe distances to the boundaries. A full disk of radius $a$ uses $0\le r\le a$, $0\le\theta\le2\pi$.
$$\int_\alpha^\beta\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$$

### Related examples
- `paraboloid-volume`

### Diagram / model
No new diagram. Link to existing unit disk in Green's demonstration as a conceptual illustration if appropriate.

## Triple Integrals
ID: `triple-integrals`

### Quick Review
- **Big idea:** Accumulate a quantity throughout a solid region.
- **Formula:** $$\iiint_W f(x,y,z)\,dV$$
- **Method:** Identify bounding surfaces, choose coordinates and integration order, then determine all three bounds.
- **Keep in mind:** Use the correct volume element and integrate inside out.

### Full Details
A triple integral accumulates values throughout a three-dimensional region $W$. Volume and mass are special cases:
$$V=\iiint_W1\,dV,\qquad M=\iiint_W\rho(x,y,z)\,dV.$$
Here $\rho$ is mass per unit volume.

**Setting bounds:** Sketch the solid, identify its bounding surfaces, choose an integration order, and project onto a coordinate plane. For $dz\,dy\,dx$, the projection onto the $xy$-plane gives the $x,y$ bounds, while the bottom and top surfaces give the $z$ bounds:
$$\int_a^b\int_{h_1(x)}^{h_2(x)}\int_{g_1(x,y)}^{g_2(x,y)} f(x,y,z)\,dz\,dy\,dx.$$
There are six possible orders; choose one that simplifies the bounds and calculations. Some regions require splitting into pieces. Cartesian, cylindrical and spherical coordinates use different volume elements.

### Related examples
- `cylinder-mass`
- `sphere-volume-triple`

### Diagram / model
No new diagram. Link to cube interior. Link to solid sphere or cylinder only once matching models exist.

## Cylindrical Coordinates
ID: `cylindrical-coordinates`

### Quick Review
- **Big idea:** Combine polar coordinates with vertical height.
- **Formula:** $$x=r\cos\theta,\quad y=r\sin\theta,\quad dV=r\,dr\,d\theta\,dz$$
- **Method:** Use for solids with circular cross-sections or symmetry about the $z$-axis.
- **Keep in mind:** Include the factor $r$ and determine height bounds separately.

### Full Details
Cylindrical coordinates retain the Cartesian height $z$ and describe the horizontal position using $r,\theta$:
$$x=r\cos\theta,\quad y=r\sin\theta,\quad z=z,\quad x^2+y^2=r^2.$$
Useful for cylinders, cones and paraboloids. The differential lengths are $dr$, $r\,d\theta$ and $dz$, so $dV=r\,dr\,d\theta\,dz$ (reorder differentials to match the bounds).

$r$ measures distance from the $z$-axis, $\theta$ measures angle from positive $x$, and $z$ is height. A full rotation uses $0\le\theta\le2\pi$; radial and vertical bounds depend on the solid.

### Related examples
- `cylinder-mass`

### Diagram / model
No new diagram. Existing cylinder surface can illustrate the coordinate system, not the solid mass calculation unless a matching solid mode is added.

## Spherical Coordinates
ID: `spherical-coordinates`

### Quick Review
- **Big idea:** Describe a point using radial distance and two angles.
- **Formula:** $$dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$$
- **Method:** Use for balls, hemispheres and spherical shells.
- **Keep in mind:** $\phi$ is measured from the positive $z$-axis, not the horizontal plane.

### Full Details
$$x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi$$
$$x^2+y^2+z^2=\rho^2.$$
Here $\rho$ is distance from the origin, $\phi$ is the angle down from positive $z$, and $\theta$ is the azimuth measured from positive $x$ in the $xy$-plane. These coordinates simplify spherical regions and expressions involving squared distance from the origin.

The local differential lengths are $d\rho$, $\rho\,d\phi$, and $\rho\sin\phi\,d\theta$. Their product gives $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

For a ball of radius $A$: $0\le\rho\le A$, $0\le\phi\le\pi$, $0\le\theta\le2\pi$. For the upper hemisphere use $0\le\phi\le\pi/2$; for the lower hemisphere use $\pi/2\le\phi\le\pi$.

### Related examples
- `sphere-volume-triple`

### Diagram / model
No new diagram. Sphere patch can illustrate angular coordinates; do not present it as the full solid sphere example.

# Line Integrals

## Curve Parametrization
ID: `curve-parametrization`

### Quick Review
- **Big idea:** Describe a curve using a single parameter.
- **Formula:** $$\mathbf r(t)=(x(t),y(t)),\quad a\le t\le b$$
- **Method:** Choose a parameter, identify its range and direction, and differentiate the path.
- **Keep in mind:** The parameter interval must trace the intended path.

### Full Details
Represent a path by $\mathbf r:[a,b]\to\mathbb R^n$. The derivative $\mathbf r'(t)$ gives its tangent and the speed $\|\mathbf r'(t)\|$ determines arc length. For the counterclockwise unit circle:
$$\mathbf r(t)=(\cos t,\sin t),\quad 0\le t\le2\pi.$$
A path may be decomposed into simpler pieces; add their integrals with the appropriate orientation. The parametrization must cover the intended curve and endpoints.

### Related examples
- `line-circle-work`
- `line-parabola`

### Diagram / model
No new diagram. Link to existing unit circle.

## Scalar Line Integrals
ID: `scalar-line-integrals`

### Quick Review
- **Big idea:** Accumulate scalar values along a curve.
- **Formula:** $$\int_C f\,ds=\int_a^b f(\mathbf r(t))\|\mathbf r'(t)\|\,dt$$
- **Method:** Substitute the parametrization and multiply by its speed.
- **Keep in mind:** Reversing direction does not change a scalar line integral.

### Full Details
A scalar line integral measures accumulated scalar quantity along arc length. If $f$ is linear mass density, the integral gives mass; taking $f=1$ gives curve length:
$$L=\int_C1\,ds,\qquad m=\int_C f\,ds.$$
Parametrize the curve on $[a,b]$, evaluate $f(\mathbf r(t))$, and use $ds=\|\mathbf r'(t)\|dt$. For a reversed curve $-C$, $\int_{-C}f\,ds=\int_C f\,ds$. Integrals over successive pieces add.

### Related examples
- Existing cube edge length calculation (`cube-edge` if verified in current code); not one of the ten main examples.

### Diagram / model
No new diagram. Link to cube edge.

## Vector Line Integrals
ID: `vector-line-integrals`

### Quick Review
- **Big idea:** Measure the component of a vector field along an oriented path, such as work.
- **Formula:** $$\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$$
- **Method:** Substitute the path, take the dot product with its tangent, and integrate.
- **Keep in mind:** Reversing the path reverses the sign.

### Full Details
If $\mathbf F$ is a force field, the vector line integral gives work. For $\mathbf F=(M,N)$ in the plane:
$$\int_C\mathbf F\cdot d\mathbf r=\int_C M\,dx+N\,dy.$$
Unlike a scalar line integral, this uses the directed tangent, not its magnitude. Reversing a path gives
$$\int_{-C}\mathbf F\cdot d\mathbf r=-\int_C\mathbf F\cdot d\mathbf r.$$
For a piecewise path, sum the directed integrals of its pieces. A closed-path vector line integral measures circulation.

### Related examples
- `line-circle-work`
- `line-parabola`

### Diagram / model
No new diagram. Link to existing unit circle.

# Surface Integrals

## Surface Parametrization
ID: `surface-parametrization`

### Quick Review
- **Big idea:** Describe a surface using two parameters.
- **Formula:** $$dS=\|\mathbf X_s\times\mathbf X_t\|\,ds\,dt$$
- **Method:** Find two tangent vectors and take their cross product.
- **Keep in mind:** Its magnitude gives area; its direction determines orientation.

### Full Details
Write $\mathbf X(s,t)=(x(s,t),y(s,t),z(s,t))$ for $(s,t)\in D$. The partial derivatives $\mathbf X_s,\mathbf X_t$ are tangent to the parameter grid curves. A small surface patch is approximated by the parallelogram formed by $\mathbf X_s ds$ and $\mathbf X_t dt$.
$$dS=\|\mathbf X_s\times\mathbf X_t\|\,ds\,dt$$
**Cylinder of radius $R$ (lateral surface):**
$$\mathbf X(\theta,z)=(R\cos\theta,R\sin\theta,z),\qquad dS=R\,d\theta\,dz.$$
**Sphere of fixed radius $R$:**
$$\mathbf X(\phi,\theta)=(R\sin\phi\cos\theta,R\sin\phi\sin\theta,R\cos\phi)$$
$$dS=R^2\sin\phi\,d\phi\,d\theta.$$
Choose bounds according to the surface patch. Do not confuse these surface elements with solid volume elements.

### Related examples
- `surface-sphere-flux`

### Diagram / model
No new diagram. Link to existing cylinder, sphere patch or graph surface as appropriate.

## Surface Normals
ID: `surface-normals`

### Quick Review
- **Big idea:** A normal vector is perpendicular to the surface and determines its orientation.
- **Formula:** $$\hat{\mathbf n}=\pm\frac{\mathbf X_s\times\mathbf X_t}{\|\mathbf X_s\times\mathbf X_t\|}$$
- **Method:** Use tangent vectors, normalize their cross product, and choose the required direction.
- **Keep in mind:** Swapping cross-product order reverses the normal.

### Full Details
At a regular point, the cross product of the surface's tangent vectors is perpendicular to both. Divide by its magnitude to get a unit normal. Choose the sign to match the specified orientation. For a closed surface in Gauss' Theorem the normal is outward; for Stokes' Theorem it must match the boundary direction by the right-hand rule. The magnitude of the cross product supplies the area factor, not the direction.

### Related examples
- `surface-sphere-flux`
- `stokes-hemisphere-disk`
- `gauss-hemisphere`

### Diagram / model
No new diagram. Link to existing Stokes model; Gauss link once implemented.

## Scalar Surface Integrals
ID: `scalar-surface-integrals`

### Quick Review
- **Big idea:** Accumulate a scalar quantity over a surface.
- **Formula:** $$\iint_S f\,dS=\iint_D f(\mathbf X)\|\mathbf X_s\times\mathbf X_t\|\,ds\,dt$$
- **Method:** Parametrize the surface and multiply the scalar integrand by the area factor.
- **Keep in mind:** Use the magnitude of the cross product, not its signed direction.

### Full Details
A scalar surface integral accumulates a quantity over surface area. For surface charge density $f$, it gives total charge. Setting $f=1$ gives surface area. Substitute the parametrization into $f$, compute the area element using the cross-product magnitude, and integrate over the parameter region $D$. Reversing normal orientation does not change a scalar surface integral.

### Related examples
No exact scalar surface integral among the ten main examples. Link to existing scalar surface-area calculation only if verified; otherwise omit the example link until one is available.

### Diagram / model
No new diagram. Existing surface models provide geometric context, not necessarily an exact worked example.

## Flux (Vector Surface Integrals)
ID: `flux`

### Quick Review
- **Big idea:** Measure net flow through an oriented surface.
- **Formula:** $$\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS$$
- **Method:** Parametrize the surface, choose the normal, and integrate the normal component of the field.
- **Keep in mind:** Reversing the normal reverses the flux.

### Full Details
Flux measures the component of a vector field perpendicular to a surface, accumulated over its area. With a correctly oriented cross product,
$$\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS=\iint_D\mathbf F(\mathbf X(s,t))\cdot(\mathbf X_s\times\mathbf X_t)\,ds\,dt.$$
If the cross product points opposite to the required normal, reverse its sign. The cross product already includes the area scaling; do not multiply by its magnitude a second time. Closed-surface flux may also be evaluated with the Divergence Theorem when its conditions hold.

### Related examples
- `surface-sphere-flux`
- `gauss-hemisphere`

### Diagram / model
No new diagram. Link to sphere patch; Gauss mode when available.

# Theorems

## Conservative Vector Fields
ID: `conservative-fields`

### Quick Review
- **Big idea:** Work depends only on the endpoints, not the path.
- **Formula:** $$\mathbf F=\nabla f$$
- **Method:** Check curl and the domain.
- **Keep in mind:** Zero curl alone is not sufficient on an arbitrary domain.

### Full Details
A vector field is conservative if it is the gradient of a scalar potential function $f$. Its vector line integrals are path independent, work equals the change in potential, and circulation around every closed loop is zero:
$$\oint_C\mathbf F\cdot d\mathbf r=0.$$
For a continuously differentiable field on a simply connected open domain, the curl test is sufficient and necessary. In 2D, with $\mathbf F=(M,N)$, test $N_x-M_y=0$; in 3D test $\nabla\times\mathbf F=\mathbf0$. Always check the domain before using the converse.

### Related examples
- `ftli-potential`

### Diagram / model
Create ONE shared static SVG for path independence. Use the existing Mathematical Atlas style: pale blue-gray background, thin muted blue/green/gold paths, endpoint dots, subtle grid if appropriate, readable labels and arrows all directed from A to B. For the actual FTLI example label A=(0,0), B=(1,2), and indicate equal integrals of 7; otherwise label only A, B and equal integrals. Reuse this asset on FTLI if useful. No new 3D scene.

## Potential Functions
ID: `potential-functions`

### Quick Review
- **Big idea:** Recover a scalar function from its gradient.
- **Formula:** $$f(x,y)=\int M(x,y)\,dx+g(y)$$
- **Method:** Integrate one component and match the remaining partial derivatives.
- **Keep in mind:** The integration constant can depend on the other variables.

### Full Details
For a conservative field $\mathbf F=(M,N)=\nabla f$, we have $f_x=M$ and $f_y=N$.
1. Integrate $M$ with respect to $x$, adding an unknown function $g(y)$.
2. Differentiate the result with respect to $y$ and set it equal to $N$.
3. Solve for $g'(y)$ and integrate to obtain $g(y)$.
4. Verify that $\nabla f=\mathbf F$.

In 3D, all three partial derivatives must match the corresponding field components. During partial integration the other variables are held constant, so the unknown term is not necessarily a numerical constant.

### Related examples
- `ftli-potential`

### Diagram / model
No new diagram.

## Fundamental Theorem for Line Integrals (FTLI)
ID: `ftli`

### Quick Review
- **Big idea:** Evaluate a conservative vector line integral using its endpoints.
- **Formula:** $$\int_C\mathbf F\cdot d\mathbf r=f(B)-f(A)$$
- **Method:** Find a potential function, then subtract its starting value from its ending value.
- **Keep in mind:** Applies to conservative vector fields, not scalar line integrals.

### Full Details
FTLI extends the Fundamental Theorem of Calculus to vector line integrals. If $\mathbf F=\nabla f$ and a piecewise smooth path $C$ runs from $A$ to $B$ within the potential's domain, then
$$\int_C\nabla f\cdot d\mathbf r=f(B)-f(A).$$
This is useful when the path is complicated or unspecified. Check that a potential exists, the path stays in its domain, and both endpoints are known. Any two such paths with the same endpoints have equal integrals. For a closed loop, $f(A)-f(A)=0$. Reversing endpoints reverses the sign.

### Related examples
- `ftli-potential`

### Diagram / model
Reuse the Conservative Vector Fields SVG if desired; no separate illustration.

## Green's Theorem
ID: `greens-theorem`

### Quick Review
- **Big idea:** Convert boundary circulation into a double integral of scalar curl.
- **Formula:** $$\oint_C M\,dx+N\,dy=\iint_D(N_x-M_y)\,dA$$
- **Method:** Identify the enclosed region, compute scalar curl, and integrate over it.
- **Keep in mind:** Positive orientation keeps the region on your left.

### Full Details
Green's Theorem relates circulation along $C=\partial D$ to scalar curl throughout a planar region. Contributions along shared interior edges cancel, leaving the outer boundary contributions. Use it when the enclosed region and scalar curl are simpler than direct curve integration; it can also express area as a boundary integral.

**Conditions:** The boundary is closed and piecewise smooth, with simple boundary components. $M,N$ have continuous first partial derivatives on an open set containing $D$. Positive orientation means the region remains on your left: outer boundaries are counterclockwise and boundaries of holes are clockwise. Reversing the orientation reverses the sign.

### Related examples
- `green-unit-circle`

### Diagram / model
No new diagram. Link to existing Green's Theorem shape demonstration.

## Stokes' Theorem
ID: `stokes-theorem`

### Quick Review
- **Big idea:** Connect boundary circulation to the flux of curl through a spanning surface.
- **Formula:** $$\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,dS$$
- **Method:** Choose the easier integral or a simpler surface with the same oriented boundary.
- **Keep in mind:** Match boundary and normal directions using the right-hand rule.

### Full Details
Shared edges of small surface patches cancel, leaving the circulation along $C=\partial S$. The surface must be oriented and piecewise smooth, and $\mathbf F$ must have continuous first partial derivatives on an open set containing it.

**Orientation:** Point the right thumb along the chosen normal; curled fingers indicate the positive boundary direction. For a horizontal disk, an upward normal induces counterclockwise orientation when viewed from above; a downward normal induces clockwise orientation.

**Surface replacement:** Two surfaces spanning the same boundary give equal flux of curl if they induce the same boundary orientation and satisfy the theorem's conditions:
$$\iint_{S_1}(\nabla\times\mathbf F)\cdot\hat{\mathbf n}_1\,dS=\oint_C\mathbf F\cdot d\mathbf r=\iint_{S_2}(\nabla\times\mathbf F)\cdot\hat{\mathbf n}_2\,dS.$$
This applies to the flux of curl, not arbitrary vector-field flux.

Source: 2026-11-30 Stokes and Divergence Theorem, pp. 3–4 (as supplied in notes).

### Related examples
- `stokes-hemisphere-disk`

### Diagram / model
No new diagram. Link directly to the existing Stokes hemisphere/disk demonstration.

## Gauss' Divergence Theorem
ID: `divergence-theorem`

### Quick Review
- **Big idea:** Connect net outward flux through a closed surface to divergence inside the solid.
- **Formula:** $$\iint_{\partial W}\mathbf F\cdot\hat{\mathbf n}\,dS=\iiint_W\nabla\cdot\mathbf F\,dV$$
- **Method:** Compute divergence, integrate over the enclosed solid, and subtract any added surface flux if needed.
- **Keep in mind:** Check for a closed surface, outward normals, and smoothness throughout the solid.

### Full Details
Flux across shared interior faces of small solid pieces cancels because their normals point in opposite directions. Only flux through the outer boundary remains. For $\mathbf F=(M,N,P)$,
$$\nabla\cdot\mathbf F=\frac{\partial M}{\partial x}+\frac{\partial N}{\partial y}+\frac{\partial P}{\partial z}.$$
Use the theorem when the divergence and solid region are simpler than direct surface integration. If divergence is constant $k$, net outward flux equals $k\,\mathrm{Vol}(W)$.

**Conditions:** $\partial W$ must be closed and piecewise smooth, normals must point outward, and the field must be continuously differentiable on an open set containing the entire solid $W$.

**Open surfaces:** Add a missing surface if the resulting region satisfies the conditions. Then, using outward orientations for both parts,
$$\Phi_{\text{original}}=\Phi_{\text{closed}}-\Phi_{\text{added}}.$$
For an upper hemisphere, the closing disk's outward normal is downward. In Stokes' hemisphere replacement with counterclockwise boundary viewed from above, the disk normal is upward. Zero divergence does not imply a zero vector field; it implies zero net outward flux for a closed surface enclosing a region of zero divergence where the conditions hold.

### Related examples
- `gauss-hemisphere`

### Diagram / model
Do not create a second new diagram. Link to Gauss shape mode once implemented, and to existing Stokes demonstration for comparison. If the existing comparison image is available in the repository, it may be reused; otherwise do not invent its path or link to an unfinished mode.

---

# Implementation and editorial notes (not user-facing)

- 19 topic cards: 6 Double & Triple, 3 Line, 4 Surface, 6 Theorems. Use the actual headings and IDs above.
- Quick Review and Full Details are two views of the same topic record; use a dedicated detail route, e.g. `#/topics/<id>`, with back navigation. Related examples must use the existing `#/examples/<id>` routes. Verify actual model routes before linking. Do not duplicate worked solutions.
- For `variable-density` (an existing example tag), link to the mass application sections of Double/Triple Integrals or alias to Triple Integrals; the source does not require a standalone density card. Existing topic tags need not all become standalone cards.
- The source's vector line notation was standardized to $d\mathbf r$; scalar line orientation was clarified. The surface flux formula was corrected to dot with the oriented cross-product vector, not its magnitude, and the repeated tangent in the parallelogram description was corrected. Spherical differential lengths and missing symbols were restored. These are mathematical notation/accuracy corrections, not new worked problems.
- Additional short clarifications (region splitting, orientation sign, regular surface points, area from unit integrand) support correct use of the supplied formulas. No new example solutions were authored.
- The source does not provide a standalone scalar surface worked example or full graph-surface parametrization method. Do not claim coverage that is absent; add separately only if the team requests it. Existing shape links may still be used for geometric context.
- Preserve the supplied lecture citation without claiming independent verification. Keep implementation instructions and editorial notes out of the UI.
