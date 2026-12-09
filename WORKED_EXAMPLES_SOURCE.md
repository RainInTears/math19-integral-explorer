# Integral Explorer — Worked Examples

This file contains the ten main worked examples for the website. Preserve the complete calculations and explanatory text. Mathematical notation has been restored using LaTeX. Contributor names are omitted. Reuse existing Green and Stokes implementations where possible; this file is a mathematical reference, not a request to duplicate their data. Diagram guidance and lecture references are supporting metadata.

## 1. Parameterization and Line Integral — Unit Circle

### Problem
Evaluate $\oint_C \mathbf F\cdot d\mathbf r$, where $\mathbf F(x,y)=(-y,x)$ and $C$ is the unit circle traversed once counterclockwise.

### Parameterization and orientation

$$
\mathbf r(t)=(\cos t,\sin t),\qquad 0\le t\le 2\pi.
$$

### Calculation

$$
\mathbf r'(t)=(-\sin t,\cos t)
$$

$$
\mathbf F(\mathbf r(t))=(-\sin t,\cos t).
$$

$$
\begin{aligned}
\oint_C\mathbf F\cdot d\mathbf r
&=\int_0^{2\pi}\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt\\
&=\int_0^{2\pi}(-\sin t,\cos t)\cdot(-\sin t,\cos t)\,dt\\
&=\int_0^{2\pi}(\sin^2t+\cos^2t)\,dt\\
&=\int_0^{2\pi}1\,dt=2\pi.
\end{aligned}
$$

### Meaning of the answer
The work done along the circular path is $2\pi$.

## 2. Line Integral Along a Parabola

### Problem
Evaluate $\int_C x^2\,dx+xy\,dy$ from $(0,0)$ to $(1,1)$ along the parabola $\mathbf r(t)=(t,t^2)$.

### Parameterization and orientation

$$
0\le t\le1,\qquad x=t,\quad y=t^2,\quad dx=dt,\quad dy=2t\,dt.
$$

### Calculation

$$
\begin{aligned}
\int_C x^2\,dx+xy\,dy
&=\int_0^1(t^2+t\cdot t^2\cdot 2t)\,dt\\
&=\int_0^1(t^2+2t^4)\,dt\\
&=\left[\frac{t^3}{3}+\frac{2t^5}{5}\right]_0^1\\
&=\frac13+\frac25=\frac{11}{15}.
\end{aligned}
$$

## 3. Outward Flux Through a First-Octant Sphere Patch

### Problem
Evaluate the outward flux of $\mathbf F=3\mathbf k$ through the surface of the sphere of radius 2 in the first octant.

### Parameterization and orientation
Let $A=2$. Parameterize the surface by

$$
\mathbf X(\phi,\theta)=(A\sin\phi\cos\theta,A\sin\phi\sin\theta,A\cos\phi),
$$

where $0\le\phi\le\pi/2$ and $0\le\theta\le\pi/2$.

### Calculation

$$
\mathbf X_\phi=(A\cos\phi\cos\theta,A\cos\phi\sin\theta,-A\sin\phi)
$$

$$
\mathbf X_\theta=(-A\sin\phi\sin\theta,A\sin\phi\cos\theta,0)
$$

$$
\mathbf X_\phi\times\mathbf X_\theta
=A^2(\sin^2\phi\cos\theta,\sin^2\phi\sin\theta,\sin\phi\cos\phi).
$$

This cross product points outward wherever the parameterization is regular.

$$
\mathbf F\cdot(\mathbf X_\phi\times\mathbf X_\theta)=3A^2\sin\phi\cos\phi=12\sin\phi\cos\phi.
$$

Use substitution $u=\sin\phi$, $du=\cos\phi\,d\phi$:

$$
\begin{aligned}
\iint_S\mathbf F\cdot\mathbf n\,dS
&=\int_0^{\pi/2}\int_0^{\pi/2}12\sin\phi\cos\phi\,d\phi\,d\theta\\
&=\int_0^{\pi/2}\int_0^1 12u\,du\,d\theta\\
&=\int_0^{\pi/2}6\,d\theta=3\pi.
\end{aligned}
$$

### Meaning of the answer
The total outward flux through the sphere patch is $3\pi$.

