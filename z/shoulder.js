'use strict';
// Left Z mesh in mm. Corresponding points run from the superior rim
// anteriorly, around the inferior pouch and back up the posterior side.
const glenoidRim=[
 [144,1395,-34],[142,1392,-29],[141,1388,-27],[141,1382,-26],
 [142,1376,-27],[143,1371,-26],[146,1366,-27],[149,1363,-30],
 [153,1362,-36],[156,1365,-43],[156,1370,-47],[155,1375,-49],
 [152,1381,-49],[149,1387,-45],[147,1391,-41],[146,1394,-38]
];
const humeralNeck=[
 [181,1402,-22],[175,1397,-12],[172,1392,-6],[167,1385,-4],
 [162,1379,-6],[160,1374,-10],[159,1370,-16],[158,1364,-22],
 [160,1360,-30],[165,1361,-37],[173,1365,-39],[180,1376,-42],
 [184,1378,-43],[189,1385,-40],[189,1394,-37],[188,1400,-29]
];
const shoulderCapsules=[];
function shoulderCartilage(source,sign,head){
 const direction=new THREE.Vector3();
 const neck=new THREE.Vector3(.71,-.58,.4).normalize();
 return cartilageGeometry(source,{thickness:head ? 1.05 : .85,margin(x,y,z,n){
  direction.set(x-167.7,y-1382.9,z+26.3);
  const radius=direction.length();
  direction.normalize();
  const facing=direction.x*n.x*sign+direction.y*n.y+direction.z*n.z;
  if(head)return Math.min(25-radius,18*(.1-direction.dot(neck)),12*(facing-.55));
  const vertical=(y-1378)/17;
  const horizontal=(z+36-.13*(y-1378))/10.8;
  return Math.min(28-radius,12*(-facing-.35),10*(1-vertical**2-horizontal**2));
 }});
}

function capsuleSheet(columns,closed){
 const rows=16,indices=[];
 const geometry=new THREE.BufferGeometry();
 for(let i=0;i<(closed?columns:columns-1);i++){
  for(let j=0;j<rows;j++){
   const a=i*(rows+1)+j,b=((i+1)%columns)*(rows+1)+j;
   indices.push(a,b,a+1,b,b+1,a+1);
  }
 }
 geometry.setIndex(indices);
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(columns*(rows+1)*3),3));
 return geometry;
}

