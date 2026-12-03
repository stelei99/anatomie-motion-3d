# AM3D-01 – Bestandsaufnahme und technische Grundlage

Stand: 2026-12-03. Arbeitsbranch: `feature/anatomie-audit-20261203`. Dies ist ein Code-Audit, **keine anatomische Validierung**.

## Verifizierte Befunde aus dem Repository

| Datei | Ist-Zustand | Konsequenz |
| --- | --- | --- |
| `index.html` | Atlas mit Suchfeld, Strukturliste, Picking-/Isolierfunktionen, Ebenenschaltern, experimenteller rechter Arm, QA- und Rig-Kalibrierungsoberfläche | Bestehende Funktionen erhalten und vor Umbau automatisiert testen |
| `kniebeuge.html` | Schematische Three.js-Segmentgeometrie, Winkelkurven und quasistatische Schwerpunkt-Näherung; kein importiertes anatomisches Rig | Keine Behauptung, dass Kniebeuge bereits das Atlasmodell animiert |
| `README.md` | Beschreibt ältere v2.7.1 und behauptet noch fehlende Web-App-Dateien | Dokumentation und tatsächliche Releases abgleichen |
| `index.html` | Titel nennt Atlas v1.8, Header Version 2.6, mehrere Unterkomponenten mit eigenen Versionsbezeichnungen | Eine zentrale Build-ID erforderlich |

## Sofortige nächste Implementierung

1. **Inventar im Browser erzeugen:** Alle `Object3D`-Knoten, Meshes, SkinnedMeshes, Bones, Materialien und auswählbaren Strukturen als JSON erfassen; GLB-Quelle und SHA vermerken.
2. **Anatomische IDs:** Für jedes separat anklickbare Objekt stabile `anatomyId`, `type`, `side`, `nameLa`, `nameDe`, `origin`, `insertion` hinterlegen. Nicht vorhandene Daten explizit als `null` behandeln.
3. **Bewegungsadapter:** `JointDefinition` mit Neutral-Quaternion, lokaler Achse, Vorzeichen und Grenzen; `setJointAngle` über Quaternion statt Euler-Werte. Erst isolierte Ellbogentests.
4. **Übungsdefinition:** `ExerciseDefinition` mit Phasen, Joint-Targets, Kontaktpunkten und Ausrüstungs-IDs. Erst danach die schematische Kniebeuge auf das reale Rig übertragen.
5. **Testprotokoll:** Windows/Android, Front/Seite/Rücken, 0/15/45/90/145° links/rechts, Reset, Picking, Ebenenwechsel, 10 Kniebeugen, Griffkontakt.

## Abnahmekriterien für AM3D-01

- [x] Kern-Dateien `index.html`, `kniebeuge.html` und `README.md` eingesehen.
- [x] Architekturbruch zwischen Atlas und schematischer Kniebeuge dokumentiert.
- [x] Versionsinkonsistenz im Quelltext dokumentiert.
- [x] JSON-Export für GLB-/Bone-/Mesh-Inventar im Bewegungslabor implementiert (noch nicht im Browser getestet).\n- [ ] Export mit echtem GLB durchgeführt und anatomisch geprüft.
- [ ] Tatsächliche Browser-Auslieferung inklusive Commit-SHA geprüft.
- [ ] 30 relevante Strukturen eindeutig im Mesh-Katalog zugeordnet.
- [ ] Windows-/Android-Regressionstests mit Nachweisen bestanden.

## Architekturregel

**Anatomiedaten ≠ Geometrie ≠ Rig ≠ Übungslogik ≠ UI.** Jede Ebene erhält eine klar definierte Schnittstelle. Neue Muskeln und Sehnen werden erst nach dem Rig-Audit modelliert; alte funktionierende Interaktionen dürfen nicht stillschweigend entfernt werden.

Quellen: Space-Page „Gelenksteuerung – Fehleranalyse und Korrekturen“ und „3D-Muskelatlas – priorisierter Entwicklungsplan“.

## Implementierungsstand

Im Arbeitsbranch enthält `bewegungslabor.html` einen Button **Mesh-/Knocheninventar JSON** nach dem lokalen GLB-Import. Er exportiert Mesh-/Bone-IDs, Hierarchie, Skinning, Material, Transformationsdaten, vorhandene anatomische Metadaten und Animationsnamen. Fehlende anatomische Zuordnungen bleiben `null`. Die Daten werden lokal im Browser verarbeitet. Ohne vorhandene GLB-Datei ist noch kein tatsächlicher Rig-Abgleich möglich.

## Übungsübergreifende Diagnose (Implementierung im Arbeitsbranch)

`bewegungsanatomie.html` bietet jetzt unter „Gelenkdiagnose · Entwicklungsmodus“ einen JSON-Export **aller neun vorhandenen Übungsprofile** mit jeweils fünf Phasen (0, 25, 50, 75 und 100 %). Der Export enthält die Transformationen der getrennten linken/rechten Segmente und prüft auf nicht-endliche Werte und nicht normierte Quaternionen. Der zuvor gewählte Übungstyp und Bewegungsstand werden anschließend wiederhergestellt.

