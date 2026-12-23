'use strict';
const ui = id => document.getElementById(id);
const colors = {Muskeln:0xc55354, Knochen:0xead9b8, Sehnen:0xf2e6dc, Bänder:0xd8b88a, Faszien:0xe9e3da, Schleimbeutel:0x48bfca, Kapseln:0x83a8c9, Menisken:0x71c8db, Gelenkknorpel:0xc2dedc, Gelenklippen:0x79bfc2, Bandscheiben:0xc2dade};
const defaults = Object.keys(colors).slice(0,3);
const regions = {
 Ganzkörper:[0,.86,1.96], Kopf:[0,1.55,.48], Schultergürtel:[0,1.37,.68], Schulter:[.16,1.37,.46], Rotatorenmanschette:[.151,1.367,.207,-.028], Schultergelenk:[.16,1.384,.145,-.026],
 Ellenbogen:[.22,1.10,.42], Ellenbogengelenk:[.22,1.095,.148,-.03], Hand:[.28,.77,.36], Brust:[0,1.27,.68],
 Bauch:[0,1.06,.59,.05], Rücken:[0,1.2,.88], Wirbelsäule:[0,1.21,.79,-.04], Halswirbelsäule:[0,1.495,.165,-.03], Brustwirbelsäule:[0,1.28,.405,-.055], Lendenwirbelsäule:[0,1.036,.24,-.025], Becken:[0,.90,.44], 'Hüfte und Gesäß':[0,.87,.62], Hüftgelenk:[.084,.861,.19], Oberschenkel:[.09,.65,.66], Unterschenkel:[.09,.255,.61], Knie:[.09,.45,.4], Fuß:[.10,.11,.4], Sprunggelenk:[.078,.075,.165]
};
const german = {
 'Navicular bone':'Kahnbein des Fußes','Medial cuneiform bone':'Inneres Keilbein',
 'Intermediate cuneiform bone':'Mittleres Keilbein','Lateral cuneiform bone':'Äußeres Keilbein','Cuboid bone':'Würfelbein',
 'Second metatarsal bone':'Zweiter Mittelfußknochen','Third metatarsal bone':'Dritter Mittelfußknochen','Fourth metatarsal bone':'Vierter Mittelfußknochen',
 'First metatarsal bone':'Erster Mittelfußknochen','Fifth metatarsal bone':'Fünfter Mittelfußknochen',
 'Inguinal ligament':'Leistenband','Linea alba':'Weiße Linie (Linea alba)','Xiphoid process':'Schwertfortsatz',
 'Occipital bone':'Hinterhauptbein',
 'Calcaneal tendon':'Achillessehne',
 Humerus:'Oberarmknochen',Radius:'Speiche',Ulna:'Elle',Femur:'Oberschenkelknochen',Tibia:'Schienbein',Fibula:'Wadenbein',Patella:'Kniescheibe',Scapula:'Schulterblatt',Clavicle:'Schlüsselbein',Sacrum:'Kreuzbein',Coccyx:'Steißbein',Sternum:'Brustbein',Calcaneus:'Fersenbein',Talus:'Sprungbein',Mandible:'Unterkiefer',
 'Hip bone':'Hüftbein','Gluteus maximus':'Großer Gesäßmuskel','Gluteus medius':'Mittlerer Gesäßmuskel','Gluteus minimus':'Kleiner Gesäßmuskel','Latissimus dorsi':'Breiter Rückenmuskel',Brachialis:'Oberarmmuskel',Brachioradialis:'Oberarmspeichenmuskel',
 'Rectus femoris':'Gerader Oberschenkelmuskel','Vastus lateralis':'Äußerer breiter Oberschenkelmuskel','Vastus medialis':'Innerer breiter Oberschenkelmuskel','Vastus intermedius':'Mittlerer breiter Oberschenkelmuskel',Soleus:'Schollenmuskel','Tibialis anterior':'Vorderer Schienbeinmuskel',
 'Long head of biceps brachii':'Bizeps · langer Kopf','Short head of biceps brachii':'Bizeps · kurzer Kopf',
 'Long head of triceps brachii':'Trizeps · langer Kopf','Medial head of triceps brachii':'Trizeps · innerer Kopf','Lateral head of triceps brachii':'Trizeps · äußerer Kopf',
 'Lateral head of gastrocnemius':'Wadenmuskel · äußerer Kopf','Medial head of gastrocnemius':'Wadenmuskel · innerer Kopf',
 'Clavicular part of deltoid':'Vorderer Deltamuskel','Acromial part of deltoid':'Mittlerer Deltamuskel','Scapular spinal part of deltoid':'Hinterer Deltamuskel',
 'Clavicular head of pectoralis major':'Großer Brustmuskel · Schlüsselbeinanteil','Sternocostal head of pectoralis major':'Großer Brustmuskel · Brustbein-Rippen-Anteil','Abdominal part of pectoralis major':'Großer Brustmuskel · Bauchanteil',
 'Transversus abdominis':'Querer Bauchmuskel','External abdominal oblique':'Äußerer schräger Bauchmuskel','Internal abdominal oblique':'Innerer schräger Bauchmuskel',
 'Rectus abdominis':'Gerader Bauchmuskel',Semitendinosus:'Halbsehnenmuskel',Semimembranosus:'Halbmembranmuskel',Sartorius:'Schneidermuskel'
};
const items = [];
const stack = [];
let layers = new Set(defaults), hidden = new Set(), selected = null, isolated = null;
const canvas = ui('view');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32,1,.005,25);
const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
const gl=renderer.getContext();
const maxDimension=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),renderer.capabilities.maxTextureSize);
renderer.outputEncoding = THREE.sRGBEncoding;
const controls = new THREE.OrbitControls(camera,canvas);
controls.minDistance = .08;
controls.maxDistance = 9;
scene.add(new THREE.HemisphereLight(0xfff8f2,0xa9c8ea,.46));
for(const [x,y,z,power] of [[3,5,4,1.03],[-3,2,-4,.92]]){
 const light = new THREE.DirectionalLight(0xfff5ed,power);
 light.position.set(x,y,z);
 scene.add(light);
}
let pending = false;
function draw(){
 if(pending)return;
 pending = true;
 requestAnimationFrame(()=>{pending=false;renderer.render(scene,camera)});
}
controls.addEventListener('change',draw);
for(const [index,toe] of ['first',...toeAttachments.map(row=>row[0])].entries()){
 const digit=index===0?'Großzehe':(index+1)+'. Zehe';
 german['Distal phalanx of '+toe+' finger of foot']='Endglied · '+digit;
 if(index>0)german['Middle phalanx of '+toe+' finger of foot']='Mittelglied · '+digit;
}
for(const label in regions)ui('focus').add(new Option(label,label));
function aim(target,height,angle,elevation=0){
 controls.target.copy(target);
 const distance = height / (2*Math.tan(camera.fov*Math.PI/360));
 camera.position.set(Math.sin(angle)*Math.cos(elevation),Math.sin(elevation),Math.cos(angle)*Math.cos(elevation)).multiplyScalar(distance).add(target);
 controls.update();
 draw();
}
const courseViews={
 latissimus:['Rücken','Latissimus dorsi muscle'],
 bauch:['Bauch','Rectus abdominis muscle'],
 gluteus:['Hüfte und Gesäß','Gluteus maximus muscle',2.78],
 quadrizeps:['Oberschenkel','Rectus femoris muscle',.35],
 adduktoren:['Oberschenkel','Adductor magnus',2.92],
 beinbeuger:['Oberschenkel','Long head of biceps femoris',2.8],
 wade:['Unterschenkel','Medial head of gastrocnemius',Math.PI]
};
let followPoint=null;
function frame(angle){
 const key = ui('focus').value;
 if(angle===undefined&&course?.muscle){
  const view=Object.values(courseViews).find(([region,base])=>region===key&&base===course.muscle.base);
  if(view)angle=view[2];
 }
 ui('cuffTools').hidden=key!=='Rotatorenmanschette';
 ui('capsuleTools').hidden=key!=='Schultergelenk'&&key!=='Ellenbogengelenk';
 ui('spineTools').hidden=!key.endsWith('säule');
 const [x,y,h,depth] = regions[key];
 followPoint=key==='Ganzkörper'?null:new THREE.Vector3(x,y,depth??(key==='Sprunggelenk'?-.04:key==='Hüftgelenk'?-.005:0));
 const mode=ui('exercise').value;
 if(key.endsWith('säule')&&angle===undefined)angle=1.22;
 if(key==='Ellenbogengelenk'&&angle===undefined)angle=.47;
 if(key==='Rotatorenmanschette'&&angle===undefined)angle=.22;
 if(key==='Schultergelenk'&&angle===undefined)angle=.35;
 if(key==='Hüftgelenk'&&angle===undefined)angle=.62;
 if(key==='Sprunggelenk'&&angle===undefined)angle=1.15;
 if(key==='Fuß'&&angle===undefined)angle=2.35;
 if(key==='Ganzkörper'&&(mode==='squat'||mode==='hinge')){
  aim(new THREE.Vector3(0,.88,.17),Math.max(1.98,1.66/camera.aspect),angle??Math.PI/2);
  return;
 }
 if(key==='Ganzkörper'&&mode==='cablepull'){
  aim(new THREE.Vector3(0,.94,.18),Math.max(2.24,1.48/camera.aspect),angle??2.25);
  return;
 }
 if(key==='Ganzkörper'&&mode==='pullover'){
  aim(new THREE.Vector3(0,1.12,-.19),Math.max(1.95,2.52/camera.aspect),angle??1.25,.78);
  return;
 }
 if(key==='Ganzkörper'&&(mode==='legExtension'||mode==='legCurl')){
  aim(new THREE.Vector3(0,.99,.33),Math.max(1.62,1.58/camera.aspect),angle??1.25);
  return;
 }
 if(lyingDown(mode)){
  const target=followPoint?posedPoint(key,followPoint):new THREE.Vector3(0,1.09,-.06);
  const height=followPoint?Math.max(h,h*.8/camera.aspect):Math.max(2.12,(mode==='fly'?2.1:1.55)/camera.aspect);
  aim(target,height,angle??.68,.64);
  return;
 }
 if(key==='Ganzkörper'&&['press','latwide','latclose'].includes(mode)){
  aim(new THREE.Vector3(0,1.05,0),Math.max(2.36,1.25/camera.aspect),angle??.3);
  return;
 }
 if(key==='Ganzkörper' && (['lateral','lateralCable','reverse','reversefly','facepull','rowwide','butterfly','highlow','lowhigh'].includes(mode))){
  aim(new THREE.Vector3(0,.86,0),Math.max(h,2/camera.aspect),angle??(isLateral(mode) ? .45 : 0),isLateral(mode) ? .42 : 0);
  return;
 }
 const width = key==='Ganzkörper'?(mode==='rowone'?1.32:.78):h*.8;
 aim(followPoint?posedPoint(key,followPoint):new THREE.Vector3(x,y,0),Math.max(h,width/camera.aspect),angle??(['Schultergürtel','Rücken','Hüfte und Gesäß'].includes(key)?Math.PI:0));
}
ui('focus').onchange=()=>{
 const region=ui('focus').value;
 if(area==='atlas'&&region==='Ellenbogengelenk')return showElbow();
 if(area==='atlas'&&region==='Rotatorenmanschette')return showCuff();
 if(area==='atlas'&&region==='Schultergelenk'){
  showShoulder();
  return;
 }
 if(area==='atlas'&&region.endsWith('säule')&&ui('spineTools').hidden){
  showSpine(region);
  return;
 }
 frame();
 refresh();
};
ui('spineClear').onchange=refresh;
ui('capsuleClear').onchange=refresh;
for(const [id,angle] of [['front',0],['side',Math.PI/2],['back',Math.PI]]){
 ui(id).onclick=()=>aim(controls.target.clone(),controls.getDistance()*2*Math.tan(camera.fov*Math.PI/360),angle);
}
function updateResolution(){
 const width=canvas.clientWidth;
 const height=canvas.clientHeight;
 if(!width||!height)return;
 const standard=Math.min(2,devicePixelRatio);
 // Bound multisample memory on large displays and high-density phones.
 const limit=Math.min(maxDimension/width,maxDimension/height);
 const hdScale=Math.min(3,Math.max(2,standard*1.5),Math.sqrt(6000000/(width*height)));
 const scale=Math.min(limit,Math.max(standard,hdScale));
 renderer.setDrawingBufferSize(width,height,scale);
}
function resize(){
 updateResolution();
 camera.aspect=canvas.clientWidth/canvas.clientHeight;
 camera.updateProjectionMatrix();
 frame();
 plotLevers(ui("exercise").value);
}
resize();
new ResizeObserver(resize).observe(canvas);
function remember(){
 stack.push({layers:new Set(layers),hidden:new Set(hidden),selected,isolated,course});
 course=null;
}
const fasciaNames={
 'Posterior layer of thoracolumbar fascia':'Rückenfaszie · hintere Schicht',
 'Middle layer of thoracolumbar fascia':'Rückenfaszie · mittlere Schicht',
 'Anterior layer of thoracolumbar fascia':'Rückenfaszie · vordere Schicht',
 'Investing abdominal fascia':'Bauchfaszie',
 'Fascia lata':'Oberschenkelfaszie',
 'Iliotibial tract':'Tractus iliotibialis · seitlicher Oberschenkel',
 'Plantar aponeurosis':'Plantarfaszie · Fußsohle'
};
const presets={
 'Faszien und Knochen':['Faszien','Knochen'],
 Standard:defaults,
 Muskulatur:['Muskeln','Sehnen'],
 Skelett:['Knochen'],
 Gelenke:['Knochen','Bänder','Menisken','Gelenkknorpel','Gelenklippen','Bandscheiben','Kapseln'],
 'Alle Strukturen':Object.keys(colors)
};
ui('preset').onchange=()=>{
 remember();
 layers=new Set(presets[ui('preset').value]);
 hidden.clear();
 isolated=selected=null;
 endQuiz();
 refresh();
};
// Estimated tissue boundaries on the original Z surfaces, in rest-pose mm.
// Positive distances point toward the insertion. Mirror x for the right side.
const insertionRegions={
 'Teres major muscle':{
  label:'Sehne des großen Rundmuskels',latin:'Tendo musculi teretis majoris',
  note:'Setzt am inneren Rand der Bizepssehnenrinne des Oberarmknochens an.',
  distance:(x,y,z)=>.6*(x-162)+.8*(z+39)
 },
 'Pectoralis minor muscle':{
  label:'Sehne des kleinen Brustmuskels',latin:'Tendo musculi pectoralis minoris',
  note:'Zieht zum Rabenschnabelfortsatz des Schulterblatts.',
  distance:(x,y,z)=>.8*(y-1378)-.6*(z-5)
 },
 'Gluteus minimus muscle':{
  label:'Sehne des kleinen Gesäßmuskels',latin:'Tendo musculi glutei minimi',
  note:'Setzt an der Vorderfläche des großen Rollhügels an.',
  distance:(x,y)=>.42*(x-125)-.91*(y-871)
 },
 'Piriformis muscle':{
  label:'Piriformissehne',latin:'Tendo musculi piriformis',
  note:'Zieht zum oberen Rand des großen Rollhügels.',
  distance:(x,y,z)=>.8*(x-108)-.4*(y-873)+.45*(z+32)
 },
 'Obturator externus':{
  label:'Sehne des äußeren Hüftlochmuskels',latin:'Tendo musculi obturatorii externi',
  note:'Verläuft hinter dem Schenkelhals zur Grube an der Innenseite des großen Rollhügels.',
  distance:(x,y,z)=>.95*(x-84)-.3*(z+26)
 }
};