## 4. Green's Theorem — Unit Circle

### Problem
Evaluate the circulation of $\mathbf F(x,y)=(-y/2,x/2)$ around the unit circle $C$, traversed counterclockwise:

$$\oint_C\mathbf F\cdot d\mathbf r.$$

### Why choose Green's Theorem?
The boundary is closed, the field is smooth everywhere, and its scalar curl is constant.

### Region, bounds, and orientation
The enclosed region $D$ is the unit disk. The counterclockwise boundary direction is positive.

$$D=\{(x,y):x^2+y^2\le1\}.$$

Use polar coordinates:

$$0\le r\le1,\qquad 0\le\theta\le2\pi,\qquad dA=r\,dr\,d\theta.$$

### Substitute and calculate
With $M=-y/2$ and $N=x/2$, the scalar curl is

$$\frac{\partial N}{\partial x}-\frac{\partial M}{\partial y}=\frac12-\left(-\frac12\right)=1.$$

Apply Green's Theorem:

$$
\begin{aligned}
\oint_C\mathbf F\cdot d\mathbf r
&=\iint_D1\,dA=\int_0^{2\pi}\int_0^1 r\,dr\,d\theta\\
&=\int_0^{2\pi}\frac12\,d\theta=\pi.
\end{aligned}
$$

### Meaning of the answer
The circulation is $\pi$. For this particular field, the scalar curl is 1, so the circulation equals the enclosed area.

### Diagram guidance
Highlight the circular boundary with counterclockwise arrows. Then shade the entire unit disk to connect the boundary integral to the double integral.

Adapted example: the field and circulation–area relationship appear in the supplied lecture notes, 2026-11-16 Greens Apps and Conservative Fields, p. 4. The unit disk is chosen for this website example.

## 5. Stokes' Theorem — Hemisphere and Disk

### Problem and method
Let $S$ be the upper unit hemisphere, oriented outward. Evaluate the flux of curl for the field below. Use Stokes' Theorem to replace the hemisphere with a flat disk.

$$x^2+y^2+z^2=1,\qquad z\ge0,\qquad \mathbf F(x,y,z)=(-y/2,x/2,0).$$

$$\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS.$$

### Boundary, region, and orientation
The boundary $C$ is the unit circle in the plane $z=0$. The outward-oriented hemisphere induces a counterclockwise boundary direction when viewed from above. Replace it with the unit disk $D$ in that plane and choose its normal upward, so the boundary direction matches.

$$D:\ x^2+y^2\le1,\quad z=0,\qquad \mathbf n_D=(0,0,1).$$

### Substitute and calculate

$$\nabla\times\mathbf F=(0,0,1).$$

By Stokes' Theorem, both surfaces have the same flux of curl because they share the same oriented boundary.

$$
\begin{aligned}
\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS
&=\iint_D(0,0,1)\cdot(0,0,1)\,dA\\
&=\iint_D1\,dA\\
&=\int_0^{2\pi}\int_0^1r\,dr\,d\theta=\pi.
\end{aligned}
$$

The bounds are $0\le r\le1$ and $0\le\theta\le2\pi$. The area element is $dA=r\,dr\,d\theta$.

### Meaning and diagram
The flux of curl through the outward-oriented hemisphere equals its boundary circulation: $\pi$. Keep the counterclockwise boundary arrows visible while switching between the hemisphere with outward normals and the disk with an upward normal.

### Why up for Stokes, but down for Gauss?
For Stokes, the disk replaces the hemisphere: its upward normal preserves the boundary direction. For Gauss, the disk closes the hemisphere into the boundary of a solid: its outward normal points downward, away from the solid above it.

## 6. Combined Example — Conservative Fields, Potential Functions, and FTLI

### Problem
Given the vector field

$$\mathbf F(x,y)=(2x+y,2y+x),$$

evaluate the vector line integral $\int_\gamma\mathbf F\cdot d\mathbf r$, where $\gamma$ is any piecewise smooth path from $A=(0,0)$ to $B=(1,2)$.

### Why choose FTLI?
The path is not explicitly given. If the vector field is conservative, we can evaluate the integral using only the starting and ending points.