function addShoulders(bones){
 for(const side of ['l','r']){
  const sign=side==='l'?1:-1;
  const point=([x,y,z])=>new THREE.Vector3(sign*x,y,z).multiplyScalar(.001);
  const rim=new THREE.CatmullRomCurve3(glenoidRim.map(point),true,'catmullrom');
  const neck=new THREE.CatmullRomCurve3(humeralNeck.map(point),true,'catmullrom');
  function add(label,latin,layer,geometry,note,segment){
   const item=registerPassive(side,'Schulter und Schultergürtel',label,latin,layer,geometry,note);
   item.shoulderJoint=true;
   if(segment)item.segment=segment;
   return item;
  }
  add('Gelenklippe der Schulter','Labrum glenoidale','Gelenklippen',
   new THREE.TubeGeometry(rim,96,.0023,12,true),
   'Der Faserknorpelsaum vertieft die flache Gelenkpfanne des Schulterblatts.','scapula');
  add('Knorpel der Schulterpfanne','Cartilago articularis cavitatis glenoidalis','Gelenkknorpel',
   shoulderCartilage(bones.get('Scapula.'+side),sign,false),
   'Bedeckt die Gelenkfläche des Schulterblatts innerhalb der Gelenklippe.','scapula');
  add('Knorpel des Oberarmkopfs','Cartilago articularis capitis humeri','Gelenkknorpel',
   shoulderCartilage(bones.get('Humerus.'+side),sign,true),
   'Die Gleitfläche dreht sich mit dem Oberarmkopf in der Pfanne.','arm');

  // The glenohumeral bands are local reinforcements of the capsule.
  function sheet(title,latin,note,start,span,closed=false){
   const columns=closed?64:9;
   const geometry=capsuleSheet(columns,closed);
   const item=add(title,latin,closed?'Kapseln':'Bänder',geometry,note);
   const strips=[];
   for(let i=0;i<columns;i++){
    const t=(start+span*i/(closed?columns:columns-1))/16;
    strips.push({base:rim.getPoint(t),tip:neck.getPoint(t),pouch:Math.max(0,-Math.cos(2*Math.PI*t))});
   }
   item.anchors=[strips[0].base,strips[0].tip];
   item.capsule=closed;
   shoulderCapsules.push({side,sign,geometry,strips,closed});
   return item;
  }
  sheet('Schultergelenkkapsel','Capsula articularis humeri',
   'Umhüllt das Gelenk. Die untere Kapselfalte lässt beim Anheben des Arms Bewegung zu.',0,16,true);
  sheet('Oberes Schultergelenkband','Ligamentum glenohumerale superius',
   'Verstärkt den oberen vorderen Teil der Kapsel.',.35,1.35).key+=' sghl';
  sheet('Mittleres Schultergelenkband','Ligamentum glenohumerale medium',
   'Stützt die Kapsel vorn und begrenzt die Außenrotation.',2.35,1.65).key+=' mghl';
  sheet('Unteres Schultergelenkband · vorderer Zug','Ligamentum glenohumerale inferius · pars anterior',
   'Stabilisiert die Schulter bei angehobenem und nach außen gedrehtem Arm nach vorn.',5,1.9).key+=' ighl';
  sheet('Unteres Schultergelenkband · hinterer Zug','Ligamentum glenohumerale inferius · pars posterior',
   'Verstärkt den hinteren unteren Teil der Gelenkkapsel.',9.2,1.9).key+=' ighl';

  for(const [label,latin,tip,axis,to,note] of [
   ['Rabenschnabel-Oberarm-Band','Ligamentum coracohumerale',[181,1401,-16],[0,1,.4],'arm',
    'Verbindet den Rabenschnabelfortsatz mit dem Oberarm und verstärkt die Kapsel oben.'],
   ['Rabenschnabel-Schulterdach-Band','Ligamentum coracoacromiale',[169,1411,-31],[0,1,0],'scapula',
    'Überspannt den Oberarmkopf zwischen Rabenschnabelfortsatz und Schulterdach.']
  ]){
   const item=add(label,latin,'Bänder',bandGeometry(),note);
   item.anchors=[point([132,1400,-6]),point(tip)];
   movingBands.push({item,side,width:4,depth:1,bow:4,axis:new THREE.Vector3(...axis),from:'scapula',to});
  }
 }
}

function updateShoulders(poses){
 const start=new THREE.Vector3(),end=new THREE.Vector3(),v=new THREE.Vector3();
 const axis=new THREE.Vector3();
 for(const {side,sign,geometry,strips,closed} of shoulderCapsules){
  const {arm,scapula}=poses[side];
  const center=new THREE.Vector3(sign*.1677,1.3829,-.0263).applyMatrix4(arm);
  const position=geometry.attributes.position;
  let index=0;
  for(const strip of strips){
   start.copy(strip.base).applyMatrix4(scapula).sub(center);
   end.copy(strip.tip).applyMatrix4(arm).sub(center);
   const slack=Math.max(0,1-start.distanceTo(end)/.05);
   const baseRadius=start.length(),tipRadius=end.length();
   const angle=start.angleTo(end);
   axis.crossVectors(start,end).normalize();
   if(axis.lengthSq()===0){
    axis.set(Math.abs(start.x)<baseRadius*.9?1:0,0,0);
    if(!axis.x)axis.y=1;
    axis.cross(start).normalize();
   }
   const fold=strip.pouch*slack*.008;
   for(let j=0;j<=16;j++){
    const t=j/16;
    v.copy(start).applyAxisAngle(axis,angle*t);
    // Keep the sheet outside the head and taper into both attachment lines.
    const blend=Math.sin(Math.PI*t);
    const radius=THREE.MathUtils.lerp(baseRadius,tipRadius,t);
    v.setLength(radius+blend*(fold+(closed ? .001 : .0024))).add(center);
    position.setXYZ(index++,v.x,v.y,v.z);
   }
  }
  position.needsUpdate=true;
  geometry.computeVertexNormals();
  geometry.boundingBox=geometry.boundingSphere=null;
 }
}

