// A companion to the existing radius-2 triple-integral example.
export const sphereVolumeDouble = {
  id:'sphere-volume-double', title:'Sphere volume from vertical heights',
  category:'Double & Triple Integrals', topicIds:['double-integrals','polar-coordinates'],
  modelRoute:'/sphere/volume/double',
  problem:[{text:'Find the volume of the full radius-2 ball using a double integral over its xy projection.'},
    {math:String.raw`W:\ x^2+y^2+z^2\le4`}],
  use:'At each point of the projected disk, add the vertical height from the lower hemisphere to the upper hemisphere. A double integral can calculate a three-dimensional volume.',
  formulas:String.raw`V=\iint_D(z_{\rm top}-z_{\rm bottom})\,dA`,
  parameters:[{math:[String.raw`D:\ x^2+y^2\le4`,String.raw`0\le r\le2,\quad0\le\theta\le2\pi`,String.raw`dA=r\,dr\,d\theta`]}],
  steps:[
    {title:'Find the top and bottom', math:[String.raw`z_{\rm top}=\sqrt{4-x^2-y^2}`,String.raw`z_{\rm bottom}=-\sqrt{4-x^2-y^2}`,String.raw`h(x,y)=2\sqrt{4-x^2-y^2}`], explanation:'The highlighted segment crosses both hemispheres. Using only the upper height would give half the volume.'},
    {title:'Use polar coordinates on the disk',math:[String.raw`h(r)=2\sqrt{4-r^2}`,String.raw`V=\int_0^{2\pi}\!\int_0^2 2\sqrt{4-r^2}\,r\,dr\,d\theta`],explanation:'Circular bounds become constant. The factor r comes from the area element; it is separate from the vertical height.'},
    {title:'Evaluate the integral',math:[String.raw`u=4-r^2,\quad du=-2r\,dr`,String.raw`\int_0^2 2r\sqrt{4-r^2}\,dr=\int_0^4\sqrt u\,du`,String.raw`=\left[\tfrac23u^{3/2}\right]_0^4=\tfrac{16}{3}`,String.raw`V=\int_0^{2\pi}\tfrac{16}{3}\,d\theta=\tfrac{32\pi}{3}`],explanation:'This is the same full ball and the same volume as the spherical-coordinate triple integral.'},
  ],
  answer:'32π/3', answerLabel:'FULL BALL VOLUME',
  meaning:'Each small projected area contributes height × area. Summing these columns gives the full volume.',
  conditions:'The height is nonnegative and continuous over the full projected disk. Use r from 0 to 2 and a full turn of θ, with dA = r dr dθ.',
  mistake:'Do not omit the lower hemisphere, and do not confuse the projection disk with the sphere’s surface area.',
};