### Step 1: Check whether the field is conservative
Let $M=2x+y$ and $N=2y+x$. Calculate the scalar curl:

$$N_x-M_y=1-1=0.$$

Since the field is continuously differentiable on the simply connected domain $\mathbb R^2$, it is conservative.

### Step 2: Find the potential function
Integrate the first component with respect to $x$:

$$f_x=2x+y$$

$$f(x,y)=x^2+xy+g(y).$$

Differentiate with respect to $y$ and compare with the second component:

$$f_y=x+g'(y)=2y+x.$$

Therefore,

$$g'(y)=2y,\qquad g(y)=y^2+C.$$

Choosing $C=0$, we obtain

$$f(x,y)=x^2+xy+y^2.$$

Check:

$$\nabla f=(2x+y,2y+x)=\mathbf F.$$

### Step 3: Apply FTLI
The path is oriented from $A=(0,0)$ to $B=(1,2)$. No explicit parameterization is needed.

$$
\begin{aligned}
\int_\gamma\mathbf F\cdot d\mathbf r
&=f(1,2)-f(0,0)\\
&=(1^2+1\cdot2+2^2)-0\\
&=1+2+4=7.
\end{aligned}
$$

### Meaning of the answer
The total work done by the vector field is 7, regardless of which path is taken from A to B.

### Diagram guidance
Highlight the starting point and ending point. Show multiple paths connecting them, with arrows pointing from A to B. All paths should display the same integral value of 7, illustrating path independence.

Adapted example: The vector field and potential function calculation are taken from the provided Math 19 lecture notes on conservative fields. The endpoints and FTLI calculation are added for this website example.

## 7. Gauss' Divergence Theorem — Hemisphere and Disk

### Problem
Let $S_1$ be the upper unit hemisphere, oriented outward:

$$x^2+y^2+z^2=1,\qquad z\ge0.$$

Calculate the outward flux of $\mathbf F(x,y,z)=(0,0,1)$ through $S_1$.

### Why choose Gauss' Theorem?
Directly evaluating the flux through the curved hemisphere requires surface parameterization and normal vectors. Instead, we can close the hemisphere with a flat disk and apply Gauss' Theorem. The divergence of the vector field is particularly simple.

### Region, bounds, and orientation
Let $W$ be the solid upper hemisphere:

$$W=\{(x,y,z):x^2+y^2+z^2\le1,\ z\ge0\}.$$

Let $S_2$ be the bottom unit disk:

$$x^2+y^2\le1,\qquad z=0.$$

The complete closed surface is $\partial W=S_1\cup S_2$. The normal vectors on $S_1$ point outward from the hemisphere. Since the solid region lies above the bottom disk, the outward unit normal on $S_2$ points downward:

$$\mathbf n_2=(0,0,-1).$$

The field is continuously differentiable everywhere, and the resulting closed surface is piecewise smooth, so the theorem applies.

### Step 1: Calculate the divergence

$$\operatorname{div}\mathbf F=\frac{\partial 0}{\partial x}+\frac{\partial 0}{\partial y}+\frac{\partial 1}{\partial z}=0.$$

### Step 2: Apply Gauss' Theorem

$$
\oiint_{\partial W}\mathbf F\cdot\mathbf n\,dS=\iiint_W\operatorname{div}\mathbf F\,dV=\iiint_W0\,dV=0.
$$

Since the closed surface consists of $S_1$ and $S_2$,

$$\operatorname{Flux}(S_1)+\operatorname{Flux}(S_2)=0.$$

Therefore,

$$\operatorname{Flux}(S_1)=-\operatorname{Flux}(S_2).$$

### Step 3: Calculate the flux through the bottom disk
On $S_2$,

$$\mathbf F\cdot\mathbf n_2=(0,0,1)\cdot(0,0,-1)=-1.$$

The area of the unit disk is $\pi$. Therefore,

$$\operatorname{Flux}(S_2)=-1\cdot\operatorname{Area}(S_2)=-\pi.$$

### Step 4: Calculate the flux through the hemisphere

$$\operatorname{Flux}(S_1)=-\operatorname{Flux}(S_2)=-(-\pi)=\pi.$$

