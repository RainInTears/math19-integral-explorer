import { sphereVolumeDouble } from './sphere-volume-example.js';
import { theoremExamples } from './theorem-examples.js';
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

// Shared registry: existing IDs and legacy fields remain supported.
export const exampleCategories = ["Double & Triple Integrals", "Line Integrals", "Surface Integrals", "Theorems"];
examples["line-circle-work"] = {
  "id": "line-circle-work",
  "category": "Line Integrals",
  "topicIds": [
    "curve-parametrization",
    "vector-line-integrals"
  ],
  "libraryTitle": "Work along a unit circle",
  "modelRoute": "/circle",
  "title": "Work along a unit circle",
  "answer": "2π",
  "steps": [
    {
      "title": "Calculation",
      "content": [
        {
          "math": "\\mathbf r'(t)=(-\\sin t,\\cos t)"
        },
        {
          "math": "\\mathbf F(\\mathbf r(t))=(-\\sin t,\\cos t)."
        },
        {
          "math": "\\begin{aligned}\n\\oint_C\\mathbf F\\cdot d\\mathbf r\n&=\\int_0^{2\\pi}\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt\\\\\n&=\\int_0^{2\\pi}(-\\sin t,\\cos t)\\cdot(-\\sin t,\\cos t)\\,dt\\\\\n&=\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt\\\\\n&=\\int_0^{2\\pi}1\\,dt=2\\pi.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Evaluate $\\oint_C \\mathbf F\\cdot d\\mathbf r$, where $\\mathbf F(x,y)=(-y,x)$ and $C$ is the unit circle traversed once counterclockwise."
    }
  ],
  "parameters": [
    {
      "math": "\\mathbf r(t)=(\\cos t,\\sin t),\\qquad 0\\le t\\le 2\\pi."
    }
  ],
  "meaning": [
    {
      "text": "The work done along the circular path is $2\\pi$."
    }
  ],
  "use": "Parameterize the oriented curve to express both the vector field and the displacement using one variable.",
  "conditions": "Traverse the circle exactly once counterclockwise. Use the vector displacement d r, not the scalar arc-length element ds.",
  "formulas": "\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r\\prime(t)\\,dt"
};
examples["line-parabola"] = {
  "id": "line-parabola",
  "category": "Line Integrals",
  "topicIds": [
    "curve-parametrization",
    "vector-line-integrals"
  ],
  "libraryTitle": "Line integral along a parabola",
  "title": "Line integral along a parabola",
  "answer": "11/15",
  "steps": [
    {
      "title": "Calculation",
      "content": [
        {
          "math": "\\begin{aligned}\n\\int_C x^2\\,dx+xy\\,dy\n&=\\int_0^1(t^2+t\\cdot t^2\\cdot 2t)\\,dt\\\\\n&=\\int_0^1(t^2+2t^4)\\,dt\\\\\n&=\\left[\\frac{t^3}{3}+\\frac{2t^5}{5}\\right]_0^1\\\\\n&=\\frac13+\\frac25=\\frac{11}{15}.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Evaluate $\\int_C x^2\\,dx+xy\\,dy$ from $(0,0)$ to $(1,1)$ along the parabola $\\mathbf r(t)=(t,t^2)$."
    }
  ],
  "parameters": [
    {
      "math": "0\\le t\\le1,\\qquad x=t,\\quad y=t^2,\\quad dx=dt,\\quad dy=2t\\,dt."
    }
  ],
  "use": "The path is specified, so substitute its parameterization into both differential terms.",
  "conditions": "Substitute into both coefficients and differentials. In particular, dy = 2t dt, not dt.",
  "formulas": "\\int_C M\\,dx+N\\,dy=\\int_a^b[M(x(t),y(t))x\\prime(t)+N(x(t),y(t))y\\prime(t)]\\,dt"
};
examples["surface-sphere-flux"] = {
  "id": "surface-sphere-flux",
  "category": "Surface Integrals",
  "topicIds": [
    "surface-parametrization",
    "surface-normals",
    "flux"
  ],
  "libraryTitle": "Outward flux through a sphere patch",
  "modelRoute": "/sphere",
  "title": "Outward flux through a sphere patch",
  "answer": "3π",
  "steps": [
    {
      "title": "Calculation",
      "content": [
        {
          "math": "\\mathbf X_\\phi=(A\\cos\\phi\\cos\\theta,A\\cos\\phi\\sin\\theta,-A\\sin\\phi)"
        },
        {
          "math": "\\mathbf X_\\theta=(-A\\sin\\phi\\sin\\theta,A\\sin\\phi\\cos\\theta,0)"
        },
        {
          "math": "\\mathbf X_\\phi\\times\\mathbf X_\\theta\n=A^2(\\sin^2\\phi\\cos\\theta,\\sin^2\\phi\\sin\\theta,\\sin\\phi\\cos\\phi)."
        },
        {
          "text": "This cross product points outward wherever the parameterization is regular."
        },
        {
          "math": "\\mathbf F\\cdot(\\mathbf X_\\phi\\times\\mathbf X_\\theta)=3A^2\\sin\\phi\\cos\\phi=12\\sin\\phi\\cos\\phi."
        },
        {
          "text": "Use substitution $u=\\sin\\phi$, $du=\\cos\\phi\\,d\\phi$:"
        },
        {
          "math": "\\begin{aligned}\n\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS\n&=\\int_0^{\\pi/2}\\int_0^{\\pi/2}12\\sin\\phi\\cos\\phi\\,d\\phi\\,d\\theta\\\\\n&=\\int_0^{\\pi/2}\\int_0^1 12u\\,du\\,d\\theta\\\\\n&=\\int_0^{\\pi/2}6\\,d\\theta=3\\pi.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Evaluate the outward flux of $\\mathbf F=3\\mathbf k$ through the surface of the sphere of radius 2 in the first octant."
    }
  ],
  "parameters": [
    {
      "text": "Let $A=2$. Parameterize the surface by"
    },
    {
      "math": "\\mathbf X(\\phi,\\theta)=(A\\sin\\phi\\cos\\theta,A\\sin\\phi\\sin\\theta,A\\cos\\phi),"
    },
    {
      "text": "where $0\\le\\phi\\le\\pi/2$ and $0\\le\\theta\\le\\pi/2$."
    }
  ],
  "meaning": [
    {
      "text": "The total outward flux through the sphere patch is $3\\pi$."
    }
  ],
  "use": "A surface parameterization supplies an outward vector area element for this flux integral.",
  "conditions": "Use Xφ × Xθ for the outward orientation. The pole is a parameter singularity of zero area; reversing the cross product reverses the flux.",
  "formulas": "\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iint_D\\mathbf F(\\mathbf X)\\cdot(\\mathbf X_\\phi\\times\\mathbf X_\\theta)\\,d\\phi\\,d\\theta"
};
Object.assign(theoremExamples["green-unit-circle"], {
  "id": "green-unit-circle",
  "category": "Theorems",
  "topicIds": [
    "greens-theorem"
  ],
  "libraryTitle": "Circulation around a unit circle",
  "modelRoute": "/circle/green",
  "meaning": "The circulation equals the enclosed area because scalar curl is 1.",
  "references": [
    "Adapted example: 2026-11-16 Greens Apps and Conservative Fields, p. 4; the unit disk is chosen for this website."
  ]
});
examples["green-unit-circle"] = theoremExamples["green-unit-circle"];
Object.assign(theoremExamples["stokes-hemisphere-disk"], {
  "id": "stokes-hemisphere-disk",
  "category": "Theorems",
  "topicIds": [
    "stokes-theorem"
  ],
  "libraryTitle": "One boundary, two surfaces",
  "modelRoute": "/sphere/stokes",
  "meaning": "The flux of curl through the hemisphere equals the circulation around its shared oriented boundary."
});
examples["stokes-hemisphere-disk"] = theoremExamples["stokes-hemisphere-disk"];
examples["ftli-potential"] = {
  "id": "ftli-potential",
  "category": "Theorems",
  "topicIds": [
    "conservative-fields",
    "potential-functions",
    "ftli"
  ],
  "libraryTitle": "Finding a potential function and applying FTLI",
  "title": "Finding a potential function and applying FTLI",
  "answer": "7",
  "steps": [
    {
      "title": "Check whether the field is conservative",
      "content": [
        {
          "text": "Let $M=2x+y$ and $N=2y+x$. Calculate the scalar curl:"
        },
        {
          "math": "N_x-M_y=1-1=0."
        },
        {
          "text": "Since the field is continuously differentiable on the simply connected domain $\\mathbb R^2$, it is conservative."
        }
      ]
    },
    {
      "title": "Find the potential function",
      "content": [
        {
          "text": "Integrate the first component with respect to $x$:"
        },
        {
          "math": "f_x=2x+y"
        },
        {
          "math": "f(x,y)=x^2+xy+g(y)."
        },
        {
          "text": "Differentiate with respect to $y$ and compare with the second component:"
        },
        {
          "math": "f_y=x+g'(y)=2y+x."
        },
        {
          "text": "Therefore,"
        },
        {
          "math": "g'(y)=2y,\\qquad g(y)=y^2+C."
        },
        {
          "text": "Choosing $C=0$, we obtain"
        },
        {
          "math": "f(x,y)=x^2+xy+y^2."
        },
        {
          "text": "Check:"
        },
        {
          "math": "\\nabla f=(2x+y,2y+x)=\\mathbf F."
        }
      ]
    },
    {
      "title": "Apply FTLI",
      "content": [
        {
          "text": "The path is oriented from $A=(0,0)$ to $B=(1,2)$. No explicit parameterization is needed."
        },
        {
          "math": "\\begin{aligned}\n\\int_\\gamma\\mathbf F\\cdot d\\mathbf r\n&=f(1,2)-f(0,0)\\\\\n&=(1^2+1\\cdot2+2^2)-0\\\\\n&=1+2+4=7.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Given the vector field"
    },
    {
      "math": "\\mathbf F(x,y)=(2x+y,2y+x),"
    },
    {
      "text": "evaluate the vector line integral $\\int_\\gamma\\mathbf F\\cdot d\\mathbf r$, where $\\gamma$ is any piecewise smooth path from $A=(0,0)$ to $B=(1,2)$."
    }
  ],
  "use": [
    {
      "text": "The path is not explicitly given. If the vector field is conservative, we can evaluate the integral using only the starting and ending points."
    }
  ],
  "meaning": [
    {
      "text": "The total work done by the vector field is 7, regardless of which path is taken from A to B."
    }
  ],
  "references": [
    "Adapted example: The vector field and potential function calculation are taken from the provided Math 19 lecture notes on conservative fields. The endpoints and FTLI calculation are added for this website example."
  ],
  "conditions": "Zero scalar curl implies conservativeness here because the field is continuously differentiable on all of the simply connected plane. Subtract the starting potential from the ending potential.",
  "formulas": "\\int_A^B\\nabla f\\cdot d\\mathbf r=f(B)-f(A)"
};
examples["gauss-hemisphere"] = {
  "id": "gauss-hemisphere",
  "modelRoute": "/sphere/gauss",
  "category": "Theorems",
  "topicIds": [
    "divergence-theorem"
  ],
  "libraryTitle": "Outward flux through a hemisphere",
  "title": "Outward flux through a hemisphere",
  "answer": "π",
  "steps": [
    {
      "title": "Calculate the divergence",
      "content": [
        {
          "math": "\\operatorname{div}\\mathbf F=\\frac{\\partial 0}{\\partial x}+\\frac{\\partial 0}{\\partial y}+\\frac{\\partial 1}{\\partial z}=0."
        }
      ]
    },
    {
      "title": "Apply Gauss' Theorem",
      "content": [
        {
          "math": "\\oiint_{\\partial W}\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_W\\operatorname{div}\\mathbf F\\,dV=\\iiint_W0\\,dV=0."
        },
        {
          "text": "Since the closed surface consists of $S_1$ and $S_2$,"
        },
        {
          "math": "\\operatorname{Flux}(S_1)+\\operatorname{Flux}(S_2)=0."
        },
        {
          "text": "Therefore,"
        },
        {
          "math": "\\operatorname{Flux}(S_1)=-\\operatorname{Flux}(S_2)."
        }
      ]
    },
    {
      "title": "Calculate the flux through the bottom disk",
      "content": [
        {
          "text": "On $S_2$,"
        },
        {
          "math": "\\mathbf F\\cdot\\mathbf n_2=(0,0,1)\\cdot(0,0,-1)=-1."
        },
        {
          "text": "The area of the unit disk is $\\pi$. Therefore,"
        },
        {
          "math": "\\operatorname{Flux}(S_2)=-1\\cdot\\operatorname{Area}(S_2)=-\\pi."
        }
      ]
    },
    {
      "title": "Calculate the flux through the hemisphere",
      "content": [
        {
          "math": "\\operatorname{Flux}(S_1)=-\\operatorname{Flux}(S_2)=-(-\\pi)=\\pi."
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Let $S_1$ be the upper unit hemisphere, oriented outward:"
    },
    {
      "math": "x^2+y^2+z^2=1,\\qquad z\\ge0."
    },
    {
      "text": "Calculate the outward flux of $\\mathbf F(x,y,z)=(0,0,1)$ through $S_1$."
    }
  ],
  "use": [
    {
      "text": "Directly evaluating the flux through the curved hemisphere requires surface parameterization and normal vectors. Instead, we can close the hemisphere with a flat disk and apply Gauss' Theorem. The divergence of the vector field is particularly simple."
    }
  ],
  "parameters": [
    {
      "text": "Let $W$ be the solid upper hemisphere:"
    },
    {
      "math": "W=\\{(x,y,z):x^2+y^2+z^2\\le1,\\ z\\ge0\\}."
    },
    {
      "text": "Let $S_2$ be the bottom unit disk:"
    },
    {
      "math": "x^2+y^2\\le1,\\qquad z=0."
    },
    {
      "text": "The complete closed surface is $\\partial W=S_1\\cup S_2$. The normal vectors on $S_1$ point outward from the hemisphere. Since the solid region lies above the bottom disk, the outward unit normal on $S_2$ points downward:"
    },
    {
      "math": "\\mathbf n_2=(0,0,-1)."
    },
    {
      "text": "The field is continuously differentiable everywhere, and the resulting closed surface is piecewise smooth, so the theorem applies."
    }
  ],
  "meaning": [
    {
      "text": "The outward flux through the curved hemisphere is $\\pi$. The same amount of flow enters through the bottom disk and exits through the curved hemisphere. Therefore, the net flux through the entire closed surface is zero."
    }
  ],
  "references": [
    "Adapted example: Math 19, The Theorems of Stokes and Gauss, Lecture 14-1. The original example uses a hemisphere of radius A and a constant vector field F = (0, 0, U). Here, A = 1 and U = 1 are chosen for simplicity and consistency with the website's Stokes example."
  ],
  "orientation": [
    {
      "text": "For Gauss' Theorem, the bottom disk closes the hemisphere into a solid region, so its outward normal points downward. For Stokes' Theorem, the disk replaces the hemisphere while preserving the same oriented boundary. Its normal points upward to match the counterclockwise boundary direction."
    }
  ],
  "conditions": "Apply Gauss only after closing the surface. The bottom disk points downward; its flux must be subtracted from the closed-surface flux.",
  "formulas": "\\oiint_{\\partial W}\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_W\\nabla\\cdot\\mathbf F\\,dV"
};
examples["paraboloid-volume"] = {
  "id": "paraboloid-volume",
  "category": "Double & Triple Integrals",
  "topicIds": [
    "double-integrals",
    "cartesian-coordinates",
    "polar-coordinates"
  ],
  "libraryTitle": "Volume under a paraboloid",
  "title": "Volume under a paraboloid",
  "answer": "π/2",
  "steps": [
    {
      "title": "Identify the region",
      "content": [
        {
          "text": "The boundary of $D$ is the unit circle $x^2+y^2=1$. Since the height of the solid is given by $f(x,y)=1-x^2-y^2$, the volume is"
        },
        {
          "math": "V=\\iint_D(1-x^2-y^2)\\,dA."
        }
      ]
    },
    {
      "title": "Method 1: Cartesian coordinates",
      "content": [
        {
          "text": "Choose the order $dy\\,dx$. Solving the boundary equation for $y$ gives"
        },
        {
          "math": "y=\\pm\\sqrt{1-x^2}."
        },
        {
          "text": "Therefore, the bounds are"
        },
        {
          "math": "-1\\le x\\le1,\\qquad -\\sqrt{1-x^2}\\le y\\le\\sqrt{1-x^2}."
        },
        {
          "text": "Using $dA=dy\\,dx$, the volume is"
        },
        {
          "math": "V=\\int_{-1}^1\\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}(1-x^2-y^2)\\,dy\\,dx."
        },
        {
          "text": "Although Cartesian coordinates can describe the region, the bounds involve square roots, making the integral more complicated to evaluate."
        },
        {
          "text": "Completing the Cartesian calculation (added for comparison):"
        },
        {
          "math": "\\begin{aligned}\nV&=\\int_{-1}^1\\left[(1-x^2)y-\\frac{y^3}{3}\\right]_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}\\,dx\\\\\n&=\\frac43\\int_{-1}^1(1-x^2)^{3/2}\\,dx.\n\\end{aligned}"
        },
        {
          "text": "Substitute $x=\\sin u$, with $-\\pi/2\\le u\\le\\pi/2$:"
        },
        {
          "math": "\\begin{aligned}\nV&=\\frac43\\int_{-\\pi/2}^{\\pi/2}\\cos^4u\\,du\\\\\n&=\\frac43\\int_{-\\pi/2}^{\\pi/2}\\frac{3+4\\cos2u+\\cos4u}{8}\\,du\\\\\n&=\\frac43\\cdot\\frac{3\\pi}{8}=\\frac\\pi2.\n\\end{aligned}"
        }
      ]
    },
    {
      "title": "Method 2: Polar coordinates",
      "content": [
        {
          "text": "Polar coordinates simplify both the circular region and the integrand because $x^2+y^2=r^2$."
        },
        {
          "text": "Since $D$ is the entire unit disk, the bounds are"
        },
        {
          "math": "0\\le r\\le1,\\qquad 0\\le\\theta\\le2\\pi."
        },
        {
          "text": "The area element is $dA=r\\,dr\\,d\\theta$."
        },
        {
          "math": "\\begin{aligned}\nV&=\\int_0^{2\\pi}\\int_0^1(1-r^2)r\\,dr\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\int_0^1(r-r^3)\\,dr\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\left[\\frac{r^2}{2}-\\frac{r^4}{4}\\right]_0^1\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\frac14\\,d\\theta=\\frac\\pi2.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Find the volume of the solid below the paraboloid $z=1-x^2-y^2$ and above the unit disk $D=\\{(x,y):x^2+y^2\\le1\\}$ in the plane $z=0$."
    }
  ],
  "meaning": [
    {
      "text": "The volume of the solid is $\\pi/2$ cubic units. Both coordinate systems describe the same solid, but polar coordinates simplify the bounds and make the calculation easier."
    }
  ],
  "use": "Polar coordinates simplify both the circular region and the integrand; Cartesian coordinates provide a comparison.",
  "conditions": "The height is nonnegative on the disk. Include the polar Jacobian r, and use the entire disk rather than a quadrant.",
  "formulas": "V=\\iint_D f(x,y)\\,dA"
};
examples["cylinder-mass"] = {
  "id": "cylinder-mass",
  "category": "Double & Triple Integrals",
  "topicIds": [
    "triple-integrals",
    "cylindrical-coordinates",
    "variable-density"
  ],
  "libraryTitle": "Mass of a solid cylinder",
  "title": "Mass of a solid cylinder",
  "answer": "24π",
  "steps": [
    {
      "title": "Substitute and calculate",
      "content": [
        {
          "text": "The mass of a solid with a nonconstant density is given by $M=\\iiint_R\\rho(x,y,z)\\,dV$."
        },
        {
          "math": "\\begin{aligned}\nM&=\\int_0^{2\\pi}\\int_0^2\\int_0^3r^2r\\,dz\\,dr\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\int_0^2\\int_0^3r^3\\,dz\\,dr\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\int_0^2[r^3z]_0^3\\,dr\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\int_0^2 3r^3\\,dr\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\left[\\frac{3r^4}{4}\\right]_0^2\\,d\\theta\\\\\n&=\\int_0^{2\\pi}12\\,d\\theta=24\\pi.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Find the mass of a solid cylinder defined by $x^2+y^2\\le4$, $0\\le z\\le3$, with a nonconstant density function $\\rho(x,y,z)=x^2+y^2$."
    }
  ],
  "use": [
    {
      "text": "Cylindrical coordinates are useful because the solid has circular symmetry around the z-axis. Both the boundary of the cylinder and the density function can be simplified using $x^2+y^2=r^2$."
    }
  ],
  "parameters": [
    {
      "text": "The cylinder has a radius of 2 and a height of 3. Therefore, the bounds are"
    },
    {
      "math": "0\\le r\\le2,\\qquad 0\\le\\theta\\le2\\pi,\\qquad 0\\le z\\le3."
    },
    {
      "text": "The density function becomes $\\rho(r,\\theta,z)=r^2$. The volume element in cylindrical coordinates is $dV=r\\,dz\\,dr\\,d\\theta$ for the chosen order."
    }
  ],
  "meaning": [
    {
      "text": "The total mass of the cylinder is $24\\pi$ mass units. Since the density increases as the distance from the z-axis increases, the outer parts of the cylinder are denser than the inner parts."
    }
  ],
  "conditions": "Mass integrates density over volume. Include the cylindrical Jacobian r in addition to the density r²; this is a solid cylinder, not its side surface.",
  "formulas": "M=\\iiint_R\\rho\\,dV"
};
examples["sphere-volume-triple"] = {
  "id": "sphere-volume-triple",
  "category": "Double & Triple Integrals",
  "topicIds": [
    "triple-integrals",
    "spherical-coordinates"
  ],
  "libraryTitle": "Volume of a solid sphere",
  "title": "Volume of a solid sphere",
  "answer": "32π/3",
  "steps": [
    {
      "title": "Substitute and calculate",
      "content": [
        {
          "text": "The volume of a solid is given by $V=\\iiint_R1\\,dV$."
        },
        {
          "math": "\\begin{aligned}\nV&=\\int_0^{2\\pi}\\int_0^\\pi\\int_0^2\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\int_0^\\pi\\left[\\frac{\\rho^3}{3}\\right]_0^2\\sin\\phi\\,d\\phi\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\int_0^\\pi\\frac83\\sin\\phi\\,d\\phi\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\frac83[-\\cos\\phi]_0^\\pi\\,d\\theta\\\\\n&=\\int_0^{2\\pi}\\frac{16}{3}\\,d\\theta\\\\\n&=\\frac{32\\pi}{3}.\n\\end{aligned}"
        }
      ]
    }
  ],
  "problem": [
    {
      "text": "Find the volume of a solid sphere centered at the origin with a radius of 2:"
    },
    {
      "math": "x^2+y^2+z^2\\le4."
    }
  ],
  "use": [
    {
      "text": "Spherical coordinates are useful because the solid has spherical symmetry about the origin. The equation of the sphere can be simplified using $x^2+y^2+z^2=\\rho^2$."
    }
  ],
  "parameters": [
    {
      "text": "Since the solid is an entire sphere with a radius of 2, the bounds are"
    },
    {
      "math": "0\\le\\rho\\le2,\\qquad 0\\le\\phi\\le\\pi,\\qquad 0\\le\\theta\\le2\\pi."
    },
    {
      "text": "The volume element in spherical coordinates is $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$."
    }
  ],
  "meaning": [
    {
      "text": "The volume of the sphere is $32\\pi/3$ cubic units. This matches the standard formula for the volume of a sphere:"
    },
    {
      "math": "V=\\frac43\\pi r^3=\\frac43\\pi(2)^3=\\frac{32\\pi}{3}."
    },
    {
      "text": "Spherical coordinates simplify the calculation because all three integration bounds are constants."
    }
  ],
  "conditions": "Use the entire sphere: φ runs from 0 to π. Include the spherical Jacobian ρ² sin φ.",
  "formulas": "V=\\iiint_R1\\,dV"
};

export const mainExampleIds = ["paraboloid-volume", "cylinder-mass", "sphere-volume-triple", "line-circle-work", "line-parabola", "surface-sphere-flux", "green-unit-circle", "ftli-potential", "stokes-hemisphere-disk", "gauss-hemisphere"];

// Additional shape calculations stay outside mainExampleIds.
examples['surface-cylinder-scalar'] = {
  id: 'surface-cylinder-scalar',
  title: 'Scalar surface integral over an open cylinder',
  category: 'Surface Integrals',
  topicIds: ['scalar-surface-integrals', 'surface-parametrization'],
  modelRoute: '/cylinder',
  problem: [
    { text: 'Evaluate the scalar surface integral over the curved side of the open cylinder of radius 1 and height 2. The top and bottom disks are not included.' },
    { math: String.raw`I=\iint_S(x^2+y^2+z^2)\,dS` },
  ],
  use: 'Cylindrical surface parametrization provides simple angular and vertical bounds and a constant surface-area factor.',
  formulas: String.raw`\iint_S g\,dS=\iint_D g(\mathbf X)\lVert\mathbf X_\theta\times\mathbf X_z\rVert\,d\theta\,dz`,
  parameters: [
    { math: String.raw`S:x^2+y^2=1,\qquad 0\le z\le2` },
    { text: 'Only the curved side is included. A scalar surface integral does not require a choice of normal orientation.' },
  ],
  steps: [
    {
      title: 'Parametrize the surface',
      math: [String.raw`\mathbf X(\theta,z)=(\cos\theta,\sin\theta,z)`, String.raw`0\le\theta\le2\pi,\qquad0\le z\le2`],
      explanation: 'The angle traces one full rotation, while z runs from the lower rim to the upper rim.',
    },
    {
      title: 'Determine the surface element',
      math: [
        String.raw`\mathbf X_\theta=(-\sin\theta,\cos\theta,0)`,
        String.raw`\mathbf X_z=(0,0,1)`,
        String.raw`\mathbf X_\theta\times\mathbf X_z=(\cos\theta,\sin\theta,0)`,
        String.raw`\lVert\mathbf X_\theta\times\mathbf X_z\rVert=1`,
        String.raw`dS=\lVert\mathbf X_\theta\times\mathbf X_z\rVert\,d\theta\,dz=d\theta\,dz`,
      ],
      explanation: 'The cross product points outward. Its magnitude supplies the area factor; this scalar integral uses the magnitude rather than a dot product with a normal.',
    },
    {
      title: 'Substitute and calculate',
      math: [
        String.raw`x^2+y^2=\cos^2\theta+\sin^2\theta=1`,
        String.raw`\begin{aligned}I&=\int_0^2\int_0^{2\pi}(1+z^2)\,d\theta\,dz\\&=2\pi\int_0^2(1+z^2)\,dz\\&=2\pi\left[z+\frac{z^3}{3}\right]_0^2\\&=2\pi\left(2+\frac83\right)\\&=\frac{28\pi}{3}.\end{aligned}`,
      ],
      explanation: 'Substitute the surface equation into the scalar integrand, integrate around each horizontal circle, and then accumulate from z = 0 to z = 2.',
    },
  ],
  answer: '28π/3',
  meaning: 'The scalar quantity x² + y² + z² accumulated over the curved side is 28π/3.',
  conditions: 'This is a scalar surface integral, not a flux integral. Reversing the normal orientation does not affect its value. Only the curved side is included; do not add top or bottom disks.',
  references: ['Adapted from the Math 19 classroom example for a cylinder with arbitrary radius R and height h.'],
};

examples['surface-graph-flux'] = {
  id: 'surface-graph-flux',
  title: 'Upward flux through a graph surface',
  category: 'Surface Integrals',
  topicIds: ['surface-parametrization', 'surface-normals', 'flux'],
  modelRoute: '/graph',
  problem: [
    { text: 'Find the upward flux of the constant vector field through the existing graph surface over the square D.' },
    { math: String.raw`\mathbf F=(0,0,1),\qquad\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS` },
  ],
  use: 'A graph surface can be parametrized directly using x and y. Its upward-oriented vector surface element allows the flux to be calculated over the projected region.',
  formulas: String.raw`\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS=\iint_D\mathbf F(\mathbf X)\cdot(\mathbf X_x\times\mathbf X_y)\,dx\,dy`,
  parameters: [
    { math: [String.raw`z=f(x,y)=1+0.3\sin(1.5x)\cos(1.2y)+0.15x`, String.raw`D=[-1,1]\times[-1,1]`] },
    { text: 'Choose the upward orientation. The displayed blue arrows are unit normals, not the vector field F used in this calculation.' },
  ],
  steps: [
    {
      title: 'Parametrize the surface',
      math: [String.raw`\mathbf X(x,y)=(x,y,f(x,y))`, String.raw`-1\le x\le1,\qquad-1\le y\le1`],
      explanation: 'The parameters are the coordinates of the projected square in the xy-plane.',
    },
    {
      title: 'Find the upward-oriented surface element',
      math: [String.raw`\mathbf X_x=(1,0,f_x)`, String.raw`\mathbf X_y=(0,1,f_y)`, String.raw`\mathbf X_x\times\mathbf X_y=(-f_x,-f_y,1)`],
      explanation: 'The positive z-component gives the upward orientation. This cross-product vector includes both orientation and surface-area scaling.',
    },
    {
      title: 'Calculate the flux',
      math: [
        String.raw`\mathbf F\cdot(\mathbf X_x\times\mathbf X_y)=(0,0,1)\cdot(-f_x,-f_y,1)=1`,
        String.raw`\begin{aligned}\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS&=\iint_D1\,dA\\&=\int_{-1}^{1}\int_{-1}^{1}1\,dy\,dx\\&=4.\end{aligned}`,
      ],
      explanation: 'The vertical unit field picks out the z-component of the vector surface element, so only the projected area remains. No explicit evaluation of the derivatives is needed.',
    },
  ],
  answer: '4',
  meaning: 'For a constant upward unit vector field, the upward flux through a graph equals the area of its projection onto the xy-plane.',
  conditions: 'The graph is smooth on the entire projected square and is oriented upward. Reversing orientation would give flux −4.',
  mistake: 'The projected area is not generally equal to the actual surface area. The vector surface element already includes the orientation and surface-area factor; do not multiply by its magnitude again.',
};

// Keep the scene callback/event identifiers unchanged.
export const shapeSelectionExamples = {
  'surface-cylinder': 'surface-cylinder-scalar',
  'surface-graph': 'surface-graph-flux',
};

// Companion visualization content; preserve the ten source examples and their calculations.
examples['sphere-volume-double'] = sphereVolumeDouble;
examples['sphere-volume-triple'].modelRoute = '/sphere/volume/triple';
