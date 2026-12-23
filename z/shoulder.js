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
