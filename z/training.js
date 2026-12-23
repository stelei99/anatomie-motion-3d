'use strict';
// Exact mesh names without the side suffix. Each entry describes one selectable part.
const anatomy = new Map();
function muscle(name,title,origin,insertion,action){
 anatomy.set(name,{title,origin,insertion,action});
}
const radius='Speichenrauigkeit und Unterarmfaszie';
const curlAction='Beugt den Ellenbogen und dreht die Handfläche nach oben.';
muscle('Long head of biceps brachii','Bizeps · langer Kopf','Schulterblatt oberhalb der Gelenkpfanne',radius,curlAction);
muscle('Short head of biceps brachii','Bizeps · kurzer Kopf','Rabenschnabelfortsatz des Schulterblatts',radius,curlAction);
muscle('Brachialis muscle','Oberarmmuskel','Untere Hälfte der Oberarmvorderseite','Elle unterhalb des Ellenbogens','Beugt den Ellenbogen bei jeder Unterarmstellung.');
muscle('Brachioradialis muscle','Oberarmspeichenmuskel','Äußerer Oberarmrand oberhalb des Ellenbogens','Speiche nahe dem Handgelenk','Unterstützt die Ellenbogenbeugung besonders im neutralen Griff.');
muscle('Subscapularis muscle','Unterschulterblattmuskel','Vorderfläche des Schulterblatts in der Fossa subscapularis','Kleiner Oberarmhöcker','Dreht den Oberarm nach innen und stabilisiert den Oberarmkopf.');
muscle('Teres minor muscle','Kleiner Rundmuskel','Äußerer Rand des Schulterblatts','Großer Oberarmhöcker, untere Fläche','Dreht den Oberarm nach außen und stabilisiert den Oberarmkopf.');
muscle('Pectoralis minor muscle','Kleiner Brustmuskel','Dritte bis fünfte Rippe','Rabenschnabelfortsatz des Schulterblatts','Zieht das Schulterblatt nach vorn und unten.');
muscle('Obturator externus','Äußerer Hüftlochmuskel','Außenseite der Hüftlochmembran und angrenzendes Scham- und Sitzbein','Grube an der Innenseite des großen Rollhügels','Dreht den Oberschenkel nach außen und stabilisiert das Hüftgelenk.');
muscle('Teres major muscle','Großer Rundmuskel','Rückseite des unteren Schulterblattwinkels','Leiste des kleinen Oberarmhöckers am inneren Rand der Bizepssehnenrinne','Zieht den Oberarm nach hinten und zum Rumpf und dreht ihn nach innen.');
muscle('Infraspinatus muscle','Untergrätenmuskel','Schulterblatt unterhalb der Schulterblattgräte','Großer Oberarmhöcker, mittlere Fläche','Dreht den Arm nach außen und zentriert den Oberarmkopf.');
muscle('Supraspinatus muscle','Obergrätenmuskel','Schulterblatt oberhalb der Schulterblattgräte','Großer Oberarmhöcker, obere Fläche','Hilft beim seitlichen Armheben und stabilisiert die Schulter.');
const delta='Deltarauigkeit am Oberarmschaft';
muscle('Clavicular part of deltoid muscle','Vorderer Deltamuskel','Äußeres Schlüsselbeindrittel',delta,'Hebt den Arm nach vorne und dreht ihn nach innen.');
muscle('Acromial part of deltoid muscle','Mittlerer Deltamuskel','Schulterdach',delta,'Hebt den Oberarm seitlich an.');
muscle('Scapular spinal part of deltoid muscle','Hinterer Deltamuskel','Schulterblattgräte',delta,'Zieht den Oberarm nach hinten.');
muscle('Clavicular head of pectoralis major muscle','Großer Brustmuskel · oben','Innere Schlüsselbeinhälfte','Leiste am großen Oberarmhöcker','Unterstützt das Vorheben und Heranführen des Arms.');
muscle('Serratus anterior muscle','Vorderer Sägemuskel','Außenseite der oberen acht bis neun Rippen','Innenseite des inneren Schulterblattrands','Hält das Schulterblatt am Brustkorb und dreht es beim Armheben aufwärts.');
muscle('Latissimus dorsi muscle','Breiter Rückenmuskel','Dornfortsätze Th7–Th12, Rückenfaszie, hinterer Beckenkamm und Rippen 10–12','Boden der Bizepssehnenrinne','Zieht den Oberarm nach hinten und zum Rumpf.');
muscle('Transverse part of trapezius muscle','Mittlerer Trapezmuskel','Dornfortsätze C7–Th3','Schulterdach und Schulterblattgräte','Zieht die Schulterblätter zur Wirbelsäule.');
muscle('Descending part of trapezius muscle','Oberer Trapezmuskel','Hinterhauptbein und Nackenband','Äußeres Drittel des Schlüsselbeins','Hebt den Schultergürtel und unterstützt die Aufwärtsdrehung des Schulterblatts.');
muscle('Ascending part of trapezius muscle','Unterer Trapezmuskel','Dornfortsätze Th4–Th12','Inneres Ende der Schulterblattgräte','Unterstützt die Aufwärtsdrehung und das Senken des Schulterblatts.');
muscle('Longissimus thoracis muscle','Langer Rückenmuskel · Brustteil','Kreuzbein, Beckenkamm und Lendenwirbelsäule','Brustwirbel und Rippen','Streckt die Wirbelsäule und hält den Oberkörper in der Vorneigung stabil.');
const outerOblique='External abdominal oblique muscle';
const innerOblique='Internal abdominal oblique muscle';
const transverseAbdomen='Transversus abdominis muscle';
const quadratus='Quadratus lumborum muscle';
muscle(outerOblique,'Äußerer schräger Bauchmuskel','Außenflächen der Rippen 5–12','Linea alba, Schambeinhöcker und vorderer Beckenkamm','Dreht den Rumpf zur Gegenseite und neigt ihn zur eigenen Seite. Beide Seiten gemeinsam beugen den Rumpf.');
muscle(innerOblique,'Innerer schräger Bauchmuskel','Rückenfaszie, Beckenkamm und Leistenband','Untere Ränder der Rippen 10–12, Linea alba und Schambein','Dreht und neigt den Rumpf zur eigenen Seite und spannt die Bauchwand an.');
muscle(transverseAbdomen,'Querer Bauchmuskel','Innenseite der Rippenknorpel 7–12, Rückenfaszie, Beckenkamm und Leistenband','Linea alba und Schambein','Spannt die Bauchwand an und unterstützt die Stabilisierung des Rumpfes.');
muscle('Pyramidalis muscle','Pyramidenmuskel','Schambein','Unterer Abschnitt der Linea alba','Spannt die Linea alba in der Mitte des Unterbauchs.');
muscle(quadratus,'Quadratischer Lendenmuskel','Beckenkamm und Darmbein-Lenden-Band','Zwölfte Rippe und Querfortsätze L1–L4','Neigt den Rumpf zur Seite und hilft, die zwölfte Rippe bei der Atmung zu fixieren.');
muscle('Rectus abdominis muscle','Gerader Bauchmuskel','Schambein','Schwertfortsatz und Rippenknorpel 5–7','Beugt den Rumpf und wirkt einem übermäßigen Hohlkreuz entgegen.');
muscle('Gluteus maximus muscle','Großer Gesäßmuskel','Hinteres Darmbein, Kreuzbein und Steißbein','Äußerer Faszienzug des Oberschenkels und Gesäßrauigkeit am Oberschenkelknochen','Streckt die Hüfte und dreht den Oberschenkel nach außen.');
muscle('Gluteus medius muscle','Mittlerer Gesäßmuskel','Außenseite des Darmbeins','Großer Rollhügel am Oberschenkel','Spreizt das Bein ab und stabilisiert das Becken.');
muscle('Adductor longus','Langer Adduktor','Vorderseite des Schambeins','Mittleres Drittel der Linea aspera am Oberschenkelknochen','Führt den Oberschenkel zur Körpermitte. Sein Beitrag zur Hüftbeugung oder -streckung hängt von der Hüftstellung ab.');
muscle('Adductor brevis','Kurzer Adduktor','Schambeinkörper und unterer Schambeinast','Obere Linea aspera und Linea pectinea am Oberschenkelknochen','Führt den Oberschenkel zur Körpermitte und unterstützt die Führung des Beins.');
muscle('Adductor magnus','Großer Adduktor','Scham- und Sitzbein einschließlich Sitzbeinhöcker','Hintere Oberschenkelleiste und Adduktorenhöcker','Führt das Bein heran. Die hinteren Fasern unterstützen die Hüftstreckung.');
muscle('Sartorius muscle','Schneidermuskel','Vorderer oberer Darmbeinstachel','Innenseite des oberen Schienbeins am Gänsefuß','Beugt, spreizt und dreht den Oberschenkel nach außen. Beugt das Knie.');
muscle('Tensor fasciae latae','Schenkelbindenspanner','Vorderer oberer Darmbeinstachel und vorderer Beckenkamm','Über den Tractus iliotibialis an der Außenseite des Schienbeins','Beugt die Hüfte, spreizt das Bein ab und dreht es nach innen.');
muscle('Multifidus lumborum muscle','Vielgefiederter Muskel · Lendenbereich','Unter anderem Kreuzbein und hinterer oberer Darmbeinstachel','Dornfortsätze mehrerer darüberliegender Wirbel','Stabilisiert die Lendenwirbelsäule und unterstützt ihre Streckung.');
muscle('Gluteus minimus muscle','Kleiner Gesäßmuskel','Außenseite des Darmbeins','Vorderfläche des großen Rollhügels','Spreizt das Bein ab und stabilisiert das Becken im Einbeinstand.');
muscle('Piriformis muscle','Birnenförmiger Muskel','Vorderfläche des Kreuzbeins','Oberer Rand des großen Rollhügels','Dreht den gestreckten Oberschenkel nach außen und unterstützt bei gebeugter Hüfte das Abspreizen.');
const hipFlexorInsertion='Kleiner Rollhügel über die gemeinsame Sehne des Iliopsoas';
muscle('Iliacus muscle','Darmbeinmuskel','Darmbeingrube an der Innenseite des Beckens',hipFlexorInsertion,'Beugt die Hüfte und hebt den Oberschenkel an.');
muscle('Psoas major','Großer Lendenmuskel','Unterster Brustwirbel und Lendenwirbelsäule',hipFlexorInsertion,'Beugt die Hüfte und unterstützt die Stabilisierung der Lendenwirbelsäule.');
muscle('Pectineus muscle','Kammmuskel','Oberer Schambeinast am Schambeinkamm (Pecten ossis pubis)','Kammlinie unterhalb des kleinen Rollhügels','Beugt die Hüfte und führt den Oberschenkel zur Körpermitte.');
muscle('(Adductor minimus)','Kleinster Adduktor','Unterer Schambeinast','Oberer Abschnitt der rauen Linie am Oberschenkelknochen','Unterstützt das Heranführen des Beins. Im Modell ist dieser obere Anteil des großen Adduktors separat dargestellt.');
muscle('Plantaris muscle','Fußsohlenmuskel','Äußere Knochenleiste oberhalb des Kniegelenks','Innenseite des Fersenbeins neben der Achillessehne','Unterstützt die Kniebeugung und das Anheben der Ferse geringfügig.');
muscle('Fibularis brevis muscle','Kurzer Wadenbeinmuskel','Untere zwei Drittel der Außenseite des Wadenbeins','Basis des fünften Mittelfußknochens','Hebt den äußeren Fußrand und unterstützt das Heben der Ferse.');
muscle('Fibularis tertius muscle','Dritter Wadenbeinmuskel','Vorderseite des unteren Wadenbeins','Fußrücken an der Basis des fünften Mittelfußknochens','Hebt den Vorfuß und den äußeren Fußrand.');
muscle('Flexor hallucis longus','Langer Großzehenbeuger','Untere zwei Drittel der Wadenbeinrückseite und Zwischenknochenmembran','Unterseite des Großzehenendglieds','Beugt die Großzehe und hilft beim Abdrücken vom Boden.');
muscle('Extensor hallucis longus','Langer Großzehenstrecker','Vorderseite des mittleren Wadenbeins und Zwischenknochenmembran','Oberseite des Großzehenendglieds','Streckt die Großzehe und hilft, den Vorfuß zu heben.');
muscle('Flexor digitorum longus','Langer Zehenbeuger','Rückseite des Schienbeins unterhalb der Schollenmuskellinie','Unterseite der Endglieder der Zehen 2–5','Beugt die vier kleinen Zehen und unterstützt das Fußgewölbe.');
muscle('Extensor digitorum longus','Langer Zehenstrecker','Äußerer Schienbeinknorren, vorderes Wadenbein und Zwischenknochenmembran','Über die Strecksehnen an den Mittel- und Endgliedern der Zehen 2–5','Streckt die vier kleinen Zehen und hebt den Vorfuß.');
const shin='Kniescheibe und über das Kniescheibenband zur Schienbeinrauigkeit';
muscle('Rectus femoris muscle','Gerader Oberschenkelmuskel','Vorderer unterer Darmbeinstachel und oberer Hüftpfannenrand',shin,'Streckt das Knie und beugt die Hüfte.');
muscle('Vastus lateralis muscle','Äußerer breiter Oberschenkelmuskel','Großer Rollhügel und äußere Lippe der rauen Linie am Oberschenkel',shin,'Streckt das Knie.');
muscle('Vastus medialis muscle','Innerer breiter Oberschenkelmuskel','Innere Lippe der rauen Linie und Linie zwischen den Rollhügeln',shin,'Streckt das Knie und unterstützt die Führung der Kniescheibe.');
muscle('Vastus intermedius muscle','Mittlerer breiter Oberschenkelmuskel','Vorder- und Außenseite des Oberschenkelschafts',shin,'Streckt das Knie.');
muscle('Gracilis muscle','Schlanker Muskel','Schambeinkörper und unterer Schambeinast','Innenseite des oberen Schienbeins am Gänsefuß','Führt den Oberschenkel heran, beugt das Knie und dreht den gebeugten Unterschenkel nach innen.');
muscle('Short head of biceps femoris','Beinbeuger · kurzer Bizepskopf','Äußere Lippe der rauen Linie und äußere Leiste oberhalb des Kniegelenks am Oberschenkelknochen','Wadenbeinköpfchen','Beugt das Knie und dreht den gebeugten Unterschenkel nach außen.');
muscle('Popliteus muscle','Kniekehlenmuskel','Äußerer Oberschenkelknorren','Rückseite des Schienbeins oberhalb der Schollenmuskellinie','Hilft, das gestreckte Knie für die Beugung zu entriegeln.');
muscle('Tibialis anterior muscle','Vorderer Schienbeinmuskel','Äußerer Schienbeinknorren und obere Außenseite des Schienbeins','Inneres Keilbein und Basis des ersten Mittelfußknochens','Hebt den Vorfuß und den inneren Fußrand.');
const ham='Streckt die Hüfte und beugt das Knie.';
muscle('Long head of biceps femoris','Beinbeuger · langer Bizepskopf','Sitzbeinhöcker','Wadenbeinköpfchen',ham);
muscle('Semitendinosus muscle','Halbsehnenmuskel','Sitzbeinhöcker','Innenseite des oberen Schienbeins am Gänsefuß',ham);
muscle('Semimembranosus muscle','Halbmembranmuskel','Sitzbeinhöcker','Rückseite des inneren Schienbeinknorrens',ham);
const heel='Über die Achillessehne am Fersenbein';
for(const [head,side] of [['Medial','innerer'],['Lateral','äußerer']]){
 muscle(head+' head of gastrocnemius','Wadenmuskel · '+side+' Kopf','Oberschenkelknochen, '+side+' Gelenkknorren',heel,'Hebt die Ferse und unterstützt die Kniebeugung.');
}
muscle('Soleus muscle','Schollenmuskel','Rückseite von Schien- und Wadenbein einschließlich Wadenbeinköpfchen',heel,'Hebt die Ferse auch bei gebeugtem Knie.');
muscle('Fibularis longus muscle','Langer Wadenbeinmuskel','Wadenbeinkopf und obere Außenseite des Wadenbeins','Fußsohle am ersten Mittelfußknochen und inneren Keilbein','Unterstützt das Heben der Ferse und stabilisiert den Vorfuß.');
muscle('Tibialis posterior muscle','Hinterer Schienbeinmuskel','Schienbein, Wadenbein und Zwischenknochenmembran','Vor allem am Kahnbein sowie weiteren Fußwurzel- und Mittelfußknochen','Stützt das innere Fußgewölbe und unterstützt die Bewegung in den Zehenstand.');

