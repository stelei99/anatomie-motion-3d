'use strict';
const routines = {
 atlas:['Anatomieatlas',''],
 curlCable:['Bizeps-Curl · Kabelzug','Die tiefe Rolle liegt hinter dem Körper. Beuge die Ellenbogen bei ruhigen Oberarmen.'],
 curl:['Bizeps-Curl · Kurzhanteln','Beobachte, wie der Unterarm zum Oberarm schwingt.'],
 squat:['Kniebeuge','Beim Aufstehen strecken sich Knie und Hüfte gemeinsam.'],
 hinge:['Rumänisches Kreuzheben','Beim Aufrichten streckt sich die Hüfte. Der Rücken bleibt stabil.'],
 latwide:['Latzug · breit','Ziehe die Ellenbogen seitlich nach unten. Die Hände bleiben weit auseinander.'],
 latclose:['Latzug · eng','Führe die Ellenbogen eng am Körper nach unten.'],
 rowclose:['Rudern · eng','Ziehe die Hände zum Bauch und führe die Ellenbogen dicht am Rumpf vorbei.'],
 rowwide:['Rudern · breit','Ziehe mit ausgestellten Ellenbogen zur Brust. Die Schulterblätter nähern sich einander.'],
 rowone:['Einarmiges Rudern','Ziehe den Ellenbogen zur Hüfte. Die andere Seite bleibt ruhig.'],
 pullover:['Überzüge in Rückenlage','Führe die Hände im Bogen bis über die Brust. Das Gewicht zieht senkrecht nach unten.'],
 cablepull:['Überzüge am Kabelzug · stehend','Ziehe die Hände mit leicht gebeugten Ellenbogen zu den Oberschenkeln. Der Zug kommt von vorn oben.'],
 facepull:['Face Pulls','Ziehe die Hände neben das Gesicht und drehe die Oberarme nach außen.'],
 reversefly:['Reverse Butterfly','Öffne die Arme auf Schulterhöhe und führe die Schulterblätter zusammen.'],
 row:['Vorgebeugtes Rudern','Die Oberarme ziehen nach hinten, die Ellenbogen beugen sich.'],
 lateral:['Seitheben · Kurzhanteln','Die Hanteln ziehen senkrecht nach unten. Der Hebelarm wächst bis zur Schulterhöhe.'],
 lateralCable:['Seitheben · Kabelzug','Tiefe Rolle auf der Gegenseite. Der schräge Zug belastet die Schulter schon unten.'],
 legExtension:['Beinstrecken · sitzend','Strecke die Knie, während die Oberschenkel ruhig bleiben.'],
 legCurl:['Beinbeugen · sitzend','Ziehe die Fersen im Bogen unter die Knie.'],
 frontCable:['Frontheben · Kabelzug','Der Zug kommt von hinten unten. Hebe die Arme nach vorne.'],
 front:['Frontheben · Kurzhanteln','Die Arme heben sich nach vorne.'],
 press:['Schulterdrücken','Von hinten sichtbar: Die unteren Schulterblattwinkel drehen beim Hochdrücken nach außen.'],
 reverse:['Reverse Fly','In der Vorneigung öffnen sich die Arme seitlich. Die Ellenbogen bleiben leicht gebeugt.'],
 chest:['Bankdrücken in Rückenlage','Die Hände starten auf Brustwarzenhöhe und bewegen sich beim Drücken leicht kopfwärts bis über die Augen.'],
 incline:['Schrägbankdrücken','30° Neigung · Die Hände starten über der oberen Brust und drücken nach oben.'],
 decline:['Negativbankdrücken','15° Gefälle · Die Hände starten über der unteren Brust und drücken nach oben.'],
 butterfly:['Butterfly · Kabelzug','Führe die Arme auf Brusthöhe zusammen. Die Ellenbogen bleiben leicht gebeugt.'],
 highlow:['Kabelzug von oben nach unten','Führe die Hände von außen nach unten vor den Oberbauch.'],
 lowhigh:['Kabelzug von unten nach oben','Führe die Hände von unten im Bogen vor die obere Brust.'],
 fly:['Fliegende in Rückenlage','Die Arme schließen sich im Bogen über der Brust. Der Ellenbogenwinkel bleibt nahezu gleich.'],
 calf:['Wadenheben','Die Fersen heben sich, der Vorfuß bleibt am Boden.'],
 manual:['Gelenke frei bewegen','Winkel lassen sich kombinieren. Die Füße können sich frei bewegen.']
};
const joints={
 raise:['Arm seitlich',0,80],reach:['Arm vor / zurück',-30,90],curl:['Ellenbogen',0,110],
 wrist:['Handgelenk',-35,40],hip:['Hüfte',-15,85],knee:['Knie',0,105],ankle:['Sprunggelenk',-25,20],
 lean:['Rumpf',-10,45],turn:['Kopf drehen',-50,50]
};
const rad=Math.PI/180;
const binds=[];
let animationFrame;
let poses={},manualAngles={l:{},r:{}},playing=false,cycle=0,lastTime=0;
function pivot(axis,degrees,x,y,z){
 const m=new THREE.Matrix4()['makeRotation'+axis](degrees*rad);
 const center=new THREE.Vector3(x,y,z);
 return m.setPosition(center.clone().sub(center.applyMatrix4(m)));
}
function bend(degrees,y,z){
 return pivot('X',degrees,0,y,z);
}
const squatSettings={width:16,toes:0,lean:36,shin:28,depth:88};
const pressSettings={grip:66,elbows:0,range:100};
const squatControls=[
 ['width','Standbreite',16,44,' cm'],
 ['toes','Fußspitzen außen',0,30,'°'],
 ['lean','Rumpfneigung',20,50,'°'],
 ['shin','Schienbein vor',15,35,'°'],
 ['depth','Kniebeugung',55,105,'°']
];
const pressControls=[
 ['grip','Griffbreite',42,84,' cm'],
 ['elbows','Ellenbogen',-40,20,'°'],
 ['range','Bewegungsumfang',55,100,' %']
];
const seatedControls=[['hip','Hüftbeugung',45,90,'°'],['turn','Beindrehung',-15,15,'°']];
const legControls={
 squat:squatControls,
 calf:[['knee','Kniebeugung',0,60,'°'],['width','Standbreite',16,40,' cm'],['toes','Fußwinkel',-25,25,'°']],
 legExtension:seatedControls,legCurl:seatedControls,
 hinge:[['depth','Kniebeugung unten',10,40,'°']]
};
const legDefaults={
 squat:{...squatSettings},calf:{knee:0,width:16,toes:0},
 legExtension:{hip:90,turn:0},legCurl:{hip:90,turn:0},hinge:{depth:26}
};
const legSettings={squat:squatSettings,calf:{...legDefaults.calf},legExtension:{...legDefaults.legExtension},
 legCurl:{...legDefaults.legCurl},hinge:{...legDefaults.hinge}};
