'use strict';
// Rest landmarks in mm on the Z mesh. Disc centre (y,z), half-width,
// half-depth, height, endplate slope dy/dz, then left facet centre and normal.
const spinalLevels=[
 ['C2',1518,-9,10,8,4.6,-.15,17,1518,-22,.1,-.73,.68],
 ['C3',1501.6,-8,11,7.5,4.3,-.17,17,1500,-25,-.11,-.9,.42],
 ['C4',1485.8,-9,11,7,4.8,-.25,13,1488,-26,-.08,-.83,.56],
 ['C5',1470,-11,12,7.5,5.6,-.32,14,1474,-27,-.08,-.83,.55],
 ['C6',1455,-14,13,8,5,-.35,13,1460,-34,-.2,-.95,.25],
 ['C7',1440,-19,14,9,4.6,-.34,18,1451,-34,.14,-.88,.45],
 ['T1',1424,-25,15,10,5.6,-.35,13,1430,-49,-.23,-.75,.62],
 ['T2',1404,-31,15,11,6.6,-.36,15,1415,-51,-.39,-.6,.7],
 ['T3',1382,-38,15,12,5.6,-.34,14,1392,-63,-.42,-.47,.78],
 ['T4',1360,-44,15,12.5,7,-.24,15,1369,-66,-.4,-.37,.84],
 ['T5',1335,-47,15,13,6.6,-.1,14,1340,-75,-.35,-.28,.9],
 ['T6',1308,-48,16,14,7.6,0,13,1309,-79,-.28,-.16,.95],
 ['T7',1281,-46,16,14,7.9,.16,15,1282,-77,-.37,-.08,.93],
 ['T8',1254,-41,17,15,8.5,.15,12,1250,-74,-.38,.03,.92],
 ['T9',1225,-35,17,15,8.2,.21,15,1221,-68,-.43,-.05,.9],
 ['T10',1197,-29,18,16,9,.21,14,1190,-61,-.39,.19,.9],
 ['T11',1165,-20,19,16,9,.27,15,1160,-55,-.16,.02,.99],
 ['T12',1134,-11,20,16,10,.19,13,1120,-48,.96,-.03,.3],
 ['L1',1100,-4,21,17,9,.19,12,1085,-36,.93,.26,.27],
 ['L2',1066,0,22,17,9.5,.03,14,1054,-35,.84,.1,.53],
 ['L3',1031,0,23,17,8,-.1,18,1027,-38,.89,-.05,.45],
 ['L4',998,-4,24,17,12,-.19,19,999,-36,.53,-.26,.81],
 ['L5',962,-15,24,16,16,-.54,20,970,-42,.53,-.27,.81]
];

