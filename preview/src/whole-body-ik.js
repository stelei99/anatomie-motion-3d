/**
 * Generic three-dimensional cyclic-coordinate-descent IK for THREE.Object3D chains.
 * Joint axes/limits are local and configured per rig; never infer anatomical axes.
 * End effector and target use world coordinates. Rotations are applied in local space.
 */
export function solveCCD({chain,endEffector,target,iterations=24,tolerance=0.005,maxStepRadians=0.18}){
 if(!Array.isArray(chain)||!chain.length||!endEffector||!target)throw Error('IK: missing chain, effector or target');
 if(!target.isVector3)throw Error('IK: target must be THREE.Vector3');
 const THREE=endEffector.position.constructor;
 const point=()=>endEffector.getWorldPosition(new THREE());
 const parent=endEffector.parent;
 if(!parent)throw Error('IK: end effector must have parent');
 const diagnostics={iterations:0,error:null,converged:false,clamped:0};
 for(let iteration=0;iteration<iterations;iteration++){
  endEffector.updateWorldMatrix(true,true);
  let error=point().distanceTo(target);
  diagnostics.iterations=iteration+1;
  if(error<=tolerance){diagnostics.converged=true;break;}
  for(let i=chain.length-1;i>=0;i--){
   const item=chain[i],node=item.node;
   if(!node||!node.parent||!item.axis?.isVector3)throw Error('IK: invalid joint config');
   const axis=item.axis.clone().normalize();
   if(axis.lengthSq()<0.5)throw Error('IK: zero axis');
   node.updateWorldMatrix(true,true);
   const pivot=node.getWorldPosition(new THREE());
   const worldQ=node.getWorldQuaternion(node.quaternion.clone());
   const worldAxis=axis.clone().applyQuaternion(worldQ).normalize();
   const v1=point().sub(pivot),v2=target.clone().sub(pivot);
   const a=v1.addScaledVector(worldAxis,-v1.dot(worldAxis));
   const b=v2.addScaledVector(worldAxis,-v2.dot(worldAxis));
   if(a.lengthSq()<1e-12||b.lengthSq()<1e-12)continue;
   a.normalize();b.normalize();
   const angle=Math.atan2(worldAxis.dot(a.clone().cross(b)),a.dot(b));
   const current=Number.isFinite(item.angle)?item.angle:0;
   const min=item.min??-Math.PI,max=item.max??Math.PI;
   const next=Math.max(min,Math.min(max,current+Math.max(-maxStepRadians,Math.min(maxStepRadians,angle))));
   if(Math.abs(next-(current+angle))>1e-5)diagnostics.clamped++;
   const delta=next-current;
   node.quaternion.multiply(new node.quaternion.constructor().setFromAxisAngle(axis,delta)).normalize();
   item.angle=next;
   endEffector.updateWorldMatrix(true,true);
  }
 }
 diagnostics.error=point().distanceTo(target);
 diagnostics.converged=diagnostics.error<=tolerance;
 return diagnostics;
}
/** Capture an IK chain's current local quaternions and angles for safe rollback. */
export function snapshotChain(chain){return chain.map(j=>({node:j.node,quaternion:j.node.quaternion.clone(),angle:j.angle??0}));}
export function restoreChain(chain,snapshot){
 if(chain.length!==snapshot.length)throw Error('IK: snapshot mismatch');
 chain.forEach((j,i)=>{j.node.quaternion.copy(snapshot[i].quaternion);j.angle=snapshot[i].angle;});
}