function prepareInsertions(){
 for(const item of items){
  const base=item.name.replace(/\.[lr]$/,'');
  if(!Object.hasOwn(insertionRegions,base))continue;
  const {label,latin,note,distance}=insertionRegions[base];
  const muscle=item.meshes[0];
  const geometry=muscle.geometry;
  const position=geometry.attributes.position;
  const offsets=new Float32Array(position.count);
  for(let i=0;i<position.count;i++){
   offsets[i]=distance(Math.abs(position.getX(i))*1000,position.getY(i)*1000,position.getZ(i)*1000);
  }
  const fibres=[],insertion=[];
  const indices=geometry.index.array;
  for(let i=0;i<indices.length;i+=3){
   const a=indices[i],b=indices[i+1],c=indices[i+2];
   const target=offsets[a]+offsets[b]+offsets[c]>0?insertion:fibres;
   target.push(a,b,c);
  }
  if(!fibres.length||!insertion.length)continue;
  geometry.setIndex(fibres);
  geometry.computeVertexNormals();
  const surface=new THREE.BufferGeometry();
  surface.setAttribute('position',position);
  surface.setIndex(insertion);
  surface.computeVertexNormals();
  const region=atlasRegions.find(([,pattern])=>pattern.test(base))[0];
  const part=registerPassive(item.name.slice(-1),region,label,latin,'Sehnen',surface,
   note);
  part.motionParent=item;
  part.key+=' '+base.toLowerCase();

  // Share the gradient across both selectable meshes, including live exercise colours.
  const blend=new THREE.BufferAttribute(offsets,1);
  const tendon=part.meshes[0];
  for(const mesh of [muscle,tendon]){
   mesh.geometry.setAttribute('insertionOffset',blend);
   mesh.material.onBeforeCompile=shader=>{
    shader.uniforms.muscleTint={value:muscle.material.color};
    shader.uniforms.tendonTint={value:tendon.material.color};
    shader.vertexShader='attribute float insertionOffset; varying float offsetMM;\n'+
     shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n offsetMM = insertionOffset;');
    shader.fragmentShader='uniform vec3 muscleTint, tendonTint; varying float offsetMM;\n'+
     shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb = mix(muscleTint, tendonTint, smoothstep(-6.0, 6.0, offsetMM));');
   };
  }
 }
}

