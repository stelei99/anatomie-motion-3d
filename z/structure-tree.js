'use strict';
// Match the original atlas names before grouping the individual tissue layers.
// The first match owns the structure, including pieces of a subdivided bone.
const atlasRegions=[
 ['Kopf',/skull|frontal bone|mandible|maxilla|incus|malleus|stapes|temporal bone|nasal|sphenoid|parietal|lacrimal|vomer|ethmoid|occipital bone|alar cartilage|palatine bone|zygomatic bone|incisor|canine|molar/i],
 ['Hals und Nacken',/colli|capitis|scalenus|cervical|hyoid|thyroid|arytenoid|corniculate|cricoid|pharyn|platysma|sternocleidomastoid|digastric/i],
 ['Wirbelsäule und Rücken',/vertebra|^atlas |^axis |thoracolumbar|latissimus|trapezius|rhomboid|(iliocostalis|longissimus|multifidus|spinalis|interspinales) thoracis|lumborum|rotatores|serratus posterior|levatores .*costarum/i],
 ['Schulter und Schultergürtel',/scapula|clavicle|deltoid|spinatus|teres (major|minor)|acromial|subclavius|intertubercular|coracobrachial bursa/i],
 ['Brustkorb und Atmung',/pector|rib$|sternum|costal|diaphragm|xiphoid|serratus anterior|transversus thoracis/i],
 ['Oberarm und Ellenbogen',/^humerus|brachii|^brachialis|coracobrachialis|^brachial fascia|anconeus|septum of arm|bicipitoradial/i],
 ['Unterarm',/^radius|^ulna|brachioradialis|pronator|supinator|antebrachial|palmaris longus|^extensor (digitorum( muscle)?$|indicis|digiti minimi( muscle)?$|pollicis)|^flexor pollicis longus|^abductor pollicis longus|digitorum (superficialis|profundus)|^(?!tendon sheath).*carpi /i],
 ['Hand und Handgelenk',/hand|wrist|carpal|pollicis|palmar|capitate|hamate|lunate|pisiform|scaphoid|trapez(ium|oid)|triquetr|common flexor tendon sheath|extensor indicis|carpi|manus/i],
 ['Bauchwand',/abdom|linea alba|pyramidalis|transversalis|inguinal/i],
 ['Becken und Beckenboden',/^hip bone|^ilium|^ischium|^pubis|^sacrum|coccy|pubo-|sphincter|levator ani|iliopectineal arch/i],
 ['Hüfte und Gesäß',/glute|piriformis|iliac|psoas|gemellus|obturator|quadratus femoris|tensor fasciae|trochanter|iliopectineal/i],
 ['Knie',/patell|meniscus|poplite|anserine|bursa.*(tibia$|gastrocnemius|femoris|sartorius)|semimembranosus bursa/i],
 ['Oberschenkel',/^femur|^adductor (magnus|brevis|longus)|adductor minimus|vastus|femoris|gracilis|sartorius|pectineus|semitendinosus|semimembranosus|fascia lata|iliotibial|femoral intermuscular/i],
 ['Unterschenkel und Wade',/^tibia|^fibula|gastrocnemius|soleus|plantaris|crural|septum of leg|^calcaneal tendon|^(flexor|extensor) (digitorum|hallucis) longus/i],
 ['Fuß und Sprunggelenk',/foot|ankle|calcane|talus|navicular|cuneiform|cuboid|metatarsal|plantar|plantae|hallucis|malleolus|fibular|tibialis|digitorum (brevis|longus)/i]
];
const atlasGroups=[
 ['Rotatorenmanschette',/spinatus|subscapularis|teres minor/i],
 ['Deltamuskel',/part of deltoid/i],
 ['Schulterblatt',/^Scapula\./],
 ['Oberarmknochen',/^Humerus\./],
 ['Bizeps',/biceps brachii/i],
 ['Trizeps',/triceps brachii/i],
 ['Großer Brustmuskel',/pectoralis major/i],
 ['Trapezmuskel',/part of trapezius/i],
 ['Rippenknorpel',/costal cartilage/i],
 ['Rippen',/rib$/i],
 ['Halswirbel',/^vertebra C|^atlas |^axis /i],
 ['Brustwirbel',/^vertebra T/i],
 ['Lendenwirbel',/^vertebra L/i],
 ['Hüftbein',/^(Ilium|Ischium|Pubis)\./],
 ['Gesäßmuskeln',/^Gluteus/],
 ['Oberschenkelknochen',/^Femur\./],
 ['Quadrizeps',/^Vastus|^Rectus femoris/],
 ['Adduktoren',/adductor|gracilis|pectineus/i],
 ['Hintere Oberschenkelmuskeln',/biceps femoris|^Semitendinosus|^Semimembranosus/],
 ['Schienbein',/^Tibia\./],
 ['Wadenbein',/^Fibula\./],
 ['Wadenmuskulatur',/gastrocnemius|soleus|plantaris/i],
 ['Fingerknochen',/phalanx.*hand/i],
 ['Zehenknochen',/phalanx.*foot/i],
 ['Mittelhand',/metacarpal/i],
 ['Mittelfuß',/metatarsal/i],
 ['Zähne',/molar|canine|incisor/i],
 ['Beuger',/flexor/i],
 ['Strecker',/extensor/i]
];

