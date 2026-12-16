'use strict';
// Coordinates in millimetres on the left Z knee, mirrored on the right.
const kneeBands=[
 ['Vorderes Kreuzband','Ligamentum cruciatum anterius',[87,449,-49],[77,427,-19],3.7,'Bremst das Vorschieben des Schienbeins.'],
 ['Hinteres Kreuzband','Ligamentum cruciatum posterius',[71,449,-23],[79,422,-55],4.3,'Bremst das Zurückgleiten des Schienbeins.'],
 ['Inneres Seitenband','Ligamentum collaterale tibiale',[35,452,-36],[60,370,-29],4,'Stabilisiert die Innenseite des Knies.'],
 ['Äußeres Seitenband','Ligamentum collaterale fibulare',[114,452,-29],[111,413,-45],3,'Verbindet Oberschenkel und Wadenbeinköpfchen.']
];
const movingBands=[];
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
  for(const [title,latin,start,end,width,note] of kneeBands){
   const medial=latin==='Ligamentum collaterale tibiale';
   const geometry=medial?new THREE.PlaneGeometry(1,1,8,36):new THREE.CylinderGeometry(width/1000,width/1000,1,14);
   const item=register(title,latin,'Bänder',geometry,note);
   item.anchors=[point(start),point(end)];
   // Guide the broad medial band around the tibial plateau and down the shaft.
   const guides=medial?[[33,431,-36],[35,419,-35],[39,406,-34],
    [43,399,-33],[51,387,-32],[56,374,-30]].map(point):null;
   movingBands.push({item,side,guides});
  }
  for(const medial of [true,false]){
   const arc=medial?Math.PI*1.35:Math.PI*1.65;
   const geometry=new THREE.TorusGeometry(.015,.004,12,48,arc);
   geometry.rotateZ((medial?Math.PI:0)-arc/2);
   geometry.rotateX(Math.PI/2);
   geometry.scale(sign,.53,1.22);
   geometry.translate(sign*(medial?.060:.097),.4275,-.033);
   const item=register(medial?'Innenmeniskus':'Außenmeniskus',medial?'Meniscus medialis':'Meniscus lateralis',
    'Menisken',geometry,'Verteilt Druck zwischen Ober- und Unterschenkel. Im Modell vereinfacht am Schienbein befestigt.');
   item.segment='shin';
  }
 }
 ui('kneeView').onclick=showKnee;
 initQuiz();
}
function shapeMedialBand(geometry,side,path){
 const position=geometry.attributes.position;
 const curve=new THREE.CatmullRomCurve3(path);
 const inward=new THREE.Vector3(side==='l'?-1:1,0,0);
 const across=new THREE.Vector3();
 const vertex=new THREE.Vector3();
 const {widthSegments:cols,heightSegments:rows}=geometry.parameters;
 for(let row=0;row<=rows;row++){
  const t=row/rows;
  const center=curve.getPoint(t);
  across.crossVectors(inward,curve.getTangent(t)).normalize();
  const halfWidth=.005+.002*Math.sin(Math.PI*t);
  for(let col=0;col<=cols;col++){
   const u=2*col/cols-1;
   vertex.copy(center).addScaledVector(across,u*halfWidth)
    .addScaledVector(inward,.0012*(1-u*u));
   position.setXYZ(row*(cols+1)+col,vertex.x,vertex.y,vertex.z);
  }
 }
 position.needsUpdate=true;
 geometry.computeVertexNormals();
 geometry.boundingBox=geometry.boundingSphere=null;
}
function updateLigaments(poses){
 const up=new THREE.Vector3(0,1,0);
 for(const {item,side,guides} of movingBands){
  const [mesh]=item.meshes;
  const start=item.anchors[0].clone().applyMatrix4(poses[side].thigh);
  const end=item.anchors[1].clone().applyMatrix4(poses[side].shin);
  if(guides){
   const points=guides.map(point=>point.clone().applyMatrix4(poses[side].shin));
   shapeMedialBand(mesh.geometry,side,[start,...points,end]);
   continue;
  }
  mesh.position.lerpVectors(start,end,.5);
  mesh.scale.y=start.distanceTo(end);
  mesh.quaternion.setFromUnitVectors(up,end.sub(start).normalize());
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
