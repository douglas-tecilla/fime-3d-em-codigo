import {T,V,mat,G} from './lib.js';
export const dropMat=(pano,un={})=>mat(`uniform float uWob;out vec3 w,n,l;void main(){vec3 p=position;float t=uTime*5.;vec3 N=normal;float d=.035*uWob*(sin(p.y*3.+t)+.7*sin(p.x*4.-t*1.3+p.z*3.));p*=1.+d;p.y*=1.-.05*uWob*sin(t*.9);
#ifdef USE_INSTANCING
vec4 q=modelMatrix*instanceMatrix*vec4(p,1.);
#else
vec4 q=modelMatrix*vec4(p,1.);
#endif
l=p;w=q.xyz;n=N;gl_Position=projectionMatrix*viewMatrix*q;}`,`in vec3 w,n,l;uniform sampler2D uP;uniform float uK,uGain,uAl;uniform vec3 uRim,uHi;void main(){vec3 N=normalize(n+.03*vec3(sin(l.y*6.+uTime*6.),cos(l.x*7.+uTime*5.),0.));vec3 V=normalize(cameraPosition-w);vec3 R=normalize(cross(vec3(0,1,0),V)),U=cross(V,R);vec2 q=vec2(dot(N,R),dot(N,U));float nv=max(dot(N,V),0.);float r=length(q);
 float z=.42*(.55+.75*r*r);vec2 u=.5-q*z*uK*vec2(1.,1.);vec3 c=vec3(texture(uP,u-q*.006).r,texture(uP,u).g,texture(uP,u+q*.006).b)*uGain;c*=mix(1.,.10,smoothstep(.62,.97,r));
 float f=.02+.98*pow(1.-nv,6.);c+=f*uRim*.55;vec3 L=normalize(vec3(-.45,.72,.62));vec3 hv=normalize(L);vec2 hq=q-vec2(-.42,.52);hq=mat2(.8,.6,-.6,.8)*hq;float hl=smoothstep(.13,.05,length(hq*vec2(.75,2.1)))*.8;c+=uHi*hl*.9;vec2 h2_=q-vec2(.38,-.60);h2_=mat2(.85,.53,-.53,.85)*h2_;c+=uHi*.16*smoothstep(.30,.0,length(h2_*vec2(.6,2.6)));c+=uHi*pow(max(dot(N,normalize(L+V)),0.),1500.)*3.;
 c*=1.+uFlash*1.2;o_=vec4(c,uAl);}`,Object.assign({uP:{value:pano},uK:{value:1},uGain:{value:1.3},uWob:{value:1},uAl:{value:1},uRim:{value:V(.5,.65,1.)},uHi:{value:V(1.2,1.4,1.8)}},un),{transparent:true});
export function pano(E,scene,p,t,fov,w=1400,exp=1){const rt=E.mk(w,w,1);rt.texture.generateMipmaps=false;const c=new T.PerspectiveCamera(fov,1,.5,20000);c.position.copy(p);c.lookAt(t);c.updateMatrixWorld();E.r.setRenderTarget(rt);E.r.render(scene,c);E.r.setRenderTarget(null);return rt.texture}