const structureTree=(()=>{
 const entries=[];
 const controls=[];
 const expanded=new Set();
 const collator=new Intl.Collator('de',{numeric:true});
 const normalize=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function init(){
  for(const item of items){
   const name=item.name.replace(/\.[lr]$/,'');
   const region=item.region??atlasRegions.find(([,pattern])=>pattern.test(name))?.[0]??'Kopf';
   for(const mesh of item.meshes){
    const path=[region,mesh.name];
    if(item.group)path.push(item.group);
    if(item.bandGroup)path.push(item.bandGroup);
    const group=atlasGroups.find(([,pattern])=>pattern.test(name))?.[0];
    if(group&&['Muskeln','Sehnen','Knochen'].includes(mesh.name))path.push(group);
    const key=normalize([...path,item.label,item.key,item.latin].join(' '));
    entries.push({item,mesh,path,key});
   }
  }
  entries.sort((a,b)=>collator.compare(a.item.label,b.item.label));
  ui('structureFilter').oninput=render;
  ui('treeAll').onclick=()=>change(entries,true);
  ui('treeNone').onclick=()=>change(entries,false);
 }
 // Start with what is on screen, even during isolation. Enabling one tendon
 // must not reveal every other tendon when its global layer was switched off.
 function change(rows,show,only=false){
  remember();
  const visible=new Set();
  if(!only)for(const {mesh} of entries)if(mesh.visible)visible.add(mesh);
  for(const {mesh} of rows){
   if(show)visible.add(mesh);
   else visible.delete(mesh);
  }
  isolated=null;
  layers=new Set(Array.from(visible,mesh=>mesh.name));
  hidden.clear();
  for(const {mesh} of entries){
   if(layers.has(mesh.name)&&!visible.has(mesh))hidden.add(mesh);
  }
  refresh();
 }
 function checkbox(rows,title){
  const box=document.createElement('input');
  box.type='checkbox';
  box.setAttribute('aria-label',title);
  box.onchange=()=>change(rows,box.checked);
  controls.push({box,rows});
  return box;
 }
 function branch(parent,rows,path,filter){
  const groups=new Map();
  for(const entry of rows){
   const title=entry.path[path.length]||'';
   if(!groups.has(title))groups.set(title,[]);
   groups.get(title).push(entry);
  }
  const order=path.length===0?atlasRegions.map(([name])=>name):Object.keys(colors);
  const names=[...groups.keys()].sort((a,b)=>{
   if(!a||!b)return a?-1:1;
   return path.length<2?order.indexOf(a)-order.indexOf(b):collator.compare(a,b);
  });
  for(const name of names){
   const members=groups.get(name);
   if(!name){
    for(const entry of members){
     const label=document.createElement('label');
     label.append(checkbox([entry],[...path,entry.item.label].join(' · ')),entry.item.label);
     parent.append(label);
    }
    continue;
   }
   const next=[...path,name];
   const id=next.join(' · ');
   const row=document.createElement('div');
   row.className='treeRow';
   const toggle=document.createElement('button');
   toggle.textContent=name;
   const only=document.createElement('button');
   only.className='treeOnly';
   only.textContent='Nur';
   only.setAttribute('aria-label','Nur '+id+' anzeigen');
   only.onclick=()=>change(members,true,true);
   const children=document.createElement('div');
   children.className='treeChildren';
   function open(value){
    toggle.setAttribute('aria-expanded',String(value));
    children.hidden=!value;
    if(value&&!children.childElementCount)branch(children,members,next,filter);
   }
   toggle.onclick=()=>{
    if(!filter){
     if(children.hidden)expanded.add(id);
     else expanded.delete(id);
    }
    open(children.hidden);
    sync();
   };
   row.append(checkbox(members,id),toggle,only);
   parent.append(row,children);
   open(filter||expanded.has(id));
  }
 }
 function render(){
  const root=ui('structureRows');
  controls.length=0;
  root.replaceChildren();
  const query=normalize(ui('structureFilter').value.trim());
  const words=query.split(/\s+/);
  const matches=entries.filter(entry=>words.every(word=>entry.key.includes(word)));
  if(matches.length)branch(root,matches,[],!!query);
  else root.textContent='Keine Treffer';
  sync();
 }
 function sync(){
  if(area!=='atlas')return;
  for(const {box,rows} of controls){
   const count=rows.reduce((n,{mesh})=>n+Number(mesh.visible),0);
   box.checked=count===rows.length;
   box.indeterminate=count>0&&!box.checked;
  }
 }
 function reset(){
  expanded.clear();
  ui('structureFilter').value='';
  render();
 }
 return {init,sync,reset};
})();