const chestInsertion='Leiste am großen Oberarmhöcker';
muscle('Sternocostal head of pectoralis major muscle','Großer Brustmuskel · mittlerer Anteil','Brustbein und obere Rippenknorpel',chestInsertion,'Führt den seitlich angehobenen Oberarm vor die Brust und dreht ihn nach innen.');
muscle('(Abdominal part of pectoralis major muscle)','Großer Brustmuskel · unterer Anteil','Sehnenplatte des äußeren schrägen Bauchmuskels',chestInsertion,'Hilft den Oberarm heranzuführen und aus der Vorhalte zu senken.');
const elbowTip='Ellenbogenspitze der Elle';
muscle('Long head of triceps brachii','Trizeps · langer Kopf','Schulterblatt unterhalb der Gelenkpfanne',elbowTip,'Streckt den Ellenbogen und unterstützt das Zurückführen des Oberarms.');
muscle('Medial head of triceps brachii','Trizeps · innerer Kopf','Oberarmrückseite unterhalb der Speichennervenrinne',elbowTip,'Streckt den Ellenbogen.');
muscle('Lateral head of triceps brachii','Trizeps · äußerer Kopf','Oberarmrückseite oberhalb der Speichennervenrinne',elbowTip,'Streckt den Ellenbogen.');
muscle('Rhomboid major muscle','Großer Rautenmuskel','Dornfortsätze der Brustwirbel 2 bis 5','Innerer Schulterblattrand unterhalb der Schulterblattgräte','Zieht das Schulterblatt zur Wirbelsäule.');
muscle('Rhomboid minor muscle','Kleiner Rautenmuskel','Nackenband und Dornfortsätze von C7 und Th1','Innerer Schulterblattrand auf Höhe der Schulterblattgräte','Zieht das Schulterblatt zur Wirbelsäule und hilft, es am Brustkorb zu halten.');
const backMuscles=/^Latissimus|^Rhomboid|^Scapular spinal|^Transverse part|^Ascending part/;
const roleNames=['Hauptmuskeln','Hilfsmuskeln','Stabilisatoren'];
const roleColors=[0xb51f35,0xe17c52,0xddbb68,0xbe7892];
const cuff=/^(Supraspinatus|Infraspinatus|Subscapularis|Teres minor) muscle$/;
const roles={
 press:[/^Clavicular part|^Acromial|triceps brachii/,/^Serratus anterior|^Ascending part|^Descending part|^Supraspinatus/,/^Infraspinatus|^Rectus abdominis/],
 reverse:[backMuscles,/^Infraspinatus/,/^Longissimus thoracis|^Rectus abdominis/],
 chest:[/pectoralis major|triceps brachii/,/^Clavicular part/,/^Infraspinatus|^Serratus anterior/],
 fly:[/pectoralis major/,/^Clavicular part/,/^Infraspinatus|^Serratus anterior|biceps brachii/],
 curl:[/biceps brachii|^Brachialis/,/^Brachioradialis/,/^Infraspinatus|^Rectus abdominis/],
 squat:[/^Vastus|^Rectus femoris|^Gluteus maximus/,/^Adductor (magnus|longus|brevis)|^Soleus/,/^Longissimus thoracis|^Gluteus medius|^Rectus abdominis/],
 hinge:[/^Gluteus maximus|^Semitendinosus|^Semimembranosus|^Long head of biceps femoris/,/^Adductor magnus/,/^Longissimus thoracis|^Rectus abdominis/],
 row:[backMuscles,/^Teres major|biceps brachii|^Brachialis|^Brachioradialis/,/^Longissimus thoracis|^Rectus abdominis|^Infraspinatus/],
 lateral:[/^Acromial|^Supraspinatus/,/^Serratus anterior|^Ascending part|^Descending part/,/^Infraspinatus|^Rectus abdominis/],
 front:[/^Clavicular part/,/^Clavicular head|^Serratus anterior|^Ascending part|^Descending part/,/^Infraspinatus|^Rectus abdominis/],
 calf:[/gastrocnemius|^Soleus/,/^Fibularis longus/,/^Tibialis posterior/]
};
roles.curlCable=roles.curl;
roles.frontCable=roles.front;
roles.lateralCable=roles.lateral;
roles.legExtension=[/^Rectus femoris|^Vastus/,/^Articularis genus/,/^Rectus abdominis/];
roles.legCurl=[/^Semitendinosus|^Semimembranosus|head of biceps femoris/,/gastrocnemius|^Sartorius|^Gracilis/,/^Rectus abdominis/];
roles.incline=roles.decline=roles.chest;
roles.butterfly=roles.highlow=roles.lowhigh=roles.fly;
// Qualitative emphasis, ordered by upper, middle and lower chest fibres.
// Relative emphasis within each exercise. Both rhomboids share one rating.
const backParts=[/^Latissimus/,/^Transverse part/,/^Ascending part/,/^Rhomboid/,/^Scapular spinal/,/^Infraspinatus/];
const backFocus={
 cablepull: [2],
 facepull:  [undefined,2,1,1,2,2],
 reversefly:[0,2,1,1,2],
 reverse:   [0,2,1,1,2]
};
// Use the model's end pose to classify the arm path. These bands are visual
// teaching cues for this rig, not EMG values or anatomical cutoffs.
function pullingFocus(mode){
 const pose=matrices('l',mode,1,'l');
 const elbow=new THREE.Vector3(.227,...elbowAxis).applyMatrix4(pose.arm);
 const socket=shoulderCenter(1).applyMatrix4(pose.arm);
 const outward=(elbow.x-socket.x)/elbow.distanceTo(socket);
 if(mode.startsWith('lat')){
  const leaned=pullSettings[mode].lean>=12;
  return [2,leaned?1:0,1,1,outward>.45||leaned?1:0];
 }
 if(outward<.32)return [2,1,0,1,0];
 if(outward<.53)return [2,2,1,1,1];
 if(outward<.90)return [1,2,1,2,2];
 return [0,2,1,2,2];
}
for(const mode of ['latwide','latclose','rowclose','rowone','rowwide'])roles[mode]=roles.row;
function getBackFocus(mode){
 return pullSettings[mode]?pullingFocus(mode):backFocus[mode];
}
roles.reversefly=roles.reverse;
roles.facepull=[/^Rhomboid|^Scapular spinal|^Transverse part|^Ascending part|^Infraspinatus/,/biceps brachii|^Brachialis|^Brachioradialis/,/^Rectus abdominis|^Longissimus thoracis/];
roles.pullover=[/pectoralis major|^Latissimus/,/^Teres major|^Long head of triceps/,/^Infraspinatus|^Rectus abdominis/];
roles.cablepull=[/^Latissimus/,/^Teres major|^Long head of triceps|^Sternocostal head|Abdominal part of pectoralis major/,/^Rectus abdominis|^Longissimus thoracis/];
const chestFocus={
 pullover:[0,2,2],
 chest:[1,2,1],incline:[2,1,0],decline:[0,1,2],
 butterfly:[1,2,1],fly:[1,2,1],highlow:[0,1,2],lowhigh:[2,1,0]
};
// Compare mean external moments per unit force over the selected movement.
function pressFocus(mode){
 let shoulder=0,elbow=0;
 for(const sample of leverSamples(mode)){
  shoulder+=sample.arm;
  elbow+=sample.elbowArm;
 }
 const peak=Math.max(shoulder,elbow,1e-8);
 const rating=value=>value/peak>=.75?2:value/peak>=.35?1:0;
 return [rating(shoulder),rating(elbow)];
}
function isPress(mode){
 return mode==='press'||!!benchPaths[mode];
}
function getFocus(mode){
 if(mode==='press')return pressFocus(mode);
 if(isLateral(mode))return [2,1];
 if(mode==='hinge')return [2];
 if(mode==='squat'){
  // Trunk–tibia bias at peak knee flexion (Straub & Powers, 2024).
  const tilt=squatSettings.lean-squatSettings.shin;
  if(tilt>10)return [1,2];
  if(tilt< -10)return [2,1];
  return [2,2];
 }
 if(benchPaths[mode]){
  const [shoulder,elbow]=pressFocus(mode);
  return [...chestFocus[mode].map(rating=>Math.max(0,rating+shoulder-2)),elbow];
 }
 return getBackFocus(mode)||chestFocus[mode];
}
function focusPart(mode,base){
 if(mode==='press')return base.includes('triceps brachii')?1:0;
 if(isLateral(mode))return base.startsWith('Supraspinatus')?1:0;
 if(mode==='hinge')return 0;
 if(mode==='squat')return base.startsWith('Gluteus')?1:0;
 if(benchPaths[mode]&&base.includes('triceps brachii'))return 3;
 if(pullSettings[mode]||backFocus[mode])return backParts.findIndex(pattern=>pattern.test(base));
 return base.startsWith('Clavicular')?0:base.startsWith('Sternocostal')?1:2;
}
const focusReds=[0xffc7b5,0xeb6261,0x790d25];
const focusLabels=['gering','mittel','stark'];
function initTraining(){
 focusLabels.forEach((label,index)=>{
  const swatch=document.createElement('span');
  swatch.style.setProperty('--red','#'+focusReds[index].toString(16));
  swatch.textContent=label;
  ui('focusLegend').append(' ',swatch);
 });
 for(const item of items){
  item.base=item.name.replace(/\.[lr]$/,'');
  item.info=anatomy.get(item.base);
  if(!item.info)continue;
  item.latin ||= item.label.split(' · ')[0];
  item.label=item.info.title+(item.name.endsWith('.r')?' · rechts':' · links');
  item.key+=' '+item.label.toLowerCase();
 }
}
function selectMuscle(base){
 const item=items.find(entry=>entry.name===base+'.'+ui('muscleSide').value);
 if(!item)return;
 remember();
 revealCourse(item);
 layers.add('Muskeln');
 if(isolated)isolated=item;
 selected=item;
 item.hit='Muskeln';
 refresh();
 document.querySelector('aside').scrollTop=0;
 ui('selection').scrollIntoView({block:'nearest'});
}
function isLateral(mode){
 return mode==='lateral'||mode==='lateralCable';
}
// Fixed pulley positions in model metres. A missing pulley means gravity.
const resistance={
 curl:{elbow:true},curlCable:{elbow:true,pulley:[.27,.12,-.55]},
 lateral:{},lateralCable:{pulley:[-.36,.15,.12]},
 front:{},frontCable:{pulley:[.27,.12,-.55]},
 press:{},reverse:{horizontal:true},reversefly:{horizontal:true,pulley:[-.35,1.38,1.6]},
 facepull:{horizontal:true,pulley:[0,1.56,1.7]},
 highlow:{pulley:[1.2,2.1,-.35]},lowhigh:{pulley:[1.2,.12,-.35]},
 pullover:{},cablepull:{pulley:[.26,2.25,1.3]},
 butterfly:{horizontal:true,pulley:[1.2,1.35,-.35]},fly:{horizontal:true},
 chest:{},incline:{},decline:{},
 row:{},rowone:{},rowclose:{pulley:[.16,.94,1.65]},rowwide:{horizontal:true,pulley:[.28,1.26,1.65]},
 latwide:{pulley:[.42,2.4,.15]},latclose:{pulley:[.14,2.4,.15]},
 squat:{leg:'both'},hinge:{leg:'both'},
 legExtension:{leg:'knee',pulley:[.08,.03,-.35]},
 legCurl:{leg:'knee',pulley:[.08,1.18,1.35]},
 calf:{leg:'ankle'}
};
// Draw in model space so the guide follows camera rotation and zoom.
function createForceGuide(){
 const group=new THREE.Group();
 scene.add(group);
 function part(geometry,color,order){
  const material=new THREE.MeshBasicMaterial({color,depthTest:false,depthWrite:false,transparent:true});
  const mesh=new THREE.Mesh(geometry,material);
  mesh.renderOrder=order;
  group.add(mesh);
  return mesh;
 }
 const gold=0xffcb05;
 const cyan=0x43ecff;
 const axis=new THREE.Vector3(0,1,0);
 const line=part(new THREE.CylinderGeometry(.003,.003,1,8),gold,50);
 const shaft=part(new THREE.CylinderGeometry(.005,.005,1,10),gold,51);
 const tip=part(new THREE.ConeGeometry(.016,.043,16),gold,52);
 const lever=part(new THREE.CylinderGeometry(.006,.006,1,10),cyan,53);
 const joint=part(new THREE.SphereGeometry(.011,12,8),cyan,54);
 function segment(mesh,start,end){
  const direction=end.clone().sub(start);
  mesh.scale.y=direction.length();
  mesh.position.lerpVectors(start,end,.5);
  mesh.quaternion.setFromUnitVectors(axis,direction.normalize());
 }
 const hipLever=part(lever.geometry,0x64ef98,53);
 const hipMarker=part(joint.geometry,0x64ef98,54);
 function updateLegs({knee,hip}){
  hipLever.visible=hipMarker.visible=true;
  const ground=new THREE.Vector3(knee.x,.01,midfootZ);
  segment(line,ground,ground.clone().setY(hip.y+.12));
  segment(shaft,ground,ground.clone().setY(.19));
  tip.position.copy(ground).setY(.21);
  tip.quaternion.identity();
  joint.position.copy(knee);
  hipMarker.position.copy(hip);
  segment(lever,knee,ground.clone().setY(knee.y));
  segment(hipLever,hip,ground.clone().setY(hip.y));
 }
 function update(contact,pivot,force){
  hipLever.visible=hipMarker.visible=false;
  // The elbow reading uses the sagittal projection about the hinge axis.
  const along=pivot.clone().sub(contact).dot(force);
  const foot=contact.clone().addScaledVector(force,along);
  segment(line,contact.clone().addScaledVector(force,Math.min(0,along)-.06),
   contact.clone().addScaledVector(force,Math.max(.18,along)+.06));
  segment(shaft,contact,contact.clone().addScaledVector(force,.14));
  tip.position.copy(contact).addScaledVector(force,.16);
  tip.quaternion.setFromUnitVectors(axis,force);
  segment(lever,pivot,foot);
  joint.position.copy(pivot);
 }
 return {group,update,updateLegs};
}
// Project the left leg into a common sagittal plane through the midfoot.
const midfootZ=.02;
function legGeometry(pose,model){
 if(model.leg==='ankle'){
  const angle=pose.plantarFlexion??relativeX(pose.shin,pose.foot);
  const pivot=new THREE.Vector3(.08,.076,-.048).applyMatrix4(pose.foot);
  const contact=new THREE.Vector3(.08,.012,.104).applyMatrix4(pose.foot);
  return {angle,pivot,contact,force:new THREE.Vector3(0,1,0),arm:Math.hypot(contact.x-pivot.x,contact.z-pivot.z)};
 }
 const kneeAngle=relativeX(pose.thigh,pose.shin);
 const hipAngle=pose.hipFlexion??relativeX(pose.thigh,pose.torso);
 const knee=new THREE.Vector3(.08,...kneeAxis(kneeAngle)).applyMatrix4(pose.shin);
 if(model.leg==='knee'){
  const contact=new THREE.Vector3(.08,.125,-.04).applyMatrix4(pose.shin);
  // Keep the pulley in the plane of knee flexion when turning the thigh.
  const plane=pose.thigh.clone().multiply(bend(90,...hipAxis));
  const force=new THREE.Vector3(...model.pulley).applyMatrix4(plane).sub(contact).normalize();
  const axis=new THREE.Vector3().setFromMatrixColumn(plane,0);
  const arm=contact.clone().sub(knee).cross(force).dot(axis);
  return {angle:kneeAngle,pivot:knee,contact,force,arm};
 }
 const hip=hipCenter(1).applyMatrix4(pose.thigh);
 return {knee,hip,kneeAngle,hipAngle,kneeArm:knee.z-midfootZ,hipArm:midfootZ-hip.z};
}
function armGeometry(pose,model,side,mode){
 const sign=side==='r'?-1:1;
 const contact=new THREE.Vector3(sign*.27,.806,.025).applyMatrix4(pose.hand);
 const pivot=model.elbow?new THREE.Vector3(sign*.227,...elbowAxis):shoulderCenter(sign);
 pivot.applyMatrix4(pose.arm);
 const force=new THREE.Vector3(0,-1,0);
 if(model.pulley){
  force.fromArray(model.pulley);
  force.x*=sign;
  force.sub(contact).normalize();
 }
 const torque=contact.clone().sub(pivot).cross(force);
 if(model.elbow){
  pivot.x=contact.x;
  return {contact,pivot,force,arm:Math.abs(torque.x),angle:-relativeX(pose.arm,pose.forearm)};
 }
 // Measure arm elevation relative to the trunk, including on an inclined bench.
 const upperArm=new THREE.Vector3().setFromMatrixColumn(pose.arm,1);
 if(model.horizontal){
  const forward=new THREE.Vector3().setFromMatrixColumn(pose.torso,2);
  const outward=new THREE.Vector3().setFromMatrixColumn(pose.torso,0).multiplyScalar(sign);
  const angle=Math.atan2(-upperArm.dot(forward),-upperArm.dot(outward));
  return {contact,pivot,force,arm:torque.length(),angle};
 }
 const trunk=new THREE.Vector3().setFromMatrixColumn(pose.torso,1);
 const point={contact,pivot,force,arm:torque.length(),angle:upperArm.angleTo(trunk)};
 if(isPress(mode)){
  const elbow=new THREE.Vector3(sign*.227,...elbowAxis).applyMatrix4(pose.arm);
  const hinge=new THREE.Vector3().setFromMatrixColumn(pose.arm,0);
  // External flexion moment about the elbow hinge, opposed by the triceps.
  point.elbowArm=Math.max(0,-contact.clone().sub(elbow).cross(force).dot(hinge));
  point.elbowAngle=-relativeX(pose.arm,pose.forearm);
 }
 return point;
}
const leverCurves=new Map();
function leverSamples(mode,standard=false){
 const model=resistance[mode];
 const side=mode==='rowone'?ui('rowSide').value:'l';
 const key=mode+':'+side+(standard?':standard':'');
 if(!leverCurves.has(key)){
  const samples=Array.from({length:101},(_,i)=>{
   const pose=matrices(side,mode,i/100,side,null,standard?legDefaults[mode]:legSettings[mode]);
   const point=model.leg?legGeometry(pose,model):armGeometry(pose,model,side,mode);
   return point;
  });
  leverCurves.set(key,samples);
 }
 return leverCurves.get(key);
}
function plotLevers(mode){
 if(!resistance[mode])return;
 if(ui('pair').open)updatePair(mode);
 const canvas=ui('leverCurve');
 if(!ui('leverPlot').open||ui('leverPlot').hidden||!canvas.clientWidth)return;
 const model=resistance[mode];
 const samples=leverSamples(mode);
 const lines=model.leg==='both'?[['kneeArm','#43ecff'],['hipArm','#64ef98']]:[['arm','#43ecff']];
 if(isPress(mode))lines.push(['elbowArm','#ffcb05']);
 drawLevers(canvas,leverScale(model)*100,lines.map(([key,color])=>({samples,key,color})));
}
function drawLevers(canvas,maxCm,lines){
 if(!canvas.clientWidth)return;
 const width=canvas.clientWidth;
 const scale=Math.min(devicePixelRatio,2);
 if(canvas.width!==Math.floor(width*scale)||canvas.height!==Math.floor(88*scale)){
  canvas.width=width*scale;
  canvas.height=88*scale;
 }
 const ctx=canvas.getContext('2d');
 ctx.setTransform(scale,0,0,scale,0,0);
 ctx.clearRect(0,0,width,88);
 const x=t=>48+(width-54)*t/100;

 const y=length=>79-69*Math.abs(length)*100/maxCm;
 ctx.fillStyle='#bad6e2';
 ctx.font='12px system-ui';
 for(let cm=0;cm<=maxCm;cm+=maxCm>40?20:10){
  const row=y(cm/100);
  ctx.fillText(cm+' cm',0,row+4);
  ctx.fillStyle='#345568';
  ctx.fillRect(x(0),row,x(100)-x(0),1);
  ctx.fillStyle='#bad6e2';
 }
 ctx.lineWidth=2;
 for(const {samples,key,color,dashed} of lines){
  ctx.setLineDash(dashed?[5,4]:[]);
  ctx.beginPath();
  samples.forEach((point,i)=>ctx.lineTo(x(i),y(point[key])));
  ctx.strokeStyle=color;
  ctx.stroke();
 }
 ctx.fillStyle='white';
 ctx.fillRect(x(Number(ui('phase').value))-1,4,2,80);
}
const movementFamilies=[
 ['chest','incline','decline'],
 ['butterfly','fly','highlow','lowhigh'],
 ['latwide','latclose'],
 ['rowclose','rowwide','row','rowone'],
 ['pullover','cablepull'],
 ['reversefly','reverse'],
 ['curl','curlCable'],
 ['lateral','lateralCable'],
 ['front','frontCable']
];
function comparisonFocus(mode){
 const focus=getFocus(mode);
 const names=[];
 for(const item of items){
  if(!item.info||!item.name.endsWith('.l')||!roles[mode][0].test(item.base))continue;
  if(focus){
   const part=focusPart(mode,item.base);
   if(focus[part]!==2&&!(mode==='pullover'&&item.base.startsWith('Latissimus')))continue;
  }
  names.push(item.info.title);
 }
 return [...new Set(names)].join(' · ');
}
function setupPair(mode){
 const picker=ui('partner');
 const panel=ui('pair');
 const family=movementFamilies.find(group=>group.includes(mode))||[];
 const variants=family.filter(id=>id!==mode);
 const previous=picker.dataset.primary;
 const preferred=previous===mode?picker.value:previous;
 picker.dataset.primary=mode;
 picker.replaceChildren();
 panel.hidden=!variants.length;
 panel.ontoggle=null;
 if(panel.hidden){
  panel.open=false;
  return;
 }
 for(const id of variants)picker.add(new Option(routines[id][0],id));
 if(variants.includes(preferred))picker.value=preferred;
 picker.hidden=variants.length===1;
 function populate(){
  if(!ui('pair').open)return;
  const other=picker.value;
  for(const [id,key] of [[mode,'A'],[other,'B']]){
   ui('name'+key).textContent=routines[id][0];
   ui('focus'+key).textContent=comparisonFocus(id);
  }
  ui('pairNote').textContent='Gleicher Bewegungsfortschritt. Weiß markiert die aktuelle Position.'+(benchPaths[mode]?' Gestrichelt – Ellenbogen.':'');
  updatePair(mode);
 }
 picker.onchange=populate;
 ui('pair').ontoggle=populate;
 ui('swap').onclick=()=>{
  ui('exercise').value=picker.value;
  changeMode({keepPhase:true});
 };
 populate();
}
function updatePair(mode){
 const other=ui('partner').value;
 if(!other||other===mode)return;
 const phase=Number(ui('phase').value);
 const lines=[];
 const cm=value=>Math.round(Math.abs(value)*100)+' cm';
 const degrees=value=>Math.round(value/rad)+'°';
 for(const [id,key,color] of [[mode,'A','#43ecff'],[other,'B','#ffcb05']]){
  const model=resistance[id];
  const samples=leverSamples(id);
  const point=samples[phase];
  if(model.leg==='both'){
   lines.push({samples,key:'kneeArm',color},{samples,key:'hipArm',color,dashed:true});
   ui('values'+key).textContent='Knie '+degrees(point.kneeAngle)+' · '+cm(point.kneeArm)+'\nHüfte '+degrees(point.hipAngle)+' · '+cm(point.hipArm);
  }else{
   lines.push({samples,key:'arm',color});
   const joint=model.elbow?'Ellenbogen':model.leg==='ankle'?'Sprunggelenk':model.leg?'Knie':model.horizontal?'Schulter quer':'Schulter';
   ui('values'+key).textContent=joint+' '+degrees(point.angle)+' · '+cm(point.arm);
   if(benchPaths[id]){
    lines.push({samples,key:'elbowArm',color,dashed:true});
    ui('values'+key).textContent+='\nEllenbogen '+degrees(point.elbowAngle)+' · '+cm(point.elbowArm);
   }
  }
 }
 drawLevers(ui('pairCurve'),100*Math.max(leverScale(resistance[mode]),leverScale(resistance[other])),lines);
}
const jointFocus={
 curl:'Ellenbogenbeuger',curlCable:'Ellenbogenbeuger',
 front:'Vordere Schulter',frontCable:'Vordere Schulter',
 legExtension:'Kniestrecker',legCurl:'Kniebeuger',calf:'Wade'
};
let liveHeading;
let forceGuide;
const loadMeshes=[];
// Associate each active structure with the relevant external lever.
// Support colours are qualitative proxies for the demand at that joint.
function loadJoint(mode,base,role){
 if(mode==='squat'){
  if(/^Vastus|^Rectus femoris|^Soleus/.test(base))return 'primary';
  return 'hip';
 }
 if(mode==='hinge')return role===3?'primary':'hip';
 if(resistance[mode].leg)return 'primary';
 if(role===3&&base.startsWith('Gluteus'))return 'hip';
 if(resistance[mode].elbow)return role===3||cuff.test(base)?'shoulder':'primary';
 if(/triceps brachii/.test(base)&&(isPress(mode)||role===3))return 'elbow';
 if(/biceps brachii|^Brachialis|^Brachioradialis/.test(base))return 'elbow';
 return 'primary';
}
function supportLoads(mode,pose,side,arm){
 const sign=side==='r'?-1:1;
 const moment=pivot=>arm.contact.clone().sub(pivot).cross(arm.force);
 const loads={};
 if(!isPress(mode)&&!resistance[mode].elbow){
  const elbow=new THREE.Vector3(sign*.227,...elbowAxis).applyMatrix4(pose.arm);
  const hinge=new THREE.Vector3().setFromMatrixColumn(pose.arm,0);
  loads.elbow=Math.min(1,Math.abs(moment(elbow).dot(hinge))/.30);
 }
 if(resistance[mode].elbow){
  const shoulder=shoulderCenter(sign).applyMatrix4(pose.arm);
  loads.shoulder=Math.min(1,moment(shoulder).length()/.60);
 }
 if(deviation?.additional&&(mode==='row'||mode==='rowone'||mode==='cablepull')){
  const hip=hipCenter(sign).applyMatrix4(pose.thigh);
  loads.hip=Math.min(1,Math.abs(moment(hip).x)/.60);
 }
 return loads;
}
// Keep the centimetre gauges absolute. For the colour, show where each
// joint is within its own movement, weighted by the exercise focus.
function colourScale(mode){
 const model=resistance[mode];
 if(!model)return null;
 // The calf focus is calibrated to the 20 cm ankle scale.
 if(mode==='calf')return {primary:leverScale(model)};
 if(model.leg||isPress(mode)){
  const samples=leverSamples(mode);
  // Keep the white reference and the adjusted stance on one scale.
  const poses=model.leg&&compareStance?samples.concat(leverSamples(mode,true)):samples;
  const peak=key=>Math.max(.03,...poses.map(point=>point[key]));
  if(model.leg==='both')return {primary:peak('kneeArm'),secondary:peak('hipArm')};
  if(model.leg==='knee')return {primary:Math.max(.03,...poses.map(point=>Math.abs(point.arm)))};
  return {primary:peak('arm'),secondary:peak('elbowArm')};
 }
 // Variants share a colour range even when their lever arms differ.
 const variants=movementFamilies.find(group=>group.includes(mode))||[mode];
 const arms=variants.flatMap(id=>leverSamples(id).map(point=>Math.abs(point.arm)));
 return {primary:Math.max(.03,...arms)};
}
let colourPeaks=null;
// Spread midrange loads across more of the ramp while preserving the endpoints.
// Interpolate in display space so the model and comparison bars share one scale.
const loadStops=[focusReds[0],0xffac97,focusReds[1],0x9e112d,focusReds[2]];
const roleStops=[
 loadStops,
 [0xffd5ac,0xffbc84,0xeb8749,0xc45a25,0x923614],
 [0xfff2c5,0xffe899,0xf5cd58,0xd7a627,0xab790e],
 [0xf8d0d5,0xeeb0c0,0xd483a4,0xba5a87,0x913963]
];
const loadPalettes=roleStops.map(stops=>Array.from({length:257},(_,step)=>{
 const t=step/256;
 const position=2*(t+THREE.MathUtils.smoothstep(t,0,1));
 const index=Math.min(Math.floor(position),stops.length-2);
 const color=new THREE.Color(stops[index]).lerp(new THREE.Color(stops[index+1]),position-index);
 const css='#'+color.getHexString();
 return {css,linear:color.convertSRGBToLinear()};
}));
function loadTint(level,role=0){
 const palette=loadPalettes[role];
 return palette[Math.round(THREE.MathUtils.clamp(level,0,1)*(palette.length-1))];
}
function leverScale(model){
 if(!model.leg)return model.elbow ? .30 : .60;
 if(model.leg==='ankle')return .20;
 return model.leg==='knee' ? .40 : .30;
}
// Estimate each chest fan's attachments from the edges of its own rest mesh.
function chestAttachment(bind,outer){
 const vertices=bind.rest;
 const direction=outer?-1:1;
 let edge=Infinity;
 for(let i=0;i<vertices.length;i+=3)edge=Math.min(edge,direction*Math.abs(vertices[i]));
 const center=new THREE.Vector3();
 const point=new THREE.Vector3();
 let count=0;
 for(let i=0;i<vertices.length;i+=3){
  if(direction*Math.abs(vertices[i])>edge+.01)continue;
  center.add(point.fromArray(vertices,i));
  count++;
 }
 return center.divideScalar(count);
}
// The two axes in each OpenSim table use the same positive directions as jointMotion.
const headGroups=[
 {
  title:'Bizeps',modes:['curl','curlCable'],table:'arm',direction:1,
  hint:'Beide Köpfe ziehen über Schulter und Ellenbogen. Vergleiche die Referenz mit nach vorn wandernden Ellenbogen.',
  parts:{BIClong:'Long head of biceps brachii',BICshort:'Short head of biceps brachii'}
 },
 {
  title:'Trizeps',modes:['press','chest','incline','decline'],table:'arm',direction:-1,
  hint:'Nur der lange Kopf überquert auch die Schulter. Die Balken beziehen sich auf die Ellenbogenstreckung.',
  parts:{TRIlong:'Long head of triceps brachii',TRIlat:'Lateral head of triceps brachii',TRImed:'Medial head of triceps brachii'}
 },
 {
  title:'Quadrizeps',modes:['legExtension','squat'],table:'thigh',direction:1,
  hint:'Alle vier Anteile strecken das Knie. Die Hüftstellung beeinflusst zusätzlich die Länge des geraden Oberschenkelmuskels.',
  parts:{rect_fem_r:'Rectus femoris muscle',vas_lat_r:'Vastus lateralis muscle',vas_med_r:'Vastus medialis muscle',vas_int_r:'Vastus intermedius muscle'}
 },
 {
  title:'Wadenmuskulatur',modes:['calf'],table:'calf',direction:-1,
  hint:'Bei gebeugten Knien verkürzen sich beide Wadenköpfe. Der Schollenmuskel behält seine Länge bei gleichem Sprunggelenkwinkel und gewinnt relativ an Bedeutung.',
  parts:{med_gas_r:'Medial head of gastrocnemius',lat_gas_r:'Lateral head of gastrocnemius',soleus_r:'Soleus muscle'}
 },
 {
  title:'Oberschenkelrückseite',modes:['legCurl','hinge'],table:'thigh',direction:-1,
  hint:'Der kurze Kopf des Beinbizeps wirkt nur am Knie. Die anderen drei Muskeln strecken auch die Hüfte.',
  parts:{bifemlh_r:'Long head of biceps femoris',bifemsh_r:'Short head of biceps femoris',semiten_r:'Semitendinosus muscle',semimem_r:'Semimembranosus muscle'}
 }
];
const headParts=new Map();
for(const group of headGroups){
 for(const [key,base] of Object.entries(group.parts)){
  headParts.set(base,{table:group.table,key});
 }
}
function gridPosition(axis,radians){
 const position=THREE.MathUtils.clamp((radians/rad-axis[0])/(axis[1]-axis[0]),0,axis.length-1);
 const index=Math.min(Math.floor(position),axis.length-2);
 return {index,fraction:position-index};
}
function headSample(part,motion,column){
 const {table,key}=part;
 const first=table==='arm'?motion.raise:table==='calf'?motion.knee:motion.hip;
 const second=table==='arm'?motion.elbow:table==='calf'?motion.ankle:motion.knee;
 return sampleMomentTable(headData[table],key,first,second,column);
}
function sampleMomentTable({x,y,muscles},key,first,second,column){
 const a=gridPosition(x,first);
 const b=gridPosition(y,second);
 const rows=muscles[key];
 const start=a.index*y.length+b.index;
 const along=index=>THREE.MathUtils.lerp(rows[index][column],rows[index+1][column],b.fraction);
 return THREE.MathUtils.lerp(along(start),along(start+y.length),a.fraction);
}
function muscleBar(container,base,compare){
  const button=document.createElement('button');
  button.dataset.base=base;
  button.textContent=anatomy.get(base).title;
  button.onclick=()=>selectMuscle(base);
  const track=document.createElement('span');
  const bar=document.createElement('i');
  track.append(bar);
  if(compare)track.className='stanceTrack';
  button.append(track);
  container.append(button);
  return bar;
}
function setMuscleBar(bar,level){
  bar.style.transform='scaleX('+level+')';
  bar.style.backgroundColor=loadTint(level).css;
  const label=level<.01?'kaum':focusLabels[Math.round(level*2)];
  bar.parentElement.setAttribute('aria-label','Relativer Modellwert '+label);
}
// Use one reference peak for all three muscles and all stance widths.
const adductorTable=headData.adductors;

