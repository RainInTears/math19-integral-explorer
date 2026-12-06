// Adapted from the supplied Math HW Omega (1).pdf, pp. 1–4.
// English content owned by the Green/Stokes contributor; existing examples.js stays separate.
export const theoremExamples = {
  'green-unit-circle': {
    label: 'GREEN’S THEOREM · UNIT CIRCLE', title: 'From boundary to region',
    question: 'Find the counterclockwise circulation of F = (−y/2, x/2) around the unit circle C.',
    use: 'Use Green’s Theorem: C is closed, the field is smooth everywhere, and the scalar curl is constant.',
    theorem: String.raw`\oint_C M\,dx+N\,dy=\iint_D(N_x-M_y)\,dA`,
    steps: [
      {title:'Identify the region and direction', math:[String.raw`D=\{(x,y):x^2+y^2\le1\}`,String.raw`0\le r\le1,\quad0\le\theta\le2\pi`,String.raw`dA=r\,dr\,d\theta`], explanation:'C runs counterclockwise when viewed from +z. The disk D stays on your left as you travel around C.'},
      {title:'Compute scalar curl',math:[String.raw`M=-y/2,\quad N=x/2`,String.raw`N_x-M_y=\tfrac12-(-\tfrac12)=1`],explanation:'The local circulation density is 1 throughout D.'},
      {title:'Accumulate over the disk',math:[String.raw`\oint_C\mathbf F\cdot d\mathbf r=\iint_D1\,dA`,String.raw`=\int_0^{2\pi}\!\int_0^1r\,dr\,d\theta`,String.raw`=\int_0^{2\pi}\tfrac12\,d\theta=\pi`],explanation:'For this particular field, circulation equals the enclosed area because scalar curl is 1.'},
    ], answer:'π', answerLabel:'COUNTERCLOCKWISE CIRCULATION',
    conditions:'Check: piecewise smooth, non-self-intersecting boundary components; continuous first partial derivatives on an open set containing D. For regions with holes, inner boundaries run clockwise.',
    mistake:'A clockwise outer boundary changes the sign. This example uses half the field strength of the original Circle work example.',
  },
  'stokes-hemisphere-disk': {
    label:'STOKES’ THEOREM · SAME ORIENTED BOUNDARY',title:'One boundary, two surfaces',
    question:'Find the flux of curl F through the outward-oriented upper unit hemisphere, where F = (−y/2, x/2, 0). Replace the hemisphere with a disk.',
    use:'Use Stokes’ Theorem to choose an easier spanning surface while preserving the same oriented boundary.',
    theorem:String.raw`\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,dS`,
    steps:[
      {title:'Keep the same boundary',math:[String.raw`S:x^2+y^2+z^2=1,\quad z\ge0`,String.raw`C:x^2+y^2=1,\quad z=0`],explanation:'The outward hemisphere induces a counterclockwise boundary when viewed from +z. The blue boundary arrows stay fixed as you switch surfaces.'},
      {title:'Replace S with an upward disk',math:[String.raw`D:x^2+y^2\le1,\quad z=0`,String.raw`\hat{\mathbf n}_D=(0,0,1)`,String.raw`\nabla\times\mathbf F=(0,0,1)`],explanation:'An upward disk induces that same counterclockwise boundary. The blue arrows on each surface show its unit normal, not the vector field F.'},
      {title:'Integrate the curl flux',math:[String.raw`\iint_S(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,dS`,String.raw`=\iint_D(0,0,1)\cdot(0,0,1)\,dA`,String.raw`=\int_0^{2\pi}\!\int_0^1r\,dr\,d\theta=\pi`],explanation:'The curl flux through either spanning surface equals the circulation around their shared boundary: π.'},
    ],answer:'π',answerLabel:'CURL FLUX = BOUNDARY CIRCULATION',
    conditions:'Check: an oriented, piecewise smooth spanning surface and a field with continuous first partial derivatives on an open set containing it. Match the boundary direction using the right-hand rule.',
    mistake:'Surface replacement preserves flux of curl F under Stokes’ conditions. It does not preserve the flux of an arbitrary field.',
    orientation:'Why up here, but down for Gauss? For Stokes, the disk replaces the hemisphere and points up to match C. For Gauss, a base disk closes the solid above it, so its outward normal points down.',
  },
};