### Meaning of the answer
The outward flux through the curved hemisphere is $\pi$. The same amount of flow enters through the bottom disk and exits through the curved hemisphere. Therefore, the net flux through the entire closed surface is zero.

### Diagram guidance
First, highlight the curved hemisphere and show that its bottom is open. Then add the bottom disk to form a closed surface. Show the vector field pointing upward, the outward normals on the hemisphere, and the downward normal on the bottom disk. Label the flux through the hemisphere as $+\pi$ and the flux through the bottom disk as $-\pi$. Highlight the entire solid hemisphere when displaying the triple integral.

### Why down for Gauss, but up for Stokes?
For Gauss' Theorem, the bottom disk closes the hemisphere into a solid region, so its outward normal points downward. For Stokes' Theorem, the disk replaces the hemisphere while preserving the same oriented boundary. Its normal points upward to match the counterclockwise boundary direction.

Adapted example: Math 19, The Theorems of Stokes and Gauss, Lecture 14-1. The original example uses a hemisphere of radius A and a constant vector field F = (0, 0, U). Here, A = 1 and U = 1 are chosen for simplicity and consistency with the website's Stokes example.

## 8. Double Integrals — Cartesian vs. Polar Coordinates

### Problem
Find the volume of the solid below the paraboloid $z=1-x^2-y^2$ and above the unit disk $D=\{(x,y):x^2+y^2\le1\}$ in the plane $z=0$.

### Identify the region
The boundary of $D$ is the unit circle $x^2+y^2=1$. Since the height of the solid is given by $f(x,y)=1-x^2-y^2$, the volume is

$$V=\iint_D(1-x^2-y^2)\,dA.$$

### Method 1: Cartesian coordinates
Choose the order $dy\,dx$. Solving the boundary equation for $y$ gives

$$y=\pm\sqrt{1-x^2}.$$

Therefore, the bounds are

$$-1\le x\le1,\qquad -\sqrt{1-x^2}\le y\le\sqrt{1-x^2}.$$

Using $dA=dy\,dx$, the volume is

$$V=\int_{-1}^1\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}(1-x^2-y^2)\,dy\,dx.$$

Although Cartesian coordinates can describe the region, the bounds involve square roots, making the integral more complicated to evaluate.

Completing the Cartesian calculation (added for comparison):

$$
\begin{aligned}
V&=\int_{-1}^1\left[(1-x^2)y-\frac{y^3}{3}\right]_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}\,dx\\
&=\frac43\int_{-1}^1(1-x^2)^{3/2}\,dx.
\end{aligned}
$$

Substitute $x=\sin u$, with $-\pi/2\le u\le\pi/2$:

$$
\begin{aligned}
V&=\frac43\int_{-\pi/2}^{\pi/2}\cos^4u\,du\\
&=\frac43\int_{-\pi/2}^{\pi/2}\frac{3+4\cos2u+\cos4u}{8}\,du\\
&=\frac43\cdot\frac{3\pi}{8}=\frac\pi2.
\end{aligned}
$$

### Method 2: Polar coordinates
Polar coordinates simplify both the circular region and the integrand because $x^2+y^2=r^2$.

Since $D$ is the entire unit disk, the bounds are

$$0\le r\le1,\qquad 0\le\theta\le2\pi.$$

The area element is $dA=r\,dr\,d\theta$.

$$
\begin{aligned}
V&=\int_0^{2\pi}\int_0^1(1-r^2)r\,dr\,d\theta\\
&=\int_0^{2\pi}\int_0^1(r-r^3)\,dr\,d\theta\\
&=\int_0^{2\pi}\left[\frac{r^2}{2}-\frac{r^4}{4}\right]_0^1\,d\theta\\
&=\int_0^{2\pi}\frac14\,d\theta=\frac\pi2.
\end{aligned}
$$

### Meaning of the answer
The volume of the solid is $\pi/2$ cubic units. Both coordinate systems describe the same solid, but polar coordinates simplify the bounds and make the calculation easier.

## 9. Triple Integrals — Cylindrical Coordinates

### Problem
Find the mass of a solid cylinder defined by $x^2+y^2\le4$, $0\le z\le3$, with a nonconstant density function $\rho(x,y,z)=x^2+y^2$.

