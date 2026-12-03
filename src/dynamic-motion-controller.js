/**
 * Frame-rate-independent, bounded joint target follower.
 * Input angles in degrees; outputs in degrees. No mass/torque model.
 */
export class DynamicMotionController {
 constructor({maxSpeed=240,maxAcceleration=900,stiffness=28,damping=11}={}){
  this.config={maxSpeed,maxAcceleration,stiffness,damping};
  this.state=new Map();
 }
 reset(targets={}){
  this.state.clear();
  for(const [id,value] of Object.entries(targets))
   if(Number.isFinite(value))this.state.set(id,{angle:value,velocity:0});
 }
 step(targets,dt){
  if(!Number.isFinite(dt)||dt<=0)return this.values();
  const h=Math.min(dt,0.05),{maxSpeed,maxAcceleration,stiffness,damping}=this.config;
  for(const [id,target] of Object.entries(targets)){
   if(!Number.isFinite(target))continue;
   if(!this.state.has(id)){this.state.set(id,{angle:target,velocity:0});continue;}
   const state=this.state.get(id);
   const error=target-state.angle;
   const acceleration=Math.max(-maxAcceleration,Math.min(maxAcceleration,stiffness*error-damping*state.velocity));
   const previousVelocity=state.velocity;
   state.velocity=Math.max(-maxSpeed,Math.min(maxSpeed,state.velocity+acceleration*h));
   const next=state.angle+(previousVelocity+state.velocity)*0.5*h;
   // Avoid overshooting stationary target; hold when sufficiently close.
   if((target-state.angle)*(target-next)<=0 || (Math.abs(error)<1e-4&&Math.abs(state.velocity)<1e-3)){
    state.angle=target;state.velocity=0;
   }else state.angle=next;
  }
  return this.values();
 }
 values(){return Object.fromEntries([...this.state].map(([id,s])=>[id,s.angle]));}
 diagnostics(){return Object.fromEntries([...this.state].map(([id,s])=>[id,{angle:s.angle,velocity:s.velocity}]));}
}
