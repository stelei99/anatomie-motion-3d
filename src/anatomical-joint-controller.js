/**
 * Anatomische Gelenkwinkel unabhängig von UI und Renderloop.
 * Achsen liegen im lokalen Koordinatensystem der kalibrierten Neutralpose.
 * Three.js wird als Argument übergeben, damit kein zweiter Build erforderlich ist.
 */
export class AnatomicalJointController {
  constructor(THREE) {
    if (!THREE?.Quaternion || !THREE?.Vector3) throw new Error('Three.js erforderlich');
    this.THREE = THREE;
    this.joints = new Map();
  }

  register({ id, bone, neutral, axis, sign = 1, min = 0, max = 145 }) {
    if (!id || !bone?.quaternion || !neutral?.isQuaternion || !axis?.isVector3)
      throw new Error('Gelenkdefinition unvollständig');
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max)
      throw new Error('Ungültige Winkelgrenzen');
    if (axis.lengthSq() < 1e-8 || ![1, -1].includes(sign))
      throw new Error('Ungültige Achse oder Vorzeichen');
    if (this.joints.has(id)) throw new Error('Doppelte Gelenk-ID: ' + id);
    this.joints.set(id, {
      bone, neutral: neutral.clone().normalize(), axis: axis.clone().normalize(),
      sign, min, max, angle: null
    });
    this.setAngle(id, 0);
  }

  setAngle(id, inputDegrees) {
    const j = this.joints.get(id);
    if (!j) throw new Error('Unbekanntes Gelenk: ' + id);
    if (!Number.isFinite(inputDegrees)) throw new Error('Winkel muss endlich sein');
    const angle = Math.max(j.min, Math.min(j.max, inputDegrees));
    const delta = new this.THREE.Quaternion().setFromAxisAngle(
      j.axis, j.sign * this.THREE.MathUtils.degToRad(angle)
    );
    j.bone.quaternion.copy(j.neutral).multiply(delta).normalize();
    j.angle = angle;
    return angle;
  }

  getAngle(id) {
    const j = this.joints.get(id);
    if (!j) throw new Error('Unbekanntes Gelenk: ' + id);
    return j.angle;
  }

  reset() {
    for (const id of this.joints.keys()) this.setAngle(id, 0);
  }
}
