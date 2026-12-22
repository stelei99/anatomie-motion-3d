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

function showFoot(ankle=false){
 remember();
 ui('focus').value=ankle?'Sprunggelenk':'Fuß';
 isolated=selected=null;
 layers=new Set(ankle?['Knochen','Bänder']:['Knochen','Sehnen','Faszien']);
 const shown=new Set(binds.filter(({item,kind,side})=>{
  if(side!=='l')return false;
  if(!ankle&&(item.base==='Calcaneal tendon'||item.base==='Plantar aponeurosis'))return true;
  return (kind==='foot'||kind==='shin')&&item.meshes.some(mesh=>mesh.name==='Knochen');
 }).map(bind=>bind.item));
 if(ankle)for(const item of items)if(item.bandGroup&&item.name.endsWith('.l'))shown.add(item);
 hidden=new Set(items.filter(item=>!shown.has(item)));
 frame();
 refresh();
 ui('view').scrollIntoView({block:'center'});
}

// Approximate footprints on the left Z-Anatomy bones, in mm. Each row gives
// the two anchors, section radii, outward guide direction and bow height.
const ankleGroups={
 'Außenbänder':[
  ['Vorderes Sprungbein-Wadenbein-Band','Ligamentum talofibulare anterius','ATFL',
   [99,69,-36],[88,69,-30],3.2,1.1,[.55,0,1],3,
   'Verläuft vom Außenknöchel zum Sprungbein und begrenzt dessen Vorschub.'],
  ['Fersenbein-Wadenbein-Band','Ligamentum calcaneofibulare','CFL',
   [103,60,-44],[91,42,-63],2.6,1.3,[1,0,0],3,
   'Verbindet Außenknöchel und Fersenbein und begrenzt das Einwärtskippen des Fußes.'],
  ['Hinteres Sprungbein-Wadenbein-Band','Ligamentum talofibulare posterius','PTFL',
   [97,67,-56],[78,62,-64],3.4,1.4,[0,0,-1],2,
   'Zieht vom Außenknöchel zur Rückseite des Sprungbeins und begrenzt dessen Verschiebung nach hinten.']
 ],
 'Innenband · Deltaband':[
  ['Schienbein-Kahnbein-Anteil','Pars tibionavicularis','',
   [52,79,-29],[54,58,-6],3.8,1,[-1,0,0],3,
   'Vorderer Faserzug des Deltabands vom Innenknöchel zum Kahnbein.'],
  ['Schienbein-Fersenbein-Anteil','Pars tibiocalcanea','',
   [50,79,-35],[59,53,-41],4,1.2,[-1,0,0],4,
   'Zieht vom Innenknöchel zur Sprungbeinstütze am Fersenbein und begrenzt das Auswärtskippen.'],
  ['Vorderer Schienbein-Sprungbein-Anteil','Pars tibiotalaris anterior','',
   [56,78,-31],[60,70,-24],2.5,1,[-1,0,0],2,
   'Tiefer Faserzug vom Innenknöchel zum vorderen Abschnitt des Sprungbeins.'],
  ['Hinterer Schienbein-Sprungbein-Anteil','Pars tibiotalaris posterior','',
   [51,81,-44],[56,69,-51],4.6,1.7,[-1,0,0],2,
   'Stabilisiert die Innenseite zwischen Innenknöchel und hinterem Sprungbein.']
 ],
 'Syndesmose':[
  ['Vorderes Schienbein-Wadenbein-Band','Ligamentum tibiofibulare anterius','AITFL',
   [96,100,-32],[98,77,-35],4.3,1.2,[.6,0,1],5,
   'Verbindet Schienbein und Wadenbein vorn an der Sprunggelenkgabel.'],
  ['Hinteres Schienbein-Wadenbein-Band','Ligamentum tibiofibulare posterius','PITFL',
   [83,95,-59],[94,80,-58],4.6,1.5,[0,0,-1],4,
   'Verstärkt den hinteren Teil der Sprunggelenkgabel.'],
  ['Zwischenknochenband','Ligamentum tibiofibulare interosseum','IOL',
   [81,125,-48],[96,122,-45],6,2.4,[0,0,1],0,
   'Liegt zwischen den beiden Unterschenkelknochen und begrenzt ihr Auseinanderweichen.']
 ]
};
function addAnkleStructures(){
 for(const side of ['l','r']){
  const sign=side==='l'?1:-1;
  const mirror=([x,y,z])=>new THREE.Vector3(sign*x,y,z);
  for(const [group,rows] of Object.entries(ankleGroups)){
   for(const [title,latin,abbr,start,end,width,depth,axis,bow,note] of rows){
    const geometry=bandGeometry();
    const item=registerPassive(side,'Fuß und Sprunggelenk',title,latin,'Bänder',geometry,note);
    item.bandGroup=group;
    item.key+=' '+group.toLowerCase()+' '+abbr.toLowerCase();
    item.anchors=[start,end].map(p=>mirror(p).multiplyScalar(.001));
    const uv=[];
    for(let row=0;row<=bandRows;row++){
     for(let j=0;j<bandSides;j++)uv.push(Math.cos(2*Math.PI*j/bandSides),row/bandRows);
    }
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    item.meshes[0].material.map=footFibres;
    movingBands.push({item,side,width,depth,bow,axis:mirror(axis),
     from:'shin',to:group==='Syndesmose'?'shin':'foot'});
   }
  }
 }
}
