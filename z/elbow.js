'use strict';
// Coordinates in millimetres on the left Z mesh. Mirror only the lateral axis.
const elbowCapsules=[];
function addElbows(bones){
 const region='Oberarm und Ellenbogen';
 for(const side of ['l','r']){
  const sign=side==='l'?1:-1;
  const point=([x,y,z])=>new THREE.Vector3(sign*x,y,z).multiplyScalar(.001);
  function add(label,latin,layer,geometry,note,segment){
   const item=registerPassive(side,region,label,latin,layer,geometry,note);
   item.elbowJoint=true;
   item.key+=' ellenbogen ellbogen';
   if(segment)item.segment=segment;
   return item;
  }
  function cartilage(bone,segment,label,latin,note,margin){
   const mesh=cartilageGeometry(bones.get(bone+'.'+side),{thickness:.8,margin});
   add(label,latin,'Gelenkknorpel',mesh,note,segment);
  }
  cartilage('Humerus','arm','Knorpel der Oberarmrolle','Cartilago articularis trochleae humeri',
   'Gleitfläche für die halbmondförmige Kerbe der Elle.',
   (x,y,z,n)=>Math.min(x-200,226-x,1108-y,16-Math.hypot(y-1101,z+33),(y-1101)*n.y+(z+33)*n.z));
  cartilage('Humerus','arm','Knorpel des Oberarmköpfchens','Cartilago articularis capituli humeri',
   'Liegt dem Speichenkopf gegenüber.',
   (x,y,z,n)=>Math.min(x-226,245-x,1108-y,z+41,13-Math.hypot(y-1104,z+35),(y-1104)*n.y+(z+35)*n.z));
  cartilage('Ulna','forearm','Knorpel der Gelenkkerbe der Elle','Cartilago articularis incisurae trochlearis',
   'Die Kerbe der Elle umfasst die Oberarmrolle.',
   (x,y,z,n)=>Math.min(x-202,225-x,y-1081,1111-y,18-Math.hypot(y-1101,z+33),(1101-y)*n.y+(-33-z)*n.z-3));
  cartilage('Radius','radius','Knorpel des Speichenkopfs','Cartilago articularis capitis radii',
   'Die obere Mulde gleitet am Oberarmköpfchen. Der Rand dreht sich im Ringband.',
   (x,y,z,n)=>Math.min(y-1081,8*(n.y+.42)));
  cartilage('Ulna','forearm','Knorpel der Speichenkerbe','Cartilago articularis incisurae radialis ulnae',
   'Seitliche Gleitfläche der Elle für die Drehung des Speichenkopfs.',
   (x,y,z,n)=>Math.min(x-222,y-1076,1092-y,z+42,8*(sign*n.x-.25)));

  // The annular ligament is open on the ulnar side, ending at the two
  // margins of the radial notch. Use a flattened, rounded cross section.
  const ring=bandGeometry();
  const vertices=ring.attributes.position;
  for(let i=0;i<=bandRows;i++){
   const angle=-2.56+5.12*i/bandRows;
   for(let j=0;j<bandSides;j++){
    const t=2*Math.PI*j/bandSides;
    const r=12.4+1.05*Math.cos(t);
    const root=smooth(Math.abs(angle),2.02,2.56);
    const v=point([238+r*Math.cos(angle)-root*4,1085+3.7*Math.sin(t),-30+r*Math.sin(angle)-root*4]);
    vertices.setXYZ(i*bandSides+j,v.x,v.y,v.z);
   }
  }
  ring.computeVertexNormals();
  add('Ringband der Speiche','Ligamentum anulare radii','Bänder',ring,
   'Hält den Speichenkopf an der Elle und lässt seine Drehung zu.','forearm');

  function band(title,latin,start,end,width,bow,note){
   const item=add(title,latin,'Bänder',bandGeometry(),note);
   item.anchors=[point(start),point(end)];
   movingBands.push({item,side,width,depth:1,bow:Math.abs(bow),
    axis:new THREE.Vector3(sign*Math.sign(bow),0,0),from:'arm',to:'forearm'});
  }
  band('Inneres Seitenband · vorderer Zug','Ligamentum collaterale ulnare · pars anterior',
   [190,1099,-32],[207,1081,-30],3.7,-3.6,'Verbindet den inneren Oberarmknorren mit dem Kronenfortsatz der Elle.');
  band('Inneres Seitenband · hinterer Zug','Ligamentum collaterale ulnare · pars posterior',
   [190,1101,-38],[205,1092,-53],4.6,-3,'Zieht zum Ellenbogenhöcker und stabilisiert die Innenseite bei gebeugtem Arm.');
  band('Äußeres Seitenband · radialer Zug','Ligamentum collaterale radiale',
   [246,1106,-34],[250,1086,-30],4.3,2,'Verbindet den äußeren Oberarmknorren mit dem Ringband.');
  band('Äußeres Seitenband · ulnarer Zug','Ligamentum collaterale ulnare laterale',
   [246,1106,-39],[229,1071,-43],3.1,5,'Verläuft hinter dem Speichenkopf zur Elle und stabilisiert das Gelenk gegen Verdrehung.');

  const upper=[[218,1118,-32],[238,1114,-30],[245,1106,-36],[235,1118,-50],
   [215,1124,-51],[199,1117,-47],[194,1105,-36],[203,1112,-27]];
  const lower=[[220,1085,-23],[239,1084,-19],[249,1084,-31],[236,1084,-42],
   [215,1107,-53],[207,1102,-55],[205,1087,-38],[208,1083,-28]];
  const curve=points=>new THREE.CatmullRomCurve3(points.map(point),true,'catmullrom');
  const top=curve(upper),bottom=curve(lower);
  const geometry=capsuleSheet(64,true);
  const capsule=add('Ellenbogengelenkkapsel','Capsula articularis cubiti','Kapseln',geometry,
   'Umhüllt die drei Teilgelenke des Ellenbogens. Bei der Beugung faltet sich die Kapsel vorn.');
  capsule.capsule=true;
  capsule.anchors=[top.getPoint(0),bottom.getPoint(0)];
  const strips=Array.from({length:64},(_,i)=>{
   const angle=i*Math.PI/32;
   const bulge=point([5*Math.sin(angle),0,(Math.cos(angle)>0?10:2)*Math.cos(angle)]);
   return {a:top.getPoint(i/64),b:bottom.getPoint(i/64),bulge};
  });
  elbowCapsules.push({side,geometry,strips});

  // prepareCuff already separated the proximal part. Share the remaining
  // distal surface with the muscle's deformation buffer to avoid a seam.
  const parent=items.find(i=>i.name==='Long head of biceps brachii.'+side);
  const mesh=parent.meshes.find(m=>m.name==='Sehnen');
  parent.meshes=parent.meshes.filter(m=>m!==mesh);
  const label='Distale Bizepssehne'+(side==='l'?' · links':' · rechts');
  const latin='Tendo distalis musculi bicipitis brachii';
  const tendon={name:latin+'.'+side,label,latin,region,meshes:[mesh],motionParent:parent,
   elbowJoint:true,key:(label+' '+latin+' ellenbogen ellbogen speiche').toLowerCase(),
   passive:'Überträgt den Zug des Bizeps auf die Speichenrauigkeit. Unterstützt die Beugung und das Drehen der Handfläche nach oben.'};
  mesh.userData.item=tendon;
  parent.distalTendon=tendon;
  items.push(tendon);
  const bursa=items.find(i=>i.name==='Bicipitoradial bursa.'+side);
  bursa.segment='radius';
  bursa.label='Schleimbeutel der distalen Bizepssehne'+(side==='l'?' · links':' · rechts');
  bursa.key+=' '+bursa.label.toLowerCase();
  bursa.elbowJoint=true;
 }
}

