'use strict';
// Sphere fit to the original femoral head. Coordinates are in metres.
const hipAxis=[.8607,-.005];
function hipCenter(sign){
 return new THREE.Vector3(sign*.08356,...hipAxis);
}

// Measured acetabular rim in mm, from the posterior to the anterior
// horn. Leave the inferior notch open for the transverse ligament.
const acetabularRim=[
 [68,841,-20],[72,841,-24],[77,845,-30],[81,853,-31],
 [85,859,-33],[89,870,-30],[95,880,-22],[100,884,-11],
 [99,885,-6],[95,885,8],[92,879,17],[83,874,21],
 [77,868,23],[72,858,22],[66,854,16],[60,850,10]
];
function labrumGeometry(sign){
 const curve=new THREE.CatmullRomCurve3(acetabularRim.map(([x,y,z])=>new THREE.Vector3(sign*x,y,z).multiplyScalar(.001)));
 const center=hipCenter(sign);
 const outward=new THREE.Vector3(sign*.7,-.65,.3).normalize();
 const section=[[-1,-1],[1,-1.5],[1.8,-1],[1.9,0],[1.2,2],[0,4],[-1.2,5],
  [-1.9,5],[-2.2,4.4],[-2.4,2],[-2.4,.4],[-2,-.6]];
 const positions=[],faces=[],count=section.length,steps=96;
 for(let row=0;row<=steps;row++){
  const t=row/steps;
  const base=curve.getPoint(t);
  const radial=base.clone().sub(center).normalize();
  const lip=outward.clone().projectOnPlane(radial).normalize();
  const scale=.18+.82*THREE.MathUtils.smoothstep(Math.min(t,1-t),0,.085);
  for(const [offset,height] of section){
   const p=base.clone().addScaledVector(radial,offset*scale*.001)
    .addScaledVector(lip,height*scale*.001);
   positions.push(p.x,p.y,p.z);
  }
  if(!row)continue;
  for(let j=0;j<count;j++){
   const a=(row-1)*count+j,b=(row-1)*count+(j+1)%count;
   faces.push(a,b,a+count,b,b+count,a+count);
  }
 }
 const last=steps*count;
 for(let j=1;j<count-1;j++)faces.push(0,j+1,j,last,last+j,last+j+1);
 if(sign<0)faces.reverse();
 const geometry=new THREE.BufferGeometry();
 geometry.setIndex(faces);
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.computeVertexNormals();
 return geometry;
}

// Clip the two coverings to their respective bone meshes. Leave the
// acetabular fossa, notch and central depression of the head uncovered.
function hipCartilage(source,sign,head){
 const center=hipCenter(1).multiplyScalar(1000);
 const radial=new THREE.Vector3();
 const axis=new THREE.Vector3(.7,-.65,.3).normalize();
 const neck=new THREE.Vector3(.76,-.55,-.34).normalize();
 return cartilageGeometry(source,{thickness:head ? .65 : .8,margin(x,y,z,n){
  radial.set(x,y,z).sub(center);
  const radius=radial.length();
  radial.normalize();
  const facing=radial.x*n.x*sign+radial.y*n.y+radial.z*n.z;
  if(head)return Math.min(26-radius,radius-21.7,22*(.63-radial.dot(neck)),12*(facing-.55));
  const depth=radial.dot(axis);
  return Math.min(30-radius,Math.max(20*(depth+.85),y-870),20*(.03-depth),12*(-facing-.25),
   Math.max(y-848,Math.abs(z+6)-10));
 }});
}

const hipBands=[
 ['Darmbein-Oberschenkel-Band · oberer Zug','Ligamentum iliofemorale · pars transversa',
  [99,892,18],[129,851,0],[.4,.3,1],5,5,'Oberer Schenkel des Y-förmigen Bands. Zieht vom Darmbein zum oberen Ende der Linie zwischen den Rollhügeln.'],
 ['Darmbein-Oberschenkel-Band · unterer Zug','Ligamentum iliofemorale · pars descendens',
  [96,888,17],[106,817,0],[0,0,1],5.5,10,'Unterer Schenkel des Y-förmigen Bands. Begrenzt die Hüftstreckung.'],
 ['Schambein-Oberschenkel-Band','Ligamentum pubofemorale',
  [55,856,18],[104,820,0],[0,-.55,1],4,8,'Verstärkt die Kapsel vorn und unten und begrenzt das Abspreizen und Strecken der Hüfte.'],
 ['Sitzbein-Oberschenkel-Band','Ligamentum ischiofemorale',
  [76,846,-31],[117,852,-30],[0,.25,-1],6,9,'Zieht vom hinteren Pfannenrand um den Schenkelhals und begrenzt die Innenrotation.']
];
function addHipStructures(bones){
 for(const side of ['l','r']){
  const sign=side==='l'?1:-1;
  const mirror=([x,y,z])=>new THREE.Vector3(sign*x,y,z);
  const register=registerPassive.bind(null,side,'Hüfte und Gesäß');
  const lip=register('Gelenklippe der Hüfte','Labrum acetabulare','Gelenklippen',labrumGeometry(sign),
   'Der Faserknorpelsaum vertieft die Hüftpfanne. Die untere Pfannenkerbe ist ausgespart.');
  lip.segment='torso';
  const socket=register('Knorpel der Hüftpfanne','Cartilago articularis acetabuli','Gelenkknorpel',
   hipCartilage(bones.get('Hip bone.'+side),sign,false),'Bedeckt die halbmondförmige Gelenkfläche der Hüftpfanne.');
  socket.segment='torso';
  const head=register('Knorpel des Hüftkopfs','Cartilago articularis capitis femoris','Gelenkknorpel',
   hipCartilage(bones.get('Femur.'+side),sign,true),'Bildet die Gleitfläche auf dem Kopf des Oberschenkelknochens.');
  head.segment='thigh';
  for(const [title,latin,start,end,direction,width,bow,note] of hipBands){
   const item=register(title,latin,'Bänder',bandGeometry(),note);
   item.anchors=[start,end].map(p=>mirror(p).multiplyScalar(.001));
   movingBands.push({item,side,width,depth:1.55,bow,axis:mirror(direction),from:'torso',to:'thigh'});
  }
 }
}

function showHip(){
 remember();
 ui('focus').value='Hüftgelenk';
 isolated=selected=null;
 layers=new Set(['Knochen','Gelenkknorpel','Gelenklippen','Bänder']);
 const keep=item=>item.region==='Hüfte und Gesäß'||/^(Ilium|Ischium|Pubis|Femur)\./.test(item.name);
 hidden=new Set(items.filter(item=>!item.name.endsWith('.l')||!keep(item)));
 frame();
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
