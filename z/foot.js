// Fibre coordinates are attached to the rest mesh so they travel with the tissue.
function fibreTexture(){
 const pixels=new Uint8Array(256*4);
 for(let i=0;i<256;i++){
  const angle=i*Math.PI/128;
  const tone=230+12*Math.sin(angle*5)+8*Math.sin(angle*12)+5*Math.cos(angle*23);
  pixels.set([tone,tone,tone,255],4*i);
 }
 const texture=new THREE.DataTexture(pixels,256,1);
 texture.wrapS=THREE.RepeatWrapping;
 texture.magFilter=THREE.LinearFilter;
 texture.minFilter=THREE.LinearMipmapLinearFilter;
 texture.generateMipmaps=true;
 texture.needsUpdate=true;
 return texture;
}
const footFibres=fibreTexture();

function refineAchilles(geometry){
 const position=geometry.attributes.position;
 const uv=[];
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
  const t=THREE.MathUtils.smoothstep(y,.048,.14);
  // Preserve the broad calcaneal footprint and the original aponeurosis.
  const waist=Math.sin(t*Math.PI);
  const lateral=Math.abs(x)-(.070+.005*t);
  const depth=z-(-.086+.014*t);
  position.setX(i,x-Math.sign(x)*lateral*.18*waist);
  const angle=.58*t;
  uv.push(260*(lateral*Math.cos(angle)+depth*Math.sin(angle)),.5);
 }
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 geometry.computeVertexNormals();
}

// Left foot landmarks in mm, from the heel through the arch to the five rays.
// Adjacent strips share their vertices until the common sheet divides.
function plantarGeometry(sign){
 const heel=[[64,14,-68],[68,12,-69],[73,12,-68],[78,12,-67],[82,12,-65],[86,13,-63]];
 const arch=[[68,24,-5],[74,21,-6],[81,18,-7],[88,16,-8],[94,15,-9],[101,15,-10]];
 const split=[[65,20,43],[79,14,42],[90,11,40],[100,10,37],[110,10,34],[119,11,31]];
 const toes=[[76,14,85,12],[97,15,86,9],[109,14,81,8],[123,13,73,7],[137,12,59,6]];
 const point=p=>new THREE.Vector3(...p).multiplyScalar(.001);
 const vertices=[],uv=[],faces=[],edges=new Map();
 const rows=40,branch=28,columns=8;
 function quad(a,b,c,d){
  faces.push(a,b,c,a,c,d);
 }
 for(let ray=0;ray<5;ray++){
  const [x,y,z,width]=toes[ray];
  const grid=[];
  for(let col=0;col<=columns;col++){
   const u=col/columns;
   const mix=points=>point(points[ray]).lerp(point(points[ray+1]),u);
   const end=point([x+width*(u-.5),y,z]);
   const start=mix(split);
   const sheet=new THREE.CatmullRomCurve3([mix(heel),mix(arch),start]);
   const tip=new THREE.QuadraticBezierCurve3(start,
    new THREE.Vector3((start.x+end.x)/2,.003,(start.z+end.z)/2),end);
   grid[col]=[];
   for(let row=0;row<=rows;row++){
    if(col===0&&ray>0&&row<=branch){
     grid[col][row]=edges.get(row);
     continue;
    }
    const p=row<=branch?sheet.getPoint(row/branch):tip.getPoint((row-branch)/(rows-branch));
    const radius=.0017-.00085*row/rows;
    const index=vertices.length/3;
    grid[col][row]=index;
    if(col===columns)edges.set(row,index);
    for(const side of [-1,1]){
     vertices.push(sign*p.x,p.y+side*radius,p.z);
     uv.push((ray+u)*2,.5);
    }
   }
  }
  for(let col=0;col<columns;col++){
   for(let row=0;row<rows;row++){
    const a=grid[col][row],b=grid[col+1][row],c=grid[col+1][row+1],d=grid[col][row+1];
    quad(a,b,c,d);
    quad(a+1,d+1,c+1,b+1);
    if(row===0)quad(a,a+1,b+1,b);
    if(row===rows-1)quad(d,c,c+1,d+1);
    if(col===0&&(ray===0||row>=branch))quad(a,d,d+1,a+1);
    if(col===columns-1&&(ray===4||row>=branch))quad(b,b+1,c+1,c);
   }
  }
 }
 if(sign<0)faces.reverse();
 const geometry=new THREE.BufferGeometry();
 geometry.setIndex(faces);
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 geometry.computeVertexNormals();
 return geometry;
}

function showFoot(){
 remember();
 ui('focus').value='Fuß';
 isolated=selected=null;
 layers=new Set(['Knochen','Sehnen','Faszien']);
 const shown=new Set(binds.filter(({item,kind,side})=>{
  if(side!=='l')return false;
  if(item.base==='Calcaneal tendon'||item.base==='Plantar aponeurosis')return true;
  return (kind==='foot'||kind==='shin')&&item.meshes.some(mesh=>mesh.name==='Knochen');
 }).map(bind=>bind.item));
 hidden=new Set(items.filter(item=>!shown.has(item)));
 frame(2.35);
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
