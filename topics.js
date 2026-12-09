// Quick Review and Full Details transcribed from TOPIC_CARDS_SOURCE.md.
// Source instructions and editorial notes are deliberately excluded.
export const topics = {
  "double-integrals": {
    "id": "double-integrals",
    "title": "Double Integrals",
    "category": "Double & Triple Integrals",
    "quick": {
      "idea": "Accumulate a function over a two-dimensional region.",
      "formula": "$$\\iint_D f(x,y)\\,dA$$",
      "method": "Sketch the region, choose coordinates, and set the integration bounds.",
      "caution": "Evaluate the inner integral first; include the correct area element."
    },
    "details": [
      {
        "text": "A double integral accumulates values over a planar region $D$. For a nonnegative height function, thin slices under the graph have cross-sectional area times thickness; their limiting sum gives volume."
      },
      {
        "heading": "Applications"
      },
      {
        "math": "A=\\iint_D1\\,dA,\\qquad V_{\\text{signed}}=\\iint_D f\\,dA"
      },
      {
        "math": "M=\\iint_D\\rho(x,y)\\,dA"
      },
      {
        "text": "Here $\\rho$ is mass per unit area. Negative heights contribute negative signed volume."
      },
      {
        "heading": "Method"
      },
      {
        "text": "Identify boundary equations, sketch them, find intersections, and shade the desired region. Choose an order and coordinate system that simplify its description. See Cartesian Coordinates and Polar Coordinates for bounds and area elements."
      }
    ],
    "exampleIds": [
      "paraboloid-volume"
    ],
    "model": {
      "route": "/cube",
      "context": "The unit cube face illustrates area over a planar region."
    }
  },
  "cartesian-coordinates": {
    "id": "cartesian-coordinates",
    "title": "Cartesian Coordinates",
    "category": "Double & Triple Integrals",
    "quick": {
      "idea": "Describe regions using perpendicular coordinate axes.",
      "formula": "$$dA=dx\\,dy,\\qquad dV=dx\\,dy\\,dz$$",
      "method": "Use vertical or horizontal slices in 2D; project onto a coordinate plane in 3D.",
      "caution": "Changing integration order requires new bounds, not just swapping differentials."
    },
    "details": [
      {
        "text": "Cartesian coordinates are convenient for rectangles, triangles, plane-bounded solids, and boundaries easily expressed in $x,y,z$."
      },
      {
        "heading": "Double integrals"
      },
      {
        "text": "Vertical slices run bottom to top; horizontal slices run left to right."
      },
      {
        "math": "\\iint_D f\\,dA=\\int_a^b\\int_{g_1(x)}^{g_2(x)}f(x,y)\\,dy\\,dx"
      },
      {
        "math": "\\iint_D f\\,dA=\\int_c^d\\int_{h_1(y)}^{h_2(y)}f(x,y)\\,dx\\,dy"
      },
      {
        "text": "Use either representation when it describes the whole region; split the region when necessary. For the triangle bounded by $x=0$, $y=0$, and $x+y=1$, both orders are possible:"
      },
      {
        "math": "\\int_0^1\\int_0^{1-x}f(x,y)\\,dy\\,dx=\\int_0^1\\int_0^{1-y}f(x,y)\\,dx\\,dy."
      },
      {
        "heading": "Triple integrals"
      },
      {
        "text": "A small rectangular box has volume $dx\\,dy\\,dz$. Choose an order appropriate to the bounding surfaces; see Triple Integrals for a projected-region setup."
      }
    ],
    "exampleIds": [
      "paraboloid-volume"
    ],
    "model": {
      "route": "/cube",
      "context": "The unit cube illustrates Cartesian bounds."
    }
  },
  "polar-coordinates": {
    "id": "polar-coordinates",
    "title": "Polar Coordinates",
    "category": "Double & Triple Integrals",
    "quick": {
      "idea": "Describe planar points by distance and angle.",
      "formula": "$$x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad dA=r\\,dr\\,d\\theta$$",
      "method": "Use for disks, annuli, sectors, or expressions involving $x^2+y^2$.",
      "caution": "Convert the integrand, bounds, and area element together."
    },
    "details": [
      {
        "text": "Here $r$ is distance from the origin and $\\theta$ is the angle from the positive $x$-axis. Since $x^2+y^2=r^2$, circular boundaries often simplify."
      },
      {
        "text": "A small polar patch has radial thickness $dr$ and approximate arc length $r\\,d\\theta$, giving $dA=r\\,dr\\,d\\theta$."
      },
      {
        "heading": "Bounds"
      },
      {
        "text": "The angle describes the angular range; radial bounds describe distances to the boundaries. A full disk of radius $a$ uses $0\\le r\\le a$, $0\\le\\theta\\le2\\pi$."
      },
      {
        "math": "\\int_\\alpha^\\beta\\int_{r_1(\\theta)}^{r_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta"
      }
    ],
    "exampleIds": [
      "paraboloid-volume"
    ],
    "model": {
      "route": "/circle/green",
      "context": "The shaded unit disk illustrates a polar region."
    }
  },
  "triple-integrals": {
    "id": "triple-integrals",
    "title": "Triple Integrals",
    "category": "Double & Triple Integrals",
    "quick": {
      "idea": "Accumulate a quantity throughout a solid region.",
      "formula": "$$\\iiint_W f(x,y,z)\\,dV$$",
      "method": "Identify bounding surfaces, choose coordinates and integration order, then determine all three bounds.",
      "caution": "Use the correct volume element and integrate inside out."
    },
    "details": [
      {
        "text": "A triple integral accumulates values throughout a three-dimensional region $W$. Volume and mass are special cases:"
      },
      {
        "math": "V=\\iiint_W1\\,dV,\\qquad M=\\iiint_W\\rho(x,y,z)\\,dV."
      },
      {
        "text": "Here $\\rho$ is mass per unit volume."
      },
      {
        "heading": "Setting bounds"
      },
      {
        "text": "Sketch the solid, identify its bounding surfaces, choose an integration order, and project onto a coordinate plane. For $dz\\,dy\\,dx$, the projection onto the $xy$-plane gives the $x,y$ bounds, while the bottom and top surfaces give the $z$ bounds:"
      },
      {
        "math": "\\int_a^b\\int_{h_1(x)}^{h_2(x)}\\int_{g_1(x,y)}^{g_2(x,y)} f(x,y,z)\\,dz\\,dy\\,dx."
      },
      {
        "text": "There are six possible orders; choose one that simplifies the bounds and calculations. Some regions require splitting into pieces. Cartesian, cylindrical and spherical coordinates use different volume elements."
      }
    ],
    "exampleIds": [
      "cylinder-mass",
      "sphere-volume-triple"
    ],
    "model": {
      "route": "/cube",
      "context": "Select Interior to see the unit cube as a solid region."
    }
  },
  "cylindrical-coordinates": {
    "id": "cylindrical-coordinates",
    "title": "Cylindrical Coordinates",
    "category": "Double & Triple Integrals",
    "quick": {
      "idea": "Combine polar coordinates with vertical height.",
      "formula": "$$x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad dV=r\\,dr\\,d\\theta\\,dz$$",
      "method": "Use for solids with circular cross-sections or symmetry about the $z$-axis.",
      "caution": "Include the factor $r$ and determine height bounds separately."
    },
    "details": [
      {
        "text": "Cylindrical coordinates retain the Cartesian height $z$ and describe the horizontal position using $r,\\theta$:"
      },
      {
        "math": "x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad z=z,\\quad x^2+y^2=r^2."
      },
      {
        "text": "Useful for cylinders, cones and paraboloids. The differential lengths are $dr$, $r\\,d\\theta$ and $dz$, so $dV=r\\,dr\\,d\\theta\\,dz$ (reorder differentials to match the bounds)."
      },
      {
        "text": "$r$ measures distance from the $z$-axis, $\\theta$ measures angle from positive $x$, and $z$ is height. A full rotation uses $0\\le\\theta\\le2\\pi$; radial and vertical bounds depend on the solid."
      }
    ],
    "exampleIds": [
      "cylinder-mass"
    ],
    "model": {
      "route": "/cylinder",
      "context": "The open lateral surface illustrates cylindrical coordinates; it is not the solid mass example."
    }
  },
  "spherical-coordinates": {
    "id": "spherical-coordinates",
    "title": "Spherical Coordinates",
    "category": "Double & Triple Integrals",
    "quick": {
      "idea": "Describe a point using radial distance and two angles.",
      "formula": "$$dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$$",
      "method": "Use for balls, hemispheres and spherical shells.",
      "caution": "$\\phi$ is measured from the positive $z$-axis, not the horizontal plane."
    },
    "details": [
      {
        "math": "x=\\rho\\sin\\phi\\cos\\theta,\\quad y=\\rho\\sin\\phi\\sin\\theta,\\quad z=\\rho\\cos\\phi"
      },
      {
        "math": "x^2+y^2+z^2=\\rho^2."
      },
      {
        "text": "Here $\\rho$ is distance from the origin, $\\phi$ is the angle down from positive $z$, and $\\theta$ is the azimuth measured from positive $x$ in the $xy$-plane. These coordinates simplify spherical regions and expressions involving squared distance from the origin."
      },
      {
        "text": "The local differential lengths are $d\\rho$, $\\rho\\,d\\phi$, and $\\rho\\sin\\phi\\,d\\theta$. Their product gives $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$."
      },
      {
        "text": "For a ball of radius $A$: $0\\le\\rho\\le A$, $0\\le\\phi\\le\\pi$, $0\\le\\theta\\le2\\pi$. For the upper hemisphere use $0\\le\\phi\\le\\pi/2$; for the lower hemisphere use $\\pi/2\\le\\phi\\le\\pi$."
      }
    ],
    "exampleIds": [
      "sphere-volume-triple"
    ],
    "model": {
      "route": "/sphere",
      "context": "The first-octant surface illustrates angular coordinates; it is not the full solid sphere."
    }
  },
  "curve-parametrization": {
    "id": "curve-parametrization",
    "title": "Curve Parametrization",
    "category": "Line Integrals",
    "quick": {
      "idea": "Describe a curve using a single parameter.",
      "formula": "$$\\mathbf r(t)=(x(t),y(t)),\\quad a\\le t\\le b$$",
      "method": "Choose a parameter, identify its range and direction, and differentiate the path.",
      "caution": "The parameter interval must trace the intended path."
    },
    "details": [
      {
        "text": "Represent a path by $\\mathbf r:[a,b]\\to\\mathbb R^n$. The derivative $\\mathbf r'(t)$ gives its tangent and the speed $\\|\\mathbf r'(t)\\|$ determines arc length. For the counterclockwise unit circle:"
      },
      {
        "math": "\\mathbf r(t)=(\\cos t,\\sin t),\\quad 0\\le t\\le2\\pi."
      },
      {
        "text": "A path may be decomposed into simpler pieces; add their integrals with the appropriate orientation. The parametrization must cover the intended curve and endpoints."
      }
    ],
    "exampleIds": [
      "line-circle-work",
      "line-parabola"
    ],
    "model": {
      "route": "/circle",
      "context": "The unit circle illustrates an oriented parameterized path."
    }
  },
  "scalar-line-integrals": {
    "id": "scalar-line-integrals",
    "title": "Scalar Line Integrals",
    "category": "Line Integrals",
    "quick": {
      "idea": "Accumulate scalar values along a curve.",
      "formula": "$$\\int_C f\\,ds=\\int_a^b f(\\mathbf r(t))\\|\\mathbf r'(t)\\|\\,dt$$",
      "method": "Substitute the parametrization and multiply by its speed.",
      "caution": "Reversing direction does not change a scalar line integral."
    },
    "details": [
      {
        "text": "A scalar line integral measures accumulated scalar quantity along arc length. If $f$ is linear mass density, the integral gives mass; taking $f=1$ gives curve length:"
      },
      {
        "math": "L=\\int_C1\\,ds,\\qquad m=\\int_C f\\,ds."
      },
      {
        "text": "Parametrize the curve on $[a,b]$, evaluate $f(\\mathbf r(t))$, and use $ds=\\|\\mathbf r'(t)\\|dt$. For a reversed curve $-C$, $\\int_{-C}f\\,ds=\\int_C f\\,ds$. Integrals over successive pieces add."
      }
    ],
    "exampleIds": [
      "cube-edge"
    ],
    "model": {
      "route": "/cube",
      "context": "Select Edge for the scalar line integral giving length."
    }
  },
  "vector-line-integrals": {
    "id": "vector-line-integrals",
    "title": "Vector Line Integrals",
    "category": "Line Integrals",
    "quick": {
      "idea": "Measure the component of a vector field along an oriented path, such as work.",
      "formula": "$$\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt$$",
      "method": "Substitute the path, take the dot product with its tangent, and integrate.",
      "caution": "Reversing the path reverses the sign."
    },
    "details": [
      {
        "text": "If $\\mathbf F$ is a force field, the vector line integral gives work. For $\\mathbf F=(M,N)$ in the plane:"
      },
      {
        "math": "\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_C M\\,dx+N\\,dy."
      },
      {
        "text": "Unlike a scalar line integral, this uses the directed tangent, not its magnitude. Reversing a path gives"
      },
      {
        "math": "\\int_{-C}\\mathbf F\\cdot d\\mathbf r=-\\int_C\\mathbf F\\cdot d\\mathbf r."
      },
      {
        "text": "For a piecewise path, sum the directed integrals of its pieces. A closed-path vector line integral measures circulation."
      }
    ],
    "exampleIds": [
      "line-circle-work",
      "line-parabola"
    ],
    "model": {
      "route": "/circle",
      "context": "Explore work along the counterclockwise unit circle."
    }
  },
  "surface-parametrization": {
    "id": "surface-parametrization",
    "title": "Surface Parametrization",
    "category": "Surface Integrals",
    "quick": {
      "idea": "Describe a surface using two parameters.",
      "formula": "$$dS=\\|\\mathbf X_s\\times\\mathbf X_t\\|\\,ds\\,dt$$",
      "method": "Find two tangent vectors and take their cross product.",
      "caution": "Its magnitude gives area; its direction determines orientation."
    },
    "details": [
      {
        "text": "Write $\\mathbf X(s,t)=(x(s,t),y(s,t),z(s,t))$ for $(s,t)\\in D$. The partial derivatives $\\mathbf X_s,\\mathbf X_t$ are tangent to the parameter grid curves. A small surface patch is approximated by the parallelogram formed by $\\mathbf X_s ds$ and $\\mathbf X_t dt$."
      },
      {
        "math": "dS=\\|\\mathbf X_s\\times\\mathbf X_t\\|\\,ds\\,dt"
      },
      {
        "heading": "Cylinder of radius $R$ (lateral surface)"
      },
      {
        "math": "\\mathbf X(\\theta,z)=(R\\cos\\theta,R\\sin\\theta,z),\\qquad dS=R\\,d\\theta\\,dz."
      },
      {
        "heading": "Sphere of fixed radius $R$"
      },
      {
        "math": "\\mathbf X(\\phi,\\theta)=(R\\sin\\phi\\cos\\theta,R\\sin\\phi\\sin\\theta,R\\cos\\phi)"
      },
      {
        "math": "dS=R^2\\sin\\phi\\,d\\phi\\,d\\theta."
      },
      {
        "text": "Choose bounds according to the surface patch. Do not confuse these surface elements with solid volume elements."
      }
    ],
    "exampleIds": [
      "surface-sphere-flux"
    ],
    "model": {
      "route": "/sphere",
      "context": "Explore a first-octant sphere surface patch."
    }
  },
  "surface-normals": {
    "id": "surface-normals",
    "title": "Surface Normals",
    "category": "Surface Integrals",
    "quick": {
      "idea": "A normal vector is perpendicular to the surface and determines its orientation.",
      "formula": "$$\\hat{\\mathbf n}=\\pm\\frac{\\mathbf X_s\\times\\mathbf X_t}{\\|\\mathbf X_s\\times\\mathbf X_t\\|}$$",
      "method": "Use tangent vectors, normalize their cross product, and choose the required direction.",
      "caution": "Swapping cross-product order reverses the normal."
    },
    "details": [
      {
        "text": "At a regular point, the cross product of the surface's tangent vectors is perpendicular to both. Divide by its magnitude to get a unit normal. Choose the sign to match the specified orientation. For a closed surface in Gauss' Theorem the normal is outward; for Stokes' Theorem it must match the boundary direction by the right-hand rule. The magnitude of the cross product supplies the area factor, not the direction."
      }
    ],
    "exampleIds": [
      "surface-sphere-flux",
      "stokes-hemisphere-disk",
      "gauss-hemisphere"
    ],
    "model": {
      "route": "/sphere/stokes",
      "context": "Compare outward hemisphere normals with upward disk normals."
    }
  },
  "scalar-surface-integrals": {
    "id": "scalar-surface-integrals",
    "title": "Scalar Surface Integrals",
    "category": "Surface Integrals",
    "quick": {
      "idea": "Accumulate a scalar quantity over a surface.",
      "formula": "$$\\iint_S f\\,dS=\\iint_D f(\\mathbf X)\\|\\mathbf X_s\\times\\mathbf X_t\\|\\,ds\\,dt$$",
      "method": "Parametrize the surface and multiply the scalar integrand by the area factor.",
      "caution": "Use the magnitude of the cross product, not its signed direction."
    },
    "details": [
      {
        "text": "A scalar surface integral accumulates a quantity over surface area. For surface charge density $f$, it gives total charge. Setting $f=1$ gives surface area. Substitute the parametrization into $f$, compute the area element using the cross-product magnitude, and integrate over the parameter region $D$. Reversing normal orientation does not change a scalar surface integral."
      }
    ],
    "exampleIds": [
      "cube-face"
    ],
    "model": {
      "route": "/cube",
      "context": "Select Face for the surface-area calculation."
    }
  },
  "flux": {
    "id": "flux",
    "title": "Flux (Vector Surface Integrals)",
    "category": "Surface Integrals",
    "quick": {
      "idea": "Measure net flow through an oriented surface.",
      "formula": "$$\\iint_S\\mathbf F\\cdot\\hat{\\mathbf n}\\,dS$$",
      "method": "Parametrize the surface, choose the normal, and integrate the normal component of the field.",
      "caution": "Reversing the normal reverses the flux."
    },
    "details": [
      {
        "text": "Flux measures the component of a vector field perpendicular to a surface, accumulated over its area. With a correctly oriented cross product,"
      },
      {
        "math": "\\iint_S\\mathbf F\\cdot\\hat{\\mathbf n}\\,dS=\\iint_D\\mathbf F(\\mathbf X(s,t))\\cdot(\\mathbf X_s\\times\\mathbf X_t)\\,ds\\,dt."
      },
      {
        "text": "If the cross product points opposite to the required normal, reverse its sign. The cross product already includes the area scaling; do not multiply by its magnitude a second time. Closed-surface flux may also be evaluated with the Divergence Theorem when its conditions hold."
      }
    ],
    "exampleIds": [
      "surface-sphere-flux",
      "gauss-hemisphere"
    ],
    "model": {
      "route": "/sphere",
      "context": "Explore outward flux through the radius-2 sphere patch."
    }
  },
  "conservative-fields": {
    "id": "conservative-fields",
    "title": "Conservative Vector Fields",
    "category": "Theorems",
    "quick": {
      "idea": "Work depends only on the endpoints, not the path.",
      "formula": "$$\\mathbf F=\\nabla f$$",
      "method": "Check curl and the domain.",
      "caution": "Zero curl alone is not sufficient on an arbitrary domain."
    },
    "details": [
      {
        "text": "A vector field is conservative if it is the gradient of a scalar potential function $f$. Its vector line integrals are path independent, work equals the change in potential, and circulation around every closed loop is zero:"
      },
      {
        "math": "\\oint_C\\mathbf F\\cdot d\\mathbf r=0."
      },
      {
        "text": "For a continuously differentiable field on a simply connected open domain, the curl test is sufficient and necessary. In 2D, with $\\mathbf F=(M,N)$, test $N_x-M_y=0$; in 3D test $\\nabla\\times\\mathbf F=\\mathbf0$. Always check the domain before using the converse."
      }
    ],
    "exampleIds": [
      "ftli-potential"
    ],
    "diagram": "assets/path-independence.svg"
  },
  "potential-functions": {
    "id": "potential-functions",
    "title": "Potential Functions",
    "category": "Theorems",
    "quick": {
      "idea": "Recover a scalar function from its gradient.",
      "formula": "$$f(x,y)=\\int M(x,y)\\,dx+g(y)$$",
      "method": "Integrate one component and match the remaining partial derivatives.",
      "caution": "The integration constant can depend on the other variables."
    },
    "details": [
      {
        "text": "For a conservative field $\\mathbf F=(M,N)=\\nabla f$, we have $f_x=M$ and $f_y=N$."
      },
      {
        "items": [
          "Integrate $M$ with respect to $x$, adding an unknown function $g(y)$.",
          "Differentiate the result with respect to $y$ and set it equal to $N$.",
          "Solve for $g'(y)$ and integrate to obtain $g(y)$.",
          "Verify that $\\nabla f=\\mathbf F$."
        ]
      },
      {
        "text": "In 3D, all three partial derivatives must match the corresponding field components. During partial integration the other variables are held constant, so the unknown term is not necessarily a numerical constant."
      }
    ],
    "exampleIds": [
      "ftli-potential"
    ]
  },
  "ftli": {
    "id": "ftli",
    "title": "Fundamental Theorem for Line Integrals (FTLI)",
    "category": "Theorems",
    "quick": {
      "idea": "Evaluate a conservative vector line integral using its endpoints.",
      "formula": "$$\\int_C\\mathbf F\\cdot d\\mathbf r=f(B)-f(A)$$",
      "method": "Find a potential function, then subtract its starting value from its ending value.",
      "caution": "Applies to conservative vector fields, not scalar line integrals."
    },
    "details": [
      {
        "text": "FTLI extends the Fundamental Theorem of Calculus to vector line integrals. If $\\mathbf F=\\nabla f$ and a piecewise smooth path $C$ runs from $A$ to $B$ within the potential's domain, then"
      },
      {
        "math": "\\int_C\\nabla f\\cdot d\\mathbf r=f(B)-f(A)."
      },
      {
        "text": "This is useful when the path is complicated or unspecified. Check that a potential exists, the path stays in its domain, and both endpoints are known. Any two such paths with the same endpoints have equal integrals. For a closed loop, $f(A)-f(A)=0$. Reversing endpoints reverses the sign."
      }
    ],
    "exampleIds": [
      "ftli-potential"
    ],
    "diagram": "assets/path-independence.svg"
  },
  "greens-theorem": {
    "id": "greens-theorem",
    "title": "Green's Theorem",
    "category": "Theorems",
    "quick": {
      "idea": "Convert boundary circulation into a double integral of scalar curl.",
      "formula": "$$\\oint_C M\\,dx+N\\,dy=\\iint_D(N_x-M_y)\\,dA$$",
      "method": "Identify the enclosed region, compute scalar curl, and integrate over it.",
      "caution": "Positive orientation keeps the region on your left."
    },
    "details": [
      {
        "text": "Green's Theorem relates circulation along $C=\\partial D$ to scalar curl throughout a planar region. Contributions along shared interior edges cancel, leaving the outer boundary contributions. Use it when the enclosed region and scalar curl are simpler than direct curve integration; it can also express area as a boundary integral."
      },
      {
        "heading": "Conditions"
      },
      {
        "text": "The boundary is closed and piecewise smooth, with simple boundary components. $M,N$ have continuous first partial derivatives on an open set containing $D$. Positive orientation means the region remains on your left: outer boundaries are counterclockwise and boundaries of holes are clockwise. Reversing the orientation reverses the sign."
      }
    ],
    "exampleIds": [
      "green-unit-circle"
    ],
    "model": {
      "route": "/circle/green",
      "context": "Explore the oriented boundary and enclosed unit disk."
    }
  },
  "stokes-theorem": {
    "id": "stokes-theorem",
    "title": "Stokes' Theorem",
    "category": "Theorems",
    "quick": {
      "idea": "Connect boundary circulation to the flux of curl through a spanning surface.",
      "formula": "$$\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\hat{\\mathbf n}\\,dS$$",
      "method": "Choose the easier integral or a simpler surface with the same oriented boundary.",
      "caution": "Match boundary and normal directions using the right-hand rule."
    },
    "details": [
      {
        "text": "Shared edges of small surface patches cancel, leaving the circulation along $C=\\partial S$. The surface must be oriented and piecewise smooth, and $\\mathbf F$ must have continuous first partial derivatives on an open set containing it."
      },
      {
        "heading": "Orientation"
      },
      {
        "text": "Point the right thumb along the chosen normal; curled fingers indicate the positive boundary direction. For a horizontal disk, an upward normal induces counterclockwise orientation when viewed from above; a downward normal induces clockwise orientation."
      },
      {
        "heading": "Surface replacement"
      },
      {
        "text": "Two surfaces spanning the same boundary give equal flux of curl if they induce the same boundary orientation and satisfy the theorem's conditions:"
      },
      {
        "math": "\\iint_{S_1}(\\nabla\\times\\mathbf F)\\cdot\\hat{\\mathbf n}_1\\,dS=\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_{S_2}(\\nabla\\times\\mathbf F)\\cdot\\hat{\\mathbf n}_2\\,dS."
      },
      {
        "text": "This applies to the flux of curl, not arbitrary vector-field flux."
      },
      {
        "text": "Source: 2026-11-30 Stokes and Divergence Theorem, pp. 3–4 (as supplied in notes)."
      }
    ],
    "exampleIds": [
      "stokes-hemisphere-disk"
    ],
    "model": {
      "route": "/sphere/stokes",
      "context": "Switch between the hemisphere and disk with the same oriented boundary."
    }
  },
  "divergence-theorem": {
    "id": "divergence-theorem",
    "model": { "route": "/sphere/gauss", "context": "Close the unit hemisphere with a bottom disk. Its outward normal points downward." },
    "title": "Gauss' Divergence Theorem",
    "category": "Theorems",
    "quick": {
      "idea": "Connect net outward flux through a closed surface to divergence inside the solid.",
      "formula": "$$\\iint_{\\partial W}\\mathbf F\\cdot\\hat{\\mathbf n}\\,dS=\\iiint_W\\nabla\\cdot\\mathbf F\\,dV$$",
      "method": "Compute divergence, integrate over the enclosed solid, and subtract any added surface flux if needed.",
      "caution": "Check for a closed surface, outward normals, and smoothness throughout the solid."
    },
    "details": [
      {
        "text": "Flux across shared interior faces of small solid pieces cancels because their normals point in opposite directions. Only flux through the outer boundary remains. For $\\mathbf F=(M,N,P)$,"
      },
      {
        "math": "\\nabla\\cdot\\mathbf F=\\frac{\\partial M}{\\partial x}+\\frac{\\partial N}{\\partial y}+\\frac{\\partial P}{\\partial z}."
      },
      {
        "text": "Use the theorem when the divergence and solid region are simpler than direct surface integration. If divergence is constant $k$, net outward flux equals $k\\,\\mathrm{Vol}(W)$."
      },
      {
        "heading": "Conditions"
      },
      {
        "text": "$\\partial W$ must be closed and piecewise smooth, normals must point outward, and the field must be continuously differentiable on an open set containing the entire solid $W$."
      },
      {
        "heading": "Open surfaces"
      },
      {
        "text": "Add a missing surface if the resulting region satisfies the conditions. Then, using outward orientations for both parts,"
      },
      {
        "math": "\\Phi_{\\text{original}}=\\Phi_{\\text{closed}}-\\Phi_{\\text{added}}."
      },
      {
        "text": "For an upper hemisphere, the closing disk's outward normal is downward. In Stokes' hemisphere replacement with counterclockwise boundary viewed from above, the disk normal is upward. Zero divergence does not imply a zero vector field; it implies zero net outward flux for a closed surface enclosing a region of zero divergence where the conditions hold."
      }
    ],
    "exampleIds": [
      "gauss-hemisphere"
    ]
  }
};