**Grenze:** Dieser technische Test überprüft weder anatomische Bewegungsgrenzen noch Selbstkollisionen, Fuß-/Handkontakte, Gleichgewicht oder Muskelbelastungen. Browser- und Mobiltests stehen noch aus. Die automatische Diagnose ist kein Beweis für biomechanisch korrekte Animationen.

## Gemeinsame Bewegungssteuerung – Implementierungsstand

Die neun Übungsprofile in `bewegungsanatomie.html` verwenden jetzt denselben reinen Berechnungsbaustein `src/exercise-motion-controller.js`. Er liefert pro Übung und Phase getrennte Zielrotationen für beide Körperseiten und begrenzt sie auf **vorläufige technische Schutzbereiche**. Die alternierende Armbeuge wird seitengetrennt berechnet. Ein Browser-Selbsttest liegt unter `tests/exercise-motion.html` und deckt neun Profile in je fünf Phasen ab.

**Noch nicht erfüllt:** anatomisch kalibrierte Achsen, tatsächliche Gelenk-ROM, Fuß- und Handkontakte, Kollisionsprüfung, Schwerpunkt-/Gleichgewichtslösung, 53-Knochen-Rig-Skinning und automatisierte Browserausführung. Die derzeitigen Euler-Rotationen bleiben eine schematische Zwischenlösung; der separate Quaternion-Controller ist noch nicht ans echte Rig angeschlossen.

## Standkontakt- und Haltungsdiagnose

Der Gesamtexport aller Übungen enthält nun `posture` je Phase: Weltpositionen und vertikale Drift der linken/rechten Fuß-Pivots, Beckenhöhe sowie eine grobe seitliche Beckenprojektion relativ zur Fußstellung. Auffälligkeiten werden als `foot_root_vertical_drift` bzw. `lateral_support_estimate` markiert. Diese Diagnose basiert auf der tatsächlichen Szenenhierarchie; sie **löst noch keine inverse Kinematik**, prüft keine Kontaktflächen und berechnet **nicht** den Körperschwerpunkt. Das Modell hat derzeit keine allgemeine Geräte-/Greif-IK. Keine Behauptung anatomisch korrekter Bodenhaftung oder Gleichgewichtssimulation.

## Ganzkörper-Prinzip (03.12.2026)

Die Bewegungsdiagnose erfasst jetzt alle im Vorschau-Rig verfügbaren Pivot-Knoten (Becken, Rumpf, beide Beine und beide Arme einschließlich der Hände) und exportiert pro Übungsphase Weltpositionen, Orientierungen, neutrale Referenzabstände und den Abstand zwischen den Händen. Das ist eine allgemeine **Mess- und Diagnoseschicht**, keine vollständige Ganzkörper-IK. Kopf, segmentierte Wirbelsäule, Schulterblätter, Finger und einzelne Fußgelenke fehlen in diesem Vorschau-Rig noch und dürfen nicht als geprüft gelten.

**Nächste Architektur-Schritte:** 1. anatomische Hierarchie mit individuellen Gelenkachsen und Limits; 2. Ganzkörper-IK mit Kontaktzielen für beide Füße und Hände; 3. Schwerpunkt-/Balance- und Kollisionsmodell; 4. Greifpunkte an Geräte koppeln; 5. rigübergreifende Übungsdefinitionen und Browser-/Android-Regressionstests. Priorität hat das echte Rig und dessen belastbare Knochenzuordnung statt weiterer rein schematischer Rotationswerte.

## Implementierungsschritt: allgemeiner 3D-IK-Solver

`src/whole-body-ik.js` implementiert einen wiederverwendbaren CCD-IK-Solver für beliebige Gelenkketten aus Three.js-`Object3D`-Knoten. Jede Kette benötigt explizit kalibrierte lokale Achsen und Winkelgrenzen; der Solver verarbeitet Weltkoordinaten-Ziele, begrenzte Iterationen, maximale Winkelschritte und meldet Zielabweichung sowie Konvergenz. Mit `snapshotChain` und `restoreChain` lassen sich Teststellungen zurücksetzen. Browser-Test: `tests/whole-body-ik.html` (zweigliedrige Kette, Zielerreichung, Grenzwerte, Rollback).

**Integration noch offen:** Das reale Modell besitzt derzeit keine ausreichend verifizierte anatomische Gelenkkalibrierung, um IK ohne Fehlrotationen zu aktivieren. Der Solver ist bewusst noch **nicht** mit der öffentlichen Bewegungsanimation verbunden. Zuerst pro Seite Knochen-/Pivot-Zuordnung, lokale Gelenkachsen, neutraler Nullwinkel und Richtungszeichen verifizieren; dann kontrolliert an Armen und Beinen einschalten und mit Ganzkörperkontakten koordinieren. Dieser CCD-Solver allein liefert weder Ganzkörper-Optimierung noch Greifkontakt, Kollisionsfreiheit oder Schwerpunktstabilität. Browser-Selbsttest angelegt, nicht ausgeführt.

