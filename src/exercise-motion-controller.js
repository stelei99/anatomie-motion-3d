/**
 * Shared, deterministic exercise targets for the procedural anatomy preview.
 * Angles are degrees in the EXISTING preview's local segment convention.
 * These are conservative software guards, not clinical ROM limits.
 */
export const SEGMENT_LIMITS = Object.freeze({
  foot:[-30,35], shin:[-40,45], thigh:[-105,35],
  trunk:[-10,75], armX:[-145,145], armZ:[-100,100],
  forearm:[-150,5]
});
const clamp=(v,[lo,hi])=>Math.max(lo,Math.min(hi,v));
const finite=(v)=>Number.isFinite(v)?v:0;
const scaled=(v,p)=>finite(v)*p;
export function exerciseTargets(id,config,phase){
  if(!config||typeof config!=='object')throw new Error('Übungsprofil fehlt: '+id);
  if(!Number.isFinite(phase))throw new Error('Ungültige Bewegungsphase');
  const p=clamp(phase,[0,1]);
  const trunk=scaled(config.row?48:config.trunk,p);
  const shin=scaled(config.row?3:config.shin,p);
  const thigh=scaled(config.row?-15:config.thigh,p);
  const foot=scaled(config.heel,p);
  const armX=config.row?-(48-68)*p:-scaled(config.front,p);
  const armZ=scaled(config.side,p);
  const result={id,phase:p,trunk:clamp(trunk,SEGMENT_LIMITS.trunk),sides:{}};
  for(const side of ['l','r']){
    // Alternating curl: left arm flexes as right extends; no simultaneous 0->105 jump.
    const curl=config.alternate
      ?scaled(config.alternate,side==='l'?p:1-p)
      :scaled(config.curl,p);
    const forearm=-(curl+(config.row?84*p:0));
    result.sides[side]={
      foot:clamp(foot,SEGMENT_LIMITS.foot),
      shin:clamp(shin-foot,SEGMENT_LIMITS.shin),
      thigh:clamp(thigh-shin,SEGMENT_LIMITS.thigh),
      armX:clamp(armX,SEGMENT_LIMITS.armX),
      armZ:clamp((side==='l'?1:-1)*armZ,SEGMENT_LIMITS.armZ),
      forearm:clamp(forearm,SEGMENT_LIMITS.forearm)
    };
  }
  return result;
}
