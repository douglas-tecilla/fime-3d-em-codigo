import * as T from 'three';
import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
export {T,mergeGeometries};
export const V=(x,y,z)=>new T.Vector3(x,y,z), C=(r,g,b)=>new T.Vector3(r,g,b);
export const hex=(h,m=1)=>{const c=new T.Color(h);return V(c.r*m,c.g*m,c.b*m)};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const io=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// spline by keyframes [t, x,y,z]
export function path(keys,t){const n=keys.length;let i=0;while(i<n-2&&t>keys[i+1][0])i++;const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(n-1,i+2)];const u=cl((t-b[0])/(c[0]-b[0])),dt=c[0]-b[0];
 const r=[];for(let k=1;k<b.length;k++){const m0=i>0?(c[k]-a[k])/(c[0]-a[0])*dt:(c[k]-b[k])*.6,m1=i<n-2?(d[k]-b[k])/(d[0]-b[0])*dt:(c[k]-b[k])*.6;const u2=u*u,u3=u2*u;r.push((2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*c[k]+(u3-u2)*m1)}return r}
export const G={uTime:{value:0},uTop:{value:hex('#0b1430')},uHor:{value:hex('#3a3f63')},uGlow:{value:hex('#ff8a3c',.25)},uSun:{value:V(0,.1,1)},uSunC:{value:V(0,0,0)},uCloud:{value:.6},uFog:{value:V(.00025,0,0)},
 uClip:{value:-1e9},uWater:{value:-1e9},uWCol:{value:hex('#04323d')},uRes:{value:new T.Vector2(1,1)},uFlash:{value:0},uSub:{value:new T.Vector2(0,1)},uSc3:{value:V(0,-1,0)},uBk:{value:V(0,-1,0)},uGr:{value:V(0,-1,0)},uSatu:{value:0},uWet:{value:.5},
 uKey:{value:V(.3,.8,.4).normalize()},uKeyC:{value:V(.2,.24,.35)},uAmb:{value:V(.05,.06,.1)},uAmbG:{value:V(.06,.04,.02)},
 uLP:{value:Array.from({length:8},()=>V(0,-1e5,0))},uLC:{value:Array.from({length:8},()=>V(0,0,0))}};
