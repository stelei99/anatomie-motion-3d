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
// Smooth endpoints reduce abrupt starts and stops in every exercise preview.
export const smoothPhase=p=>{const t=clamp(p,[0,1]);return t*t*(3-2*t)};
export function exerciseTargets(id,config,phase){
  if(!config||typeof config!=='object')throw new Error('Übungsprofil fehlt: '+id);
  if(!Number.isFinite(phase))throw new Error('Ungültige Bewegungsphase');
  const p=clamp(phase,[0,1]);
  const motion=smoothPhase(p);
  const trunk=scaled(config.row?48:config.trunk,motion);
  const shin=scaled(config.row?3:config.shin,motion);
  const thigh=scaled(config.row?-15:config.thigh,motion);
  const foot=scaled(config.heel,motion);
  const armX=config.row?-(48-68)*motion:-scaled(config.front,motion);
  const armZ=scaled(config.side,motion);
  const result={id,phase:p,motionPhase:motion,trunk:clamp(trunk,SEGMENT_LIMITS.trunk),sides:{},diagnostics:[]};
  for(const side of ['l','r']){
    // Alternating curl: left arm flexes as right extends; no simultaneous 0->105 jump.
    const curl=config.alternate
      ?scaled(config.alternate,side==='l'?motion:1-motion)
      :scaled(config.curl,motion);
    const forearm=-(curl+(config.row?84*motion:0));
    const raw={foot,shin:shin-foot,thigh:thigh-shin,armX,armZ:(side==='l'?1:-1)*armZ,forearm};
    for(const [key,value] of Object.entries(raw))if(value<SEGMENT_LIMITS[key][0]||value>SEGMENT_LIMITS[key][1])
      result.diagnostics.push({side,segment:key,code:'technical_limit',requested:value});
    result.sides[side]={
      foot:clamp(foot,SEGMENT_LIMITS.foot),
      shin:clamp(shin-foot,SEGMENT_LIMITS.shin),
      thigh:clamp(thigh-shin,SEGMENT_LIMITS.thigh),
      armX:clamp(armX,SEGMENT_LIMITS.armX),
      armZ:clamp((side==='l'?1:-1)*armZ,SEGMENT_LIMITS.armZ),
      forearm:clamp(forearm,SEGMENT_LIMITS.forearm)
    };
    const a=result.sides[side];
    // Relative segment angles are useful for detecting discontinuities; not clinical ROM.
    a.relative={knee:a.thigh-a.shin,elbow:a.forearm-a.armX,ankle:a.shin-a.foot};
  }
  return result;
}