function updateElbows(poses){
 const v=new THREE.Vector3(),rotation=new THREE.Quaternion();
 for(const {side,geometry,strips} of elbowCapsules){
  const pose=poses[side];
  const upper=new THREE.Quaternion().setFromRotationMatrix(pose.arm);
  const lower=new THREE.Quaternion().setFromRotationMatrix(pose.forearm);
  const hinge=new THREE.Vector3(0,...elbowAxis);
  const target=hinge.clone().applyMatrix4(pose.arm);
  const p=geometry.attributes.position;
  for(let j=0;j<=16;j++){
   const t=j/16;
   rotation.copy(upper).slerp(lower,t);
   for(let i=0;i<strips.length;i++){
    const {a,b,bulge}=strips[i];
    v.lerpVectors(a,b,t).addScaledVector(bulge,Math.sin(Math.PI*t));
    v.sub(hinge).applyQuaternion(rotation).add(target);
    p.setXYZ(i*17+j,v.x,v.y,v.z);
   }
  }
  p.needsUpdate=true;
  geometry.computeVertexNormals();
  geometry.boundingBox=geometry.boundingSphere=null;
 }
}

function guideDistalBiceps(bind,pose){
 // Carry the insertion with the radius, then follow the pull towards the
 // muscle belly. Rotating the entire free tendon with the radius folds it.
 const sign=bind.side==='l'?1:-1;
 const base=new THREE.Vector3(sign*.234,1.060,-.019);
 const start=base.clone().applyMatrix4(pose.radius);
 const tip=new THREE.Vector3(sign*.219,1.140,-.016);
 const out=bind.position.array;
 const v=new THREE.Vector3(),offset=new THREE.Vector3();
 const distal=new THREE.Quaternion().setFromRotationMatrix(pose.radius);
 const proximal=new THREE.Quaternion().setFromRotationMatrix(pose.arm);
 const rotation=new THREE.Quaternion();
 const end=new THREE.Vector3();
 let count=0;
 for(let i=0;i<bind.rest.length;i+=3){
  if(Math.abs(bind.rest[i+1]-tip.y)>.005)continue;
  end.add(v.fromArray(out,i));
  count++;
 }
 if(!count)return;
 end.divideScalar(count);
 for(let i=0;i<bind.rest.length;i+=3){
  const y=bind.rest[i+1];
  if(y>=tip.y)continue;
  if(y<=base.y){
   v.fromArray(bind.rest,i).applyMatrix4(pose.radius).toArray(out,i);
   continue;
  }
  const t=(y-base.y)/(tip.y-base.y);
  offset.lerpVectors(base,tip,t);
  rotation.copy(distal).slerp(proximal,smooth(t,0,.65));
  v.fromArray(bind.rest,i).sub(offset).applyQuaternion(rotation);
  v.add(offset.lerpVectors(start,end,t));
  v.lerp(offset.fromArray(out,i),smooth(t,.52,1)).toArray(out,i);
 }
}

function showElbow(){
 remember();
 ui('focus').value='Ellenbogengelenk';
 isolated=selected=null;
 layers=new Set(['Knochen','Sehnen','Muskeln','Kapseln','Bänder','Gelenkknorpel','Schleimbeutel']);
 // Include both separately selectable tendons when showing the biceps.
 const keep=i=>i.elbowJoint||/^(Humerus|Radius|Ulna|Long head of biceps brachii|Short head of biceps brachii)\./.test((i.motionParent??i).name);
 hidden=new Set(items.filter(i=>!i.name.endsWith('.l')||!keep(i)));
 frame();
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