const initialSettings={...pressSettings};
const pullDefaults={
 row:{width:50,lean:56},rowone:{width:25,lean:60},
 rowclose:{width:40,lean:0},rowwide:{width:72,lean:0},
 latclose:{width:36,lean:0},latwide:{width:76,lean:0}
};
const pullSettings=Object.fromEntries(Object.entries(pullDefaults).map(
 ([mode,defaults])=>[mode,{...defaults,elbows:0}]
));
function pullControls(mode){
 const bent=mode==='row'||mode==='rowone';
 const wide=mode.endsWith('wide');
 const width=mode==='rowone'?['width','Handabstand zur Mitte',21,33,' cm']:
  ['width','Griffbreite',wide?56:32,wide?84:60,' cm'];
 return [
  width,
  ['elbows','Ellenbogen',wide?-25:-5,wide?10:25,'°'],
  bent?['lean','Vorlage',40,70,'°']:['lean','Rücklage',0,20,'°']
 ];
}
function setupAdjustments(mode){
 const panel=ui('adjust');
 const bench=Object.hasOwn(benchPaths,mode);
 const pull=pullSettings[mode];
 const leg=legSettings[mode];
 panel.hidden=!pull&&!bench&&!leg;
 if(panel.hidden)return;
 panel.querySelector('summary').textContent=leg?'Beinstellung anpassen':'Übung anpassen';
 const settings=leg??pull??pressSettings;
 const rows=ui('adjustRows');
 rows.replaceChildren();
 ui('benchLabel').hidden=!bench;
 if(bench)ui('benchAngle').value=mode;
 ui('benchAngle').onchange=()=>{
  ui('exercise').value=ui('benchAngle').value;
  changeMode({keepPhase:true});
 };
 ui('adjustHint').textContent=pull?
  'Minus führt die Ellenbogen enger, Plus weiter nach außen. Die Winkel ändern die Führung gegenüber der Standardbewegung.':
  bench?
  'Minus führt die Ellenbogen näher zum Körper, Plus weiter nach außen. Der Bewegungsumfang begrenzt das Absenken. Die Regler gelten für alle drei Bankneigungen.':
  'Die Breite entspricht dem Abstand der Sprunggelenke. Der Fokus folgt der Neigung von Rumpf und Schienbein am tiefsten Punkt. Die Hebelarme zeigen die Seitenansicht.';
 function update(){
  leverCurves.clear();
  renderRoles(mode);
  muscleDetails();
  applyMotion();
 }
 if(mode==='calf')ui('adjustHint').textContent='Fußspitzen nach innen (−) betonen im Modell den äußeren Kopf, nach außen (+) den inneren. Die Standbreite verändert nur die Haltung.';
 if(mode==='hinge')ui('adjustHint').textContent='Vergleiche die Beinbeuger bei gleicher Rumpfneigung am tiefsten Punkt.';
 if(legControls[mode]===seatedControls)ui('adjustHint').textContent='Bei 90° sitzt du aufrecht. Kleinere Winkel neigen den Rumpf zurück. Minus dreht die Beine nach innen, Plus nach außen. Die Balken berücksichtigen Hüft- und Kniebeugung.';
 const widths=ui('squatWidths');
 widths.hidden=mode!=='squat';
 if(mode==='squat')ui('adjustHint').textContent='Die Standbreite verändert die Beinspreizung. Beim Aufrichten unterstützt vor allem der große Adduktor die Hüftstreckung. Der Fußwinkel verändert die Fußstellung.';
 const controls=legControls[mode]??(pull?pullControls(mode):pressControls);
 for(const [key,title,min,max,unit] of controls){
  const label=document.createElement('label');
  const input=document.createElement('input');
  const output=document.createElement('output');
  Object.assign(input,{type:'range',min,max,value:settings[key]});
  input.setAttribute('aria-label',title);
  const presets=mode==='squat'&&key==='width'?widths.querySelectorAll('button'):[];
  for(const button of presets){
   button.onclick=()=>{
    input.value=button.dataset.width;
    input.dispatchEvent(new Event('input'));
   };
  }
  function display(){
   for(const button of presets)button.setAttribute('aria-pressed',String(button.dataset.width===input.value));
   output.value=settings[key]+unit;
   input.setAttribute('aria-valuetext',output.value);
  }
  input.oninput=()=>{
   if(leg&&!(mode==='squat'&&key==='width'))ui('headPanel').open=true;
   settings[key]=Number(input.value);
   display();
   update();
  };
  display();
  label.append(title,input,output);
  rows.append(label);
 }
 ui('closePress').hidden=!bench;
 ui('closePress').onclick=()=>{
  Object.assign(pressSettings,{grip:46,elbows:-40});
  setupAdjustments(mode);
  update();
 };
 ui('adjustReset').onclick=()=>{
  if(pull)Object.assign(pull,pullDefaults[mode],{elbows:0});
  else Object.assign(settings,legDefaults[mode]??initialSettings);
  setupAdjustments(mode);
  update();
 };
}
function exercisePose(mode,t,leg=legSettings[mode]){
 switch(mode){
  case 'squat':{
   const {shin,depth,lean}=leg;
   return {shin:shin*t,thigh:(shin-depth)*t,lean:lean*t,reach:112*t,curl:8*t};
  }
  case 'hinge':return {shin:4*t,thigh:(4-leg.depth)*t,lean:56*t,reach:35*t};
  case 'latwide':return {overhead:156-105*t,curl:6+92*t,retract:t};
  case 'latclose':return {reach:155-133*t,curl:5+107*t,retract:t};
  case 'rowclose':return {reach:78-104*t,curl:4+106*t,retract:t};
  case 'rowwide':return {spread:78,sweep:82-85*t,curl:5+87*t,retract:t};
  case 'rowone':return {shin:6,thigh:-20,lean:60,reach:60-86*t,curl:90*t,retract:t};
  case 'pullover':return {reach:152-75*t,curl:12};
  case 'cablepull':return {lean:15,shin:4,thigh:-5,reach:145-139*t,curl:10};
  case 'facepull':return {spread:90,sweep:83-67*t,curl:6+108*t,twist:48*t,retract:t};
  case 'reversefly':return {spread:90,sweep:81-79*t,curl:10,retract:t};
  case 'row':return {shin:6,thigh:-20,lean:56,reach:56-76*t,curl:78*t};
  case 'curlCable':
  case 'curl':return {curl:105*t};
  case 'lateralCable':
  case 'lateral':return {raise:78*t};
  case 'frontCable':
  case 'front':return {reach:85*t};
  case 'press':return {overhead:72+85*t,curl:100-94*t};
  case 'reverse':return {shin:6,thigh:-20,lean:62,spread:72,sweep:60-57*t,curl:8};
  case 'butterfly':return {spread:90,sweep:5+75*t,curl:20};
  case 'highlow':return {spread:105,sweep:6+78*t,curl:15};
  case 'lowhigh':return {spread:48,sweep:12+72*t,curl:15};
  case 'incline':
  case 'decline':
  case 'chest':return {spread:64,sweep:-12+90*t,curl:benchBottomCurl(mode)*(1-t)};
  case 'fly':return {spread:82,sweep:4+82*t,curl:9};
  case 'calf':return {heel:21*t,thigh:-leg.knee,lean:leg.knee*.55};
  default:return {};
 }
}
const benchPaths={
 chest:{tilt:0,start:1.27,surface:.142,end:1.594},
 incline:{tilt:30,start:1.335,surface:.117,end:1.655},
 decline:{tilt:-15,start:1.235,surface:.131,end:1.245}
};
function lyingDown(mode){
 return Object.hasOwn(benchPaths,mode)||mode==='fly'||mode==='pullover';
}
// Joint centres fitted to the Z bone surfaces, in metres.
const elbowAxis=[1.100,-.030];
function shoulderCenter(sign){
 return new THREE.Vector3(sign*.170,1.384,-.024);
}
// Patella centre in the femoral frame, sampled every 15 degrees of flexion.
// Fit to the atlas surfaces in mm with room for both cartilage layers.
const patellarTrack=new THREE.CatmullRomCurve3([
 [457.6,15.3],[450.1,14.5],[443.2,11.4],[437.1,7.3],[432.7,1.6],
 [429.4,-4.3],[426,-9.5],[423.8,-15.1],[422.3,-20.8],[421.7,-26.6]
].map(([y,z])=>new THREE.Vector3(.078,y/1000,z/1000)),false,'catmullrom');
function patellaPose(thigh,sign,degrees){
 const flex=THREE.MathUtils.clamp(degrees,0,135);
 const center=patellarTrack.getPoint(flex/135);
 center.x*=sign;
 const rotation=new THREE.Matrix4().makeRotationX(.72*flex*rad);
 const rest=new THREE.Vector3(sign*.084,.445,.007);
 rotation.setPosition(center.sub(rest.applyMatrix4(rotation)));
 return thigh.clone().multiply(rotation);
}
function kneeAxis(flexion){
 // Shift posteriorly in deep flexion to clear the tibial plateau.
 const deep=smooth(flexion,75*rad,105*rad);
 return [.440+.002*deep,-.040-.003*deep];
}
function ankleAxis(footAngle){
 return footAngle>0?[.076,-.048]:[.078,-.034];
}
function upperArm(torso,sign,a){
 const arm=torso.clone();
 const center=shoulderCenter(sign);
 const rotate=(axis,angle)=>arm.multiply(pivot(axis,angle,center.x,center.y,center.z));
 if(a.overhead){
  // Move slightly forward of the frontal plane, with the elbows under the hands.
  rotate('Y',-sign*20);
  rotate('Z',sign*a.overhead);
  rotate('Y',sign*90);
  rotate('Z',-sign*9);
 }else if(a.spread){
  // Rotate the elbow hinge into the plane of the press or fly.
  rotate('Z',sign*a.spread);
  rotate('X',-a.sweep);
  if(a.twist)rotate('Y',sign*a.twist);
  rotate('Z',-sign*9);
 }else{
  rotate('Z',sign*(a.raise||0));
  rotate('X',-(a.reach||0));
 }
 return arm;
}
// Model landmarks in metres. The AC joint follows the clavicle and the
// humeral head follows the glenoid. Arm angles already include scapular motion.
function shoulderGirdle(torso,arm,sign,a){
 const elevation=a.overhead??Math.hypot(a.raise||0,Math.max(0,a.reach||0));
 const lift=THREE.MathUtils.clamp((elevation-10)/147,0,1);
 const clavicle=torso.clone();
 const scapula=torso.clone();
 const retract=a.retract||0;
 if(!lift&&!retract)return {clavicle,scapula};
 const sc=new THREE.Vector3(sign*.016,1.399,.036);
 const ac=new THREE.Vector3(sign*.15,1.414,-.042);
 const socket=shoulderCenter(sign);
 clavicle.multiply(pivot('Y',sign*(14*lift+7*retract),sc.x,sc.y,sc.z))
  .multiply(pivot('Z',sign*12*lift,sc.x,sc.y,sc.z));
 // Couple upward rotation to external rotation around the AC joint.
 // The medial edge must clear the curved posterior ribs throughout elevation.
 const axis=new THREE.Vector3(-.55,0,sign*.835).normalize();
 scapula.multiply(new THREE.Matrix4().makeRotationY(-sign*(12*lift+5*retract)*rad))
  .multiply(new THREE.Matrix4().makeRotationAxis(axis,44*lift*rad))
  .multiply(new THREE.Matrix4().makeRotationX(-5*lift*rad));
 const translation=ac.clone().applyMatrix4(clavicle).sub(ac.clone().applyMatrix3(new THREE.Matrix3().setFromMatrix4(scapula)));
 scapula.setPosition(translation);
 const displacement=socket.clone().applyMatrix4(scapula).sub(socket.clone().applyMatrix4(arm));
 arm.setPosition(new THREE.Vector3().setFromMatrixPosition(arm).add(displacement));
 return {clavicle,scapula};
}
function neutralTurn(sign){
  const ulnarHead=new THREE.Vector3(sign*.246,.864,.014);
  const axis=new THREE.Vector3(sign*.238,1.086,-.030).sub(ulnarHead).normalize();
  const turn=new THREE.Matrix4().makeRotationAxis(axis,-sign*80*rad);
  turn.setPosition(ulnarHead.clone().sub(ulnarHead.applyMatrix4(turn)));
  return turn;
}
const bottomAngles=new Map();
function benchBottomCurl(mode){
 const key=mode+pressSettings.grip;
 if(bottomAngles.has(key))return bottomAngles.get(key);
 // Solve in torso coordinates. Shoulder rotation preserves the shoulder-to-grip distance.
 const path=benchPaths[mode];
 const shoulder=shoulderCenter(1);
 const contact=new THREE.Vector3(pressSettings.grip/200,path.start,path.surface+.014);
 const distanceSq=shoulder.distanceToSquared(contact);
 const palm=new THREE.Vector3(.270,.806,.025).applyMatrix4(neutralTurn(1));
 let low=0,high=150;
 for(let i=0;i<16;i++){
  const angle=(low+high)/2;
  const point=palm.clone().applyMatrix4(bend(-angle,...elbowAxis));
  if(point.distanceToSquared(shoulder)>distanceSq)low=angle;
  else high=angle;
 }
 const result=(low+high)/2;
 bottomAngles.set(key,result);
 return result;
}
// Keep the grip on a fixed lateral track and pivot the whole chain at the moved socket.
function guidePull(mode,sign,t,arm,forearm,radius,hand){
 const settings=pullSettings[mode];
 const shoulder=shoulderCenter(sign).applyMatrix4(arm);
 const reach=new THREE.Vector3(sign*.270,.806,.025).applyMatrix4(hand).sub(shoulder);
 const lateral=sign*settings.width/(mode==='rowone'?100:200)-shoulder.x;
 const length=Math.sqrt(Math.max(0,reach.lengthSq()-lateral*lateral));
 let pitch=Math.atan2(reach.z,reach.y);
 if(mode==='latwide'){
  // Keep the bar in front of the face as the elbows descend.
  pitch=(12+48*t-settings.lean)*rad;
 }
 const target=new THREE.Vector3(lateral,length*Math.cos(pitch),length*Math.sin(pitch)).normalize();
 const swivel=sign*settings.elbows*rad*t;
 alignGrip(shoulder,reach,target,swivel,[arm,forearm,radius,hand]);
}
function alignGrip(shoulder,reach,target,angle,segments){
 const rotation=new THREE.Quaternion().setFromUnitVectors(reach.normalize(),target.normalize());
 const swivel=new THREE.Quaternion().setFromAxisAngle(target,angle);
 const correction=new THREE.Matrix4().makeRotationFromQuaternion(swivel.multiply(rotation));
 correction.setPosition(shoulder.clone().sub(shoulder.applyMatrix4(correction)));
 for(const segment of segments)segment.premultiply(correction);
}
// Match the centre of the third metacarpal to the chest and eye landmarks
// before rotating into the supine view. Rotate the whole chain at the shoulder.
function guideBenchPress(sign,t,arm,forearm,radius,hand,path){
 const shoulder=shoulderCenter(sign);
 const palm=new THREE.Vector3(sign*.270,.806,.025).applyMatrix4(hand);
 const reach=palm.sub(shoulder);
 const progress=1-(1-t)**2;
 const lateral=sign*pressSettings.grip/200-shoulder.x;
 const longitudinal=THREE.MathUtils.lerp(path.start,path.end,progress)-shoulder.y;
 const height=Math.sqrt(Math.max(0,reach.lengthSq()-lateral**2-longitudinal**2));
 const target=new THREE.Vector3(lateral,longitudinal,height);
 alignGrip(shoulder,reach,target,sign*pressSettings.elbows*rad,[arm,forearm,radius,hand]);
}
// Each example changes one feature of the reference movement.
const techniqueExamples=[
 {modes:['curl','curlCable'],title:'Die Ellenbogen wandern nach vorn.',
  cue:'Halte die Oberarme am Rumpf, um die Ellenbogenbeugung zu betonen.',
  additional:/^Clavicular part/,
  effect:'Der vordere Deltamuskel kann mithelfen, den Oberarm nach vorn zu heben. Die Ellenbogenbeuger bleiben beteiligt.',
  adjust:(a,t)=>a.reach=30*t},
 {modes:['row','rowone','cablepull'],title:'Der Oberkörper richtet sich beim Ziehen auf.',
  cue:'Halte die Neigung des Oberkörpers konstant. Beobachte die Schulter von der Seite.',
  additional:/^Gluteus maximus/,
  effect:'Beim Aufrichten streckt sich die Hüfte. Der große Gesäßmuskel kann dazu beitragen.',
  adjust:(a,t)=>a.lean-=Math.min(25,a.lean)*t},
 {modes:['hinge'],title:'Die Knie beugen sich stark mit.',
  cue:'Schiebe die Hüfte zurück und halte die Knie leicht gebeugt.',
  additional:/^Vastus|^Rectus femoris/,
  effect:'Die Knie beugen sich stärker. Beim Aufrichten übernimmt der Quadrizeps mehr Streckweg am Knie.',
  adjust:(a,t)=>{a.shin+=16*t;a.thigh-=20*t}},
 {modes:['front','frontCable','lateral','lateralCable'],title:'Die Ellenbogen beugen sich beim Anheben immer stärker.',
  cue:'Halte den Ellenbogenwinkel möglichst konstant. Achte auf den Abstand der Hände zur Schulter.',
  additional:/^Brachialis|biceps brachii/,
  effect:'Bizeps und Oberarmmuskel können die Ellenbogen beugen. Die veränderte Handposition beeinflusst den Hebel an der Schulter.',
  adjust:(a,t)=>a.curl=50*t},
 {modes:['pullover'],title:'Die Ellenbogen knicken hinter dem Kopf ein.',
  cue:'Halte die leichte Ellenbogenbeugung über den gesamten Bogen.',
  additional:/triceps brachii/,
  effect:'Beim Vorführen der Arme strecken sich die Ellenbogen. Der Trizeps kann diese Bewegung unterstützen.',
  adjust:(a,t)=>a.curl+=42*(1-t)},
 {modes:['reverse','reversefly'],title:'Die Arme beugen sich wie beim Rudern.',
  cue:'Öffne die Arme mit gleichbleibend leichter Ellenbogenbeugung.',
  additional:/^Brachialis|biceps brachii/,
  effect:'Zur Schulterbewegung kommt die Ellenbogenbeugung hinzu. Bizeps und Oberarmmuskel können mitwirken.',
  adjust:(a,t)=>a.curl+=55*t},
 {modes:['chest','incline','decline'],title:'Die Abwärtsbewegung endet früh.',
  cue:'Beobachte von der Seite, wie weit die Hände in der unteren Position von der Brust entfernt bleiben.',
  phase:t=>.38+.62*t},
 {modes:['butterfly','fly','highlow','lowhigh'],title:'Die Arme schließen sich nur teilweise.',
  cue:'Vergleiche den Abstand der Hände am Ende der Bewegung.',phase:t=>.66*t},
 {modes:['latwide','latclose','rowclose','rowwide','facepull'],title:'Der Zug endet zu früh.',
  cue:'Vergleiche die Endposition der Ellenbogen und die Bewegung der Schulterblätter.',phase:t=>.62*t},
 {modes:['squat'],title:'Die Kniebeuge endet oberhalb der gezeigten Zieltiefe.',
  cue:'Vergleiche in der Seitenansicht die Höhe der Hüfte am tiefsten Punkt.',phase:t=>.58*t},
 {modes:['press','legExtension'],title:'Die Streckbewegung endet früh.',
  cue:'Vergleiche den verbleibenden Beugewinkel am Ende der Bewegung.',phase:t=>.64*t},
 {modes:['legCurl'],title:'Die Kniebeugung bleibt unvollständig.',
  cue:'Beobachte von der Seite, wie weit die Ferse zum Gesäß kommt.',phase:t=>.6*t},
 {modes:['calf'],title:'Die Fersen bleiben beim Absenken angehoben.',
  cue:'Vergleiche den Abstand der Fersen zum Boden am unteren Umkehrpunkt.',phase:t=>.5+.5*t}
];
let deviation=null;
function setupTechnique(mode){
 const panel=ui('technique');
 const example=techniqueExamples.find(entry=>entry.modes.includes(mode));
 function select(active){
  deviation=active?example:null;
  ui('effect').hidden=ui('difference').hidden=!active;
  if(active){
   ui('effect').classList.toggle('additional',!!example.additional);
   ui('effect').textContent=example.additional?'Altrosa · '+example.effect:
    'Die Zielmuskeln arbeiten über einen kürzeren Bewegungsweg. Teilwiederholungen können beabsichtigt sein.';
  }
  ui('motion').classList.toggle('fault',active);
  ui('standard').setAttribute('aria-pressed',String(!active));
  ui('example').setAttribute('aria-pressed',String(active));
 }
 select(false);
 panel.hidden=!example;
 if(!example)return;
 ui('deviation').textContent=example.title;
 ui('coaching').textContent=example.cue;
 function show(active){
  setHolding(false);
  select(active);
  renderRoles(mode);
  refresh();
  applyMotion();
 }
 ui('standard').onclick=()=>show(false);
 ui('example').onclick=()=>show(true);
 panel.ontoggle=()=>{if(!panel.open&&deviation)show(false)};
}
function matrices(side,mode,t,workingSide='l',example=null,leg=legSettings[mode]){
 if(mode==='rowone'&&side!==workingSide)t=0;
 const sign=side==='l'?1:-1;
 const bench=benchPaths[mode];
 if(bench)t=1-(1-t)*pressSettings.range/100;
 const free=mode==='manual';
 const a=free?manualAngles[side]:exercisePose(mode,t,leg);
 const pull=pullSettings[mode];
 if(pull){
  const bent=mode==='row'||mode==='rowone';
  a.lean=bent?pull.lean:-pull.lean;
  if(bent)a.reach+=(pull.lean-pullDefaults[mode].lean)*(1-t);
 }
 example?.adjust?.(a,t);
 const flexion=free?(a.knee||0):(a.shin||0)-(a.thigh||0);
 const footAngle=free?-(a.ankle||0):(a.heel||0)-(a.shin||0);
 const kneeCenter=kneeAxis(flexion*rad);
 const ankleCenter=ankleAxis(footAngle*rad);
 let foot,shin,thigh,torso;
 let kneeFlexion=flexion;
 if(mode==='legExtension'||mode==='legCurl'){
  const progress=mode==='legCurl'?t:1-t;
  const angle=(5+85*progress)*rad;
  torso=bend(leg.hip-90,...hipAxis);
  thigh=bend(-90,...hipAxis);
  if(leg.turn){
   // Move the knee outward enough to clear the opposite foot during external rotation.
   const hip=hipCenter(sign).toArray();
   const spread=Math.max(0,leg.turn)*1.12;
   thigh.premultiply(pivot('Z',-sign*leg.turn,...hip));
   thigh.premultiply(pivot('Y',sign*spread,...hip));
  }
  shin=thigh.clone().multiply(bend(angle/rad,...kneeAxis(angle)));
  kneeFlexion=angle/rad;
  foot=shin.clone();
 }else if(free){
  torso=bend(a.lean||0,...hipAxis);
  thigh=bend(-(a.hip||0),...hipAxis);
  shin=thigh.clone().multiply(bend(flexion,...kneeCenter));
  foot=shin.clone().multiply(bend(footAngle,...ankleCenter));
 }else{
  // Closed chain: both feet stay on the ground, except for the heel lift.
  foot=bend(a.heel||0,.012,.104);
  shin=foot.clone().multiply(bend(-footAngle,...ankleCenter));
  thigh=shin.clone().multiply(bend(-flexion,...kneeCenter));
  torso=thigh.clone().multiply(bend((a.lean||0)-(a.thigh||0),...hipAxis));
 }
 if(mode==='squat'||mode==='calf'){
  const ankle=new THREE.Vector3(sign*.08,...ankleCenter);
  const hip=hipCenter(sign).applyMatrix4(thigh);
  const offset=sign*(leg.width-16)/200;
  // Rotate the whole foot trajectory so that the forefoot stays planted.
  const turn=pivot('Y',sign*leg.toes,sign*.08,.078,-.034);
  turn.elements[12]+=offset;
  foot.premultiply(turn);
  const shift=ankle.clone().applyMatrix4(foot).sub(ankle);
  const vertical=hip.y-ankle.y;
  const lateral=hip.x-ankle.x;
  const angle=Math.atan2(lateral,vertical)-Math.asin((lateral-shift.x)/Math.hypot(vertical,lateral));
  const spread=pivot('Z',angle/rad,...ankle.toArray());
  spread.elements[12]+=shift.x;
  spread.elements[14]+=shift.z;
  for(const segment of [shin,thigh])segment.premultiply(spread);
  torso.elements[13]+=vertical*(Math.cos(angle)-1)+lateral*Math.sin(angle);
  torso.elements[14]+=shift.z;
 }
 const head=torso.clone().multiply(pivot('Y',a.turn||0,0,1.48,-.04));
 const arm=upperArm(torso,sign,a);
 const {clavicle,scapula}=shoulderGirdle(torso,arm,sign,a);
 const forearm=arm.clone().multiply(bend(-(a.curl||0),...elbowAxis));
 // The radius and carpus turn together about the radial and ulnar heads.
 const radius=forearm.clone();
 if(!free&&mode!=='atlas'){
  radius.multiply(neutralTurn(sign));
 }
 const hand=radius.clone().multiply(pivot('Z',sign*(a.wrist||0),sign*.26,.858,.017));
 if(pull&&(mode!=='rowone'||side===workingSide)){
  guidePull(mode,sign,t,arm,forearm,radius,hand);
 }
 if(bench)guideBenchPress(sign,t,arm,forearm,radius,hand,bench);
 if(mode==='highlow'){
  const center=shoulderCenter(sign);
  const downward=bend(18,center.y,center.z);
  for(const segment of [arm,forearm,radius,hand])segment.premultiply(downward);
 }
 const kneecap=patellaPose(thigh,sign,kneeFlexion);
 const segments={torso,head,clavicle,scapula,arm,forearm,radius,hand,thigh,shin,kneecap,foot};
 if(lyingDown(mode)){
  const supine=bend(-90+(bench?.tilt??0),.86,0);
  for(const segment of Object.values(segments))segment.premultiply(supine);
 }
 // Keep sagittal angles independent of foot yaw and lateral stance width.
 if(mode==='calf'||mode==='squat')segments.plantarFlexion=footAngle*rad;
 if(mode==='squat'||mode==='hinge')segments.hipFlexion=((a.lean||0)-(a.thigh||0))*rad;
 if(legControls[mode]===seatedControls)segments.hipFlexion=leg.hip*rad;
 return segments;
}
function posedPoint(key,point){
 const part={Kopf:'head',Schulter:'scapula',Schultergelenk:'scapula',Rotatorenmanschette:'scapula',Ellenbogen:'arm',Ellenbogengelenk:'arm',Hand:'hand',Oberschenkel:'thigh',Unterschenkel:'shin',Knie:'kneecap',Fuß:'foot',Sprunggelenk:'shin'}[key]||'torso';
 return poses.l?point.clone().applyMatrix4(poses.l[part]):point.clone();
}
// Classify whole bones rigidly. Soft tissues share the adjacent segment transforms.
function binding(item){
 if(item.segment)return item.segment;
 const geometry=item.meshes[0].geometry;
 geometry.computeBoundingBox();
 const {min,max}=geometry.boundingBox;
 const name=item.name;
 const outer=Math.max(Math.abs(min.x),Math.abs(max.x));
 const inner=Math.min(Math.abs(min.x),Math.abs(max.x));
 const bone=item.meshes.some(m=>m.name==='Knochen');
 if(/^Scapula\.|acromial bursa|coracobrachial bursa|bursa of trapezius/i.test(name))return 'scapula';
 if(/^Clavicle\./.test(name))return 'clavicle';
 if(/part of trapezius|^Rhomboid|^Serratus anterior|^Levator scapulae|^Pectoralis minor|^Subclavius/.test(name))return 'girdle';
 if(/^Patella\.|prepatellar|patellar retinaculum/i.test(name))return 'kneecap';
 if(/^Femur\./.test(name))return 'thigh';
 if(/^(Tibia|Fibula)\./.test(name))return 'shin';
 if(/^Humerus\./.test(name))return 'arm';
 if(/^Radius\./.test(name))return 'radius';
 if(/^Ulna\./.test(name))return 'forearm';
 if(max.y<.16){
  if(/bursa of (lateral|medial) malleolus/i.test(name))return 'shin';
  // Short ankle muscles and tendon sheaths also span the foot/shin joint.
  if(!bone&&max.y>.06&&/fibularis tertius|tendon sheath|retinaculum|tendon of extensor digitorum longus/i.test(name))return 'calf';
  return 'foot';
 }
 if(max.y<.515&&min.y<.37)return bone?'shin':'calf';
 if((min.y<.79&&outer<.19)||/quadratus femoris|trochanteric|gluteus|piriformis|iliotibial|tensor fasciae|obturator|gemellus/i.test(name)){
  if(/vastus|rectus femoris/i.test(name))return 'quad';
  return 'leg';
 }
 if(min.y>1.46)return 'head';
 if(max.y>1.51&&min.y>1.24&&!bone)return 'neck';
 if(/deltoid|teres (major|minor)|supraspinatus|infraspinatus|subscapularis|pectoralis major|latissimus dorsi/i.test(name))return 'shoulder';
 if(/^Brachial fascia/.test(name))return 'arm';
 if(inner>.17&&max.y<.9&&min.y>.55)return 'hand';
 if((inner>.15&&max.y<1.3&&min.y>.57)||/biceps brachii|triceps brachii|coracobrachialis|brachialis muscle/i.test(name))return 'limb';
 return 'torso';
}
const smooth=THREE.MathUtils.smoothstep;
function weights(kind,x,y,z,name,offset){
 // The deep hip rotators run across the joint, so height alone cannot
 // distinguish their pelvic origin from their femoral insertion.
 if(offset!==undefined){
  if(kind==='leg')return ['torso','thigh',smooth(offset,-52,3)];
  if(kind==='shoulder')return ['scapula','arm',smooth(offset,-42,5)];
 }
 if(kind==='girdle'){
  const lateral=Math.abs(x);
  if(name.startsWith('Serratus'))return ['torso','scapula',1-smooth(z,-.093,-.035)];
  if(name.startsWith('Levator'))return ['scapula','head',smooth(y,1.414,1.51)];
  if(name.startsWith('Pectoralis'))return ['torso','scapula',smooth(y,1.285,1.372)];
  if(name.startsWith('Subclavius'))return ['torso','clavicle',smooth(lateral,.035,.092)];
  if(name.startsWith('Descending'))return ['torso','clavicle',smooth(lateral,.025,.11)];
  return ['torso','scapula',smooth(lateral,.012,name.startsWith('Rhomboid')?.062:.092)];
 }
 if(kind==='shoulder'){
  if(name.includes('pectoralis major'))return [name.startsWith('Clavicular')?'clavicle':'torso','arm',smooth(Math.abs(x),.115,.175)];
  if(/deltoid muscle/.test(name))return [name.startsWith('Clavicular')?'clavicle':'scapula','arm',1-smooth(y,1.34,1.41)];
  if(/spinatus|subscapularis|teres (major|minor)/i.test(name))return ['scapula','arm',smooth(Math.abs(x),.137,.18)];
 }
 if(kind==='limb'&&y>1.31&&/biceps brachii|Long head of triceps|Coracobrachialis/.test(name)){
  return ['arm','scapula',smooth(y,1.32,1.385)];
 }
 switch(kind){
  case 'neck':return ['torso','head',smooth(y,1.435,1.52)];
  case 'shoulder':return ['torso','arm',smooth(Math.abs(x),.135,.19)*(1-smooth(y,1.35,1.42))];
  case 'limb':
   if(name.startsWith('Coracobrachialis'))return ['arm','scapula',smooth(y,1.30,1.37)];
   if(y>1.2&&name.startsWith('Lateral head of triceps'))return ['arm','scapula',smooth(y,1.34,1.41)];
   if(y<1.035)return ['hand','forearm',smooth(y,.835,1.035)];
   if(y>1.31)return ['arm','torso',smooth(y,1.32,1.405)];
   return ['forearm','arm',smooth(y,1.055,1.165)];
  case 'calf':
   if(y<.2)return ['foot','shin',smooth(y,.06,.14)];
   return ['shin','thigh',smooth(y,.405,.48)];
  case 'quad':
   if(y<.65)return ['kneecap','thigh',smooth(y,.455,.495)];
   return ['thigh','torso',smooth(y,.78,.9)];
  case 'leg':
   // Adductors span pelvis to femur. Their distal fibres never cross the knee.
   if(/^Adductor (magnus|brevis|longus)/.test(name)){
    const pelvic=smooth(y,.67,.81)*(1-smooth(Math.abs(x),.034,.083));
    return ['thigh','torso',pelvic];
   }
   if(y>.65&&name.startsWith('Gracilis'))return ['thigh','torso',smooth(y,.67,.80)];
   if(y<.65)return ['shin','thigh',smooth(y,.405,.49)];
   return ['thigh','torso',smooth(y,.735,.91)];
 }
}
// Profiles are in model metres. The envelope fades before each attachment.
// Vertices shared by tendon and muscle are displaced only once.
const profiles=[
 [/head of biceps brachii/i,'biceps',1.10,1.32,.200,-.18,-.026],
 [/^Brachialis muscle/i,'brachialis',1.09,1.28,.210,-.06,-.029],
 [/head of triceps brachii/i,'triceps',1.15,1.32],
 [/^Calcaneal tendon/i,'achilles',0,0],
 [/^(Soleus muscle|.*head of gastrocnemius)/i,'calf',.17,.405,.085,.025,-.048],
 [/^(Rectus femoris|Vastus)/i,'quad',.49,.81],
 [/^Gluteus maximus/i,'glute',.76,.96],
 [/pectoralis major muscle/i,'chest',.022,.154],
 [/^(Semitendinosus muscle|Semimembranosus muscle|(?:Long|Short) head of biceps femoris)/i,'hamstring',.45,.79],
 [/part of deltoid muscle/i,'deltoid',1.27,1.407],
 [/^Latissimus dorsi muscle\.[lr]$/i,'lat',1.02,1.31]
];
function profileFor(item,position){
 const profile=profiles.find(([pattern])=>pattern.test(item.name));
 if(!profile)return null;
 // Shared centres for adjacent heads in the rest mesh, mirrored for the right side.
 const [,type,low,high,centerX,slope,centerZ]=profile;
 const envelope=new Float32Array(position.count);
 for(let i=0;i<position.count;i++){
  const along=type==='chest' ? Math.abs(position.getX(i)) : position.getY(i);
  if(along>low&&along<high)envelope[i]=Math.sin(Math.PI*(along-low)/(high-low))**2;
 }
 return {type,envelope,centerX,slope,centerZ};
}
function relativeX(parent,child){
 const rotation=parent.clone().invert().multiply(child).elements;
 return Math.atan2(rotation[6],rotation[5]);
}
function jointMotion(pose){
 const elbow=-relativeX(pose.arm,pose.forearm);
 const knee=relativeX(pose.thigh,pose.shin);
 const hip=pose.hipFlexion??relativeX(pose.thigh,pose.torso);
 const ankle=pose.plantarFlexion??relativeX(pose.shin,pose.foot);
 const shoulder=pose.torso.clone().invert().multiply(pose.arm).elements;
 return {elbow,knee,hip,ankle,raise:Math.acos(THREE.MathUtils.clamp(shoulder[5],-1,1)),reach:-Math.atan2(shoulder[6],shoulder[5])};
}
// Slide the distal portion along the pull of its moving insertion.
// A fixed reference point avoids folding the tendon back on itself in flexion.
function slide(y,z,anchorY,anchorZ,angle,fadeEnd){
 const follow=1-smooth(y,anchorY,anchorY+.022);
 const depth=anchorZ+(z-anchorZ)*follow;
 const height=Math.min(y,anchorY);
 const weight=1-smooth(y,anchorY,fadeEnd);
 const c=Math.cos(angle)-1,s=Math.sin(angle);
 return [y+weight*(height*c-depth*s),z+weight*(height*s+depth*c)];
}
// slide() shortens the muscle along its axis. Scale both transverse axes
// by the inverse square root of the local stretch, fading near the tendons.
function radialGain(t,travel,span){
 const fraction=THREE.MathUtils.clamp(t/span,0,1);
 const strain=6*fraction*(1-fraction)*travel/span;
 return 1/Math.sqrt(1-THREE.MathUtils.clamp(strain,0,.4))-1;
}
// Approximate fibre excursion from joint angles or moving attachment points.
// Positive strain means shortening. Limits keep broad, curved muscles stable.
function fibreStrain(bind,pose,motion,sign){
 const {type}=bind.profile;
 const {knee,hip}=motion;
 const name=bind.item.name;
 switch(type){
  case 'quad':return -.105*knee+(name.startsWith('Rectus') ? .045*hip : 0);
  case 'hamstring':return .085*knee-(name.startsWith('Short') ? 0 : .095*hip);
  case 'glute':return -.12*hip;
  case 'chest':
  case 'lat':
  case 'deltoid':{
   const origin=new THREE.Vector3();
   const insertion=new THREE.Vector3(sign*.184,1.321,-.012);
   if(type==='lat'){
    origin.set(sign*.046,1.025,-.087);
   }else if(type==='chest'){
    origin.set(sign*.025,1.310,.079);
   }else{
    origin.copy(deltoidOrigin(name,sign));
    insertion.set(sign*.212,1.268,-.029);
   }
   const length=origin.distanceTo(insertion);
   origin.applyMatrix4(pose[bind.groups[0].from]);
   insertion.applyMatrix4(pose.arm);
   return .55*(1-origin.distanceTo(insertion)/length);
  }
  default:return 0;
 }
}
function deform(bind,pose,motion,out){
 const {rest,profile:{type,envelope,centerX,slope,centerZ}}=bind;
 const {elbow,knee,hip,ankle,raise}=motion;
 const [elbowY,elbowZ]=elbowAxis;
 const [kneeY,kneeZ]=kneeAxis(knee);
 const [ankleY,ankleZ]=ankleAxis(ankle);
 // Route the proximal rectus over the femur as the hip flexes.
 const rectusLift=bind.item.name.startsWith('Rectus femoris')
  ? .032*Math.sin(Math.max(0,hip)*.75) : 0;
 const armBelly=type==='biceps'||type==='brachialis';
 const armAnchor=(type==='biceps'?-.018:-.026)-elbowZ;
 const armTravel=(1.054-elbowY)*(Math.cos(elbow)-1)+armAnchor*Math.sin(elbow);
 const calfTravel=(.048-ankleY)*(Math.cos(ankle)-1)+(.084+ankleZ)*Math.sin(ankle);
 const armFlex=smooth(elbow,0,1.95);
 const legFlex=smooth(knee,0,1.95);
 const calfLift=smooth(ankle,0,.42);
 const sign=bind.side==='l'?1:-1;
 // Carry the heel displacement up the free tendon without bending the
 // whole shaft around the ankle. Keep the insertion rigid on the calcaneus.
 const heelFrame=type==='achilles'?pose.foot.elements:null;
 const strain=THREE.MathUtils.clamp(fibreStrain(bind,pose,motion,sign),-.22,.24);
 const transverseGain=1/Math.sqrt(1-strain)-1;
 for(let i=0;i<rest.length;i+=3){
  const x=rest[i],y=rest[i+1],z=rest[i+2];
  const belly=envelope[i/3];
  let dx=0,dy=0,dz=0;
  let frame=pose.torso;
  if(armBelly){
   if(y>1.32)continue;
   const biceps=type==='biceps';
   const [height,depth]=slide(y-elbowY,z-elbowZ,1.054-elbowY,armAnchor,-elbow,.218);
   const swelling=belly*armFlex;
   // Ease the change in fibre direction just above the radial attachment.
   const curve=biceps ? .003*armFlex*smooth(y,1.055,1.072)*(1-smooth(y,1.072,1.12)) : 0;
   const gain=belly*radialGain(y-1.054,armTravel,.218+elbowY-1.054);
   dx=(x-sign*(centerX+slope*(y-1.22)))*gain;
   dy=height+elbowY-y;
   dz=depth+elbowZ-z+curve+(z-centerZ)*gain+swelling*(biceps ? .010 : .004);
   // Both heads follow the same distal path. The proximal fibres stay on the shoulder.
   const m=pose.arm.elements;
   for(let j=0;j<3;j++)out[i+j]=m[j]*(x+dx)+m[j+4]*(y+dy)+m[j+8]*(z+dz)+m[j+12];
   continue;
  }
  if(type==='achilles'||type==='calf'){
   if(y>.405)continue;
   const [height,depth]=slide(y-ankleY,z-ankleZ,.048-ankleY,-.084-ankleZ,ankle,.32);
   const m=pose.shin.elements;
   const bulge=type==='calf'?belly*calfLift:0;
   if(type==='calf'){
    const gain=belly*radialGain(y-.048,calfTravel,.32+ankleY-.048);
    dx=(x-sign*(centerX+slope*(y-.28)))*gain;
    dz=(z-centerZ)*gain-.005*bulge;
   }
   const free=heelFrame?1-smooth(y,.048,.155):0;
   const shaft=Math.max(0,y-.048);
   for(let j=0;j<3;j++){
    const point=m[j]*(x+dx)+m[j+4]*(height+ankleY)+m[j+8]*(depth+ankleZ+dz)+m[j+12];
    out[i+j]=point;
    if(free){
     const attached=heelFrame[j]*x+heelFrame[j+4]*(y-shaft)+heelFrame[j+8]*z+heelFrame[j+12];
     out[i+j]+=free*(attached+m[j+4]*shaft-point);
    }
   }
   continue;
  }
  if(type==='quad'&&y<.60){
   // Interpolate rotations around the knee instead of cutting across the joint.
   const fraction=y<.44?1-.48*smooth(y,.38,.44):.52*(1-smooth(y,.45,.60));
   const angle=knee*fraction;
   const c=Math.cos(angle),s=Math.sin(angle);
   const height=kneeY+c*(y-kneeY)-s*(z-kneeZ);
   const depth=kneeZ+s*(y-kneeY)+c*(z-kneeZ);
   const m=pose.thigh.elements;
   for(let j=0;j<3;j++)out[i+j]=m[j]*x+m[j+4]*height+m[j+8]*depth+m[j+12];
  }
  if(rectusLift&&y>.71){
   const lift=rectusLift*smooth(y,.71,.83)*(1-smooth(y,.86,.92));
   const axes=pose.thigh.elements;
   for(let j=0;j<3;j++)out[i+j]+=axes[j+8]*lift;
  }
  if(!belly)continue;
  // Blend longitudinal shortening and transverse expansion into the belly.
  const expansion=belly*transverseGain;
  const shortening=belly*strain;
  switch(type){
   case 'chest':
    dx=-sign*(Math.abs(x)-.09)*shortening*.35;
    dz=Math.max(0,z-.045)*expansion;
    break;
   case 'triceps':
    frame=pose.arm;
    dz=.004*armFlex*belly;
    break;
   case 'quad':
    frame=pose.thigh;
    dx=(x-sign*.097)*expansion;
    dy=-.012*legFlex*belly-(y-.65)*shortening;
    dz=Math.max(0,z-.005)*expansion;
    break;
   case 'hamstring':
    frame=pose.thigh;
    dx=(x-sign*.094)*expansion;
    dy=-(y-.62)*shortening;
    dz=Math.min(0,z+.045)*expansion;
    break;
   case 'glute':
    dx=(x-sign*.085)*expansion;
    dz=-.024*belly*(1-Math.cos(hip*.65))+Math.min(0,z+.066)*expansion;
    dy=-.008*belly*Math.sin(hip)-(y-.86)*shortening;
    break;
   case 'deltoid':
    dx=sign*(.012*belly*smooth(raise,0,1.5)+.032*expansion);
    dy=.007*belly*smooth(raise,0,1.5)-(y-1.34)*shortening*.4;
    break;
   case 'lat':
    dx=sign*.035*expansion;
    dy=-(y-1.165)*shortening;
    dz=-.055*expansion;
    break;
  }
  const axes=frame.elements;
  for(let j=0;j<3;j++)out[i+j]+=axes[j]*dx+axes[j+4]*dy+axes[j+8]*dz;
 }
}

