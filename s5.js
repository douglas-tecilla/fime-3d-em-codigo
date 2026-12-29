import {T,V,hex,cl,lerp,ss,io,path,G,rng,mat,skyDome,rain,sph,tint} from './lib.js';import {street,surfY} from './street.js';import {dusk} from './look.js';import {dropMat,pano} from './drop.js';
export const night=()=>{dusk();G.uTop.value=hex('#0a1430');G.uHor.value=hex('#1b2c48',.8);G.uFog.value=V(.004,.0,0);G.uKeyC.value=V(.05,.07,.13);G.uAmb.value=V(.045,.06,.11);G.uCloud.value=0};
export default async E=>{night();const s=new T.Scene(),st=street();st.lightsOn();s.add(st,skyDome());st.walk(0);const P=pano(E,s,V(.35,3.2,3.4),V(.35,1.2,-4),95);
 const r=rain(2600,V(14,14,14),.32,.0035,.5);r.material.uniforms.uV.value=8;s.add(r);
 const D=new T.Mesh(new T.SphereGeometry(1,48,32),dropMat(P,{uGain:{value:1.6},uHi:{value:V(1.6,1.5,1.4)}}));s.add(D);
 // coroa
 const NA=128,NH=14,cg=new T.BufferGeometry(),cp=new Float32Array((NA+1)*(NH+1)*3),ix=[];for(let j=0;j<NH;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;ix.push(a,a+1,a+NA+1,a+1,a+NA+2,a+NA+1)}cg.setAttribute('position',new T.BufferAttribute(cp,3));cg.setIndex(ix);
 const wm=mat(`out vec3 w,n;void main(){
 #ifdef USE_INSTANCING
 vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);n=mat3(modelMatrix*instanceMatrix)*normal;
 #else
 vec4 q=modelMatrix*vec4(position,1.);n=mat3(modelMatrix)*normal;
 #endif
 w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`in vec3 w,n;uniform sampler2D uP;uniform float uA;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);if(dot(N,v)<0.)N=-N;vec3 r=refract(-v,N,.8);float f=.03+.97*pow(1.-max(dot(N,v),0.),3.);vec3 c=texture(uP,.5+r.xy*.4).rgb*.6+vec3(.10,.012,.008)+f*vec3(.55,.62,.8)*.5;vec3 R=reflect(-v,N);for(int i=0;i<8;i++){vec3 l=normalize(uLP[i]-w);c+=uLC[i]*.12*pow(max(dot(R,l),0.),90.);}c+=vec3(1.5)*pow(max(dot(R,normalize(vec3(-.3,.8,.4))),0.),60.);o_=vec4(c,(.35+.6*f)*uA);}`,{uP:{value:P},uA:{value:1}},{side:T.DoubleSide,transparent:true});
 const crown=new T.Mesh(cg,wm);crown.frustumCulled=false;s.add(crown);const R=rng(5),B=[];for(let i=0;i<64;i++){const a=i<20?i/20*6.283+.15*R():R()*6.283;B.push([a,i<20?.34:.15+R()*.4,.75+R()*.55,.0035+R()*.006,R()*.12])}
 const bi=new T.InstancedMesh(new T.SphereGeometry(1,14,10),wm,64);bi.frustumCulled=false;s.add(bi);const m=new T.Matrix4(),q0=new T.Quaternion();
 const H=st.hero.position,top=1.98,ia=.42,ir=.26,ip=V(H.x+Math.cos(ia)*.58*ir,top+surfY(ir,ia),H.z+Math.sin(ia)*.58*ir);
 const T1=2.6,hit=3.15;
 return{n:5,dur:6.6,scene:s,sub:t=>t<T1?6:28,post:t=>({ex:t<T1?1.45:1.25,bl:.2,sh:t<T1?.5:.35,vg:.95,fade:ss(6.15,6.5,t)}),
 update(t){const tw=t<T1?t:T1+(t-T1)*.06;G.uTime.value=20+(t<T1?t:T1+(t-T1)*.12);st.walk(tw+3);st.children[0].material.uniforms.uRain.value=1;st.bajaj.position.set(lerp(-9,-3.4,tw/3),0,-4.6);st.bajaj.rotation.y=Math.PI/2;r.material.uniforms.uRT.value=t<T1?t:T1+(t-T1)*.10;r.visible=true;r.material.uniforms.uL.value=t<T1?.32:.05;r.material.uniforms.uW.value=t<T1?.0035:.0022;
  const tau=(t-hit)/1.35;crown.visible=bi.visible=tau>0&&tau<1.25;D.visible=true;
  if(crown.visible){const u=tau;wm.uniforms.uA.value=1-ss(.74,1.02,u);const rb=.012+.105*Math.sqrt(u),h=.105*Math.sin(Math.min(1,u*.92)*Math.PI)*(1-.15*u);for(let j=0;j<=NH;j++)for(let i=0;i<=NA;i++){const a=i/NA*6.28318,v=j/NH;const fg=Math.pow(.5+.5*Math.cos(a*20),3)*(.6+.4*Math.sin(a*3+1));const hh=h*(v*(1+.55*fg*v*v)),rr=rb*(1+.42*v*v+.05*Math.sin(a*5)*v)+.01*fg*v*v;const k=(j*(NA+1)+i)*3;cp[k]=Math.cos(a)*rr;{const wx=ip.x+Math.cos(a)*rr-H.x,wz=ip.z+Math.sin(a)*rr-H.z;cp[k+1]=hh-.004+(top+surfY(Math.min(1,Math.hypot(wx,wz)/.57),Math.atan2(wz,wx))-ip.y)*(1-.5*v)}cp[k+2]=Math.sin(a)*rr}cg.attributes.position.needsUpdate=true;cg.computeVertexNormals();crown.position.copy(ip);
   B.forEach((b,i)=>{const x=Math.max(0,u-b[4]);const rr=.012+b[1]*.42*x,y=b[2]*.36*x-.30*x*x;m.compose(V(ip.x+Math.cos(b[0])*rr,ip.y+Math.max(y,-.2),ip.z+Math.sin(b[0])*rr),q0,V(1,1,1).multiplyScalar(x>0?b[3]*(1-.4*Math.max(0,x-.6)):0));bi.setMatrixAt(i,m)});bi.instanceMatrix.needsUpdate=true}
  D.material.uniforms.uWob.value=.8;
  if(t<T1){const y=path([[0,15.5],[1.4,9],[2.2,4.2],[2.6,3.0]],t)[0];D.position.set(ip.x,y-.75,ip.z);D.scale.setScalar(.022);const k=ss(0,2.6,t);return{p:V(lerp(H.x-.9,ip.x+.02,k),y,lerp(H.z+.6,ip.z+.05,k)),t:V(ip.x*k+(1-k)*.2,0,ip.z*k),fov:lerp(66,52,k),roll:lerp(-.5,.15,k),up:V(0,0,-1),near:.02}}
  const a0=ia;
  if(t<4.75){const y=t<hit?ip.y+.013+(hit-t)*.42:ip.y+.004;D.position.set(ip.x,y,ip.z);const sq=ss(hit,hit+.12,t);D.scale.set(.0145*(1+sq*1.2),.0145*(1-.75*sq),.0145*(1+sq*1.2));const k=(t-T1)/2.15;const an=lerp(.95,1.35,k),R0=lerp(.50,.40,io(k));const p=V(ip.x+Math.cos(an)*R0,ip.y+lerp(.11,.075,k),ip.z+Math.sin(an)*R0);return{p,t:V(ip.x,ip.y+.045,ip.z),fov:34,roll:.05,near:.02,lens:.0085}}
  const u=t-4.75,rr=ir+(1-ir)*Math.pow(cl(u/.85),1.8),off=u>.85;let y=top+surfY(Math.min(rr,1),a0)+.008,x=H.x+Math.cos(a0)*.57*rr,z=H.z+Math.sin(a0)*.57*rr;if(off){const v=u-.85;y-=.25*v+2.0*v*v}D.position.set(x,Math.max(y,.02),z);D.scale.set(.015,off?.017:.011,.015);
  const ca=V(H.x+Math.cos(a0+.75)*1.12,Math.max(y+lerp(.12,.03,ss(.4,1,u)),.09),H.z+Math.sin(a0+.75)*1.12);return{p:ca,t:V(x,Math.max(y,.03),z),fov:32,near:.02,lens:.010,roll:.03}},
 hud:t=>({a:1-ss(6.1,6.4,t),nome:t<T1?'BUNDARAN HI':'GUARDA-CHUVA',sub:t<T1?'faixa de pedestres':'câmera lenta',alt:t<T1?path([[0,15.5],[1.4,9],[2.2,4.2],[2.6,3.0]],t)[0]:t<5.6?2.2:Math.max(0,D.position.y),hora:'18:43 WIB'})}}