export const PRE=`precision highp float;precision highp sampler3D;
uniform float uTime,uCloud,uClip,uWater,uFlash,uWet;uniform vec3 uTop,uHor,uGlow,uSun,uSunC,uFog,uWCol,uKey,uKeyC,uAmb,uAmbG;uniform vec2 uRes;uniform vec3 uLP[8],uLC[8];uniform vec3 uSc3,uBk,uGr;
float pw(vec3 w){return uBk.y<0.?1.:smoothstep(uBk.y-40.,uBk.y+160.,length(w.xz-uBk.xz));}
float grw(vec2 p){return uGr.y<0.?1.:smoothstep(0.,1.,(uGr.y-length(p-uGr.xz))/420.);}
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){return vec2(h2(p),h2(p+37.7));}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 sky0(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uTop,1.-exp(-y*4.5));c+=uGlow*exp(-y*7.);float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,6.)*.12+pow(s,60.)*.35);return c*(1.+uFlash*1.5);}
vec3 sky(vec3 d){vec3 c=sky0(d);float s=max(dot(d,uSun),0.);c+=uSunC*smoothstep(.9994,.9997,s)*18.;
 if(d.y>.005&&uCloud>0.){vec2 p=d.xz/(d.y+.14)*1.5+vec2(uTime*.012,3.);float n=fbm(p),m=fbm(p*2.7+n);float k=smoothstep(1.-uCloud,1.35-uCloud,n*.75+m*.4);float e=smoothstep(.0,.35,n-m*.5);
 vec3 cc=mix(uTop*.55,uHor*.8,e*.8)+uGlow*(.55-.35*e)+uSunC*(.05+.35*pow(s,5.))*(.35+e);cc*=1.+uFlash*3.*n;c=mix(c,cc,k*smoothstep(.005,.16,d.y)*.92);}return c;}

#ifdef FS
float gl(float x){float f=fwidth(x);return smoothstep(1.4,.2,abs(fract(x-.5)-.5)/max(f,1e-4))*smoothstep(.7,.25,f);}
vec3 scan(vec3 c,vec3 w,float d){float r=length(w.xz-uSc3.xz);float e=r-uSc3.y;if(e<-260.)return c;vec3 n=abs(normalize(cross(dFdx(w),dFdy(w))));float g=n.y>.6?max(gl(w.x/40.),gl(w.z/40.))*.55:max(gl(w.y/7.2),max(gl((w.x+w.z)/9.),0.)*.7);vec3 bp=vec3(.004,.012,.018)+vec3(.10,.62,.52)*g*(.25+.75*exp(-d*.0006))*exp(-max(e,0.)*.00035);float k=smoothstep(-12.,12.,e);float ring=exp(-abs(e)*.035)+.35*exp(-max(-e,0.)*.012)*step(e,0.);return mix(c,bp,k)+vec3(.55,1.,.35)*ring*(.25+g)*1.1*step(0.,uSc3.y-1.);}
#endif
vec3 fogIt(vec3 c,vec3 w){vec3 r=w-cameraPosition;float d=length(r);vec3 v=r/d;
 if(uWater>-1e8){bool cu=cameraPosition.y<uWater,wu=w.y<uWater;float uw=0.;if(cu&&wu)uw=d;else if(cu!=wu){float a=abs((uWater-cameraPosition.y)/(w.y-cameraPosition.y));uw=cu?d*a:d*(1.-a);}
  if(uw>0.){float k=exp(-uw*.0075);c=mix(uWCol*(.6+.6*smoothstep(-160.,0.,w.y-uWater)),c*mix(vec3(.25,.75,.85),vec3(1),k),k);}}
 float f=1.-exp(-d*uFog.x*exp(-max(min(w.y,cameraPosition.y),0.)*uFog.y));vec3 fc=sky0(normalize(vec3(v.x,max(v.y,.02),v.z)));c=mix(c,fc,clamp(f,0.,1.));
#ifdef FS
 if(uSc3.y>=0.)c=scan(c,w,d);
#endif
 return c;}
void clipIt(vec3 w){if(w.y<uClip)discard;}
vec3 lights(vec3 w,vec3 n){vec3 c=vec3(0);for(int i=0;i<8;i++){vec3 l=uLP[i]-w;float d2=dot(l,l);c+=uLC[i]*max(dot(n,l)/sqrt(d2)*.7+.3,0.)/(1.+d2);}return c;}
vec3 lit(vec3 a,vec3 n,vec3 w,float gl){vec3 v=normalize(cameraPosition-w);if(dot(n,v)<0.)n=-n;vec3 c=a*(mix(uAmbG,uAmb,n.y*.5+.5)+uKeyC*max(dot(n,uKey),0.)*(1.+uFlash*4.)+lights(w,n));
 vec3 r=reflect(-v,n);float f=pow(1.-max(dot(n,v),0.),4.);c+=gl*(.04+.6*f)*sky0(normalize(vec3(r.x,abs(r.y),r.z)));
 for(int i=0;i<8;i++){vec3 l=uLP[i]-w;float d=length(l);c+=gl*uLC[i]*pow(max(dot(r,l/d),0.),40.)/(1.+d*d)*2.;}c+=gl*uKeyC*pow(max(dot(r,uKey),0.),60.)*2.;return c;}
`;
export function mat(vs,fs,un={},o={}){return new T.ShaderMaterial(Object.assign({glslVersion:T.GLSL3,uniforms:Object.assign({},G,un),vertexShader:PRE.replace(/void clipIt[^\n]*\n/,'').replace('cameraPosition','cameraPosition')+vs,fragmentShader:'#define FS\n'+PRE+'out vec4 o_;\n'+fs},o))}
// lit prop material: vertex colors, instance color; emission in color alpha-like attribute 'em'
const PV=`in vec3 color;in float em;
out vec3 w,n,c,lp;out float e;void main(){mat4 m=modelMatrix;c=color;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
#ifdef USE_INSTANCING_COLOR
c=color.r>1.5?instanceColor:color;
#endif
lp=position;vec4 q=m*vec4(position,1.);w=q.xyz;n=mat3(m)*normal;e=em;gl_Position=projectionMatrix*viewMatrix*q;}`;
export const prop=(gl=.5,o={},un={},extra='')=>mat(PV,`in vec3 w,n,c,lp;in float e;uniform float uE;void main(){clipIt(w);vec3 a=c;vec3 N=normalize(n);float g=${gl.toFixed(2)};vec3 em=vec3(0);${extra}
 a*=.86+.28*n2(lp.xz*3.+lp.y*5.);o_=vec4(fogIt(lit(a,N,w,g)+c*e*uE+em,w),1);}`,Object.assign({uE:{value:1}},un),Object.assign({side:T.DoubleSide},o));