function discGeometry(level,core){
 const [,y,z,width,depth,height,slope]=level;
 const shape=core?[[0,-.45],[.42,-.45],[.51,-.37],[.54,0],[.51,.37],[.42,.45],[0,.45]]:
  [[.54,-.5],[.9,-.5],[.98,-.4],[1,0],[.98,.4],[.9,.5],[.54,.5],[.54,0]];
 const vertices=[],faces=[],steps=56;
 for(let i=0;i<steps;i++){
  const angle=i*2*Math.PI/steps;
  for(const [radius,h] of shape){
   const lateral=Math.cos(angle)*radius;
   const back=Math.max(0,-Math.sin(angle));
   const dz=depth*(Math.sin(angle)*radius+.14*radius*back**6-.14*(1-radius));
   const wedge=level[0]==='L5'?1+.3*dz/depth:1;
   vertices.push(width*lateral,y+slope*dz+h*height*wedge,z+dz);
  }
  for(let j=0;j<shape.length;j++){
   if(core&&j===shape.length-1)break;
   const a=i*shape.length,b=((i+1)%steps)*shape.length,k=(j+1)%shape.length;
   faces.push(a+j,a+k,b+j,b+j,a+k,b+k);
  }
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setIndex(faces);
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 geometry.scale(.001,.001,.001);
 geometry.computeVertexNormals();
 return geometry;
}

function spinalBand(points,width){
 const curve=new THREE.CatmullRomCurve3(points.map(([y,z])=>new THREE.Vector3(0,y,z)));
 const geometry=bandGeometry();
 const position=geometry.attributes.position;
 for(let i=0;i<=bandRows;i++){
  const t=i/bandRows;
  const p=curve.getPoint(t),axis=curve.getTangent(t);
  for(let j=0;j<bandSides;j++){
   const angle=j*2*Math.PI/bandSides;
   const offset=1.35*Math.sin(angle);
   position.setXYZ(i*bandSides+j,width*Math.cos(angle),p.y-axis.z*offset,p.z+axis.y*offset);
  }
 }
 geometry.scale(.001,.001,.001);
 geometry.computeVertexNormals();
 return geometry;
}

function addSpine(){
 function add(side,label,latin,layer,geometry,note,group){
  const item=registerPassive(side,'Wirbelsäule und Rücken',label,latin,layer,geometry,note);
  item.segment='torso';
  item.spine=true;
  item.group=group;
  item.key+=' '+layer.toLowerCase()+' '+group.toLowerCase();
  return item;
 }
 const sections={C:'Halswirbelsäule',T:'Brustwirbelsäule',L:'Lendenwirbelsäule'};
 for(const item of items){
  const match=item.name.match(/^Vertebra ([CTL]\d+)$/);
  if(!match&&!['Axis (C2)','Atlas (C1)','Sacrum'].includes(item.name))continue;
  item.spine=true;
  item.spineShell=true;
  if(match){
   item.group=sections[match[1][0]];
   item.key+=' '+item.group.toLowerCase();
  }
 }
 spinalLevels.forEach((level,i)=>{
  const id=level[0];
  const [x,y,z,nx,ny,nz]=level.slice(7);
  const pair=id+'–'+(spinalLevels[i+1]?.[0]??'S1');
  const section=sections[id[0]];
  const ring=add(null,'Faserring '+pair,'Anulus fibrosus '+pair,'Bandscheiben',discGeometry(level,false),
   'Der äußere Ring der Bandscheibe umschließt den Gallertkern und nimmt Zugkräfte auf.',section);
  ring.spineShell=true;
  const core=add(null,'Gallertkern '+pair,'Nucleus pulposus '+pair,'Bandscheiben',discGeometry(level,true),
   'Der wasserreiche Kern verteilt Druck innerhalb der Bandscheibe.',section);
  core.meshes[0].material.color.setHex(0x74beca).convertSRGBToLinear();
  for(const sign of [1,-1]){
   const normal=new THREE.Vector3(sign*nx,ny,nz).normalize();
   const geometry=new THREE.SphereGeometry(1,24,14);
   const size=id[0]==='L'?7:5;
   geometry.scale(size,size*1.25,1.5);
   geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),normal));
   geometry.translate(sign*x,y,z).scale(.001,.001,.001);
   add(sign===1?'l':'r','Facettengelenk '+pair,'Articulatio zygapophysialis '+pair,'Gelenkknorpel',geometry,
    'Markiert die Kontaktfläche der Gelenkfortsätze zweier Wirbel. Die paarigen Gelenke führen die Bewegung.',section);
  }
 });
 const front=[[1533,-2]],rear=[[1532,-16]];
 for(const [,y,z,,depth,,slope] of spinalLevels){
  front.push([y+slope*depth,z+depth+1]);
  rear.push([y-slope*depth,z-depth-1]);
 }
 front.push([940,-7]);
 rear.push([952,-42]);
 const tips=[[1443,-77],[1427,-83],[1406,-89],[1381,-100],[1361,-101],[1326,-99],
  [1287,-100],[1266,-98],[1235,-100],[1212,-96],[1174,-92],[1154,-84],[1119,-77],
  [1088,-71],[1056,-66],[1030,-66],[1004,-66],[983,-70],[935,-78]];
 for(const [label,latin,path,width,note] of [
  ['Vorderes Längsband','Ligamentum longitudinale anterius',front,6,'Verläuft vorn entlang der Wirbelkörper und begrenzt die Streckung.'],
  ['Hinteres Längsband','Ligamentum longitudinale posterius',rear,4,'Verläuft im Wirbelkanal entlang der Rückseite der Wirbelkörper.'],
  ['Überdornband','Ligamentum supraspinale',tips,2.4,'Verbindet die Dornfortsatzspitzen ab C7 und begrenzt die Vorbeugung.']
 ])add(null,label,latin,'Bänder',spinalBand(path,width),note,'Wirbelsäulenbänder');
}

function showSpine(region='Wirbelsäule'){
 remember();
 isolated=selected=null;
 layers=new Set(['Knochen','Bandscheiben','Gelenkknorpel','Bänder']);
 hidden=new Set(items.filter(item=>!item.spine));
 ui('focus').value=region;
 frame();
 refresh();
 ui('view').scrollIntoView({block:'center'});
}