### Why choose cylindrical coordinates?
Cylindrical coordinates are useful because the solid has circular symmetry around the z-axis. Both the boundary of the cylinder and the density function can be simplified using $x^2+y^2=r^2$.

### Region and bounds
The cylinder has a radius of 2 and a height of 3. Therefore, the bounds are

$$0\le r\le2,\qquad 0\le\theta\le2\pi,\qquad 0\le z\le3.$$

The density function becomes $\rho(r,\theta,z)=r^2$. The volume element in cylindrical coordinates is $dV=r\,dz\,dr\,d\theta$ for the chosen order.

### Substitute and calculate
The mass of a solid with a nonconstant density is given by $M=\iiint_R\rho(x,y,z)\,dV$.

$$
\begin{aligned}
M&=\int_0^{2\pi}\int_0^2\int_0^3r^2r\,dz\,dr\,d\theta\\
&=\int_0^{2\pi}\int_0^2\int_0^3r^3\,dz\,dr\,d\theta\\
&=\int_0^{2\pi}\int_0^2[r^3z]_0^3\,dr\,d\theta\\
&=\int_0^{2\pi}\int_0^2 3r^3\,dr\,d\theta\\
&=\int_0^{2\pi}\left[\frac{3r^4}{4}\right]_0^2\,d\theta\\
&=\int_0^{2\pi}12\,d\theta=24\pi.
\end{aligned}
$$

### Meaning of the answer
The total mass of the cylinder is $24\pi$ mass units. Since the density increases as the distance from the z-axis increases, the outer parts of the cylinder are denser than the inner parts.

## 10. Triple Integrals — Spherical Coordinates

### Problem
Find the volume of a solid sphere centered at the origin with a radius of 2:

$$x^2+y^2+z^2\le4.$$

### Why choose spherical coordinates?
Spherical coordinates are useful because the solid has spherical symmetry about the origin. The equation of the sphere can be simplified using $x^2+y^2+z^2=\rho^2$.

### Region and bounds
Since the solid is an entire sphere with a radius of 2, the bounds are

$$0\le\rho\le2,\qquad 0\le\phi\le\pi,\qquad 0\le\theta\le2\pi.$$

The volume element in spherical coordinates is $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

### Substitute and calculate
The volume of a solid is given by $V=\iiint_R1\,dV$.

$$
\begin{aligned}
V&=\int_0^{2\pi}\int_0^\pi\int_0^2\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\\
&=\int_0^{2\pi}\int_0^\pi\left[\frac{\rho^3}{3}\right]_0^2\sin\phi\,d\phi\,d\theta\\
&=\int_0^{2\pi}\int_0^\pi\frac83\sin\phi\,d\phi\,d\theta\\
&=\int_0^{2\pi}\frac83[-\cos\phi]_0^\pi\,d\theta\\
&=\int_0^{2\pi}\frac{16}{3}\,d\theta\\
&=\frac{32\pi}{3}.
\end{aligned}
$$

### Meaning of the answer
The volume of the sphere is $32\pi/3$ cubic units. This matches the standard formula for the volume of a sphere:

$$V=\frac43\pi r^3=\frac43\pi(2)^3=\frac{32\pi}{3}.$$

Spherical coordinates simplify the calculation because all three integration bounds are constants.

---

## Editorial notes (not user-facing website content)

- All ten answers were checked against the supplied problems. Lost integral signs, Greek letters, exponents, inequalities, and bounds were restored.
- Example 1 uses the vector differential $d\mathbf r$, rather than scalar $ds$.
- Example 2 includes the endpoints in its parameter interval and explicitly evaluates the polynomial integral.
- Example 3 specifies the outward cross-product order and the substitution bounds.
- Example 7 explicitly checks the divergence theorem hypotheses.
- Example 8 clarifies the lower surface, restores the square-root boundaries, and adds a full Cartesian evaluation that was absent from the supplied text.
- Example 10 corrects the spherical-coordinate heading and completes the truncated concluding sentence with a mathematical explanation. The exact missing original wording is unavailable in the latest file.
- Lecture references are preserved from the supplied notes, not independently verified against the lecture documents.
- The separate double-integral method for solid sphere volume is not added in this round.