export function tint(g,col,em=0){g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!='position'&&k!='normal')g.deleteAttribute(k);const n=g.attributes.position.count,c=new Float32Array(n*3),e=new Float32Array(n).fill(em);const q=col==='i'?V(2,2,2):(col.isVector3?col:hex(col));for(let i=0;i<n;i++){c[i*3]=q.x;c[i*3+1]=q.y;c[i*3+2]=q.z}g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('em',new T.BufferAttribute(e,1));return g}
export const box=(w,h,d,x,y,z,col,em=0,ry=0,rx=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z);return tint(g,col,em)};
export const cyl=(r0,r1,h,x,y,z,col,em=0,s=10)=>{const g=new T.CylinderGeometry(r1,r0,h,s);g.translate(x,y+h/2,z);return tint(g,col,em)};
export const sph=(r,x,y,z,col,em=0,sx=1,sy=1,sz=1)=>{const g=new T.SphereGeometry(r,14,10);g.scale(sx,sy,sz);g.translate(x,y,z);return tint(g,col,em)};
export function rod(a,b,r,col,em=0,s=5){const d=b.clone().sub(a),g=new T.CylinderGeometry(r,r,d.length(),s);g.translate(0,d.length()/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));g.translate(a.x,a.y,a.z);return tint(g,col,em)}
export const merge=a=>mergeGeometries(a);
export function skyDome(){const m=new T.Mesh(new T.SphereGeometry(1,48,32),mat(`out vec3 d;void main(){d=position;vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=q.xyww;}`,`in vec3 d;void main(){o_=vec4(sky(normalize(d)),1);}`,{}, {side:T.BackSide,depthWrite:false,depthFunc:T.LessEqualDepth}));m.frustumCulled=false;m.renderOrder=-10;return m}
export const mirror={tex:{value:null}};
export function water(size,extra='',un={},o={}){const g=new T.PlaneGeometry(size,size,1,1);g.rotateX(-Math.PI/2);return new T.Mesh(g,mat(`out vec3 w;out vec4 q;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=projectionMatrix*viewMatrix*p;gl_Position=q;}`,`in vec3 w;in vec4 q;uniform sampler2D uMir;uniform vec3 uCol;uniform float uRip,uRain;
 uniform float uSc,uRef; float hgt(vec2 p){p*=uSc;return n2(p*.9+vec2(0,uTime*.5))*.6+n2(p*2.3-vec2(uTime*.6,uTime*.3))*.3+n2(p*6.+uTime*.9)*.12;}
 vec2 ring(vec2 p){vec2 r=vec2(0);for(int k=0;k<2;k++){vec2 g=p*(1.1+float(k)*.7)+float(k)*9.;vec2 i=floor(g),f=fract(g);float ph=h2(i+3.);float t=fract(uTime*1.1+ph);vec2 c=.3+.4*h22(i+floor(uTime*1.1+ph)*1.7);vec2 d=f-c;float l=length(d);r+=d/max(l,.01)*sin((l-t*.35)*70.)*smoothstep(.06,.0,abs(l-t*.35))*(1.-t);}return r;}
 void main(){vec3 v=normalize(cameraPosition-w);float d=length(cameraPosition-w);float fd=1./(1.+d*.03);vec2 e=vec2(.06,0);float h0=hgt(w.xz);vec2 gr=vec2(hgt(w.xz+e.xy)-h0,hgt(w.xz+e.yx)-h0)/.06*uRip*fd;if(uRain>0.)gr+=ring(w.xz)*uRain*exp(-d*.06);
 vec3 n=normalize(vec3(-gr.x,1.,-gr.y));vec2 uv=q.xy/q.w*.5+.5;uv.y=1.-uv.y;uv+=vec2(n.x,-abs(n.z)*1.6)*.55*(.25+.75*fd);vec3 r=texture(uMir,clamp(uv,.002,.998)).rgb;float f=.04+.96*pow(1.-max(dot(n,v),0.),4.);
 vec3 c=mix(uCol,r,clamp(f*1.15+uRef,0.,1.));vec3 R=reflect(-v,n);c+=uSunC*pow(max(dot(R,uSun),0.),220.)*2.5;${extra} o_=vec4(fogIt(c,w),1);}`,Object.assign({uMir:mirror.tex,uCol:{value:hex('#06141a')},uRip:{value:.25},uRain:{value:0},uSc:{value:1},uRef:{value:.12}},un),o))}
