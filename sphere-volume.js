import * as THREE from 'three';

export const SPHERE_RADIUS = 2;
export function sphereColumn(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error('Coordinates must be finite.');
  const squared = x*x + y*y;
  if (squared > SPHERE_RADIUS**2 + 1e-10) throw new RangeError('Choose a point inside the radius-2 disk.');
  const top = Math.sqrt(Math.max(0, SPHERE_RADIUS**2 - squared));
  return { x, y, r: Math.sqrt(squared), top, bottom: -top, height: 2*top };
}

export function createSphereVolume() {
  const group = new THREE.Group(), doubleView = new THREE.Group(), tripleView = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(2,64,40), new THREE.MeshBasicMaterial({
    color: 0x94a3b8, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false,
  }));
  shell.geometry.rotateX(Math.PI / 2);
  group.add(shell, doubleView, tripleView);
  const gridMaterial = new THREE.LineBasicMaterial({color:0x94a3b8,transparent:true,opacity:0.24});
  const point = (p,t) => new THREE.Vector3(2*Math.sin(p)*Math.cos(t),2*Math.sin(p)*Math.sin(t),2*Math.cos(p));
  function curve(points,parent=group,material=gridMaterial) {
    const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),material); parent.add(line);return line;
  }
  for(let k=1;k<8;k++) curve(Array.from({length:97},(_,i)=>point(k/8*Math.PI,i/96*2*Math.PI)));
  for(let k=0;k<12;k++) curve(Array.from({length:65},(_,i)=>point(i/64*Math.PI,k/12*2*Math.PI)));
  const disk = new THREE.Mesh(new THREE.CircleGeometry(2,96),new THREE.MeshBasicMaterial({
    color:0xf7f0c6,side:THREE.DoubleSide,transparent:true,opacity:0.7,depthWrite:false,
  }));
  doubleView.add(disk);
  curve(Array.from({length:97},(_,i)=>new THREE.Vector3(2*Math.cos(i/96*2*Math.PI),2*Math.sin(i/96*2*Math.PI),0)),doubleView,
    new THREE.LineBasicMaterial({color:0x8b96a8}));
  const column = curve([new THREE.Vector3(),new THREE.Vector3()],doubleView,new THREE.LineBasicMaterial({color:0x465f85}));
  const markerGeometry=new THREE.SphereGeometry(0.055,12,8),markerMaterial=new THREE.MeshBasicMaterial({color:0x465f85});
  const upper=new THREE.Mesh(markerGeometry,markerMaterial),lower=new THREE.Mesh(markerGeometry,markerMaterial),base=new THREE.Mesh(markerGeometry,markerMaterial.clone());
  base.material.color.set(0x8a835f);doubleView.add(upper,lower,base);
  const radial=curve([new THREE.Vector3(),new THREE.Vector3()],doubleView,new THREE.LineBasicMaterial({color:0xb0aa87}));
  let selectedColumn;
  function setColumn(x,y) {
    selectedColumn=sphereColumn(x,y);
    upper.position.set(x,y,selectedColumn.top);lower.position.set(x,y,selectedColumn.bottom);base.position.set(x,y,0);
    column.geometry.setFromPoints([lower.position,upper.position]);column.geometry.computeBoundingSphere();
    radial.geometry.setFromPoints([new THREE.Vector3(),base.position]);radial.geometry.computeBoundingSphere();
    return selectedColumn;
  }
  setColumn(Math.SQRT1_2,Math.SQRT1_2);
  // Interior samples fill all octants. They illustrate volume, not a surface or a quadrature rule.
  const positions=[];
  for(let x=-1.8;x<=1.8001;x+=0.3)for(let y=-1.8;y<=1.8001;y+=0.3)for(let z=-1.8;z<=1.8001;z+=0.3) {
    if(x*x+y*y+z*z<4-1e-8) positions.push(x,y,z);
  }
  const samples=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(positions,3)),
    new THREE.PointsMaterial({color:0x5d7599,size:0.065,transparent:true,opacity:0.8,depthWrite:false}));
  tripleView.add(samples);
  const rhoPoint=point(Math.PI/3,Math.PI/4);
  tripleView.add(new THREE.ArrowHelper(rhoPoint.clone().normalize(),new THREE.Vector3(),2,0x465f85,0.13,0.065));
  const phiArc=curve(Array.from({length:33},(_,i)=>new THREE.Vector3(0.65*Math.sin(i/32*Math.PI/3)*Math.cos(Math.PI/4),0.65*Math.sin(i/32*Math.PI/3)*Math.sin(Math.PI/4),0.65*Math.cos(i/32*Math.PI/3))),tripleView,new THREE.LineBasicMaterial({color:0x465f85}));
  const thetaArc=curve(Array.from({length:33},(_,i)=>new THREE.Vector3(0.8*Math.cos(i/32*Math.PI/4),0.8*Math.sin(i/32*Math.PI/4),0)),tripleView,new THREE.LineBasicMaterial({color:0x8a835f}));
  let mode='double';
  function setMode(value) {
    if(!['double','triple'].includes(value))throw new Error(`Unknown volume method: ${value}`);
    mode=value;doubleView.visible=value==='double';tripleView.visible=value==='triple';
    shell.material.color.set(value==='triple' ? 0x5d7599 : 0x94a3b8);
    shell.material.opacity=value==='triple' ? 0.13 : 0.08;
  }
  setMode(mode);
  return {group,shell,disk,column,upper,lower,base,samples,doubleView,tripleView,phiArc,thetaArc,
    setColumn,setMode,getMode:()=>mode,getColumn:()=>({...selectedColumn}),
  };
}
