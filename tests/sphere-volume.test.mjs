import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import katex from '../vendor/katex/katex.mjs';
import { examples, mainExampleIds } from '../examples.js';
import { exampleTopicIds, topicExampleIds } from '../topic-relations.js';
const raw=fs.readFileSync(new URL('../sphere-volume.js',import.meta.url),'utf8');
const resolved=raw.replace("from 'three'",`from '${new URL('../vendor/three.module.js',import.meta.url).href}'`);
const {sphereColumn,createSphereVolume}=await import(`data:text/javascript;base64,${Buffer.from(resolved).toString('base64')}`);

test('full-ball columns include both hemispheres and handle the center and rim',()=>{
  assert.deepEqual(sphereColumn(0,0),{x:0,y:0,r:0,top:2,bottom:-2,height:4});
  assert.equal(sphereColumn(2,0).height,0);
  for(const [x,y] of [[1,1],[-1,1],[-1,-1],[1,-1]]) {
    const c=sphereColumn(x,y);
    assert(c.top>0&&c.bottom<0);
    assert(Math.abs(x*x+y*y+c.top*c.top-4)<1e-10);
    assert.equal(c.height,c.top-c.bottom);
  }
  assert.throws(()=>sphereColumn(2,1),RangeError);
  assert.throws(()=>sphereColumn(NaN,0));
});

test('moving the slice updates both geometry endpoints and survives method switches',()=>{
  const m=createSphereVolume(),c=m.setColumn(0.6,0.8);
  assert.equal(c.r,1);assert(Math.abs(c.height-2*Math.sqrt(3))<1e-12);
  const p=m.column.geometry.attributes.position;
  assert(Math.abs(p.getZ(0)+Math.sqrt(3))<1e-6);
  assert(Math.abs(p.getZ(1)-Math.sqrt(3))<1e-6);
  m.setMode('triple');assert(!m.doubleView.visible&&m.tripleView.visible);
  m.setMode('double');assert(m.doubleView.visible&&!m.tripleView.visible);
  assert.deepEqual(m.getColumn(),c);
  m.setColumn(2,0);
  assert.equal(p.getZ(0),0);assert.equal(p.getZ(1),0);
});

test('interior samples fill all eight octants of the radius-2 ball',()=>{
  const m=createSphereVolume(),p=m.samples.geometry.attributes.position,octants=new Set();
  assert(p.count>500);
  for(let i=0;i<p.count;i++){
    const [x,y,z]=[p.getX(i),p.getY(i),p.getZ(i)];
    assert(x*x+y*y+z*z<4);
    if(Math.abs(x)>.1&&Math.abs(y)>.1&&Math.abs(z)>.1)octants.add([Math.sign(x),Math.sign(y),Math.sign(z)].join(','));
  }
  assert.equal(octants.size,8);
});

test('numerical double and spherical triple integrals give the same full-ball volume',()=>{
  const n=20000,dr=2/n;let double=0,radial=0,polar=0;
  for(let i=0;i<n;i++){
    const r=(i+.5)*dr;double+=sphereColumn(r,0).height*r*dr*2*Math.PI;
    radial+=r*r*dr;polar+=Math.sin((i+.5)*Math.PI/n)*Math.PI/n;
  }
  const triple=radial*polar*2*Math.PI,exact=32*Math.PI/3;
  assert(Math.abs(double-exact)<.001);assert(Math.abs(triple-exact)<.00001);
  assert(Math.abs(double-triple)<.001);
});

test('both methods resolve through shared content and model routes without replacing the source catalog',()=>{
  assert.equal(mainExampleIds.length,10);
  assert.equal(examples['sphere-volume-double'].answer,examples['sphere-volume-triple'].answer);
  assert.equal(examples['sphere-volume-double'].modelRoute,'/sphere/volume/double');
  assert.equal(examples['sphere-volume-triple'].modelRoute,'/sphere/volume/triple');
  assert(exampleTopicIds['sphere-volume-double'].includes('double-integrals'));
  assert(topicExampleIds['polar-coordinates'].includes('sphere-volume-double'));
});

test('the double-volume card and local volume-factor explanation render strict TeX',()=>{
  const e=examples['sphere-volume-double'];
  const tex=[e.formulas,...e.parameters.flatMap(p=>p.math||[]),...e.steps.flatMap(s=>s.math||[]),String.raw`dV=d\rho\,(\rho\,d\phi)\,(\rho\sin\phi\,d\theta)`];
  for(const formula of tex)katex.renderToString(formula,{strict:'error',throwOnError:true,trust:false});
  assert(tex.length>10);
});
