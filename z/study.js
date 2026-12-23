'use strict';
// Coordinates in millimetres on the left Z knee, mirrored on the right.
const kneeBands=[
 ['Vorderes Kreuzband','Ligamentum cruciatum anterius',[90,453,-48],[78,426,-22],4.3,2.7,'Bremst das Vorschieben des Schienbeins.'],
 ['Hinteres Kreuzband','Ligamentum cruciatum posterius',[63,450,-35],[76,414,-50],5,3.2,'Bremst das Zurückgleiten des Schienbeins.'],
 ['Inneres Seitenband','Ligamentum collaterale tibiale',[37,452,-36],[65,370,-26],7,1.3,'Stabilisiert die Innenseite des Knies.'],
 ['Äußeres Seitenband','Ligamentum collaterale fibulare',[109,454,-31],[116,409,-44],2.8,2.2,'Verbindet Oberschenkel und Wadenbeinköpfchen.']
];
const movingBands=[];
// Paired outer and inner landmarks (mm) along the sloping tibial plateaus,
// from anterior to posterior horn. Last column is peripheral height.
const medialRim=[
 [[74,430,-12],[72,430,-16],1.6],
 [[60,429,-10],[61,430,-16],5],
 [[48,428,-17],[54,430,-21],4],
 [[40,423,-28],[49,426,-29],6.5],
 [[39,420,-39],[49,421,-38],7],
 [[44,418,-50],[53,421,-43],7.5],
 [[55,419,-57],[57,421,-45],8],
 [[66,420,-56],[63,426,-45],6],
 [[74,422,-51],[70,427,-46],2]
];
const lateralRim=[
 [[83,429,-23],[87,430,-24],1.5],
 [[85,429,-14],[91,429,-22],5],
 [[98,429,-12],[97,431,-21],6],
 [[109,430,-20],[101,431,-25],6],
 [[113,427,-32],[103,429.5,-32],7],
 [[110,426,-43],[101,427.6,-38],6.5],
 [[99,424,-50],[97,427,-41],7],
 [[88,426,-48],[91,428,-40],5],
 [[81,430,-41],[85,429,-39],1.6]
];
function meniscusGeometry(medial,sign){
 const rim=medial?medialRim:lateralRim;
 const curve=column=>new THREE.CatmullRomCurve3(rim.map(row=>new THREE.Vector3(...row[column])));
 const inner=curve(1),outer=curve(0);
 // Rounded triangular section, flat below and concave above.
 const section=[[0,.08],[.04,0],[.45,0],[.88,0],[.97,.05],[1,.2],
  [1,.75],[.98,.93],[.93,1],[.87,.95],[.75,.71],[.6,.49],
  [.45,.33],[.27,.22],[.1,.16],[.02,.13]];
 const positions=[],indices=[];
 const steps=64,size=section.length;
 function triangle(a,b,c){
  if(medial===(sign===1))indices.push(a,c,b);
  else indices.push(a,b,c);
 }
 for(let i=0;i<=steps;i++){
  const t=i/steps;
  const start=inner.getPoint(t),end=outer.getPoint(t);
  const u=t*(rim.length-1),k=Math.min(Math.floor(u),rim.length-2);
  const height=THREE.MathUtils.lerp(rim[k][2],rim[k+1][2],u-k);
  for(const [width,rise] of section){
   const v=start.clone().lerp(end,width);
   // Seat the thin inner lip above the cartilage on the tibial plateau.
   const lift=.8*(1-THREE.MathUtils.smoothstep(width,.15,.8));
   positions.push(sign*v.x/1000,(v.y+height*rise+lift)/1000,v.z/1000);
  }
  if(!i)continue;
  for(let j=0;j<size;j++){
   const a=(i-1)*size+j,b=(i-1)*size+(j+1)%size;
   triangle(a,a+size,b);
   triangle(b,a+size,b+size);
  }
 }
 // Close the two root ends with a fan inside the wedge.
 for(const offset of [0,steps*size]){
  const center=positions.length/3;
  const anchor=(offset+3)*3;
  positions.push(positions[anchor],positions[anchor+1]+.0003,positions[anchor+2]);
  for(let j=0;j<size;j++){
   const a=offset+j,b=offset+(j+1)%size;
   if(offset)triangle(center,b,a);
   else triangle(center,a,b);
  }
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 return geometry;
}
// Positive distances mark the joint-facing part of each original bone.
// Coordinates are in mm, folded onto the left knee for bilateral symmetry.
const cartilagePatches=[
 {bone:'Femur',segment:'thigh',title:'Gelenkknorpel am Oberschenkel',latin:'Cartilago articularis femoris',
  note:'Überzieht die Gelenkrollen und die Gleitrinne der Kniescheibe.',thickness:1.35,
  margin(x,y,z,n){
   const groove=Math.min(471-y,z+19,22-Math.abs(x-77),16*(n.z-.25));
   const condyles=Math.min(464-y,Math.abs(x-76)-8,17-Math.abs(Math.abs(x-76)-21),
    Math.max(448-y,-z-43),16*(Math.max(-n.y,-n.z)-.4));
   return Math.max(groove,condyles);
  }},
 {bone:'Tibia',segment:'shin',title:'Gelenkknorpel am Schienbein',latin:'Cartilago articularis tibiae',
  note:'Bedeckt die beiden Gelenkflächen des Schienbeins unter den Menisken.',thickness:.8,
  margin(x,y,z,n){
   const medial=x<76;
   const dx=(x-(medial?55:96))/(medial?16:17);
   const dz=(z+(medial?34:31))/(medial?24:20);
   return Math.min(15*(1-Math.hypot(dx,dz)),y-416,15*(n.y-.45));
  }},
 {bone:'Patella',segment:'kneecap',title:'Kniescheibenknorpel',latin:'Cartilago articularis patellae',
  note:'Liegt auf der Rückseite der Kniescheibe und gleitet in der Rinne des Oberschenkelknochens.',thickness:2.25,
  margin(x,y,z,n){
   return Math.min(y-435,15*(-n.z-.25),15*(1-Math.hypot((x-84)/21,(y-449)/15)));
  }}
];
function cartilageGeometry(source,patch){
 const {position,normal}=source.attributes;
 const points=[],indices=[];
 const vertices=new Map(),edges=new Map();
 function sample(i){
  if(!vertices.has(i)){
   const p=new THREE.Vector3().fromBufferAttribute(position,i).multiplyScalar(1000);
   const n=new THREE.Vector3().fromBufferAttribute(normal,i);
   const distance=patch.margin(Math.abs(p.x),p.y,p.z,n);
   const vertex={p,distance};
   if(distance>0){
    vertex.index=points.length/3;
    const thickness=patch.thickness*THREE.MathUtils.smoothstep(distance,0,3);
    const top=p.clone().addScaledVector(n,thickness);
    points.push(top.x,top.y,top.z,p.x,p.y,p.z);
   }
   vertices.set(i,vertex);
  }
  return vertices.get(i);
 }
 // Clip triangles at the contour. Both surfaces meet at the tapered edge.
 const faces=source.index.array;
 for(let i=0;i<faces.length;i+=3){
  const ring=[];
  for(let j=0;j<3;j++){
   const a=faces[i+j],b=faces[i+(j+1)%3];
   const start=sample(a),end=sample(b);
   if(start.distance>0)ring.push(start.index);
   if((start.distance>0)===(end.distance>0))continue;
   const key=Math.min(a,b)*position.count+Math.max(a,b);
   if(!edges.has(key)){
    const p=start.p.clone().lerp(end.p,start.distance/(start.distance-end.distance));
    edges.set(key,points.length/3);
    points.push(p.x,p.y,p.z,p.x,p.y,p.z);
   }
   ring.push(edges.get(key));
  }
  for(let j=2;j<ring.length;j++){
   const a=ring[0],b=ring[j-1],c=ring[j];
   indices.push(a,b,c,a+1,c+1,b+1);
  }
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setIndex(indices);
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
 geometry.scale(.001,.001,.001);
 geometry.computeVertexNormals();
 return geometry;
}
// The source includes continuous distal slips in all four quadriceps meshes.
// End them inside the shared attachment instead of drawing a second strap.
function trimQuadriceps(item){
 const central=/^(Rectus femoris|Vastus intermedius)/.test(item.name);
 const cutoff=central ? .488 : .455;
 const remap=new Map(),vertices=[];
 for(const mesh of item.meshes){
  const geometry=mesh.geometry;
  const position=geometry.attributes.position;
  const indices=geometry.index.array;
  const faces=[];
  for(let i=0;i<indices.length;i+=3){
   const a=indices[i],b=indices[i+1],c=indices[i+2];
   if(Math.max(position.getY(a),position.getY(b),position.getY(c))>=cutoff)faces.push(a,b,c);
  }
  geometry.setIndex(faces.map(i=>{
   if(!remap.has(i)){
    remap.set(i,remap.size);
    vertices.push(position.getX(i),position.getY(i),position.getZ(i));
   }
   return remap.get(i);
  }));
 }
 const shared=new THREE.Float32BufferAttribute(vertices,3);
 for(const {geometry} of item.meshes){
  geometry.setAttribute('position',shared);
  geometry.deleteAttribute('normal');
  geometry.computeVertexNormals();
 }
}
const kneeExtensors=[];
function updateExtensors(poses){
 const across=new THREE.Vector3(),normal=new THREE.Vector3(),vertex=new THREE.Vector3();
 for(const {item,side,upper,points} of kneeExtensors){
  const {thigh,kneecap,shin}=poses[side];
  const geometry=item.meshes[0].geometry;
  const position=geometry.attributes.position;
  const path=points.map((point,i)=>{
   const frame=upper?(i<3?thigh:kneecap):(i<2?kneecap:shin);
   return point.clone().applyMatrix4(frame);
  });
  const curve=upper ? new THREE.CubicBezierCurve3(...path) : new THREE.CatmullRomCurve3(path);
  const axis=new THREE.Vector3(1,0,0).transformDirection(kneecap);
  for(let row=0;row<=bandRows;row++){
   const t=row/bandRows;
   const center=curve.getPoint(t),tangent=curve.getTangent(t);
   normal.crossVectors(tangent,axis).normalize();
   across.crossVectors(normal,tangent);
   const width=upper?16-4*t:11-2*t;
   const depth=upper?4.5-1.5*t:2.4;
   const taper=.32+.68*THREE.MathUtils.smoothstep(Math.min(t,1-t),0,.14);
   for(let j=0;j<bandSides;j++){
    const angle=2*Math.PI*j/bandSides;
    const u=Math.cos(angle);
    // Flatten the section and turn the margins back around the patella.
    const rise=depth*Math.sin(angle)-(upper?3:1.6)*u*u;
    vertex.copy(center).addScaledVector(across,.001*taper*width*u)
     .addScaledVector(normal,.001*taper*rise);
    position.setXYZ(row*bandSides+j,vertex.x,vertex.y,vertex.z);
   }
  }
  position.needsUpdate=true;
  geometry.computeVertexNormals();
  geometry.boundingBox=geometry.boundingSphere=null;
 }
}
function registerPassive(side,region,title,latin,layer,geometry,passive){
 const label=title+(side==='l'?' · links':side==='r'?' · rechts':'');
 const material=new THREE.MeshPhongMaterial({color:new THREE.Color(colors[layer]).convertSRGBToLinear(),side:THREE.DoubleSide});
 const mesh=new THREE.Mesh(geometry,material);
 mesh.name=layer;
 const item={name:side?latin+'.'+side:latin,label,latin,passive,region,meshes:[mesh],key:(region+' '+label+' '+latin).toLowerCase()};
 mesh.userData.item=item;
 items.push(item);
 scene.add(mesh);
 return item;
}
function addKneeStructures(kneeBones){
 for(const side of ['l','r']){
  const sign=side==='l'?1:-1;
  const point=([x,y,z])=>new THREE.Vector3(sign*x,y,z).multiplyScalar(.001);
  const register=registerPassive.bind(null,side,'Knie');
  const tendon=register('Quadrizepssehne','Tendo musculi quadricipitis femoris','Sehnen',bandGeometry(),
   'Bündelt den Zug der vier Quadrizepsköpfe und überträgt ihn auf den oberen Rand der Kniescheibe.');
  const ligament=register('Kniescheibenband','Ligamentum patellae','Bänder',bandGeometry(),
   'Verbindet die Spitze der Kniescheibe mit der Schienbeinrauigkeit und überträgt den Zug bei der Kniestreckung.');
  ligament.key+=' patellasehne patellaband';
  for(const item of [tendon,ligament]){
   const upper=item===tendon;
   const points=(upper?[[91,522,17],[84,499,19],[79,467,22],[85,458,11]]:
    [[85,432,8],[85,423,9],[84,404,7],[84,392,2]]).map(point);
   item.anchors=[points[0],points[3]];
   kneeExtensors.push({item,side,upper,points});
  }
  for(const patch of cartilagePatches){
   const source=kneeBones.get(patch.bone+'.'+side);
   const geometry=cartilageGeometry(source,patch);
   const item=register(patch.title,patch.latin,'Gelenkknorpel',geometry,patch.note);
   item.segment=patch.segment;
  }
  for(const [title,latin,start,end,width,depth,note] of kneeBands){
   const medial=latin==='Ligamentum collaterale tibiale';
   const geometry=bandGeometry();
   const item=register(title,latin,'Bänder',geometry,note);
   item.anchors=[point(start),point(end)];
   // Guide the broad medial band around the tibial plateau and down the shaft.
   const guides=medial?[[33,431,-36],[35,419,-35],[39,406,-34],
    [43,399,-33],[51,387,-32],[56,374,-30]].map(point):null;
   const bow=latin==='Ligamentum collaterale fibulare'?4:0;
   movingBands.push({item,side,guides,width,depth,bow});
  }
  for(const medial of [true,false]){
   const geometry=meniscusGeometry(medial,sign);
   const shape=medial?'C-förmig mit breiterem Hinterhorn.':'Fast ringförmig mit gleichmäßigerer Breite.';
   const item=register(medial?'Innenmeniskus':'Außenmeniskus',medial?'Meniscus medialis':'Meniscus lateralis',
    'Menisken',geometry,shape+' Der dickere Außenrand und die dünne Innenkante helfen, den Druck zu verteilen. Im Modell fest am Schienbein.');
   item.segment='shin';
  }
 }
 ui('kneeView').onclick=showKnee;
 initQuiz();
}
// Closed elliptical sections share their seam vertices for smooth shading.
const bandRows=32,bandSides=20;
function bandGeometry(){
 const geometry=new THREE.BufferGeometry();
 const indices=[];
 const last=bandRows*bandSides;
 for(let j=0;j<bandSides;j++){
  const next=(j+1)%bandSides;
  for(let offset=0;offset<last;offset+=bandSides){
   const a=offset+j,b=offset+next;
   indices.push(a,b,a+bandSides,b,b+bandSides,a+bandSides);
  }
  if(j>0&&next)indices.push(0,next,j,last,last+j,last+next);
 }
 geometry.setIndex(indices);
 geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array((last+bandSides)*3),3));
 return geometry;
}
function updateLigaments(poses){
 updateExtensors(poses);
 updateShoulders(poses);
 const across=new THREE.Vector3(),normal=new THREE.Vector3(),vertex=new THREE.Vector3();
 for(const {item,side,guides,width,depth,bow,axis,from='thigh',to='shin'} of movingBands){
  const geometry=item.meshes[0].geometry;
  const position=geometry.attributes.position;
  const pose=poses[side];
  const start=item.anchors[0].clone().applyMatrix4(pose[from]);
  const end=item.anchors[1].clone().applyMatrix4(pose[to]);
  const lateral=axis?axis.clone():new THREE.Vector3(side==='l'?1:-1,0,0);
  lateral.transformDirection(axis?pose[from]:pose.shin);
  const middle=start.clone().lerp(end,.5);
  let curve;
  if(axis){
   curve=new THREE.QuadraticBezierCurve3(start,middle.addScaledVector(lateral,bow*.002),end);
  }else{
   const path=guides?guides.map(point=>point.clone().applyMatrix4(pose.shin)):
    [middle.addScaledVector(lateral,bow*.001)];
   curve=new THREE.CatmullRomCurve3([start,...path,end]);
  }
  for(let row=0;row<=bandRows;row++){
   const t=row/bandRows;
   const tangent=curve.getTangent(t);
   across.crossVectors(lateral,tangent).normalize();
   normal.crossVectors(tangent,across);
   const center=curve.getPoint(t);
   // Tuck the end faces inside the bone beyond the flared attachment.
   const root=THREE.MathUtils.smoothstep(Math.min(t,1-t),0,.1);
   const taper=.22+.78*root;
   const flare=taper*(1+.48*(t**4+(1-t)**4));
   for(let j=0;j<bandSides;j++){
    const angle=2*Math.PI*j/bandSides;
    vertex.copy(center)
     .addScaledVector(across,.001*width*flare*Math.cos(angle))
     .addScaledVector(normal,.001*depth*taper*Math.sin(angle));
    position.setXYZ(row*bandSides+j,vertex.x,vertex.y,vertex.z);
   }
  }
  position.needsUpdate=true;
  geometry.computeVertexNormals();
  geometry.boundingBox=geometry.boundingSphere=null;
 }
}
function showKnee(){
 remember();
 ui('focus').value='Knie';
 isolated=selected=null;
 const kneeItem=item=>item.region==='Knie'||/^(Tibia|Fibula|Femur|Patella)\./.test(item.name);
 hidden=new Set(items.filter(item=>!kneeItem(item)||item.name.endsWith('.r')));
 layers=new Set(['Knochen','Sehnen','Bänder','Menisken','Gelenkknorpel']);
 frame(.68);
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
// Shade the bone itself in local space so the footprint follows its rigid
// motion and cannot detach, obscure picking or float over adjacent bones.
const footprintMaterials=new WeakMap();
function markAttachment(mesh,bone,type){
 let state=footprintMaterials.get(mesh);
 if(!type){
  if(state)mesh.material=state.original;
  return;
 }
 const link=attachmentLinks.find(([base,,name])=>base===bone.base&&name===course.muscle.base);
 const patch=link?.[3];
 if(!patch)return;
 if(!state){
  const original=mesh.material;
  const marked=original.clone();
  const centre=new THREE.Vector3(),radii=new THREE.Vector3(),tint=new THREE.Color();
  marked.onBeforeCompile=shader=>{
   shader.uniforms.patchCentre={value:centre};
   shader.uniforms.patchRadii={value:radii};
   shader.uniforms.patchTint={value:tint};
   shader.vertexShader='varying vec3 bonePosition;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>','#include <begin_vertex>\n bonePosition = position * 1000.0;');
   shader.fragmentShader='varying vec3 bonePosition; uniform vec3 patchCentre, patchRadii, patchTint;\n'+
    shader.fragmentShader.replace('#include <output_fragment>',`
     float edge = length((bonePosition - patchCentre) / patchRadii);
     outgoingLight = mix(outgoingLight, patchTint, 1.0 - smoothstep(0.82, 1.0, edge));
     #include <output_fragment>`);
  };
  state={original,marked,centre,radii,tint};
  footprintMaterials.set(mesh,state);
 }
 state.centre.fromArray(patch);
 if(course.muscle.name.endsWith('.r'))state.centre.x*=-1;
 state.radii.fromArray(patch,3);
 state.tint.setHex(type==='Ursprung'?0x006aff:0xffb400).convertSRGBToLinear();
 mesh.material=state.marked;
}
function courseLabels(targets,type){
 const names=[];
 const levels=new Map();
 for(const [item,kind] of targets){
  if(kind!==type)continue;
  const vertebra=item.base.match(/^Vertebra ([CTL])(\d+)$/);
  const rib=Object.keys(ribAngles).indexOf(item.base.split(' ')[0]);
  const cartilage=ribCartilages.indexOf(item.base.split(' ')[3]);
  if(item.base.startsWith('Costal cartilage of ')&&cartilage>=0){
   if(!levels.has('Rippenknorpel '))levels.set('Rippenknorpel ',[]);
   levels.get('Rippenknorpel ').push(cartilage+5);
  }else if(vertebra||rib>=0&&item.base.endsWith(' rib')){
   const group=vertebra?vertebra[1]:'Rippen ';
   if(!levels.has(group))levels.set(group,[]);
   levels.get(group).push(vertebra?Number(vertebra[2]):rib+2);
  }else{
   names.push(item.label.replace(/ · (links|rechts)$/,''));
  }
 }
 for(const [group,values] of levels){
  const prefix=group==='T'?'Th':group;
  names.push(prefix+Math.min(...values)+(values.length>1?'–'+Math.max(...values):''));
 }
 return names.join(', ');
}
function courseTargets(muscle){
 const targets=new Map();
 for(const [base,relation,name] of attachmentLinks){
  if(name!==muscle.base||!(/Ursprung|Ansatz/.test(relation)))continue;
  const bone=attachmentTarget(base,muscle.name.slice(-2));
  if(bone)targets.set(bone,relation.includes('Ursprung')?'Ursprung':'Ansatz');
 }
 return targets;
}
function showCourse(muscle,targets){
 remember();
 isolated=null;
 layers=new Set(['Knochen','Muskeln','Sehnen']);
 hidden=new Set(items.filter(item=>!item.meshes.some(mesh=>mesh.name==='Knochen')));
 revealCourse(muscle);
 for(const part of targets.keys()){
  for(const mesh of part.meshes)layers.add(mesh.name);
  revealItem(part);
 }
 course=targets;
 course.muscle=muscle;
 refresh();
}
function addCourseButton(panel,muscle){
 const targets=courseTargets(muscle);
 if(!targets.size)return;
 const button=document.createElement('button');
 button.textContent='Muskelverlauf anzeigen';
 button.onclick=()=>{
  showCourse(muscle,targets);
  ui('view').scrollIntoView({block:'center'});
 };
 panel.append(button);
 if(course?.muscle===muscle){
  const legend=document.createElement('fieldset');
  const title=document.createElement('legend');
  title.textContent='Geschätzte Kontaktflächen';
  legend.append(title);
  for(const type of new Set(course.values())){
   const label=document.createElement('label');
   const box=document.createElement('input');
   box.type='checkbox';
   box.checked=!course.disabled?.has(type);
   box.onchange=()=>{
    course.disabled??=new Set();
    if(box.checked)course.disabled.delete(type);
    else course.disabled.add(type);
    refresh();
   };
   label.append(box,(type==='Ursprung'?' 🔵 ':' 🟡 ')+type+' · '+courseLabels(course,type));
   legend.append(label);
  }
  panel.append(legend);
 }
}
let course=null;
let quizTarget=null;
function endQuiz(){
 quizTarget=null;
 ui('question').textContent='';
 ui('answers').replaceChildren();
 ui('feedback').textContent='';
}
function answerQuiz(item){
 if(!quizTarget)return false;
 if(item.base!==quizTarget.base){
  ui('feedback').textContent='Du hast '+item.label+' getroffen. Versuche es noch einmal.';
  return true;
 }
 ui('feedback').textContent='Richtig! '+item.info.action;
 quizTarget=null;
 return false;
}
function initQuiz(){
 const topics={find:'Muskel finden',origin:'Ursprung',insertion:'Ansatz',action:'Funktion',exercise:'Übung'};
 ui('quiz').ontoggle=()=>{if(!ui('quiz').open)endQuiz()};
 for(const [key,title] of Object.entries(topics)){
  const button=document.createElement('button');
  button.textContent=title;
  button.onclick=()=>askQuestion(key,title);
  ui('questions').append(button);
 }
}
function askQuestion(key,title){
 endQuiz();
 const pool=items.filter(item=>item.info&&item.meshes.some(mesh=>mesh.name==='Muskeln'&&mesh.visible));
 if(!pool.length){
  ui('feedback').textContent='Blende zuerst Muskeln ein.';
  return;
 }
 const pick=list=>list[Math.floor(Math.random()*list.length)];
 if(key==='find'){
  const surface=pool.filter(item=>/^(Acromial part|Gluteus maximus|Latissimus|Rectus femoris|Sternocostal head|Long head of biceps brachii)/.test(item.base));
  quizTarget=pick(surface.length?surface:pool);
  ui('question').textContent='Tippe am Modell auf „'+quizTarget.info.title+'“. Beide Seiten zählen.';
  return;
 }
 const exercise=key==='exercise';
 const candidates=exercise?pool.filter(item=>Object.values(roles).some(rules=>rules[0].test(item.base))):pool.filter(item=>item.info[key]);
 if(!candidates.length){
  ui('feedback').textContent='Wähle für diese Frage die Ganzkörperansicht mit allen Muskeln.';
  return;
 }
 const target=pick(candidates);
 const matches=mode=>roles[mode][0].test(target.base);
 const correct=exercise?routines[pick(Object.keys(roles).filter(matches))][0]:target.info[key];
 const options=exercise?Object.keys(roles).filter(mode=>!matches(mode)).map(mode=>routines[mode][0]):[...anatomy.values()].map(info=>info[key]);
 const choices=new Set([correct]);
 while(choices.size<3&&options.length){
  const choice=options.splice(Math.floor(Math.random()*options.length),1)[0];
  if(choice)choices.add(choice);
 }
 ui('question').textContent=target.info.title+' · '+(exercise?'Bei welcher Übung zählt er im Modell zu den Hauptmuskeln?':title+'?');
 const remaining=[...choices];
 while(remaining.length){
  const answer=document.createElement('button');
  answer.textContent=remaining.splice(Math.floor(Math.random()*remaining.length),1)[0];
  answer.onclick=()=>{
   const right=answer.textContent===correct;
   ui('feedback').textContent=right?'Richtig! '+target.latin:'Versuche es noch einmal.';
   answer.disabled=true;
   if(right)for(const option of ui('answers').children)option.disabled=true;
  };
  ui('answers').append(answer);
 }
}