## Bilaterale IK-Anbindung an die echte Vorschau-Szenenhierarchie

In `bewegungsanatomie.html` wird der allgemeine CCD-Solver jetzt bei der Gesamtdiagnose auf die **tatsächlich vorhandenen** linken und rechten Arm-/Unterarm-/Hand-Pivots angewandt. Je Übung und Phase wird eine kleine vertikale Hand-Zielverschiebung getestet, Zielabweichung/Konvergenz/Limit-Hits werden unter `ikProbes.l/r` exportiert. **Wichtig:** Die IK-Testrotationen werden immer über `finally` vollständig zurückgesetzt. Die reguläre Übungsanimation bleibt deshalb unverändert. Die verwendeten lokalen X-Achsen und ±18°-Testbereiche sind ausdrücklich **keine anatomische Kalibrierung**. Die IK-Proben dienen ausschließlich dazu, Integrationsprobleme mit der realen Three.js-Szenenhierarchie aufzudecken. Die Browser-Ausführung steht noch aus. Für Fußkontakt, Gerätegreifen und produktive Ganzkörper-IK fehlen weiterhin kalibrierte Achsen, Gelenk-/Fingersegmente und Kollisionsmodell.

## Vier Extremitäten: reversible IK-Proben

Die Gesamtdiagnose führt nun je Pose zusätzlich zu beiden Armen zwei IK-Zieltests auf den vorhandenen Bein-Pivots aus. Die aktuelle Szenenhierarchie verläuft **Fuß → Unterschenkel → Oberschenkel → Hüft-Pivot**; deshalb wird bei den Beinen ausdrücklich der **Hüft-Pivot** als Endeffektor geprüft und **nicht** behauptet, die Füße seien bereits durch IK am Boden fixiert. Der JSON-Export strukturiert die Ergebnisse unter `ikProbes.arms.l/r` und `ikProbes.legs.l/r`. Nach allen vier Proben wird `restoreDrift` anhand der lokalen Quaternionen aller erfassten Gelenke berechnet; eine Abweichung >1e-6 erzeugt `ik_restore_drift`. Die Gelenkachsen und ±12°/±18°-Testbereiche sind unkalibriert und nur diagnostisch. Produktive Ganzkörper-IK, Gelenk-Kalibrierung, Kontaktzwänge und Browserprüfung stehen aus.

## Experimentelle dynamische Bewegungssteuerung

`src/dynamic-motion-controller.js` implementiert einen gemeinsamen Gelenk-Zielwertfolger mit gedämpfter Beschleunigung, begrenzter Geschwindigkeit und begrenzter Beschleunigung. `bewegungsanatomie.html` bietet die standardmäßig **deaktivierte** Checkbox **„Dynamische Steuerung (Test)“**. Bei Wiedergabe mit aktivierter Option werden die Zielwinkel aller vorhandenen linken/rechten Arm-/Beinsegmente und des Rumpfes pro Frame dynamisch angenähert. Der Regler ist **kinematisch**, nicht physikalisch: keine Trägheitsmomente, Gravitation, Muskelkräfte, Bodenkontakte oder Ganzkörper-IK. Die direkte Pose-Steuerung und die 45-Posen-Diagnose bleiben erhalten. Noch kein Browser-/Android-Laufzeittest durchgeführt; nicht auf `main` veröffentlicht.

## Experiment: dynamische Wiedergabe mit aktiver Handziel-IK

`bewegungsanatomie.html` bietet nun zusätzlich die standardmäßig deaktivierte Option **„Handziel-IK (Experiment)“**. Bei Aktivierung wird die dynamische Steuerung eingeschaltet. Während der Wiedergabe werden pro Frame die dynamischen Basiswinkel gesetzt und dann die linke/rechte Hand durch CCD-IK jeweils einem kleinen, phasenabhängigen Weltkoordinaten-Ziel angenähert. Die Korrektur startet in jedem Frame von der Basispose, damit sich die Rotation nicht unbegrenzt aufsummiert. Bei Solver-Fehlern wird die jeweilige Armkette zurückgesetzt. Abschalten stellt die Basispose wieder her.

**Keine Hantelbindung:** Die Zielposition ist derzeit ein synthetischer Testpunkt, nicht ein Geräte-Griffpunkt. Lokale Achsen und ±12°-IK-Testbereiche sind unkalibriert; es fehlen Schulterblattsteuerung, Kollisionsprüfung, Fingerkontakt und validierte Winkelgrenzen. Die Option ist daher ausdrücklich experimentell, nicht für den produktiven Standardmodus gedacht. Browser-/Android-Test steht aus.