// Shared tendons stay independent tree entries and retain their own motion.
// Only muscle-specific views expand a muscle to its complete visible course.
function linkTendons(){
 const byName=new Map(items.map(item=>[item.name,item]));
 for(const side of ['.l','.r']){
  function link(muscles,tendon){
   const part=byName.get(tendon+side);
   for(const base of muscles){
    const muscle=byName.get(base+side);
    (muscle.tendons??=new Set()).add(part);
   }
  }
  link(quadriceps,'Tendo musculi quadricipitis femoris');
  link(['Medial head of gastrocnemius','Lateral head of gastrocnemius','Soleus muscle'],'Calcaneal tendon');
  link(['Extensor digitorum longus'],'Tendon of extensor digitorum longus');
  link(['Short head of biceps brachii'],'Tendo distalis musculi bicipitis brachii');
 }
 for(const item of items){
  if(item.motionParent)(item.motionParent.tendons??=new Set()).add(item);
 }
}
function withTendons(item){
 return item.tendons?[item,...item.tendons]:[item];
}
function revealCourse(item){
 for(const part of withTendons(item))revealItem(part);
}
function revealItem(item){
 hidden.delete(item);
 for(const mesh of item.meshes)hidden.delete(mesh);
}
function selectBone(part){
 const bone=part.wholeBone||part;
 const sections=bone.sections||[bone];
 const missing=sections.some(section=>!section.meshes.some(mesh=>mesh.visible));
 if(course||missing)remember();
 if(missing){
  for(const section of sections)revealItem(section);
  if(isolated)isolated=bone;
 }
 selected=bone;
 selected.hit='Knochen';
}
function refresh(){
 ui('preset').value=hidden.size||isolated?'':Object.keys(presets).find(key=>presets[key].length===layers.size&&presets[key].every(name=>layers.has(name)))||'';

 const rowing=ui('exercise').value==='rowone';
 const clearCapsule=!isolated&&ui('capsuleClear').checked;
 const softenFascia=layers.size>1&&!isolated;
 const seeThrough=!isolated&&ui('spineClear').checked&&ui('focus').value.endsWith('säule');

 for(const item of items){
  for(const mesh of item.meshes){
   const included=!isolated||isolated===item||isolated===item.wholeBone||isolated.tendons?.has(item);
   mesh.visible=Boolean(included)&&layers.has(mesh.name)&&!hidden.has(item)&&!hidden.has(mesh);
   const type=course?.get(item);
   const softAttachment=type&&mesh.name!=='Knochen';
   const disabled=course?.disabled?.has(type);
   if(softAttachment&&disabled)mesh.visible=false;
   if(type||footprintMaterials.has(mesh))markAttachment(mesh,item,disabled?null:type);
   mesh.material.emissive.setHex(0);
   const soleDetail=item.base==='Plantar aponeurosis'&&!layers.has('Muskeln');
   const fascia=softenFascia&&!soleDetail&&mesh.name==='Faszien'&&item!==selected;
   const ghost=item!==selected&&((seeThrough&&item.spineShell)||(clearCapsule&&item.capsule));
   const glideLayer=item.cuffLayer&&item.cuffLayer!=='Sehnen'&&!isolated&&item!==selected;
   const inCourse=course&&(course.muscle===item||course.muscle.tendons?.has(item));
   const translucent=softAttachment||inCourse||fascia||ghost||Boolean(glideLayer);
   const opacity=ghost ? .16 : softAttachment ? .55 : inCourse ? .32 : fascia ? (layers.has('Muskeln') ? .14 : .55) : translucent ? .56 : 1;
   if(mesh.material.opacity!==opacity){
    mesh.material.transparent=translucent;
    mesh.material.opacity=opacity;
    mesh.material.depthWrite=!translucent;
    mesh.material.needsUpdate=true;
   }
   if(mesh.name==='Knochen'){
    mesh.material.color.setHex(colors.Knochen).convertSRGBToLinear();
   }
   if((item===selected||item.wholeBone===selected)&&!translucent&&!course?.has(item)){
    const activeMuscle=mesh.name==='Muskeln'&&item.role>=0;
    mesh.material.emissive.setHex(activeMuscle?0x241900:0xffbf00);
   }
  }
 }
 if(!ui('cuffTools').hidden){
  for(const [id,layer] of cuffControls){
   ui(id).checked=items.some(i=>i.cuffLayer===layer&&i.meshes[0].visible);
  }
 }
 if(selected){
  const visible=selected.meshes.filter(m=>m.visible);
  if(!visible.length)selected=null;
  else if(!visible.some(m=>m.name===selected.hit))selected.hit=visible[0].name;
 }
 structureTree.sync();
 for(const layer in colors){
  const box=ui(layer);
  box.checked=layers.has(layer);
  box.indeterminate=box.checked&&items.some(item=>item.meshes.some(mesh=>
   mesh.name===layer&&hidden.has(mesh)));
  if(box.indeterminate)box.checked=false;
 }
 ui('selection').textContent=selected?.label||'Struktur antippen oder suchen';
 const detail=document.createElement('small');
 detail.textContent=selected?[selected.latin,selected.hit].filter(Boolean).join(' · '):'Ziehen zum Drehen · Zwei Finger zum Zoomen und Verschieben';
 if(selected?.hipPart)detail.textContent+=' · Hüftbein · Grenzen schematisch';
 if(selected?.bonePart)detail.textContent+=' · Grenzen schematisch';
 if(course?.has(selected)&&!course.disabled?.has(course.get(selected))){
  const origin=course.get(selected)==='Ursprung';
  detail.textContent+=' · '+(origin?'🔵 Ursprung':'🟡 Ansatz')+' · '+course.muscle.label+' · Fläche geschätzt';
 }
 if(rowing&&selected?.info&&selected.role<0&&roles.rowone[0].test(selected.base)){
  detail.textContent+=' · Gegenseite zum Zugarm';
 }
 ui('selection').append(detail);
 const otherBone=selected?.base==='Ulna'?'Radius':selected?.base==='Radius'?'Ulna':null;
 const switchBone=ui('otherForearm');
 switchBone.hidden=!otherBone;
 if(otherBone)switchBone.textContent=german[otherBone]+' auswählen';
 muscleDetails();
 ui('hide').hidden=ui('solo').hidden=!selected;
 ui('hide').disabled=ui('solo').disabled=!selected;
 ui('solo').textContent=isolated?'Umgebung zeigen':'Isolieren';
 ui('undo').disabled=!stack.length;
 draw();
}
for(const layer in colors){
 const label=document.createElement('label');
 const box=document.createElement('input');
 box.type='checkbox';
 box.id=layer;
 box.checked=defaults.includes(layer);
 box.onchange=()=>{
  remember();
  if(box.checked){
   layers.add(layer);
   for(const item of items)for(const mesh of item.meshes)if(mesh.name===layer)hidden.delete(mesh);
  }
  else layers.delete(layer);
  if(isolated&&!isolated.meshes.some(m=>layers.has(m.name)))isolated=null;
  refresh();
 };
 label.append(box,layer);
 ui('layers').append(label);
}
ui('otherForearm').onclick=()=>{
 const other=selected.base==='Ulna'?'Radius':'Ulna';
 const bone=items.find(item=>item.name===other+selected.name.slice(-2));
 if(!bone)return;
 remember();
 revealItem(bone);
 if(isolated)isolated=bone;
 selected=bone;
 selected.hit='Knochen';
 refresh();
};
ui('solo').onclick=()=>{
 remember();
 isolated=isolated?null:selected;
 if(isolated&&layers.has('Sehnen'))revealCourse(isolated);
 refresh();
};
ui('hide').onclick=()=>{
 remember();
 for(const part of selected.sections||[selected])hidden.add(part);
 isolated=selected=null;
 refresh();
};
ui('undo').onclick=()=>{
 ({layers,hidden,selected,isolated,course}=stack.pop());
 refresh();
};
function clearView(){
 ui('spineClear').checked=false;
 ui('capsuleClear').checked=true;
 course=null;
 endQuiz();

 layers=new Set(defaults);
 hidden.clear();
 stack.length=0;
 isolated=selected=null;
 ui('focus').selectedIndex=0;
 ui('search').value='';
 ui('hits').replaceChildren();
}
ui('reset').onclick=()=>{
 if(area==='atlas')structureTree.reset();
 clearView();
 ui('exercise').value=area==='training'?'squat':'atlas';
 changeMode();
};
const ray=new THREE.Raycaster();
let down;
canvas.onpointerdown=e=>{down=e.isPrimary?e:null};
canvas.onpointercancel=()=>{down=null};
canvas.onpointerup=e=>{
 const start=down;
 down=null;
 if(!start||start.pointerId!==e.pointerId)return;
 const touch=e.pointerType==='touch';
 if(Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>(touch?9:5))return;
 const rect=canvas.getBoundingClientRect();
 const visible=scene.children.filter(m=>m.isMesh&&m.visible);
 function pick(x,y){
  ray.setFromCamera({x:2*(x-rect.left)/rect.width-1,y:1-2*(y-rect.top)/rect.height},camera);
  return ray.intersectObjects(visible,false);
 }
 let hits=pick(e.clientX,e.clientY);
 // On a narrow shaft the finger can lift just outside the original target.
 if(touch&&!hits.length&&(start.clientX!==e.clientX||start.clientY!==e.clientY)){
  hits=pick(start.clientX,start.clientY);
 }
 let hit=hits[0];
 if(course&&hit?.object.material.transparent){
  const bone=hits.find(entry=>entry.object.name==='Knochen');
  if(bone)hit=bone;
 }
 if(hit?.object.userData.item.capsule&&hit.object.material.transparent){
  hit=hits.find(entry=>!entry.object.material.transparent)||hit;
 }
 if(hit?.object.userData.item.spineShell&&hit.object.material.transparent){
  hit=hits.find(entry=>entry.object.userData.item.spine&&!entry.object.material.transparent)||hit;
 }
 if(hit?.object.name==='Faszien'&&hit.object.material.transparent){
  const beneath=hits.find(entry=>entry.object.name!=='Faszien');
  if(beneath?.object.name==='Muskeln')hit=beneath;
 }
 if(!hit)return;
 if(answerQuiz(hit.object.userData.item))return;
 if(hit.object.name==='Knochen'){
  selectBone(hit.object.userData.item);
 }else{
  selected=hit.object.userData.item;
  selected.hit=hit.object.name;
 }
 refresh();
 document.querySelector('aside').scrollTop=0;
};
function focusStructure(item){
 const bounds=new THREE.Box3();
 for(const part of withTendons(item))for(const mesh of part.meshes){
  if(!part.motionParent){
   bounds.expandByObject(mesh);
   continue;
  }
  const point=new THREE.Vector3();
  for(const index of mesh.geometry.index.array){
   bounds.expandByPoint(point.fromBufferAttribute(mesh.geometry.attributes.position,index).applyMatrix4(mesh.matrixWorld));
  }
 }
 const sphere=bounds.getBoundingSphere(new THREE.Sphere());
 followPoint=null;
 let angle=sphere.center.z<-.04?Math.PI:0;
 if(item.base==='Iliotibial tract'||item.base==='Fascia lata')angle=Math.sign(sphere.center.x)*Math.PI/2;
 const elevation=item.base==='Plantar aponeurosis' ? -1.45 : 0;
 aim(sphere.center,Math.max(.09,sphere.radius*2.7/Math.min(1,camera.aspect)),angle,elevation);
}
function initFasciaFocus(){
 const picker=ui('fasciaFocus');
 for(const base of Object.keys(fasciaNames)){
  for(const item of items.filter(entry=>entry.base===base)){
   picker.add(new Option(item.label,item.name));
  }
 }
 picker.onchange=()=>{
  const target=items.find(item=>item.name===picker.value);
  if(!target)return;
  remember();
  endQuiz();
  layers=new Set(presets['Faszien und Knochen']);
  hidden=new Set(items.filter(item=>item!==target&&item.meshes.some(mesh=>mesh.name==='Faszien')));
  isolated=null;
  selected=target;
  target.hit='Faszien';
  focusStructure(target);
  picker.value='';
  refresh();
  document.querySelector('aside').scrollTop=0;
 };
}
function search(){
 const term=ui('search').value.trim().toLowerCase();
 const hits=ui('hits');
 hits.replaceChildren();
 if(!term)return;
 for(const item of items){
  if(!item.key.includes(term))continue;
  const button=document.createElement('button');
  button.textContent=item.label;
  button.onclick=()=>{
   remember();
   selected=item;
   item.hit='';
   revealCourse(item);
   if(isolated)isolated=item;
   for(const part of withTendons(item))for(const mesh of part.meshes)layers.add(mesh.name);
   focusStructure(item);
   hits.replaceChildren();
   ui('search').value='';
   refresh();
  };
  hits.append(button);
 }
 if(!hits.childElementCount)hits.textContent='Keine Treffer';
}
ui('search').oninput=search;
async function fetchFile(path){
 const response=await fetch(path);
 if(!response.ok)throw Error(path+' · '+response.status);
 return response;
}
// The adult Z mesh has no seams. Approximate the three territories around
// the acetabulum in rest coordinates and mirror the same landmarks bilaterally.
const hipParts=[
 {name:'Ilium',label:'Darmbein',latin:'Os ilium',score:(y,z)=>y+.24*z},
 {name:'Ischium',label:'Sitzbein',latin:'Os ischii',score:(y,z)=>-y-.62*z},
 {name:'Pubis',label:'Schambein',latin:'Os pubis',score:(y,z)=>.98*z-.28*y}
];
function hipVertex(point,normal){
 const y=point.y-.867;
 const z=point.z+.006+.40*(.078-Math.abs(point.x));
 return {point,normal,scores:hipParts.map(part=>part.score(y,z))};
}
// Clip at the score boundary, interpolating the original normals to keep
// the surface smooth even where a triangle belongs to multiple regions.
function clipHipFace(face,part,other){
 const clipped=[];
 let previous=face.at(-1);
 for(const vertex of face){
  const before=previous.scores[part]-previous.scores[other];
  const after=vertex.scores[part]-vertex.scores[other];
  if((before<0&&after>0)||(before>0&&after<0)){
   const t=before/(before-after);
   clipped.push(hipVertex(previous.point.clone().lerp(vertex.point,t),
    previous.normal.clone().lerp(vertex.normal,t)));
  }
  if(after>=0)clipped.push(vertex);
  previous=vertex;
 }
 return clipped;
}
function splitHip(item,side){
 const source=item.meshes[0];
 const {position,normal}=source.geometry.attributes;
 const indices=source.geometry.index.array;
 const vertices=Array.from({length:position.count},(_,i)=>hipVertex(
  new THREE.Vector3().fromBufferAttribute(position,i),
  new THREE.Vector3().fromBufferAttribute(normal,i)));
 return hipParts.map((part,index)=>{
  const points=[],normals=[];
  for(let i=0;i<indices.length;i+=3){
   let face=[vertices[indices[i]],vertices[indices[i+1]],vertices[indices[i+2]]];
   for(let j=0;j<hipParts.length&&face.length;j++){
    if(index!==j)face=clipHipFace(face,index,j);
   }
   for(let j=1;j+1<face.length;j++){
    for(const vertex of [face[0],face[j],face[j+1]]){
     points.push(vertex.point.x,vertex.point.y,vertex.point.z);
     normals.push(vertex.normal.x,vertex.normal.y,vertex.normal.z);
    }
   }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  const material=source.material.clone();
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name=source.name;
  const name=part.name+item.name.slice(-2);
  const label=part.label+side;
  const key=[item.key,'becken',name,label,part.latin].join(' ').toLowerCase();
  const region={name,label,latin:part.latin,key,meshes:[mesh],hipPart:true};
  mesh.userData.item=region;
  return region;
 });
}
const scapulaParts={
 body:['Schulterblattkörper','Corpus scapulae'],
 acromion:['Schulterdach','Acromion','Akromion Acromium'],
 spine:['Schulterblattgräte','Spina scapulae'],
 coracoid:['Rabenschnabelfortsatz','Processus coracoideus'],
 glenoid:['Schultergelenkpfanne','Cavitas glenoidalis','Glenoid Gelenkpfanne']
};
// Approximate landmarks on the Z mesh in millimetres, mirrored across
// the midline. The acromion turns forward above the coracoid.
function scapulaRegion(x,y,z){
 if(x>=142 && y>1391 && (z< -51 || y>1401))return 'acromion';
 if(z<.5*x-132 && y>1368+.22*(x-90))return 'spine';
 if(y>1383 && (z> -24 || (z> -46 && x<141) || (y>1390 && z> -49)))return 'coracoid';
 if(x+.40*(z+40)>139 && z> -54 && y>1357)return 'glenoid';
 return 'body';
}
const humerusParts={
 head:['Oberarmkopf','Caput humeri'],
 greater:['Großer Oberarmhöcker','Tuberculum majus','Großer Höcker'],
 lesser:['Kleiner Oberarmhöcker','Tuberculum minus','Kleiner Höcker'],
 groove:['Bizepssehnenrinne','Sulcus intertubercularis','Bizepsrinne'],
 delta:['Deltarauigkeit','Tuberositas deltoidea'],
 body:['Übriger Oberarmknochen','Humerus']
};
// Approximate the proximal surface on the Z mesh in millimetres. The
// anterior groove runs slightly laterally as it descends towards the shaft.
function humerusRegion(x,y,z){
 if(y>1230&&y<1274&&x>194&&z> -44&&z< -16)return 'delta';
 const grooveX=179+.15*(1380-y);
 if(y>1328 && y<1396 && z> -19 && Math.abs(x-grooveX)<4.2)return 'groove';
 if(y<=1361)return 'body';
 if(y>1365 && y<1396 && x<180 && x>159 && z> -12.5)return 'lesser';
 if(x>179 && x+.30*(z+29)>179+.27*(y-1380))return 'greater';
 return 'head';
}
// Z mesh landmarks in millimetres. Use the same coordinates on both sides.
const iliumParts={
 body:['Darmbein','Os ilium'],
 asis:['Vorderer oberer Darmbeinstachel','Spina iliaca anterior superior','ASIS SIAS'],
 aiis:['Vorderer unterer Darmbeinstachel','Spina iliaca anterior inferior','AIIS SIAI'],
 psis:['Hinterer oberer Darmbeinstachel','Spina iliaca posterior superior','PSIS SIPS'],
 piis:['Hinterer unterer Darmbeinstachel','Spina iliaca posterior inferior','PIIS SIPI']
};
function iliumRegion(x,y,z){
 if(z>43 && y<965 && y>925)return 'asis';
 if(z>18 && y>887 && y<916 && x>87)return 'aiis';
 if(z< -74 && y>=943 && y<975)return 'psis';
 if(z< -61 && y>=918 && y<943)return 'piis';
 return 'body';
}
const ischiumParts={
 body:['Sitzbein','Os ischii'],
 sitzbein:['Sitzbeinhöcker','Tuber ischiadicum','Sitzhöcker']
};
function ischiumRegion(x,y,z){
 return y<838 && z< -25 && y-.45*z<854?'sitzbein':'body';
}
const femurParts={
 femurmedial:['Innerer Oberschenkelknorren','Condylus medialis femoris','medialer Gelenkknorren'],
 femurlateral:['Äußerer Oberschenkelknorren','Condylus lateralis femoris','lateraler Gelenkknorren'],
 body:['Übriger Oberschenkelknochen','Femur'],
 major:['Großer Rollhügel','Trochanter major'],
 minor:['Kleiner Rollhügel','Trochanter minor']
};
function femurRegion(x,y,z){
 if(y<479 && (z< -17 || y<443))return x<76?'femurmedial':'femurlateral';
 if(y>804 && x+.29*(y-834)>116)return 'major';
 if(y>778 && y<811 && x-.46*z<111 && z< -13 && x<103)return 'minor';
 return 'body';
}
const tibiaParts={
 body:['Übriges Schienbein','Tibia'],
 tibiamedial:['Innerer Schienbeinknorren','Condylus medialis tibiae','medialer Gelenkknorren'],
 tibialateral:['Äußerer Schienbeinknorren','Condylus lateralis tibiae','lateraler Gelenkknorren'],
 tuberositas:['Schienbeinrauigkeit','Tuberositas tibiae','Schienbeinhöcker'],
 pes:['Gänsefuß · Ansatzregion','Pes anserinus superficialis','Gänsefuss']
};
function tibiaRegion(x,y,z){
 // The pes is a tendon footprint on the anteromedial tibia.
 if(y>347 && y<389 && x<75 && z> -28)return 'pes';
 if(y>368 && y<409 && z> -6 && x>=75 && x<99)return 'tuberositas';
 if(y>400)return x<77?'tibiamedial':'tibialateral';
 return 'body';
}
const fibulaParts={
 body:['Übriges Wadenbein','Fibula'],
 fibulakopf:['Wadenbeinköpfchen','Caput fibulae','Wadenbeinkopf Fibulaköpfchen']
};
function fibulaRegion(x,y){
 return y>390?'fibulakopf':'body';
}
const kneeViews={
 femurmedial:3.55,femurlateral:2.72,tibiamedial:3.55,tibialateral:.68,
 tuberositas:.15,pes:-.4,fibulakopf:2.17
};
function pelvicRegions(item,side){
 return splitHip(item,side).flatMap(part=>{
  if(part.name.startsWith('Ilium.'))return splitBone(part,side,iliumParts,iliumRegion);
  if(part.name.startsWith('Ischium.'))return splitBone(part,side,ischiumParts,ischiumRegion);
  return part;
 });
}
function splitBone(item,side,parts,classify){
 const source=item.meshes[0];
 const {position,normal}=source.geometry.attributes;
 const indices=source.geometry.index?.array??Array.from({length:position.count},(_,i)=>i);
 const regions=new Map();
 const center=new THREE.Vector3();
 const vertex=new THREE.Vector3();
 for(let i=0;i<indices.length;i+=3){
  center.set(0,0,0);
  for(let j=0;j<3;j++)center.add(vertex.fromBufferAttribute(position,indices[i+j]));
  center.multiplyScalar(1000/3);
  const key=classify(Math.abs(center.x),center.y,center.z);
  if(!regions.has(key))regions.set(key,[]);
  regions.get(key).push(indices[i],indices[i+1],indices[i+2]);
 }
 const sections=Array.from(regions,([key,faces])=>{
  // Keep the original normals at shared edges and use local bounds for zoom.
  const geometry=new THREE.BufferGeometry();
  const local=new Map();
  const points=[],normals=[];
  geometry.setIndex(faces.map(i=>{
   if(!local.has(i)){
    local.set(i,local.size);
    points.push(position.getX(i),position.getY(i),position.getZ(i));
    normals.push(normal.getX(i),normal.getY(i),normal.getZ(i));
   }
   return local.get(i);
  }));
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  const mesh=new THREE.Mesh(geometry,source.material.clone());
  mesh.name=source.name;
  const [title,latin,aliases='']=parts[key];
  const label=title+side;
  const name=item.name.slice(0,-2)+'.'+key+item.name.slice(-2);
  const region={name,label,latin,meshes:[mesh],bonePart:key,
   key:[item.key,label,latin,aliases].join(' ').toLowerCase()};
  mesh.userData.item=region;
  return region;
 });
 // Keep one logical bone for picking, using the existing animated section meshes.
 const wholeBone={name:item.name,base:item.name.slice(0,-2),label:item.label,latin:item.latin,
  hipPart:item.hipPart,sections,meshes:sections.flatMap(section=>section.meshes)};
 for(const section of sections)section.wholeBone=wholeBone;
 return sections;
}
async function load(){
 const meta=await (await fetchFile('meta.json')).json();
 let count=0;
 const parts=await Promise.all(Array.from({length:11},async(_,i)=>{
  const data=await (await fetchFile('data'+i+'.bin')).arrayBuffer();
  ui('status').textContent='Modell laden · '+Math.round(++count/11*100)+' %';
  return data;
 }));
 const stream=new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'));
 const data=new Uint16Array(await new Response(stream).arrayBuffer());
 let cursor=0;
 // The source labels for the superior and inferior trapezius are interchanged.
 for(const side of ['l','r']){
  const upper=meta.find(row=>row[0]==='Ascending part of trapezius muscle.'+side);
  const lower=meta.find(row=>row[0]==='Descending part of trapezius muscle.'+side);
  if(upper&&lower){
   [upper[0],lower[0]]=[lower[0],upper[0]];
   [upper[1],lower[1]]=[lower[1],upper[1]];
  }
 }
 const jointBones=new Map();
 for(const [name,latin,n,groups] of meta){
  const base=name.replace(/\.[lr]$/,'').replace(/[()]/g,'').replace(/ muscle$/,'');
  const side=name.endsWith('.l')?' · links':name.endsWith('.r')?' · rechts':'';
  const vertebra=base.match(/^Vertebra ([CTL])(\d+)$/);
  const rib=base.endsWith(' rib')?Object.keys(ribAngles).indexOf(base.split(' ')[0]):-1;
  let label=(fasciaNames[base]||german[base]||latin||base)+side;
  if(vertebra){
   const names={C:'Halswirbel C',T:'Brustwirbel Th',L:'Lendenwirbel L'};
   label=names[vertebra[1]]+vertebra[2];
  }
  const cartilage=ribCartilages.indexOf(base.split(' ')[3]);
  if(base.startsWith('Costal cartilage of ')&&cartilage>=0)label='Rippenknorpel '+(cartilage+5)+side;
  if(rib>=0)label=(rib+2)+'. Rippe'+side;
  const item={name,label,latin:label.startsWith(latin)?'':latin,key:[label,name,latin].join(' ').toLowerCase(),meshes:[]};
  const xyz=new Float32Array(n*3);
  const position=new Int16Array(3);
  for(let i=0;i<xyz.length;i++){
   position[i%3]+=data[cursor++];
   xyz[i]=position[i%3]/10000;
  }
  const vertices=new THREE.BufferAttribute(xyz,3);
  for(const [sourceLayer,length] of Object.entries(groups)){
   const layer=fasciaNames[base]?'Faszien':sourceLayer;
   const indices=new Uint16Array(length);
   let index=0;
   for(let i=0;i<length;i++){
    index=(index+data[cursor++])&65535;
    if(index>=n)throw Error(name);
    indices[i]=index;
   }
   const geometry=new THREE.BufferGeometry();
   geometry.setAttribute('position',vertices);
   geometry.setIndex(new THREE.BufferAttribute(indices,1));
   geometry.computeVertexNormals();
   const material=new THREE.MeshPhongMaterial({color:new THREE.Color(colors[layer]).convertSRGBToLinear(),side:THREE.DoubleSide,shininess:22,specular:0x202020});
   const mesh=new THREE.Mesh(geometry,material);
   mesh.name=layer;
   mesh.userData.item=item;
   if(base==='Calcaneal tendon'){
    refineAchilles(geometry);
    material.map=footFibres;
   }else if(base==='Plantar aponeurosis'){
    mesh.geometry=plantarGeometry(name.endsWith('.l')?1:-1);
    material.map=footFibres;
    item.key+=' fußsohlenfaszie plantarfaszie';
   }
   item.meshes.push(mesh);
  }
  if(['Femur','Patella','Tibia','Hip bone','Scapula','Humerus','Radius','Ulna'].includes(base))jointBones.set(name,item.meshes[0].geometry);
  if(/^(Rectus femoris|Vastus )/.test(base))trimQuadriceps(item);
  let structures=[item];
  if(base==='Hip bone')structures=pelvicRegions(item,side);
  if(base==='Tibia')structures=splitBone(item,side,tibiaParts,tibiaRegion);
  if(base==='Fibula')structures=splitBone(item,side,fibulaParts,fibulaRegion);
  if(base==='Femur')structures=splitBone(item,side,femurParts,femurRegion);
  if(base==='Scapula')structures=splitBone(item,side,scapulaParts,scapulaRegion);
  if(base==='Humerus')structures=splitBone(item,side,humerusParts,humerusRegion);
  for(const structure of structures){
   if(Object.hasOwn(kneeViews,structure.bonePart))structure.key+=' knie';
   if(['Sacrum','Coccyx'].includes(structure.name))structure.key+=' becken';
   scene.add(...structure.meshes);
   items.push(structure);
  }
 }
 if(cursor!==data.length)throw Error('Unvollständige Geometrie');
 addKneeStructures(jointBones);
 addAnkleStructures();
 addHipStructures(jointBones);
 addShoulders(jointBones);
 prepareCuff();
 addElbows(jointBones);
 addSpine();
 prepareInsertions();
 initTraining();
 linkTendons();
 structureTree.init();
 initFasciaFocus();
 ui('footView').onclick=()=>showFoot();
 ui('spineView').onclick=()=>showSpine();
 ui('elbowView').onclick=showElbow;
 ui('cuffView').onclick=showCuff;
 ui('shoulderView').onclick=showShoulder;
 ui('hipView').onclick=showHip;
 ui('ankleView').onclick=()=>showFoot(true);
 initMotion();
 const query=new URLSearchParams(location.search);
 const focus=query.get('fokus');
 const upperArm=Object.hasOwn(humerusParts,focus);
 const landmark=items.find(item=>item.bonePart===focus&&focus!=='body'&&
  /^(Ilium|Ischium|Femur|Tibia|Fibula)\./.test(item.name)&&item.name.endsWith('.l'));
 if(focus==='ellenbogen'||focus==='ellenbogengelenk'){
  showElbow();
 }else if(focus==='rotatorenmanschette'){
  showCuff();
 }else if(focus==='schultergelenk'){
  showShoulder();
 }else if(focus==='wirbelsaeule'){
  showSpine();
 }else if(focus==='huefte'){
  showHip();
 }else if(focus==='fuss'||focus==='sprunggelenk'){
  showFoot(focus==='sprunggelenk');
 }else if(Object.hasOwn(courseViews,focus)){
  const [region,name]=courseViews[focus];
  ui('focus').value=region;
  selected=items.find(item=>item.name===name+'.l');
  selected.hit='Muskeln';
  showCourse(selected,courseTargets(selected));
  frame();
 }else if(focus==='knie'){
  showKnee();
 }else if(landmark){
  const knee=Object.hasOwn(kneeViews,focus);
  ui('focus').value=knee?'Knie':'Becken';
  if(query.get('ebene')==='knochen')layers=new Set(['Knochen']);
  selected=landmark;
  selected.hit='Knochen';
  followPoint=knee?new THREE.Vector3(.08,.417,-.025):new THREE.Vector3(.055,.885,-.015);
  const views={asis:.65,aiis:.65,psis:2.9,piis:2.9,sitzbein:2.8,major:2.12,minor:3.38};
  if(knee)aim(posedPoint('Knie',followPoint),Math.max(.23,.18/camera.aspect),kneeViews[focus]);
  else aim(posedPoint('Becken',followPoint),Math.max(.35,.34/camera.aspect),views[focus]);
 }else if(focus==='acromion'||upperArm){
  ui('focus').value='Schulter';
  if(query.get('ebene')==='knochen')layers=new Set(['Knochen']);
  const target=upperArm?'Humerus.'+focus+'.l':'Scapula.acromion.l';
  selected=items.find(item=>item.name===target);
  if(selected)selected.hit='Knochen';
  followPoint=upperArm?new THREE.Vector3(.175,1.365,-.025):new THREE.Vector3(.14,1.386,-.04);
  aim(posedPoint('Schulter',followPoint),upperArm?Math.max(.18,.17/camera.aspect):Math.max(.24,.25/camera.aspect),
   upperArm?(focus==='greater'?1.1:.18):2.48,upperArm?.12:.52);
 }else if(focus==='schulterguertel'||focus==='becken'){
  ui('focus').value=focus==='becken'?'Becken':'Schultergürtel';
  if(query.get('ebene')==='knochen')layers=new Set(['Knochen']);
  frame();
 }
 refresh();
 search();
 ui('status').hidden=true;
}
load().catch(error=>ui('status').textContent='Ladefehler · '+error.message);
