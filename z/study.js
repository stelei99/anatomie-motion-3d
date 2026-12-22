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
   positions.push(sign*v.x/1000,(v.y+height*rise)/1000,v.z/1000);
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
function addKneeStructures(){
 for(const side of ['l','r']){
  const sign=side==='l'?1:-1;
  const point=([x,y,z])=>new THREE.Vector3(sign*x,y,z).multiplyScalar(.001);
  function register(title,latin,layer,geometry,passive){
   const label=title+(sign===1?' · links':' · rechts');
   const material=new THREE.MeshPhongMaterial({color:new THREE.Color(colors[layer]).convertSRGBToLinear(),side:THREE.DoubleSide});
   const mesh=new THREE.Mesh(geometry,material);
   mesh.name=layer;
   const item={name:latin+'.'+side,label,latin,passive,meshes:[mesh],key:('Knie '+label+' '+latin).toLowerCase()};
   mesh.userData.item=item;
   items.push(item);
   scene.add(mesh);
   return item;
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
 const across=new THREE.Vector3(),normal=new THREE.Vector3(),vertex=new THREE.Vector3();
 for(const {item,side,guides,width,depth,bow} of movingBands){
  const geometry=item.meshes[0].geometry;
  const position=geometry.attributes.position;
  const {thigh,shin}=poses[side];
  const start=item.anchors[0].clone().applyMatrix4(thigh);
  const end=item.anchors[1].clone().applyMatrix4(shin);
  const lateral=new THREE.Vector3(side==='l'?1:-1,0,0).transformDirection(shin);
  const path=guides?guides.map(point=>point.clone().applyMatrix4(shin)):
   [start.clone().lerp(end,.5).addScaledVector(lateral,bow*.001)];
  const curve=new THREE.CatmullRomCurve3([start,...path,end]);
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
 const kneeItem=item=>item.passive||/^(Tibia|Fibula|Femur|Patella)\./.test(item.name);
 hidden=new Set(items.filter(item=>!kneeItem(item)||item.name.endsWith('.r')));
 layers=new Set(['Knochen','Bänder','Menisken']);
 frame(.68);
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
function addCourseButton(panel,muscle){
 const targets=new Map();
 for(const [base,relation,name] of attachmentLinks){
  if(name!==muscle.base||!(/Ursprung|Ansatz/.test(relation)))continue;
  const bone=items.find(item=>item.name===base+muscle.name.slice(-2));
  if(bone)targets.set(bone,relation.includes('Ursprung')?'Ursprung':'Ansatz');
 }
 if(!targets.size)return;
 const button=document.createElement('button');
 button.textContent='Muskelverlauf anzeigen';
 button.onclick=()=>{
  remember();
  isolated=null;
  layers=new Set(['Knochen','Muskeln','Sehnen']);
  hidden=new Set(items.filter(item=>item!==muscle&&!item.meshes.some(mesh=>mesh.name==='Knochen')));
  course=targets;
  course.muscle=muscle;
  refresh();
  ui('view').scrollIntoView({block:'center'});
 };
 panel.append(button);
 if(course?.muscle===muscle){
  const legend=document.createElement('small');
  legend.textContent='Schematische Knochenregionen · '+[...course].map(([bone,type])=>
   (type==='Ursprung'?'🔵 ':'🟡 ')+type+' am Knochen · '+bone.label).join(' / ');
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