export function rain(n,box,len,w,a){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0]),3));const r=rng(5),s=new Float32Array(n*4);for(let i=0;i<n*4;i++)s[i]=r();g.setAttribute('s',new T.InstancedBufferAttribute(s,4));g.instanceCount=n;
 const m=new T.Mesh(g,mat(`in vec4 s;uniform vec3 uB,uWind;uniform float uL,uW,uV,uRT;uniform vec2 uSub;uniform float uNear;out float a;out vec2 k;void main(){vec3 p=s.xyz*uB;p.y-=uRT*uV*(.8+.4*s.w);p.xz+=uWind.xz*uRT;p=mod(p-cameraPosition+uB*.5,uB)-uB*.5+cameraPosition;vec3 ax=normalize(vec3(uWind.x,-uV,uWind.z));vec3 v=normalize(cameraPosition-p);vec3 sd=normalize(cross(ax,v));float d=length(cameraPosition-p);p+=sd*position.x*uW*(1.+d*.02)+ax*position.y*uL;a=step(abs(floor(s.w*uSub.y)-uSub.x),.5)*uSub.y*smoothstep(uNear*.2,uNear,d)*smoothstep(.5,.35,length((p-cameraPosition)/uB));k=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 `in float a;in vec2 k;uniform float uA;uniform vec3 uRC;void main(){o_=vec4(uRC*(1.+uFlash*4.),a*uA*(1.-k.x*k.x)*smoothstep(0.,.4,k.y)*smoothstep(1.,.8,k.y));}`,{uB:{value:box},uL:{value:len},uW:{value:w},uV:{value:14},uA:{value:a},uRT:{value:0},uSub:G.uSub,uNear:{value:1.5},uWind:{value:V(1.2,0,.5)},uRC:{value:V(.6,.7,.9)}},{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));m.frustumCulled=false;m.renderOrder=20;return m}
// ---- renderer
export class Eng{constructor(W,H){this.W=W;this.H=H;const r=this.r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H);r.autoClear=true;r.outputColorSpace=T.LinearSRGBColorSpace;r.debug.checkShaderErrors=true;
 const rt=(w,h,d)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:!!d,minFilter:T.LinearFilter,magFilter:T.LinearFilter});this.mk=rt;
 this.main=rt(W,H,1);this.acc=rt(W,H);this.mir=rt(W>>1,H>>1,1);mirror.tex.value=this.mir.texture;this.b=[2,4,8,16,32].map(k=>[rt(W/k|0,H/k|0),rt(W/k|0,H/k|0)]);
 this.cam=new T.PerspectiveCamera(50,W/H,.1,20000);this.mc=new T.PerspectiveCamera(50,W/H,.1,20000);
 this.oc=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.qs=new T.Scene();this.qs.add(this.q);
 const fq=(fs,un,o={})=>new T.ShaderMaterial(Object.assign({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,uniforms:un,vertexShader:'out vec2 uv_;void main(){uv_=uv;gl_Position=vec4(position.xy,0,1);}',fragmentShader:'precision highp float;in vec2 uv_;out vec4 o_;\n'+fs},o));this.fq=fq;
 this.add=fq('uniform sampler2D t;uniform float k;void main(){vec3 c=texture(t,uv_).rgb;c=min(max(c,0.),vec3(30.));o_=vec4(c*k,1);}',{t:{value:null},k:{value:1}},{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor});
 this.dn=fq('uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){c+=texture(t,uv_+vec2(i,j)*px).rgb*(i==0?2.:1.)*(j==0?2.:1.);}c/=16.;float l=max(c.r,max(c.g,c.b));if(th>0.)c*=smoothstep(th*.5,th*2.,l);o_=vec4(c,1);}',{t:{value:null},px:{value:new T.Vector2()},th:{value:0}});
 this.up=fq('uniform sampler2D t,u;uniform vec2 px;void main(){vec3 c=vec3(0);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=texture(t,uv_+vec2(i,j)*px).rgb*(i==0?2.:1.)*(j==0?2.:1.);o_=vec4(texture(u,uv_).rgb+c/16.*.85,1);}',{t:{value:null},u:{value:null},px:{value:new T.Vector2()}});
 this.fin=fq(`uniform sampler2D t,b;uniform float ex,bl,vg,gr,sd,fade,ca,heat,sat,gli;uniform vec3 lift,gain,wh;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 vec3 ramp(float x){x=clamp(x,0.,1.);vec3 a=mix(vec3(.004,.010,.05),vec3(.0,.10,.22),smoothstep(0.,.22,x));a=mix(a,vec3(.02,.42,.30),smoothstep(.18,.42,x));a=mix(a,vec3(.75,.95,.12),smoothstep(.40,.68,x));return mix(a,vec3(1.6,1.6,1.25),smoothstep(.68,1.,x));}
 void main(){vec2 U=uv_;if(gli>0.){float r=h(vec2(floor(U.y*22.),sd));U.x+=(r-.5)*.09*gli*step(.62,h(vec2(floor(U.y*22.)+3.,sd+7.)));}vec2 d=U-.5;float k=ca+gli*.02;vec3 c;c.r=texture(t,U+d*k).r;c.g=texture(t,U).g;c.b=texture(t,U-d*k).b;c+=texture(b,U).rgb*bl;if(heat>0.){float l=dot(c,vec3(.45,.4,.15))+.55*dot(texture(b,U).rgb,vec3(.33));c=mix(c,ramp(pow(l*1.25,.62))*.9,heat);}c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.82,1.,1.12),sat);c*=ex*(1.-vg*dot(d,d)*1.9);c=aces(c*gain);c=pow(c,vec3(1./2.2));c=c+lift*(1.-c)*(1.-c);float g=h(uv_*vec2(1920,1080)+sd*vec2(13.7,91.3))-.5;c+=g*gr*(1.-.6*c.g);c=mix(c,wh,fade);o_=vec4(c,1);}`,
 {t:{value:null},b:{value:null},ex:{value:1},bl:{value:.12},vg:{value:.7},gr:{value:.035},sd:{value:0},fade:{value:0},ca:{value:.0016},heat:{value:0},sat:{value:0},gli:{value:0},lift:{value:V(0,.006,.014)},gain:{value:V(1,1,1)},wh:{value:V(0,0,0)}})}
 pass(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.qs,this.oc)}
 setCam(c,S,jx,jy){const f=S.t.clone().sub(S.p).normalize();let up=V(0,1,0);if(Math.abs(f.y)>.985)up=S.up||V(0,0,-1);const right=f.clone().cross(up).normalize();up=right.clone().cross(f);const r=S.roll||0;up.multiplyScalar(Math.cos(r)).add(right.multiplyScalar(Math.sin(r)));c.fov=S.fov||50;c.near=S.near||.1;c.far=S.far||20000;c.up.copy(up);c.position.copy(S.p);c.lookAt(S.t);c.setViewOffset(this.W,this.H,jx,jy,this.W,this.H);c.updateProjectionMatrix();c.updateMatrixWorld();S._up=up}
 frame(sc,t,f){const r=this.r,N=typeof sc.sub=='function'?sc.sub(t):(sc.sub||4),P=Object.assign({ex:1,bl:.12,vg:.7,gr:.035,fade:0,ca:.0016,heat:0,sat:0,gli:0,sh:.5,wh:[0,0,0],lift:[0,.006,.014],gain:[1,1,1]},sc.post?sc.post(t):{});
  for(let k=0;k<N;k++){G.uSub.value.set(k,N);const tt=t+(k/N)*P.sh/30;const S=sc.update(tt,this);if(S.lens){const f=S.t.clone().sub(S.p),L=f.length();f.normalize();const rt_=f.clone().cross(V(0,1,0));if(rt_.length()<.1)rt_.set(1,0,0);rt_.normalize();const u_=rt_.clone().cross(f),a=k*2.39996,rr=S.lens*Math.sqrt((k+.5)/N);const F=S.focus||L;S.t=S.p.clone().addScaledVector(f,F);S.p=S.p.clone().addScaledVector(rt_,Math.cos(a)*rr).addScaledVector(u_,Math.sin(a)*rr)}G.uRes.value.set(this.W,this.H);const jx=((k*.618034+.31)%1)-.5,jy=((k+.5)/N)-.5;this.setCam(this.cam,S,jx,jy);
   if(sc.mirrorY!==undefined){const h=sc.mirrorY,M={p:V(S.p.x,2*h-S.p.y,S.p.z),t:V(S.t.x,2*h-S.t.y,S.t.z),fov:S.fov,near:S.near,far:S.far,roll:-(S.roll||0)};this.setCam(this.mc,M,0,0);G.uClip.value=h+.01;for(const o of sc.hide||[])o.visible=false;r.setRenderTarget(this.mir);r.render(sc.scene,this.mc);for(const o of sc.hide||[])o.visible=true;G.uClip.value=-1e9}
   r.setRenderTarget(this.main);r.render(sc.scene,this.cam);if(sc.overlay)sc.overlay(this,tt);
   this.add.uniforms.t.value=this.main.texture;this.add.uniforms.k.value=1/N;r.autoClear=k==0;this.pass(this.add,this.acc);r.autoClear=true}
  let src=this.acc,w=this.W,h=this.H;this.b.forEach(([a],i)=>{this.dn.uniforms.t.value=src.texture;this.dn.uniforms.px.value.set(1/w,1/h);this.dn.uniforms.th.value=i==0?(P.th??.8):0;this.pass(this.dn,a);src=a;w=a.width;h=a.height});
  for(let i=this.b.length-2;i>=0;i--){const s=i==this.b.length-2?this.b[i+1][0]:this.b[i+1][1];this.up.uniforms.t.value=s.texture;this.up.uniforms.u.value=this.b[i][0].texture;this.up.uniforms.px.value.set(1/s.width,1/s.height);this.pass(this.up,this.b[i][1])}
  const u=this.fin.uniforms;u.t.value=this.acc.texture;u.b.value=this.b[0][1].texture;for(const k of ['ex','bl','vg','gr','fade','ca','heat','sat','gli'])u[k].value=P[k];u.wh.value.set(...P.wh);u.lift.value.set(...P.lift);u.gain.value.set(...P.gain);u.sd.value=f%97;this.pass(this.fin,null)}
}
