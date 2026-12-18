'use strict';
// Each layer is evaluated in a moving anatomical frame, independent of the camera.
// Order matters: the corrected latissimus supports the lower trapezius.
const contactLayers=[
 ['torso','back',/^Scapula\.body/,/^Latissimus/],
 ['torso','back',/^Latissimus|^Rhomboid/,/^Ascending part of trapezius/],
 ['torso','back',/^Scapula\.body|^Rhomboid/,/^Transverse part of trapezius/],
 ['torso','front',/^Pectoralis minor/,/pectoralis major/],
 ['arm','outside',/^Humerus\./,/part of deltoid muscle/],
 ['arm','front',/^Humerus\.|^Brachialis muscle/,/head of biceps brachii/],
 ['arm','back',/^Humerus\./,/head of triceps brachii/],
 ['torso','back',/^Ilium\.|^Ischium\.|^Gluteus medius/,/^Gluteus maximus/],
 ['thigh','front',/^Femur\.|^Vastus intermedius/,/^Rectus femoris|^Vastus lateralis|^Vastus medialis/],
 ['thigh','back',/^Femur\.|^Short head of biceps femoris/,/^Long head of biceps femoris|^Semitendinosus/],
 ['shin','back',/^Tibia\.|^Fibula\.|^Soleus muscle/,/head of gastrocnemius/]
];
const contacts=[];
function initContacts(binds){
 for(const side of ['l','r']){
  const find=pattern=>binds.filter(b=>b.side===side&&pattern.test(b.item.name));
  for(const [frame,direction,inside,outside] of contactLayers){
   const inner=find(inside),outer=find(outside);
   for(const bind of outer)bind.contact=true;
   const bounds=new THREE.Box3();
   for(const bind of outer)bounds.union(new THREE.Box3().setFromBufferAttribute(bind.position));
   contacts.push({side,frame,direction,inner,outer,center:bounds.getCenter(new THREE.Vector3())});
  }
 }
}

// Project adjacent surfaces onto a local 8 mm grid. A shared displacement
// across both sides of the outer sheet preserves muscle thickness.
const contactGrid=(()=>{
 const size=96,scale=125;
 const inner=new Float32Array(size*size),outer=inner.slice(),lift=inner.slice();
 const point=new THREE.Vector3(),local=new THREE.Matrix4();
 function sample(bind,frame,depth,points){
  const vertices=bind.position.array;
  local.multiplyMatrices(frame,bind.item.meshes[0].matrix);
  for(let i=0;i<vertices.length;i+=3){
   point.fromArray(vertices,i).applyMatrix4(local);
   const x=point.x*scale+size/2,y=point.y*scale+size/2;
   if(x<1||x>=size-2||y<1||y>=size-2)continue;
   const cell=Math.round(y)*size+Math.round(x);
   depth[cell]=Math.max(depth[cell],point.z);
   if(points){
    points[i]=x;
    points[i+1]=y;
    points[i+2]=point.z;
   }
  }
 }
 function solve(layer,pose){
  const axis=pose[layer.frame];
  const frame=axis.clone().invert();
  if(layer.direction==='outside')frame.premultiply(new THREE.Matrix4().makeRotationY(layer.side==='l'?-Math.PI/2:Math.PI/2));
  if(layer.direction==='back')frame.premultiply(new THREE.Matrix4().makeRotationY(Math.PI));
  // Anchor the grid to the segment to avoid jitter from muscle shortening.
  const middle=layer.center.clone().applyMatrix4(axis).applyMatrix4(frame);
  frame.elements[12]-=middle.x;
  frame.elements[13]-=middle.y;
  inner.fill(-Infinity);
  outer.fill(-Infinity);
  for(const bind of layer.inner)sample(bind,frame,inner);
  for(const bind of layer.outer){
   bind.projected??=new Float32Array(bind.position.array.length);
   bind.projected.fill(0);
   sample(bind,frame,outer,bind.projected);
  }
  lift.fill(0);
  let overlap=false;
  for(let i=0;i<lift.length;i++){
   const penetration=inner[i]-outer[i]+.002;
   // Ignore unrelated surfaces along the same projection ray.
   if(penetration>0&&penetration<.026){
    lift[i]=Math.min(.009,penetration)*(1-smooth(penetration,.014,.026));
    overlap=true;
   }
  }
  if(!overlap)return;
  // Blur once per occupied cell, then interpolate continuously across edges.
  inner.fill(0);
  for(let i=size+1;i<lift.length-size-1;i++){
   if(outer[i]===-Infinity)continue;
   for(let row=-1;row<=1;row++){
    const k=i+row*size;
    inner[i]+=(lift[k-1]+2*lift[k]+lift[k+1])*(row===0?2:1)/16;
   }
  }
  const normal=new THREE.Vector3(frame.elements[2],frame.elements[6],frame.elements[10]);
  for(const bind of layer.outer){
   if(!bind.deformed)continue;
   const coords=bind.projected,vertices=bind.position.array;
   for(let i=0;i<vertices.length;i+=3){
    const x=coords[i],y=coords[i+1];
    if(!x)continue;
    const cell=Math.round(y)*size+Math.round(x);
    const depth=outer[cell]-coords[i+2];
    if(depth>.04)continue;
    const u=Math.floor(x),v=Math.floor(y),k=v*size+u;
    const top=THREE.MathUtils.lerp(inner[k],inner[k+1],x-u);
    const bottom=THREE.MathUtils.lerp(inner[k+size],inner[k+size+1],x-u);
    const amount=THREE.MathUtils.lerp(top,bottom,y-v)*(1-smooth(depth,.018,.04));
    vertices[i]+=normal.x*amount;
    vertices[i+1]+=normal.y*amount;
    vertices[i+2]+=normal.z*amount;
   }
  }
 }
 return solve;
})();
function resolveContacts(poses){
 for(const layer of contacts){
  if(layer.outer.some(bind=>bind.deformed))contactGrid(layer,poses[layer.side]);
 }
}