function showShoulder(){
 remember();
 ui('focus').value='Schultergelenk';
 isolated=selected=null;
 layers=new Set(['Knochen','Kapseln','Bänder','Gelenkknorpel','Gelenklippen']);
 const keep=item=>item.shoulderJoint||/^(Scapula|Humerus|Clavicle)\./.test(item.name);
 hidden=new Set(items.filter(item=>!item.name.endsWith('.l')||!keep(item)));
 frame();
 refresh();
 ui('view').scrollIntoView({block:'center'});
}

// Use the original Z surface for both sides of each muscle–tendon transition.
// The cutoffs approximate transitions where the source has no tissue mask.
const shoulderTendons={
 'Supraspinatus muscle':['Supraspinatussehne','Tendo musculi supraspinati',
  'Zieht unter dem Schulterdach zum oberen Teil des großen Oberarmhöckers.',.148],
 'Infraspinatus muscle':['Infraspinatussehne','Tendo musculi infraspinati',
  'Zieht von hinten zum großen Oberarmhöcker und überträgt den Zug bei der Außenrotation.'],
 'Teres minor muscle':['Sehne des kleinen Rundmuskels','Tendo musculi teretis minoris',
  'Setzt unten am großen Oberarmhöcker an und unterstützt die Außenrotation.',.173],
 'Subscapularis muscle':['Subscapularissehne','Tendo musculi subscapularis',
  'Verläuft vorn zum kleinen Oberarmhöcker und überträgt den Zug bei der Innenrotation.',.141],
 'Long head of biceps brachii':['Lange Bizepssehne','Tendo capitis longi musculi bicipitis brachii',
  'Zieht vom oberen Pfannenrand über den Oberarmkopf in die Rinne zwischen den Oberarmhöckern.']
};
const shoulderBursae={
 'Subacromial bursa':['Schleimbeutel unter dem Schulterdach','Liegt zwischen Schulterdach und Supraspinatussehne.','scapula'],
 'Subdeltoid bursa':['Schleimbeutel unter dem Deltamuskel','Die seitliche Gleitfläche unter dem Deltamuskel gehört zum subakromialen Schleimbeutelkomplex.','arm'],
 'Subtendinous bursa of infraspinatus muscle':['Schleimbeutel unter der Infraspinatussehne','Liegt hinten zwischen der Sehne und dem Oberarmkopf.','arm'],
 'Coracobrachial bursa':['Schleimbeutel am Rabenschnabel-Oberarm-Muskel','Liegt vorn unter dem Rabenschnabelfortsatz.','scapula'],
 'Subcutaneous acromial bursa':['Oberflächlicher Schleimbeutel am Schulterdach','Liegt außen über dem Schulterdach.','scapula']
};
function prepareCuff(){
 for(const [id,layer] of cuffControls){
  ui(id).onchange=()=>{
   remember();
   isolated=null;
   if(ui(id).checked)layers.add(layer);
   for(const item of items){
    if(item.cuffLayer!==layer||!item.name.endsWith('.l'))continue;
    if(ui(id).checked)revealItem(item);
    else hidden.add(item);
   }
   refresh();
  };
 }
 const region='Schulter und Schultergürtel';
 for(const item of items.slice()){
  const base=item.name.slice(0,-2);
  const side=item.name.slice(-1);
  const bursa=shoulderBursae[base];
  if(bursa||base==='Intertubercular tendon sheath'){
   const [label,note,segment]=bursa||['Sehnenscheide der langen Bizepssehne','Umgibt die lange Bizepssehne in der Knochenrinne.','arm'];
   item.label=label+(side==='l'?' · links':' · rechts');
   item.key+=' '+item.label.toLowerCase();
   item.passive=note;
   item.region=region;
   item.segment=segment;
   item.cuffLayer=bursa?'Schleimbeutel':'Kapseln';
   continue;
  }
  if(!Object.hasOwn(shoulderTendons,base))continue;
  const [label,latin,note,cutoff]=shoulderTendons[base];
  const source=item.meshes.find(m=>m.name===(cutoff?'Muskeln':'Sehnen'));
  const position=source.geometry.attributes.position;
  const indices=source.geometry.index.array;
  const tendon=[],remaining=[];
  for(let i=0;i<indices.length;i+=3){
   const a=indices[i],b=indices[i+1],c=indices[i+2];
   const distal=cutoff
    ? Math.abs(position.getX(a)+position.getX(b)+position.getX(c))>3*cutoff
    : position.getY(a)+position.getY(b)+position.getY(c)>3*1.22;
   (distal?tendon:remaining).push(a,b,c);
  }
  if(remaining.length){
   source.geometry.setIndex(remaining);
   source.geometry.computeVertexNormals();
  }else{
   item.meshes=item.meshes.filter(m=>m!==source);
   scene.remove(source);
   source.geometry.dispose();
   source.material.dispose();
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',position);
  geometry.setIndex(tendon);
  geometry.computeVertexNormals();
  const part=registerPassive(side,region,label,latin,'Sehnen',geometry,note);
  part.cuffLayer='Sehnen';
  part.group=base.startsWith('Long')?'Bizeps':'Rotatorenmanschette';
  part.key+=' '+base.toLowerCase();
  part.motionParent=item;
  item.shoulderTendon=part;
 }
}

// Blend rotations around the shared joint centre to avoid shortening the
// fibres through the humeral head during overhead movements.
function guideCuff(bind,pose,out){
 const center=shoulderCenter(bind.side==='l'?1:-1);
 const target=center.clone().applyMatrix4(pose.arm);
 const blade=new THREE.Quaternion().setFromRotationMatrix(pose.scapula);
 const arm=new THREE.Quaternion().setFromRotationMatrix(pose.arm);
 const rotation=new THREE.Quaternion(),point=new THREE.Vector3();
 const biceps=bind.item.name.startsWith('Long');
 const subscap=bind.item.name.startsWith('Subscapularis');
 for(let i=0;i<bind.rest.length;i+=3){
  point.fromArray(bind.rest,i);
  if(biceps&&point.y<1.32)continue;
  const x=Math.abs(point.x);
  const weight=biceps?1-smooth(point.y,1.366,1.391)*(1-smooth(x,.148,.181))
    :subscap?smooth(x,.128,.162):smooth(x,.137,.183);
  rotation.copy(blade).slerp(arm,weight);
  point.sub(center).applyQuaternion(rotation).add(target).toArray(out,i);
 }
}

const cuffControls=[['cuffBursae','Schleimbeutel'],['cuffSheath','Kapseln']];
function showCuff(){
 remember();
 ui('focus').value='Rotatorenmanschette';
 isolated=selected=null;
 layers=new Set(['Knochen','Muskeln','Sehnen','Schleimbeutel','Kapseln']);
 const keep=item=>item.cuffLayer||(item.motionParent??item).shoulderTendon||/^(Scapula|Humerus|Clavicle)\./.test(item.name);
 hidden=new Set(items.filter(item=>!item.name.endsWith('.l')||!keep(item)));
 frame();
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