const adductorParts=new Map([
 ['Adductor magnus',['add_mag1_r','add_mag2_r','add_mag3_r']],
 ['Adductor longus',['add_long_r']],
 ['Adductor brevis',['add_brev_r']]
]);
function peakExtension(){
 const fibres=adductorTable.muscles;
 let peak=0;
 for(const keys of adductorParts.values()){
  for(let i=0;i<fibres[keys[0]].length;i++){
   const moment=keys.reduce((sum,key)=>sum+fibres[key][i][1],0);
   peak=Math.max(peak,-moment);
  }
 }
 return peak;
}
const extensionPeak=peakExtension();
const adductorBars=new Map();
function setupAdductors(mode){
 ui('adductorFocus').hidden=mode!=='squat';
 ui('adductorRows').replaceChildren();
 adductorBars.clear();
 if(mode!=='squat')return;
 for(const base of adductorParts.keys()){
  adductorBars.set(base,muscleBar(ui('adductorRows'),base,squatSettings.width!==legDefaults.squat.width));
 }
}
function adductorFocus(pose,hipLoad){
 // The torso only pitches in a squat. The femoral axis therefore gives
 // abduction directly, independent of foot yaw and mirrored side.
 const spread=Math.asin(Math.min(1,Math.abs(pose.thigh.elements[4])));
 const levels=new Map();
 for(const [base,keys] of adductorParts){
  // Flexion moments do not contribute to this extension-only indicator.
  const levelAt=angle=>{
   const moment=keys.reduce((sum,key)=>sum+sampleMomentTable(adductorTable,key,pose.hipFlexion,angle,1),0);
   return hipLoad*Math.max(0,-moment)/extensionPeak;
  };
  const level=levelAt(spread);
  levels.set(base,level);
  const bar=adductorBars.get(base);
  setMuscleBar(bar,level);
  if(spread>0)bar.parentElement.style.setProperty('--standard',100*levelAt(0)+'%');
 }
 return levels;
}
function stanceHint(mode){
 const settings=legSettings[mode];
 if(!settings)return '';
 if(mode==='calf'){
  const focus=settings.toes<0?'Fußspitzen innen · Fokus außen':settings.toes>0?
   'Fußspitzen außen · Fokus innen':'Parallele Füße · Neutraler Fokus';
  return focus+'. Die Studie untersuchte Muskelwachstum über neun Wochen. Die Abstufung je Winkel ist eine Modellannahme.';
 }
 if(mode==='legExtension'&&settings.turn){
  return settings.turn>0?'Außendrehung · In einer Studie zeigte der gerade Oberschenkelmuskel hier die höchste Aktivität.':
   'Innendrehung · Eine Studie fand beim äußeren breiten Muskel besonders im mittleren Bewegungsabschnitt eine höhere Aktivität.';
 }
 return '';
}
let headRows=[];
let compareStance=false;
function setupHeads(mode){
 const group=headGroups.find(entry=>entry.modes.includes(mode));
 const panel=ui('headPanel');
 panel.hidden=!group;
 panel.ontoggle=()=>{if(!panel.hidden)applyMotion()};
 headRows=[];
 ui('headRows').replaceChildren();
 if(!group)return;
 ui('headTitle').textContent=group.title;
 ui('headHint').textContent=group.hint;
 const settings=legSettings[mode];
 compareStance=!!settings&&Object.keys(settings).some(key=>settings[key]!==legDefaults[mode][key]);
 ui('stanceKey').hidden=!compareStance;
 const hint=stanceHint(mode);
 ui('stanceStudy').hidden=!hint;
 ui('stanceFinding').textContent=hint;
 const calf=mode==='calf';
 ui('rotationNote').hidden=calf;
 ui('momentNote').hidden=calf;
 ui('stanceSource').textContent=calf?'Studie zum Wadenheben':'EMG-Studie';
 ui('stanceSource').href='https://pubmed.ncbi.nlm.nih.gov/'+(calf?'32735428':'25148303')+'/';
 for(const base of Object.values(group.parts)){
  if(!roles[mode][0].test(base))continue;
  const bar=muscleBar(ui('headRows'),base,compareStance);
  headRows.push({base,bar,part:headParts.get(base),direction:group.direction});
 }
}
// Compare each muscle with its own straight-knee capacity at this ankle angle.
// The symmetric colour range illustrates a trend, not measured activation.
function calfFocus(motion,toes){
 const straight={...motion,knee:0};
 const bias=.2*toes/25;
 const emphasis={med_gas_r:.8+bias,lat_gas_r:.8-bias,soleus_r:.8};
 const weights=new Map();
 for(const {base,part} of headRows){
  const reference=headSample(part,straight,1);
  const ratio=reference?headSample(part,motion,1)/reference:0;
  weights.set(base,THREE.MathUtils.clamp(ratio*emphasis[part.key],0,1));
 }
 return weights;
}
function relativeMoments(mode,pose,settings){
 const motion=jointMotion(pose);
 if(mode==='calf')return calfFocus(motion,settings.toes);
 const column=mode==='hinge'?2:1;
 const weights=new Map();
 for(const row of headRows){
  const moment=headSample(row.part,motion,column);
  weights.set(row.base,Math.max(0,row.direction*moment));
 }
 // The strongest contributor at this pose follows the joint load.
 const peak=Math.max(1e-6,...weights.values());
 for(const [base,moment] of weights)weights.set(base,moment/peak);
 return weights;
}
function legColourLoad(leg,model){
 if(model.leg==='both')return THREE.MathUtils.clamp(leg.kneeArm/colourPeaks.primary,0,1);
 return Math.min(1,Math.abs(leg.arm)/colourPeaks.primary);
}
function headWeights(mode,pose,load){
 if(!headRows.length||(mode!=='calf'&&!ui('headPanel').open))return null;
 const weights=relativeMoments(mode,pose,legSettings[mode]);
 let standard,standardLoad;
 if(compareStance){
  const t=Number(ui('phase').value)/100;
  const reference=matrices('l',mode,deviation?.phase?.(t)??t,'l',deviation,legDefaults[mode]);
  standard=relativeMoments(mode,reference,legDefaults[mode]);
  const model=resistance[mode];
  const leg=legGeometry(reference,model);
  standardLoad=mode==='hinge'?THREE.MathUtils.clamp(leg.hipArm/colourPeaks.secondary,0,1):legColourLoad(leg,model);
 }
 ui('headZero').hidden=load>.01;
 for(const {base,bar} of headRows){
  if(standard)bar.parentElement.style.setProperty('--standard',100*standardLoad*standard.get(base)+'%');
  setMuscleBar(bar,load*weights.get(base));
 }
 return weights;
}