function bindItem(item){
 const kind=binding(item);
 // Accessory meshes (.e4r, .er, …) use nonstandard side tags.
 const accessory=/\.e\d*[lr]$/.test(item.name);
 const right=accessory?item.meshes[0].geometry.boundingBox.max.x<0:item.name.endsWith('.r');
 const side=right?'r':'l';
 const position=item.meshes[0].geometry.attributes.position;
 const groups=new Map();
 if(['neck','girdle','shoulder','limb','calf','leg','quad'].includes(kind)){
  const offsets=item.meshes[0].geometry.attributes.insertionOffset;
  for(let i=0;i<position.count;i++){
   const [from,to,weight]=weights(kind,position.getX(i),position.getY(i),position.getZ(i),item.name,offsets?.getX(i));
   if(!groups.has(from))groups.set(from,{from,to,indices:[],factors:[]});
   const group=groups.get(from);
   group.indices.push(i*3);
   group.factors.push(weight);
  }
 }
 const meshes=item.meshes.slice();
 for(const part of item.tendons||[]){
  if(part.motionParent===item)meshes.push(...part.meshes);
 }
 for(const mesh of meshes)mesh.matrixAutoUpdate=false;
 binds.push({item,meshes,side,kind,position,profile:profileFor(item,position),rest:groups.size?position.array.slice():null,groups:[...groups.values()]});
}
// The meshes use indexed triangles. Accumulate normals directly in the existing buffer.
function updateNormals(geometry){
 const points=geometry.attributes.position.array;
 const normals=geometry.attributes.normal.array;
 const index=geometry.index.array;
 normals.fill(0);
 for(let i=0;i<index.length;i+=3){
  const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3;
  const ux=points[b]-points[a],uy=points[b+1]-points[a+1],uz=points[b+2]-points[a+2];
  const vx=points[c]-points[a],vy=points[c+1]-points[a+1],vz=points[c+2]-points[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
  normals[a]+=x; normals[a+1]+=y; normals[a+2]+=z;
  normals[b]+=x; normals[b+1]+=y; normals[b+2]+=z;
  normals[c]+=x; normals[c+1]+=y; normals[c+2]+=z;
 }
 for(let i=0;i<normals.length;i+=3){
  const x=normals[i],y=normals[i+1],z=normals[i+2];
  const scale=1/(Math.sqrt(x*x+y*y+z*z)||1);
  normals[i]*=scale;
  normals[i+1]*=scale;
  normals[i+2]*=scale;
 }
 geometry.attributes.normal.needsUpdate=true;
}
// Preserve each deltoid head's cross-section as its two attachments approach.
// The reference points are centres of the attachment regions in the Z mesh.
function deltoidOrigin(name,sign){
 return name.startsWith('Clavicular')?new THREE.Vector3(sign*.124,1.413,-.014):
  name.startsWith('Acromial')?new THREE.Vector3(sign*.175,1.41,-.04):
  new THREE.Vector3(sign*.133,1.383,-.088);
}
function deformGuidedDeltoid(bind,pose,out){
 const sign=bind.side==='l'?1:-1;
 const origin=deltoidOrigin(bind.item.name,sign);
 const insertion=new THREE.Vector3(sign*.212,1.268,-.029);
 const base=pose[bind.groups[0].from];
 const start=origin.clone().applyMatrix4(base);
 const span=insertion.clone().applyMatrix4(pose.arm).sub(start);
 const axis=insertion.clone().sub(origin);
 const length=axis.length();
 axis.normalize();
 const rotation=new THREE.Quaternion().setFromRotationMatrix(base);
 const swing=new THREE.Quaternion().setFromUnitVectors(axis.clone().applyQuaternion(rotation),span.clone().normalize());
 rotation.premultiply(swing);
 const offset=new THREE.Vector3();
 const shortening=THREE.MathUtils.clamp(1-span.length()/length,0,.42);
 const gain=1/Math.sqrt(1-shortening)-1;
 for(let i=0;i<bind.rest.length;i+=3){
  offset.fromArray(bind.rest,i).sub(origin);
  const distance=offset.dot(axis);
  const t=distance/length;
  offset.addScaledVector(axis,-distance).applyQuaternion(rotation);
  offset.multiplyScalar(1+gain*bind.profile.envelope[i/3]).add(start).addScaledVector(span,t).toArray(out,i);
 }
}
function transform(bind,pose,previous,motion,mode,phase){
 const {item,kind,position,rest,groups}=bind;
 const chest=item.name.includes('pectoralis major');
 const heelCoupled=bind.profile?.type==='calf';
 const sameMode=bind.mode===mode;
 bind.mode=mode;
 if(!bind.contact&&sameMode&&rest&&previous&&(!heelCoupled||pose.foot.equals(previous.foot))&&groups.every(({from,to})=>pose[from].equals(previous[from])&&pose[to].equals(previous[to])))return;
 const rigid=rest?groups[0].from:kind;
 const radiusTurned=item.distalTendon&&!pose.radius.equals(pose.forearm);
 if(!rest||(!chest&&!radiusTurned&&(!heelCoupled||pose.foot.equals(pose.shin))&&groups.every(({from,to})=>pose[rigid].equals(pose[from])&&pose[from].equals(pose[to])))){
  if(bind.deformed){
   position.array.set(rest);
   position.needsUpdate=true;
   bind.deformed=false;
   for(const mesh of bind.meshes){
    mesh.geometry.boundingBox=mesh.geometry.boundingSphere=null;
    updateNormals(mesh.geometry);
   }
  }
  for(const mesh of bind.meshes){
   mesh.matrix.copy(pose[rigid]);
   mesh.matrixWorldNeedsUpdate=true;
  }
  return;
 }
 bind.deformed=true;
 const out=position.array;
 const frontRaise=mode==='front'||mode==='frontCable';
 if(bind.profile?.type==='deltoid'&&(mode==='press'||mode==='latwide'||frontRaise||isLateral(mode))){
  deformGuidedDeltoid(bind,pose,out);
 }else{
  // During overhead rotation the distal fibres turn later around the deltoid.
  // The abdominal and sternocostal fibres share the same path to the arm.
  const lowerChest=chest&&!item.name.startsWith('Clavicular');
  const elevation=chest?new THREE.Vector3(0,-1,0).transformDirection(pose.arm).transformDirection(pose.torso.clone().invert()).y:0;
  const fan=chest&&!frontRaise?smooth(elevation,-.12,.68):0;
  const abdominalGlide=frontRaise&&item.name.startsWith('(Abdominal')?smooth(motion.reach,0,.8):0;
  const forwardLift=lowerChest&&mode==='squat' ? .020*smooth(motion.reach,0,.9) : 0;
  // Taper the anterior offset towards sternum and humeral insertion.
  const chestWrap=item.name.startsWith('Clavicular') ? .029+.013*smooth(motion.raise,1.2,2.7) : .024;
  const lowerTrap=item.name.startsWith('Ascending part of trapezius');
  const lat=bind.profile?.type==='lat';
  const relativeBlade=lat||lowerTrap||chest?pose.torso.clone().invert().multiply(pose.scapula):null;
  const bladeTurn=relativeBlade?.elements[8]??0;
  const wrap=lat||lowerTrap?smooth(motion.raise+2*Math.abs(bladeTurn),0,.22):0;
  // Upward rotation lifts the blade off the lower ribs even when the arm
  // reaches forward. Retraction alone should not pull the lumbar fibres.
  const glide=smooth(Math.abs(relativeBlade?.elements[1]??0),.005,.095);
  const overhead=lat?smooth(motion.raise,1.65,2.52):0;
  for(const {from,to,indices,factors} of groups){
   const a=pose[from].elements,b=pose[to].elements;
   // Spread insertion travel across the fan. Transfer humeral rotation
   // only near the tendon so the lower fibres stay against the ribs.
   let travel;
   if(frontRaise&&chest){
    const attachment=new THREE.Vector3(bind.side==='l'?.184:-.184,1.321,-.012);
    travel=attachment.clone().applyMatrix4(pose.arm).sub(attachment.applyMatrix4(pose[from])).toArray();
   }
   for(let k=0;k<indices.length;k++){
    const i=indices[k];
    const x=rest[i],y=rest[i+1],z=rest[i+2];
    const w=factors[k];
    const lateralDistance=Math.abs(x);
    const twist=travel?smooth(lateralDistance,.133,.18):0;
    const slide=travel?Math.max(twist,smooth(lateralDistance,.068,.18)*smooth(y,1.19,1.32)):0;
    const gather=fan ? fan*smooth(lateralDistance,.068,.168)*(1-w) : 0;
    for(let j=0;j<3;j++){
     const start=a[j]*x+a[j+4]*y+a[j+8]*z+a[j+12];
     const end=b[j]*x+b[j+4]*y+b[j+8]*z+b[j+12];
     out[i+j]=start+w*(end-start);
     if(travel){
      out[i+j]=start+slide*travel[j]+twist*(end-start-travel[j]);
     }else if(gather){
      // Guide the broad fibres toward the moving humeral attachment.
      // The lateral arc fades at the insertion and the sternal origin.
      const target=b[j]*Math.sign(x)*.186+b[j+4]*1.331-b[j+8]*.012+b[j+12];
      const arc=pose.torso.elements[j]*Math.sign(x)*.026;
      out[i+j]+=gather*(target-start+arc);
     }
    }
    if(lowerTrap){
     // Keep the superficial trapezius above the medial lat and rhomboids.
     const offset=(.009*wrap+.010*glide+.012*smooth(Math.abs(bladeTurn),.16,.33))
      *smooth(lateralDistance,.001,.019)*(1-smooth(lateralDistance,.098,.148))
      *smooth(y,1.08,1.18)*(1-smooth(y,1.30,1.39));
     for(let j=0;j<3;j++)out[i+j]-=a[j+8]*offset;
    }
    if(lat){
     // Carry the sheet over the inferior scapular angle. Fade towards the
     // spine, the lumbar origin and the tendon attached to the upper arm.
     const lateral=Math.abs(x);
     // Leave the medial fibres on the rib cage under the lower trapezius.
     const edge=.014+(.029+.079*glide*glide)*smooth(y,1.09,1.28);
     const coverage=smooth(lateral,edge-.025,edge+.035)*(1-smooth(lateral,.124,.177))
       *smooth(y,1.06,1.19)*(1-w);
     const blade=pose.scapula.elements;
     // Reduce scapular drag near the spine and lower ribs during elevation.
     const anchor=glide*(1-smooth(lateral,.078,.14)*smooth(y,1.115,1.275));
     const clearance=(.012+.008*overhead+.004*glide)*wrap*smooth(-z,.035,.080)*smooth(y,1.055,1.14);
     const flank=(.016+.009*overhead)*wrap*smooth(lateral,.070,.121)*(1-smooth(lateral,.15,.18))
       *smooth(y,1.06,1.145)*(1-smooth(y,1.24,1.31))*Math.sign(x);
     for(let j=0;j<3;j++){
      const delta=(blade[j]-a[j])*x+(blade[j+4]-a[j+4])*y
       +(blade[j+8]-a[j+8])*z+blade[j+12]-a[j+12];
      out[i+j]+=coverage*((1-anchor)*delta-clearance*a[j+8])+flank*a[j];
     }
    }
    if(chest){
     const lateral=Math.abs(x);
     const seam=smooth(lateral,.016,.075)*(1-smooth(lateral,.123,.17));
     const bridge=seam*smooth(y,1.26,1.36)*smooth(-y,-1.414,-1.368);
     const lift=chestWrap*smooth(lateral,.035,.086)*(1-smooth(lateral,.14,.192))*smooth(y,1.19,1.28);
     if(abdominalGlide){
      const tuck=abdominalGlide*smooth(lateral,.04,.108)*(1-smooth(lateral,.137,.174));
      out[i]-=Math.sign(x)*.019*tuck;
      out[i+2]-=.017*tuck;
     }
     if(forwardLift){
      const frame=pose.torso.elements;
      const shift=forwardLift*smooth(lateral,.09,.15)*(1-smooth(lateral,.17,.192));
      for(let j=0;j<3;j++)out[i+j]+=shift*(frame[j+4]-Math.sign(x)*frame[j]);
     }
     const turn=fan*w;
     if(bridge){
      const offset=lowerChest ? .013*glide*(1-fan)+.028*fan : -.008*fan;
      for(let j=0;j<3;j++)out[i+j]+=pose.torso.elements[j+4]*offset*bridge;
     }
     for(let j=0;j<3;j++)out[i+j]+=(pose.torso.elements[j+8]*(1-turn)+pose.arm.elements[j+8]*turn)*lift;
    }
   }
  }
  if(bind.profile)deform(bind,pose,motion,out);
  if(item.name.startsWith('Rhomboid major')){
   // Limit forward travel in rib-cage coordinates. Fade at the scapular border.
   const back=pose.torso.clone().invert();
   const point=new THREE.Vector3();
   for(let i=0;i<rest.length;i+=3){
    point.fromArray(out,i).applyMatrix4(back);
    point.z-=Math.max(0,point.z-rest[i+2])*(1-smooth(Math.abs(rest[i]),.035,.078));
    point.applyMatrix4(pose.torso).toArray(out,i);
   }
  }
 }
 position.needsUpdate=true;
 for(const mesh of bind.meshes){
  mesh.geometry.boundingBox=null;
  mesh.geometry.boundingSphere=null;
  mesh.matrix.identity();
  mesh.matrixWorldNeedsUpdate=true;
  if(!bind.contact&&!item.shoulderTendon)updateNormals(mesh.geometry);
 }
}
function applyMotion(){
 const mode=ui('exercise').value;
 const t=Number(ui('phase').value)/100;
 ui('percent').textContent=Math.round(t*100)+' %';
 const before=followPoint&&posedPoint(ui('focus').value,followPoint);
 const previous=poses;
 const workingSide=ui('rowSide').value;
 const progress=deviation?.phase?.(t)??t;
 poses={l:matrices('l',mode,progress,workingSide,deviation),r:matrices('r',mode,progress,workingSide,deviation)};
 const loadSide=mode==='rowone'?workingSide:'l';
 updateLoad(mode,poses[loadSide],loadSide);
 updateLigaments(poses);
 updateElbows(poses);
 const motion={l:jointMotion(poses.l),r:jointMotion(poses.r)};
 for(const bind of binds)transform(bind,poses[bind.side],previous[bind.side],motion[bind.side],mode,progress);
 if(mode!=='atlas')resolveContacts(poses);
 for(const bind of binds){
  if(bind.deformed&&bind.item.distalTendon)guideDistalBiceps(bind,poses[bind.side]);
  if(bind.deformed&&bind.item.shoulderTendon)guideCuff(bind,poses[bind.side],bind.position.array);
  if((bind.contact||bind.item.shoulderTendon)&&bind.deformed)for(const mesh of bind.meshes)updateNormals(mesh.geometry);
 }
 if(before){
  const shift=posedPoint(ui('focus').value,followPoint).sub(before);
  controls.target.add(shift);
  camera.position.add(shift);
 }
 scene.updateMatrixWorld(true);
 draw();
}
function pause(){
 setHolding(false);
 cancelAnimationFrame(animationFrame);
 playing=false;
 ui('play').textContent='Abspielen';
 updateLengths();
}
function tick(now){
 if(!playing)return;
 cycle+=Math.min(.1,(now-lastTime)/1000)*1.6;
 lastTime=now;
 ui('phase').value=50*(1-Math.cos(cycle));
 applyMotion();
 animationFrame=requestAnimationFrame(tick);
}
function displayAngle(){
 const key=ui('joint').value;
 const [,min,max]=joints[key];
 ui('limb').disabled=['lean','turn'].includes(key);
 if(ui('limb').disabled)ui('limb').value='both';
 const side=ui('limb').value;
 const value=manualAngles[side==='r'?'r':'l'][key]||0;
 Object.assign(ui('angle'),{min,max,value});
 const other=manualAngles.r[key]||0;
 ui('degrees').textContent=side==='both'&&other!==value?value+'° / '+other+'°':value+'°';
}
function changeMode({keepPhase=false}={}){
 if(keepPhase)setHolding(false);
 else pause();
 const mode=ui('exercise').value;
 setupTechnique(mode);
 setupAdjustments(mode);
 const [,cue]=routines[mode];
 const active=roles[mode];
 ui('playback').hidden=ui('play').hidden=!active;
 ui('manual').hidden=ui('angles').hidden=mode!=='manual';
 ui('cue').textContent=cue+(mode==='atlas'?'':' Bewegung schematisch.');
 if(!keepPhase)ui('phase').value=0;
 manualAngles={l:{},r:{}};
 displayAngle();
 renderRoles(mode);
 if(mode==='rowone')alignRowSelection();
 refresh();
 applyMotion();
 ui('rowSide').hidden=mode!=='rowone';

 if(mode==='legExtension'||mode==='legCurl'||mode==='calf')return frame(Math.PI/2);
 if(pullSettings[mode]||backFocus[mode])return frame(mode==='cablepull'?2.25:2.86);
 if(mode==='squat'||mode==='hinge')return frame(Math.PI/2);
 frame(['row','curl','curlCable','front','frontCable'].includes(mode)?1.2:undefined);
}
const exerciseGroups={
 Brust:['chest','incline','decline','butterfly','fly','highlow','lowhigh','pullover'],
 Rücken:['latwide','latclose','row','rowclose','rowwide','rowone','cablepull','facepull'],
 Schultern:['lateral','lateralCable','front','frontCable','press','reversefly','reverse'],
 Arme:['curl','curlCable'],
 'Beine und Gesäß':['squat','hinge','legExtension','legCurl','calf']
};
const lastMode={training:'squat',atlas:'atlas',learn:'atlas'};
let area='';
function setArea(next,requested){
 if(next===area&&!requested)return;
 if(area){
  lastMode[area]=ui('exercise').value;
  endQuiz();
  clearView();
 }
 area=next;
 for(const button of ui('areas').children){
  button.disabled=false;
  button.setAttribute('aria-pressed',String(button.value===area));
  button.onclick=()=>setArea(button.value);
 }
 const picker=ui('exercise');
 picker.replaceChildren();
 if(area==='training'){
  for(const [label,modes] of Object.entries(exerciseGroups)){
   const group=document.createElement('optgroup');
   group.label=label;
   for(const mode of modes)group.append(new Option(routines[mode][0],mode));
   picker.append(group);
  }
 }else{
  picker.add(new Option(routines.atlas[0],'atlas'));
  if(area==='atlas')picker.add(new Option(routines.manual[0],'manual'));
 }
 picker.value=requested||lastMode[area];
 ui('motion').hidden=area==='learn';
 ui('quiz').hidden=area!=='learn';
 ui('quiz').open=area==='learn';
 ui('instructions').hidden=area!=='training';
 ui('instructions').open=matchMedia('(min-width:801px)').matches;
 ui('structureTree').hidden=area!=='atlas';
 ui('structureTree').open=area==='atlas';
 if(area==='atlas')structureTree.reset();
 ui('settings').open=false;
 ui('finder').open=false;
 changeMode();
}
function initMotion(){
 for(const item of items)if(!item.anchors&&!item.motionParent)bindItem(item);
 initContacts(binds);

 for(const [key,[label]] of Object.entries(joints))ui('joint').add(new Option(label,key));
 ui('exercise').disabled=ui('play').disabled=false;
 ui('exercise').onchange=changeMode;
 ui('rowSide').onchange=()=>{
  renderRoles('rowone');
  alignRowSelection();
  refresh();
  applyMotion();
 };
 ui('play').onclick=()=>{
  if(playing)return pause();
  setHolding(false);
  const position=Number(ui('phase').value);
  if(Math.round(50*(1-Math.cos(cycle)))!==position){
   cycle=Math.acos(1-position/50);
  }
  playing=true;
  ui('play').textContent='Pause';
  lastTime=performance.now();
  animationFrame=requestAnimationFrame(tick);
 };
 ui('phase').oninput=()=>{
  const movingBack=Number(ui('phase').value)<parseInt(ui('percent').textContent,10);
  pause();
  cycle=Math.acos(1-Number(ui('phase').value)/50);
  if(movingBack)cycle=2*Math.PI-cycle;
  applyMotion();
 };
 ui('joint').onchange=ui('limb').onchange=displayAngle;
 ui('angle').oninput=()=>{
  const side=ui('limb').value;
  for(const s of ['l','r']){
   if(side==='both'||side===s)manualAngles[s][ui('joint').value]=Number(ui('angle').value);
  }
  displayAngle();
  applyMotion();
 };
 ui('neutral').onclick=()=>{manualAngles={l:{},r:{}};displayAngle();applyMotion()};
 const requested=new URLSearchParams(location.search).get('uebung');
 if(new URLSearchParams(location.search).get('zugarm')==='r')ui('rowSide').value='r';
 const params=new URLSearchParams(location.search);
 if(requested&&Object.hasOwn(routines,requested)){
  setArea(roles[requested]?'training':'atlas',requested);
 }else if(params.get('bereich')==='lernen'){
  setArea('learn');
 }else{
  setArea(params.has('fokus')||params.has('ebene')||params.get('bereich')==='anatomie'?'atlas':'training');
 }
}