function shortening(bind,pose,motion){
 const part=headParts.get(bind.item.base);
 // Negative musculotendon length in metres increases with shortening.
 if(part)return -headSample(part,motion,0)/1000;
 switch(bind.profile.type){
  case 'brachialis':return motion.elbow;
  case 'chest':{
   bind.lengthOrigin??=chestAttachment(bind,false);
   bind.lengthInsertion??=chestAttachment(bind,true);
   const origin=bind.lengthOrigin.clone().applyMatrix4(pose[bind.groups[0].from]);
   const insertion=bind.lengthInsertion.clone().applyMatrix4(pose.arm);
   return -origin.distanceTo(insertion)/bind.lengthOrigin.distanceTo(bind.lengthInsertion);
  }
  default:return fibreStrain(bind,pose,motion,bind.side==='l'?1:-1);
 }
}
let lengthRows=[];

let holding=false;
let resumeAfterHold=false;
function setHolding(active){
 holding=active;
 ui('hold').setAttribute('aria-pressed',String(active));
 ui('hold').textContent=active?'Halten beenden':'Unter Spannung halten';
}
function toggleHold(){
 if(holding){
  setHolding(false);
  if(resumeAfterHold)ui('play').click();
  updateLengths();
  return;
 }
 resumeAfterHold=playing;
 pause();
 setHolding(true);
 updateLengths();
}
function sampleLengths(muscles,side,mode,example){
 const samples=muscles.map(()=>[]);
 for(let i=0;i<=100;i++){
  const t=i/100;
  const phase=example?.phase?.(t)??t;
  const pose=matrices(side,mode,phase,side,example);
  const motion=jointMotion(pose);
  muscles.forEach((bind,index)=>samples[index].push(shortening(bind,pose,motion)));
 }
 return samples;
}
function prepareLengths(mode){
 const container=ui('lengthRows');
 container.replaceChildren();
 lengthRows=[];
 ui('workPhase').textContent='';
 if(!ui('lengthPanel').open||!resistance[mode])return;
 const side=mode==='rowone'?ui('rowSide').value:'l';
 const muscles=binds.filter(bind=>bind.side===side&&bind.profile&&bind.item.role===0);
 const reference=sampleLengths(muscles,side,mode,null);
 const current=deviation?sampleLengths(muscles,side,mode,deviation):reference;
 ui('lengthReference').hidden=!deviation;
 muscles.forEach(({item},index)=>{
  // Keep the scale fixed for both techniques, including shortened repetitions.
  const values=reference[index];
  const min=Math.min(...values,...current[index]);
  const max=Math.max(...values,...current[index]);
  const threshold=headParts.has(item.base) ? .002 : .025;
  if(max-min<threshold)return;
  const relative=value=>(max-value)/(max-min);
  const positions=current[index].map(relative);
  const baseline=deviation?values.map(relative):null;
  const button=document.createElement('button');
  const label=document.createElement('span');
  label.textContent=item.info.title;
  const state=document.createElement('strong');
  const track=document.createElement('span');
  track.className='lengthTrack';
  const work=document.createElement('span');
  work.className='workType';
  button.append(label,state,track,work);
  button.onclick=()=>selectMuscle(item.base);
  container.append(button);
  if(baseline)track.classList.add('compareLength');
  lengthRows.push({positions,baseline,state,track,work});
 });
 ui('hold').disabled=!lengthRows.length;
 if(!lengthRows.length)ui('workPhase').textContent='Zu geringe Längenänderung für einen Vergleich';
 updateLengths();
}
function updateLengths(){
 if(!lengthRows.length)return;
 const phase=Number(ui('phase').value);
 const endpoint=phase===0||phase===100;
 const status=ui('workPhase');
 if(holding)status.textContent='Simulierte Haltephase';
 else if(!playing)status.textContent='Standbild';
 else if(endpoint)status.textContent='Umkehrpunkt';
 else status.textContent=Math.sin(cycle)>0?'Hinbewegung':'Rückbewegung';
 for(const {positions,baseline,state,track,work} of lengthRows){
  const value=positions[phase];
  const percent=100*THREE.MathUtils.clamp(value,0,1);
  track.style.setProperty('--position',percent+'%');
  if(baseline)track.style.setProperty('--reference',100*baseline[phase]+'%');
  if(holding){
   state.textContent='hält';
   work.textContent='Isometrisch · Länge bleibt gleich';
  }else if(!playing||endpoint){
   state.textContent=value<.001?'am kürzesten':value>.999?'am längsten':'Zwischenstellung';
   work.textContent='';
  }else{
   // Use the animation direction even on repeated frames and after a variant switch.
   const before=positions[Math.max(0,phase-2)];
   const after=positions[Math.min(100,phase+2)];
   const change=Math.sign(Math.sin(cycle))*(after-before);
   if(Math.abs(change)<.001){
    state.textContent='kaum Änderung';
    work.textContent='';
   }else{
    state.textContent=change<0?'wird kürzer':'wird länger';
    work.textContent=change<0?'Konzentrisch':'Exzentrisch';
   }
  }
 }
}
function configureLoad(mode){
 setupHeads(mode);
 setupAdductors(mode);
 ui('hold').onclick=toggleHold;
 ui('lengthPanel').ontoggle=()=>{
  if(holding&&!ui('lengthPanel').open)toggleHold();
  prepareLengths(ui('exercise').value);
 };
 loadMeshes.length=0;
 colourPeaks=colourScale(mode);
 const model=resistance[mode];
 ui('loadPanel').hidden=!model;
 const legs=!!model?.leg;
 ui('loadPanel').classList.toggle('legs',legs);
 ui('leverPlot').hidden=ui('angleOption').hidden=!model;
 ui('leverPlot').ontoggle=()=>plotLevers(mode);
 ui('jointAngles').onchange=applyMotion;
 ui('guideOption').hidden=!model;
 const sideView=['curl','curlCable','front','frontCable','pullover','cablepull','row','rowclose'];
 ui('guideView').textContent=sideView.includes(mode)?'Am besten von der Seite betrachten.':
  isLateral(mode)||mode==='press'?'Am besten von vorne betrachten.':'Zum Vergleichen das Modell drehen.';
 ui('guide').onchange=applyMotion;
 if(!model)return;
 ui('loadJoint').textContent=legs?'Knie':model.elbow?'Ellenbogen':'Schulter';
 ui('hipLoad').hidden=model.leg!=='both';
 ui('elbowLoad').hidden=!isPress(mode);
 if(model.leg==='knee'){
  const extend=mode==='legExtension';
  ui('loadNote').textContent=extend?'Modell mit tiefem Kabelzug von hinten am Unterschenkel.':'Modell mit erhöhtem Kabelzug von vorne am Unterschenkel.';
  ui('legKey').textContent='Gelb · Seilzug am Unterschenkel. Türkis · Hebelarm am Knie.';
  ui('curveRange').textContent=extend?'Von 90° bis 5° Kniebeugung':'Von 5° bis 90° Kniebeugung';
 }else if(model.leg==='ankle'){
  ui('loadNote').textContent='Angenommene senkrechte Bodenkraft am Vorfuß. Der Winkel zeigt die Fußsenkung ab dem Stand.';
  ui('legKey').textContent='Gelb · Bodenkraft. Türkis · Hebelarm am Sprunggelenk.';
  ui('curveRange').textContent='Vom Stand bis zum höchsten Fersenstand';
 }else if(legs){
  ui('loadNote').textContent='Geschätzte Hebelarme bei senkrechter Bodenkraft durch den Mittelfuß.';
  ui('legKey').textContent='Gelb · Bodenkraft. Türkis · Knie. Grün · Hüfte.';
  ui('curveRange').textContent='Vom Stand bis zum tiefsten Punkt';
 }else{
  ui('angleKey').textContent=model.horizontal?'Oberarm quer zum Rumpf · 0° seitlich, 90° nach vorn':
   model.elbow?'Winkel der Ellenbogenbeugung':'Winkel zwischen Oberarm und Rumpf';
  ui('guideHand').textContent=mode==='rowone'&&ui('rowSide').value==='r'?'rechten':'linken';
  ui('curveRange').textContent=model.elbow?'Ellenbogen · Start bis Endposition':'Schulter · Start bis Endposition';
  ui('loadNote').textContent='Geschätzter Hebelarm bei '+(model.pulley?'konstantem Seilzug.':'senkrechter Gewichtskraft.');
 }
 if(isPress(mode)){
  ui('curveRange').textContent='Türkis – Schulter · Gelb – Ellenbogen';
  ui('loadNote').textContent='Geschätzte Hebelarme bei senkrechter Gewichtskraft. Am Ellenbogen zählt das äußere Beugemoment.';
 }
 ui('colourNote').textContent='Rot zeigt den geschätzten Trainingsfokus. Die Farbskala richtet sich nach dem Hebelarm im Bewegungsverlauf.';
 if(!isPress(mode)&&movementFamilies.some(group=>group.includes(mode)))ui('colourNote').textContent='Ähnliche Varianten teilen sich eine Rotskala für den Schulterhebelarm. Die Muskelgewichtung ist schematisch.';
 if(jointFocus[mode]){
  ui('colourNote').textContent=model.leg
   ?'Je länger der äußere Hebelarm, desto dunkler das Rot. Als Vergleich dient die vollständige Bewegung.'
   :'Kurzhantel und Kabelzug nutzen dieselbe Rotskala. Je länger der äußere Hebelarm, desto dunkler das Rot.';
 }
 if(mode==='calf')ui('colourNote').textContent='Rot und Balken zeigen den geschätzten Fokus je Muskel im Vergleich zu seiner Standardstellung. Die tatsächliche Muskelaktivität kann abweichen.';
 setupPair(mode);
 const compare=ui('compare');
 const variant=ui('partner').value;
 compare.hidden=!variant||!(mode.endsWith('Cable')||variant.endsWith('Cable'));
 if(compare.hidden)return;
 compare.textContent=mode.endsWith('Cable')?'Zur Kurzhantel':'Zum Kabelzug';
 compare.onclick=()=>ui('swap').click();
}
function showLever(bar,text,length,reference){
 const ratio=Math.min(1,length/reference);
 ui(bar).value=ratio;
 ui(text).textContent=Math.round(length*100)+' cm';
}
function updateLoad(mode,pose,side){
 const model=resistance[mode];
 const showGuide=!ui('guideOption').hidden&&ui('guide').checked;
 ui('guideKey').hidden=!showGuide||!!model?.leg;
 ui('legKey').hidden=!showGuide||!model?.leg;
 if(showGuide&&!forceGuide)forceGuide=createForceGuide();
 if(forceGuide)forceGuide.group.visible=showGuide;
 if(!model)return;
 let load,hipLoad,elbowLoad;
 let loads={};
 const angle=value=>ui('jointAngles').checked?' '+Math.round(value/rad)+'°':'';
 if(model.leg==='knee'||model.leg==='ankle'){
  const leg=legGeometry(pose,model);
  if(showGuide)forceGuide.update(leg.contact,leg.pivot,leg.force);
  ui('loadJoint').textContent=(model.leg==='knee'?'Knie':'Sprunggelenk')+angle(leg.angle);
  showLever('loadBar','loadText',Math.abs(leg.arm),leverScale(model));
  load=legColourLoad(leg,model);
 }else if(model.leg==='both'){
  const leg=legGeometry(pose,model);
  const {kneeArm,hipArm}=leg;
  if(showGuide)forceGuide.updateLegs(leg);
  ui('loadJoint').textContent='Knie'+angle(leg.kneeAngle);
  ui('hipJoint').textContent='Hüfte'+angle(leg.hipAngle);
  showLever('loadBar','loadText',Math.abs(kneeArm),.30);
  showLever('hipBar','hipText',Math.abs(hipArm),.30);
  // Only an external flexion moment calls for an opposing extensor moment.
  load=legColourLoad(leg,model);
  hipLoad=THREE.MathUtils.clamp(hipArm/colourPeaks.secondary,0,1);
 }else{
  const arm=armGeometry(pose,model,side,mode);
  loads=supportLoads(mode,pose,side,arm);
  if(showGuide)forceGuide.update(arm.contact,arm.pivot,arm.force);
  ui('loadJoint').textContent=(model.elbow?'Ellenbogen':'Schulter')+angle(arm.angle);
  showLever('loadBar','loadText',arm.arm,leverScale(model));
  load=Math.min(1,arm.arm/colourPeaks.primary);
  if(isPress(mode)){
   ui('elbowJoint').textContent='Ellenbogen'+angle(arm.elbowAngle);
   showLever('elbowBar','elbowText',arm.elbowArm,.30);
   elbowLoad=Math.min(1,arm.elbowArm/colourPeaks.secondary);
  }
 }
 if(deviation){
  const reference=leverSamples(mode)[Number(ui('phase').value)];
  const compare=(joint,arm,text)=>joint+' '+Math.round(Math.abs(arm)*100)+' → '+ui(text).textContent;
  const values=model.leg==='both'
   ?[compare('Knie',reference.kneeArm,'loadText'),compare('Hüfte',reference.hipArm,'hipText')]
   :[compare(ui('loadJoint').textContent.split(' ')[0],reference.arm,'loadText')];
  if(isPress(mode))values.push(compare('Ellenbogen',reference.elbowArm,'elbowText'));
  ui('difference').textContent='Hebelarm (Referenz → Abweichung) · '+values.join(' · ');
 }
 ui('angleKey').hidden=!!model.leg||!ui('jointAngles').checked;
 updateLengths();
 plotLevers(mode);
 if(liveHeading){
  const label='Hauptmuskeln · Hebelarm '+ui('loadText').textContent;
  if(liveHeading.textContent!==label){
   liveHeading.textContent=label;
   liveHeading.parentElement.style.setProperty('--role',loadTint(load).css);
  }
 }
 const groupLoad=isPress(mode)?elbowLoad:mode==='hinge'?hipLoad:load;
 const weights=headWeights(mode,pose,groupLoad);
 const adductors=mode==='squat'?adductorFocus(pose,hipLoad):null;
 loads.primary=load;
 if(hipLoad!==undefined)loads.hip=hipLoad;
 if(elbowLoad!==undefined)loads.elbow=elbowLoad;
 for(const {mesh,item,joint,weight} of loadMeshes){
  const base=item.base;
  const adductor=adductors?.get(base);
  const level=adductor??(weights?.has(base)?groupLoad*weights.get(base):loads[joint]*weight);
  const tint=loadTint(level,adductor===undefined?item.role:0);
  mesh.material.color.copy(tint.linear);
  if(item.roleButton&&item.lastTint!==tint){
   item.roleButton.style.setProperty('--role',tint.css);
   item.lastTint=tint;
  }
 }
}
function alignRowSelection(){
 if(!selected?.info||selected.hit!=='Muskeln')return;
 const target=items.find(item=>item.name===selected.base+'.'+ui('rowSide').value);
 if(!target||target===selected||target.role<0)return;
 if(course?.muscle===selected){
  // Mirror the isolated muscle and its attachment regions together.
  for(const part of withTendons(selected))hidden.add(part);
  for(const part of course.keys())if(isSoftAttachment(part))hidden.add(part);
  const disabled=course.disabled;
  course=new Map([...course].map(([bone,type])=>[
   attachmentTarget(bone.base,'.'+ui('rowSide').value),type
  ]).filter(([bone])=>bone));
  course.muscle=target;
  course.disabled=disabled;
  for(const part of course.keys())if(isSoftAttachment(part))revealItem(part);
 }
 if(isolated===selected)isolated=target;
 revealCourse(target);
 selected=target;
 selected.hit='Muskeln';
}
function renderRoles(mode){
 configureLoad(mode);
 const rules=roles[mode];
 const back=pullSettings[mode]||backFocus[mode];
 const focus=getFocus(mode);
 const workingSide=mode==='rowone'?ui('rowSide').value:'l';
 let legend=back?'Rückenfokus':'Brustfokus';
 if(mode==='pullover')legend='Brust und Rücken';
 if(mode==='press')legend='Schulter und Trizeps';
 if(isLateral(mode))legend='Seitliche Schulter';
 if(mode==='hinge')legend='Gesäß und Oberschenkelrückseite';
 if(benchPaths[mode])legend='Brust und Trizeps';
 if(mode==='squat'){
  const [knee,hip]=focus;
  legend=knee===hip?'Knie und Hüfte':knee>hip?'Fokus Knie':'Fokus Hüfte';
 }
 ui('focusLegend').querySelector('b').textContent=jointFocus[mode]||legend;
 ui('focusLegend').hidden=!focus&&!jointFocus[mode];
 liveHeading=null;
 ui('training').hidden=!rules;
 const buttons=ui('roleList');
 buttons.replaceChildren();
 for(const item of items){
  item.role=rules&&item.info?rules.findIndex(pattern=>pattern.test(item.base)):-1;
  item.roleButton=null;
  item.lastTint=null;
  if(rules&&item.info&&item.role<0&&!resistance[mode].leg&&!resistance[mode].elbow&&cuff.test(item.base))item.role=2;
  if(item.info&&deviation?.additional?.test(item.base))item.role=3;
  if(mode==='rowone'&&(item.role===0||item.role===1||cuff.test(item.base))&&!item.name.endsWith('.'+workingSide))item.role=-1;
  const part=focusPart(mode,item.base);
  item.emphasis=focus&&item.role===0?focus[part]:undefined;
  if(mode==='pullover'&&item.role===0&&item.base.startsWith('Latissimus'))item.emphasis=1;
  const color=focusReds[item.emphasis]??(rules?(roleColors[item.role]??0xb99088):colors.Muskeln);
  for(const mesh of item.meshes){
   if(item.role>=0&&mesh.name==='Muskeln'){
    const joint=loadJoint(mode,item.base,item.role);
    const weight=item.emphasis===undefined?1:[.32,.68,1][item.emphasis];
    loadMeshes.push({mesh,item,joint,weight});
   }
   if(mesh.name==='Muskeln')mesh.material.color.setHex(color).convertSRGBToLinear();
  }
 }
 prepareLengths(mode);
 if(!rules)return;
 const headings=deviation?.additional?[...roleNames,'Zusätzliche Bewegung']:roleNames;
 headings.forEach((label,index)=>{
  const group=document.createElement('div');
  const heading=document.createElement('strong');
  heading.textContent=colourPeaks&&index===0?'Trainingsfokus':label;
  if(index===0&&jointFocus[mode])liveHeading=heading;
  group.style.setProperty('--role','#'+roleColors[index].toString(16).padStart(6,'0'));
  group.append(heading);
  for(const item of items){
   if(item.role!==index||!item.name.endsWith('.'+workingSide))continue;
   const button=document.createElement('button');
   button.textContent=item.info.title;
   if(item.emphasis!==undefined){
    button.style.setProperty('--role','#'+focusReds[item.emphasis].toString(16));
    button.textContent+=' · '+focusLabels[item.emphasis];
   }
   item.roleButton=button;
   button.dataset.base=item.base;
   button.onclick=()=>selectMuscle(item.base);
   group.append(button);
  }
  if(group.childElementCount>1)buttons.append(group);
 });
 ui('muscleSide').disabled=mode==='rowone';
 if(mode==='rowone')ui('muscleSide').value=workingSide;
 ui('muscleSide').onchange=()=>{
  if(selected?.role>=0)selectMuscle(selected.base);
 };
}
// Approximate footprints in the Z atlas rest pose. Centre and radii in mm,
// mirrored by the shader for the right side. The bone limits each patch.
const quadriceps=['Rectus femoris muscle','Vastus lateralis muscle','Vastus medialis muscle','Vastus intermedius muscle'];
// Rest-pose landmarks measured on the Z mesh. C/T/L tips use the shared
// vertebra. Transverse processes and rib angles mirror with the muscle.
const spinousTips={
 C7:[1443,-77],T1:[1427,-83],T2:[1406,-89],T3:[1381,-100],T4:[1361,-101],
 T5:[1326,-99],T6:[1287,-100],T7:[1266,-98],T8:[1235,-100],T9:[1212,-96],
 T10:[1174,-92],T11:[1154,-84],T12:[1119,-77],L1:[1088,-71],L2:[1056,-66],
 L3:[1030,-66],L4:[1004,-66],L5:[983,-70]
};
function spinousLinks(muscle,levels,relation='Ursprung'){
 return levels.split(' ').map(level=>{
  const [y,z]=spinousTips[level];
  return ['Vertebra '+level,relation,muscle,[2,y,z+2,5,7,6]];
 });
}
const thoracicTips=[
 [39,1447,-37],[38,1434,-51],[34,1410,-65],[35,1383,-73],
 [38,1359,-81],[38,1330,-88],[38,1295,-84],[35,1262,-81],
 [36,1235,-80],[38,1205,-71],[29,1179,-62],[23,1143,-51]
];
const ribAngles={
 Second:[53,1428,-43],Third:[43,1409,-60],Fourth:[59,1384,-74],Fifth:[63,1354,-81],
 Sixth:[64,1317,-95],Seventh:[66,1282,-93],Eighth:[58,1255,-91],Ninth:[59,1222,-90],
 Tenth:[56,1189,-82],Eleventh:[45,1160,-75],Twelfth:[38,1130,-59]
};
const backFascia='Posterior layer of thoracolumbar fascia';
const longissimusName='Longissimus thoracis muscle';
function isSoftAttachment(part){
 return !part.meshes.some(mesh=>mesh.name==='Knochen');
}
function attachmentTarget(base,side){
 return items.find(item=>item.name===base+side||item.name===base);
}
const ribCartilages=['fifth','sixth','seventh','eighth','ninth','tenth'];
function cartilageLinks(muscle,relation,first,centres){
 return centres.map((centre,index)=>{
  const rib=ribCartilages[first-5+index];
  return ['Costal cartilage of '+rib+' rib',relation,muscle,[...centre,13,9,8]];
 });
}
// The toe coordinates refer to the bases of the middle phalanx and both surfaces of the distal phalanx.
const toeAttachments=[
 ['second',[100,19,112],[102,17,127],[104,10,127]],
 ['third',[115,17,106],[119,16,120],[119,10,121]],
 ['fourth',[129,16,95],[132,17,107],[132,9,107]],
 ['fifth',[140,14,82],[142,15,88],[141,10,88]]
];
const attachmentLinks=[
 ['Ilium.body','Ursprung am oberen Pfannenrand','Rectus femoris muscle',[99,899,-2,10,7,13]],
 ['Femur.body','Ursprung außen an der rauen Linie','Vastus lateralis muscle',[105,687,-16,11,101,7]],
 ['Femur.body','Ursprung innen an der rauen Linie','Vastus medialis muscle',[93,664,-14,12,120,8]],
 ['Femur.body','Ursprung am vorderen Schaft','Vastus intermedius muscle',[106,693,9,17,107,9]],
 ['Femur.body','Ursprung an der äußeren Leiste','Short head of biceps femoris',[96,601,-19,10,102,9]],
 ['Pubis','Ursprung','Gracilis muscle',[16,826,26,10,14,18]],
 ['Pubis','Ursprung','Pectineus muscle',[35,858,41,20,8,10]],
 ['Femur.body','Ansatz an der Kammlinie','Pectineus muscle',[97,751,-6,8,22,9]],
 ['Pubis','Ursprung','Adductor longus',[16,841,47,10,9,9]],
 ['Femur.body','Ansatz an der rauen Linie','Adductor longus',[91,637,-15,10,58,7]],
 ['Pubis','Ursprung','Adductor brevis',[17,833,36,9,10,10]],
 ['Femur.body','Ansatz an der rauen Linie','Adductor brevis',[100,718,-15,9,40,9]],
 ['Pubis','Ursprung','(Adductor minimus)',[19,821,17,8,9,11]],
 ['Femur.body','Ansatz','(Adductor minimus)',[101,749,-15,10,25,9]],
 ['Pubis','Ursprung am unteren Schambeinast','Adductor magnus',[22,817,15,9,9,11]],
 ['Ischium.body','Ursprung am Sitzbeinast','Adductor magnus',[31,807,-9,12,8,13]],
 ['Femur.body','Ansatz an der rauen Linie','Adductor magnus',[96,642,-17,13,137,9]],
 ['Femur.femurmedial','Ansatz am Adduktorenhöcker','Adductor magnus',[39,473,-30,8,8,9]],

 ['Tibia.body','Ansatz oberhalb der Schollenmuskellinie','Popliteus muscle',[71,392,-48,19,14,12]],
 ['Tibia.body','Ursprung an der Schollenmuskellinie','Soleus muscle',[76,353,-36,16,30,8]],
 ['Fibula.body','Ursprung','Soleus muscle',[109,354,-51,9,39,7]],
 ['Femur.body','Ursprung','Plantaris muscle',[97,490,-32,9,12,9]],
 ['Calcaneus','Ansatz','Plantaris muscle',[61,40,-82,6,9,7]],
 ['Tibia.body','Ursprung','Tibialis anterior muscle',[90,306,-15,9,80,10]],
 ['Medial cuneiform bone','Ansatz','Tibialis anterior muscle',[61,46,16,6,9,8]],
 ['First metatarsal bone','Ansatz','Tibialis anterior muscle',[63,39,31,6,8,7]],
 ['Tibia.body','Ursprung','Tibialis posterior muscle',[82,280,-32,9,64,7]],
 ['Fibula.body','Ursprung','Tibialis posterior muscle',[103,282,-47,7,68,6]],
 ['Navicular bone','Hauptansatz','Tibialis posterior muscle',[58,54,-3,8,7,8]],
 ['Medial cuneiform bone','Ansatz','Tibialis posterior muscle',[69,39,9,7,6,8]],
 ['Intermediate cuneiform bone','Ansatz über Sehnenzüge','Tibialis posterior muscle',[82,49,10,6,6,7]],
 ['Lateral cuneiform bone','Ansatz über Sehnenzüge','Tibialis posterior muscle',[93,42,7,6,6,7]],
 ['Cuboid bone','Ansatz über Sehnenzüge','Tibialis posterior muscle',[92,34,-8,7,7,7]],
 ['Second metatarsal bone','Ansatz über Sehnenzüge','Tibialis posterior muscle',[86,42,23,6,7,7]],
 ['Third metatarsal bone','Ansatz über Sehnenzüge','Tibialis posterior muscle',[96,36,19,6,7,7]],
 ['Fourth metatarsal bone','Ansatz über Sehnenzüge','Tibialis posterior muscle',[104,31,11,6,7,7]],
 ['Fibula.body','Ursprung','Fibularis longus muscle',[114,329,-43,6,62,7]],
 ['Medial cuneiform bone','Ansatz','Fibularis longus muscle',[76,40,20,6,8,8]],
 ['First metatarsal bone','Ansatz','Fibularis longus muscle',[75,34,29,7,7,7]],
 ['Fibula.body','Ursprung','Fibularis brevis muscle',[109,225,-46,6,90,8]],
 ['Fifth metatarsal bone','Ansatz','Fibularis brevis muscle',[115,31,-7,7,7,8]],
 ['Fibula.body','Ursprung','Fibularis tertius muscle',[101,145,-43,6,42,6]],
 ['Fifth metatarsal bone','Ansatz','Fibularis tertius muscle',[112,39,5,7,5,8]],
 ['Fibula.body','Ursprung','Flexor hallucis longus',[103,211,-54,7,84,6]],
 ['Distal phalanx of first finger of foot','Ansatz','Flexor hallucis longus',[79,11,112,7,4,5]],
 ['Fibula.body','Ursprung','Extensor hallucis longus',[104,239,-40,6,55,6]],
 ['Distal phalanx of first finger of foot','Ansatz','Extensor hallucis longus',[79,20,112,7,4,5]],
 ['Tibia.body','Ursprung','Flexor digitorum longus',[72,261,-32,8,73,6]],
 ['Tibia.tibialateral','Ursprung','Extensor digitorum longus',[108,411,-23,8,10,10]],
 ['Fibula.body','Ursprung','Extensor digitorum longus',[108,300,-38,7,88,6]],
 ...toeAttachments.flatMap(([toe,middle,dorsal,plantar])=>[
  ['Middle phalanx of '+toe+' finger of foot','Ansatz','Extensor digitorum longus',[...middle,4,3,4]],
  ['Distal phalanx of '+toe+' finger of foot','Ansatz','Extensor digitorum longus',[...dorsal,4,2.5,4]],
  ['Distal phalanx of '+toe+' finger of foot','Ansatz','Flexor digitorum longus',[...plantar,4,2.5,4]]
 ]),

 ['Pubis','Ursprung','Rectus abdominis muscle',[12,854,52,13,9,8]],
 ['Xiphoid process','Ansatz','Rectus abdominis muscle',[5,1228,107,7,9,6]],
 ...cartilageLinks('Rectus abdominis muscle','Ansatz',5,[[52,1253,104],[44,1237,109],[31,1225,108]]),
 ['Pubis','Ursprung','Pyramidalis muscle',[14,853,54,10,7,5]],
 ['Linea alba','Ansatz','Pyramidalis muscle',[3,915,72,5,14,12]],
 ['Fifth rib','Ursprung',outerOblique,[119,1268,47,10,12,16]],
 ['Sixth rib','Ursprung',outerOblique,[117,1232,62,11,12,16]],
 ['Seventh rib','Ursprung',outerOblique,[130,1199,49,11,12,16]],
 ['Eighth rib','Ursprung',outerOblique,[127,1166,25,11,12,16]],
 ['Ninth rib','Ursprung',outerOblique,[127,1135,4,11,12,16]],
 ['Tenth rib','Ursprung',outerOblique,[124,1099,-3,10,12,16]],
 ['Eleventh rib','Ursprung',outerOblique,[112,1076,-14,9,12,14]],
 ['Twelfth rib','Ursprung',outerOblique,[81,1067,-44,8,11,11]],
 ['Ilium.body','Ansatz am Beckenkamm',outerOblique,[119,996,5,19,21,34]],
 ['Pubis','Ansatz',outerOblique,[21,849,52,7,7,6]],
 ['Ilium.body','Ursprung am Beckenkamm',innerOblique,[107,1002,-6,32,14,38]],
 ['Inguinal ligament','Ursprung',innerOblique,[94,918,53,43,43,10]],
 [backFascia,'Ursprung',innerOblique,[65,1031,-55,13,63,18]],
 ['Tenth rib','Ansatz',innerOblique,[122,1076,15,12,9,14]],
 ['Eleventh rib','Ansatz',innerOblique,[113,1069,-9,10,10,12]],
 ['Twelfth rib','Ansatz',innerOblique,[81,1065,-43,8,9,10]],
 ...cartilageLinks(transverseAbdomen,'Ursprung',7,[[41,1209,97],[74,1154,87],[94,1114,68],[102,1080,51]]),
 // Use rib tips as proxies for cartilages 11 and 12, which lack separate meshes.
 ['Eleventh rib','Ursprung am Rippenende',transverseAbdomen,[115,1064,-4,9,9,10]],
 ['Twelfth rib','Ursprung am Rippenende',transverseAbdomen,[81,1063,-41,8,9,10]],
 ['Middle layer of thoracolumbar fascia','Ursprung',transverseAbdomen,[63,1032,-54,12,64,16]],
 ['Ilium.body','Ursprung am Beckenkamm',transverseAbdomen,[102,996,-8,32,16,39]],
 ['Inguinal ligament','Ursprung',transverseAbdomen,[106,932,53,26,28,9]],
 ...[innerOblique,transverseAbdomen].map(name=>['Pubis','Ansatz über die gemeinsame Sehne',name,[23,854,44,16,9,10]]),
 ...[outerOblique,innerOblique,transverseAbdomen].map(name=>['Linea alba','Ansatz über die Sehnenplatte',name,[3,1063,98,8,188,47]]),
 ['Ilium.body','Ursprung am Beckenkamm',quadratus,[68,993,-46,24,16,16]],
 ['Twelfth rib','Ansatz',quadratus,[60,1102,-55,18,21,13]],
 ...[[37,1111,-41],[42,1083,-39],[42,1050,-32],[44,1023,-32]].map((tip,i)=>
  ['Vertebra L'+(i+1),'Ansatz am Querfortsatz',quadratus,[...tip,8,7,8]]),
 ['Ilium.body','Ursprung','Gluteus maximus muscle',[60,960,-65,17,28,17]],
 ['Sacrum','Ursprung','Gluteus maximus muscle',[29,904,-73,20,43,17]],
 ['Coccyx','Ursprung','Gluteus maximus muscle',[7,845,-77,9,15,10]],
 ['Iliotibial tract','Ansatz','Gluteus maximus muscle',[137,818,-42,19,79,16]],
 ['Femur.body','Ansatz an der Gesäßrauigkeit','Gluteus maximus muscle',[116,753,-21,10,37,8]],
 ['Ilium.body','Ursprung','Gluteus medius muscle',[95,962,-24,42,38,38]],
 ['Ilium.body','Ursprung','Gluteus minimus muscle',[95,923,-12,30,24,25]],
 ['Sacrum','Ursprung','Piriformis muscle',[23,910,-48,14,34,19]],
 ['Iliotibial tract','Ansatz','Tensor fasciae latae',[149,781,13,13,55,14]],
 ['Ilium.body','Ursprung in der Darmbeingrube','Iliacus muscle',[82,957,-8,36,39,39]],
 ...['T12','L1','L2','L3','L4','L5'].map((level,i)=>
  ['Vertebra '+level,'Ursprung am Wirbelkörper','Psoas major',[18,[1147,1113,1081,1048,1014,978][i],0,10,11,14]]),
 ['Pubis','Ursprung','Obturator externus',[26,824,12,10,13,13]],
 ['Ischium.body','Ursprung','Obturator externus',[41,820,-17,13,10,11]],

 ...spinousLinks('Latissimus dorsi muscle','T7 T8 T9 T10 T11 T12'),
 [backFascia,'Ursprung über die Rückenfaszie','Latissimus dorsi muscle',[23,1040,-74,44,124,32]],
 ['Ilium.body','Ursprung am Beckenkamm','Latissimus dorsi muscle',[68,994,-54,23,15,16]],
 ['Tenth rib','Ursprung','Latissimus dorsi muscle',[112,1138,-49,12,10,12]],
 ['Eleventh rib','Ursprung','Latissimus dorsi muscle',[95,1111,-54,11,10,11]],
 ['Twelfth rib','Ursprung','Latissimus dorsi muscle',[75,1087,-56,9,10,10]],

 ['Occipital bone','Ursprung','Descending part of trapezius muscle',[15,1567,-74,17,6,10]],
 ['Clavicle','Ansatz am äußeren Drittel','Descending part of trapezius muscle',[123,1420,-36,20,7,16]],
 ...spinousLinks('Transverse part of trapezius muscle','C7 T1 T2 T3'),
 ['Scapula.acromion','Ansatz','Transverse part of trapezius muscle',[154,1410,-58,13,9,16]],
 ['Scapula.spine','Ansatz','Transverse part of trapezius muscle',[132,1399,-78,16,10,11]],
 ...spinousLinks('Ascending part of trapezius muscle','T4 T5 T6 T7 T8 T9 T10 T11 T12'),
 ['Scapula.spine','Ansatz am inneren Ende','Ascending part of trapezius muscle',[76,1375,-99,14,9,8]],

 ...spinousLinks('Rhomboid minor muscle','C7 T1'),
 ['Scapula.spine','Ansatz am inneren Rand','Rhomboid minor muscle',[65,1376,-98,8,13,8]],
 ...spinousLinks('Rhomboid major muscle','T2 T3 T4 T5'),
 ['Scapula.body','Ansatz am inneren Rand','Rhomboid major muscle',[70,1310,-107,11,53,9]],

 ['Sacrum','Ursprung',longissimusName,[10,935,-78,11,29,17]],
 ['Ilium.body','Ursprung am Beckenkamm',longissimusName,[50,978,-67,12,14,12]],
 ...spinousLinks(longissimusName,'L1 L2 L3 L4 L5'),
 ...thoracicTips.map((point,i)=>['Vertebra T'+(i+1),'Ansatz am Querfortsatz',longissimusName,[...point,7,6,6]]),
 ...Object.entries(ribAngles).map(([rib,point])=>[rib+' rib','Ansatz',longissimusName,[...point,8,7,6]]),
 ['Sacrum','Ursprung','Multifidus lumborum muscle',[22,953,-64,15,22,15]],
 ...spinousLinks('Multifidus lumborum muscle','L1 L2 L3 L4 L5','Ansatz'),
 ...['Long','Short'].map(head=>['Radius','Ansatz an der Speichenrauigkeit',head+' head of biceps brachii',[233,1056,-20,6,9,6]]),
 ...['Long','Medial','Lateral'].map(head=>['Ulna','Ansatz am Ellenbogenhöcker',head+' head of triceps brachii',[215,1100,-56,11,7,6]]),
 ...['Medial head of gastrocnemius','Lateral head of gastrocnemius','Soleus muscle'].map(name=>
  ['Calcaneus','Ansatz über die Achillessehne',name,[75,36,-88,13,10,7]]),
 ...['Acromial','Clavicular','Scapular spinal'].map(part=>['Humerus.delta','Ansatz',part+' part of deltoid muscle',[210,1267,-27,6,13,8]]),
 ['Clavicle','Ursprung am äußeren Drittel','Clavicular part of deltoid muscle',[123,1416,-17,24,7,17]],
 ...quadriceps.map(name=>['Patella','Ansatz über die Quadrizepssehne',name,[91,462,10,17,6,8]]),
 ...quadriceps.map(name=>['Tibia.tuberositas','Indirekter Ansatz über das Kniescheibenband',name,[86,392,2,10,12,6]]),
 ['Femur.femurmedial','Ursprung oberhalb des Knorrens','Medial head of gastrocnemius',[57,475,-49,9,10,10]],
 ['Femur.femurlateral','Ursprung','Lateral head of gastrocnemius',[109,475,-48,9,10,10]],
 ['Femur.femurlateral','Ursprung','Popliteus muscle',[113,453,-43,6,8,7]],
 ['Tibia.tibiamedial','Ansatz hinten','Semimembranosus muscle',[45,421,-37,9,9,9]],
 ['Tibia.tibialateral','Ursprung','Tibialis anterior muscle',[104,410,-12,9,13,10]],
 ['Tibia.pes','Gemeinsame Ansatzregion','Sartorius muscle',[65,383,-11,9,10,8]],
 ['Tibia.pes','Gemeinsame Ansatzregion','Gracilis muscle',[62,377,-16,8,10,8]],
 ['Tibia.pes','Gemeinsame Ansatzregion','Semitendinosus muscle',[61,371,-20,8,10,8]],
 ['Fibula.fibulakopf','Ansatz','Long head of biceps femoris',[119,407,-45,8,9,8]],
 ['Fibula.fibulakopf','Ansatz','Short head of biceps femoris',[118,411,-47,8,9,8]],
 ['Fibula.fibulakopf','Ursprung','Fibularis longus muscle',[119,400,-46,7,10,8]],
 ['Fibula.fibulakopf','Ursprung','Soleus muscle',[109,403,-52,10,10,6]],

 ['Ilium.asis','Ursprung','Sartorius muscle',[118,937,50,7,9,7]],
 ['Ilium.asis','Ursprung','Tensor fasciae latae',[119,934,45,6,10,7]],
 ['Ilium.aiis','Ursprung des geraden Kopfes','Rectus femoris muscle',[103,901,23,7,10,9]],
 ['Ilium.psis','Ursprung','Multifidus lumborum muscle',[49,960,-82,10,12,7]],
 ['Ischium.sitzbein','Ursprung','Long head of biceps femoris',[59,812,-51,9,8,7]],
 ['Ischium.sitzbein','Ursprung','Semitendinosus muscle',[52,807,-47,9,8,7]],
 ['Ischium.sitzbein','Ursprung','Semimembranosus muscle',[46,801,-36,12,7,9]],
 ['Ischium.sitzbein','Ursprung des hinteren Anteils','Adductor magnus',[38,799,-28,7,6,7]],
 ['Femur.major','Ansatz','Gluteus medius muscle',[141,844,-29,9,12,10]],
 ['Femur.major','Ansatz','Gluteus minimus muscle',[136,851,-12,10,10,7]],
 ['Femur.major','Ansatz','Piriformis muscle',[125,857,-22,9,5,8]],
 ['Femur.major','Ansatz in der Rollhügelgrube','Obturator externus',[117,840,-24,6,8,6]],
 ['Scapula.coracoid','Ansatz','Pectoralis minor muscle',[131,1394,-4,7,6,7]],
 ['Femur.major','Ursprung','Vastus lateralis muscle',[133,827,-4,11,15,12]],
 ['Femur.minor','Ansatz','Iliacus muscle',[94,783,-18,8,9,9]],
 ['Femur.minor','Ansatz','Psoas major',[94,789,-23,8,11,9]],
 ['Scapula.acromion','Ursprung','Acromial part of deltoid muscle',[170,1412,-38,7,7,20]],
 ['Scapula.spine','Ursprung','Scapular spinal part of deltoid muscle',[113,1385,-90,26,15,9]],
 ['Scapula.coracoid','Ursprung','Short head of biceps brachii',[140,1394,-5,6,6,6]],
 ['Scapula.glenoid','Ursprung am oberen Pfannenrand','Long head of biceps brachii',[146,1389,-39,6,5,7]],
 ['Humerus.greater','Ansatz','Supraspinatus muscle',[187,1395,-19,8,6,9]],
 ['Humerus.greater','Ansatz','Infraspinatus muscle',[191,1387,-34,7,7,9]],
 ['Humerus.greater','Ansatz','Teres minor muscle',[193,1374,-35,7,8,8]],
 ['Humerus.lesser','Ansatz','Subscapularis muscle',[166,1378,-6,9,11,6]],
 ['Humerus.groove','Sehnenverlauf','Long head of biceps brachii'],
 ['Humerus.groove','Ansatz am Boden','Latissimus dorsi muscle',[182,1341,-16,4,13,5]],
 ['Humerus.groove','Ansatz am inneren Rand','Teres major muscle',[178,1343,-16,4,12,5]],
 ['Humerus.groove','Ansatz am äußeren Rand','Clavicular head of pectoralis major muscle',[188,1343,-16,4,15,5]],
 ['Humerus.groove','Ansatz am äußeren Rand','Sternocostal head of pectoralis major muscle',[188,1343,-16,4,15,5]],
 ['Humerus.groove','Ansatz am äußeren Rand','(Abdominal part of pectoralis major muscle)',[188,1343,-16,4,15,5]]
];
function showAttachment(bone,muscle,relation){
 remember();
 isolated=null;
 layers=new Set(['Knochen','Muskeln','Sehnen']);
 hidden=new Set(items.filter(item=>item!==muscle&&item!==bone&&
  (hidden.has(item)||!item.meshes.some(mesh=>mesh.name==='Knochen'))));
 revealCourse(muscle);
 revealItem(bone);
 for(const mesh of bone.meshes)layers.add(mesh.name);
 if(relation.includes('Ursprung')||relation.includes('Ansatz')){
  course=new Map([[bone,relation.includes('Ursprung')?'Ursprung':'Ansatz']]);
  course.muscle=muscle;
 }
 selected=muscle;
 muscle.hit='Muskeln';
 refresh();
 document.querySelector('aside').scrollTop=0;
 ui('selection').scrollIntoView({block:'nearest'});
}
const attachmentNotes={
 'Calcaneal tendon':['Achillessehne','Überträgt den Zug von Zwillingswadenmuskel und Schollenmuskel auf das Fersenbein. Beim Wadenheben hebt sich dadurch die Ferse.'],
 'Plantar aponeurosis':['Fußsohlenfaszie','Zieht vom Fersenbein in fünf Faserzügen zu den Zehengrundgelenken und stützt das Längsgewölbe. Der Verlauf ist schematisch dargestellt.'],
 'Tibia.pes':['Drei Sehnen','Schneidermuskel, schlanker Muskel und Halbsehnenmuskel setzen hier an der vorderen Innenseite des Schienbeins an. Markiert ist die gemeinsame Ansatzregion.'],
 'Tibia.tuberositas':['Kniescheibenband','Das Ligamentum patellae verbindet die Spitze der Kniescheibe mit der Schienbeinrauigkeit. Es überträgt die Kraft des Quadrizeps auf das Schienbein.'],
 'Patella':['Kniestreckung','Oben setzt die Quadrizepssehne an. Unten zieht das Kniescheibenband zur Schienbeinrauigkeit.'],
 'Femur.femurmedial':['Hinteres Kreuzband','Es verbindet die dem Gelenkzentrum zugewandte Fläche dieses Knorrens mit dem hinteren Bereich zwischen den Schienbeinknorren.'],
 'Femur.femurlateral':['Vorderes Kreuzband','Es verbindet die dem Gelenkzentrum zugewandte Fläche dieses Knorrens mit dem vorderen Bereich zwischen den Schienbeinknorren.'],
 'Fibula.fibulakopf':['Äußeres Seitenband','Das Außenband verläuft vom äußeren Knochenvorsprung oberhalb des Oberschenkelknorrens zum Wadenbeinköpfchen.'],
 'Tibia.tibiamedial':['Inneres Seitenband','Das Innenband zieht vom inneren Knochenvorsprung oberhalb des Oberschenkelknorrens zur Innenseite des oberen Schienbeins.']
};
function attachmentDetails(panel){
 if(selected.sections){
  const sections=document.createElement('details');
  const title=document.createElement('summary');
  title.textContent='Knochenabschnitte';
  sections.append(title);
  for(const part of selected.sections){
   const button=document.createElement('button');
   button.textContent=part.label.replace(/ · (links|rechts)$/,'');
   button.onclick=()=>{
    remember();
    revealItem(part);
    selected=part;
    selected.hit='Knochen';
    refresh();
   };
   sections.append(button);
  }
  panel.append(sections);
 }
 const note=attachmentNotes[selected.base];
 if(note){
  const title=document.createElement('dt');
  title.textContent=note[0];
  const text=document.createElement('dd');
  text.textContent=note[1];
  panel.append(title,text);
 }
 if(selected.base==='Ilium.piis'){
  const title=document.createElement('dt');
  title.textContent='Bandverbindung';
  const text=document.createElement('dd');
  text.textContent='Hier befestigt sich ein Teil des Kreuzbein-Sitzbeinhöcker-Bands (Ligamentum sacrotuberale).';
  panel.append(title,text);
 }
 if(selected.base==='Humerus.head'){
  const title=document.createElement('dt');
  title.textContent='Gelenkfläche';
  const text=document.createElement('dd');
  text.textContent='Der Oberarmkopf bewegt sich in der Schultergelenkpfanne. Die Rotatorenmanschette hält ihn dabei zentriert.';
  panel.append(title,text);
 }
 const groups=new Map();
 for(const [boneBase,relation,muscleBase] of attachmentLinks){
  const region=selected.sections?.find(part=>part.base===boneBase);
  const fromBone=selected.base===boneBase||Boolean(region);
  if(!fromBone&&selected.base!==muscleBase)continue;
  const paired=/\.[lr]$/.test(selected.name);
  const sides=paired?[selected.name.slice(-2)]:['.l','.r'];
  let label=fromBone?relation:relation+' zeigen';
  if(region)label+=' · '+region.label.replace(/ · (links|rechts)$/,'');
  if(!groups.has(label)){
   const title=document.createElement('dt');
   title.textContent=label;
   const buttons=document.createElement('dd');
   groups.set(label,buttons);
   panel.append(title,buttons);
  }
  for(const side of sides){
   const target=attachmentTarget(fromBone?muscleBase:boneBase,side);
   if(!target)continue;
   const bone=region||(fromBone?selected:target);
   const muscle=fromBone?target:selected;
   const button=document.createElement('button');
   button.textContent=paired?target.label.replace(/ · (links|rechts)$/,''):target.label;
   button.onclick=()=>showAttachment(bone,muscle,relation);
   groups.get(label).append(button);
  }
 }
}
function muscleDetails(){
 const panel=ui('muscleDetails');
 panel.replaceChildren();
 if(selected?.info&&!ui('muscleSide').disabled)ui('muscleSide').value=selected.name.endsWith('.r')?'r':'l';
 for(const button of document.querySelectorAll('#roleList button,#headRows button,#adductorRows button')){
  button.setAttribute('aria-pressed',String(selected?.name===button.dataset.base+'.'+ui('muscleSide').value));
 }
 if(!selected)return;
 if(selected.passive)panel.textContent='Schematische Ergänzung · '+selected.passive;
 if(!selected.info){
  attachmentDetails(panel);
  return;
 }

 const overview=document.createElement('dl');
 const attachments=document.createElement('details');
 const summary=document.createElement('summary');
 summary.textContent='Ursprung und Ansatz';
 const landmarks=document.createElement('dl');
 attachments.append(summary,landmarks);
 panel.append(overview,attachments);
 const {action,origin,insertion}=selected.info;
 for(const [title,value] of [['Rolle',selected.emphasis===undefined?['Hauptmuskel','Hilfsmuskel','Stabilisator','Zusätzliche Bewegung'][selected.role]:'Trainingsfokus · '+focusLabels[selected.emphasis]],['Funktion',action],['Ursprung',origin],['Ansatz',insertion]]){
  if(!value)continue;
  const term=document.createElement('dt');
  const description=document.createElement('dd');
  term.textContent=title;
  description.textContent=value;
  const list=title==='Ursprung'||title==='Ansatz'?landmarks:overview;
  list.append(term,description);
 }
 attachmentDetails(landmarks);
 addCourseButton(panel,selected);
 const related=document.createElement('details');
 const heading=document.createElement('summary');
 heading.textContent='Passende Übungen';
 related.append(heading);
 const base=selected.base;
 const side=selected.name.slice(-1);
 for(const [mode,rules] of Object.entries(roles)){
  if(!rules[0].test(base)&&!rules[1].test(base))continue;
  const button=document.createElement('button');
  button.textContent=routines[mode][0];
  button.onclick=()=>{
   if(mode==='rowone')ui('rowSide').value=side;
   setArea('training',mode);
   ui('muscleSide').value=side;
   selectMuscle(base);
   ui('view').scrollIntoView({block:'center'});
  };
  related.append(button);
 }
 if(related.childElementCount>1)panel.append(related);
}
