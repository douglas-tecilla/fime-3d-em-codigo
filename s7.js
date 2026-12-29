import {T,V,hex,cl,lerp,ss,io,path,G,rng,mat,rain,water,prop,box,cyl,sph,rod,tint,merge,skyDome} from './lib.js';import {boat,umbrella,person,ribs} from './street.js';
export default async E=>{const s=new T.Scene(),R=rng(77);G.uTop.value=hex('#0a1232');G.uHor.value=hex('#26345e',.9);G.uGlow.value=hex('#ff8a4a',.10);G.uCloud.value=.6;G.uFog.value=V(.0055,.012,0);G.uKeyC.value=V(.10,.12,.22);G.uAmb.value=V(.075,.085,.14);G.uAmbG.value=V(.07,.045,.025);
 const A=[],P=['#c8553d','#e0a13a','#2f8f8b','#d9cfb4','#5b7fae','#b0527a','#7fa65a','#e6d28a','#8a4b3a'],RF=['#7a3a26','#5c2f22','#59646a','#8a5a3a','#3f5a55'],warm=hex('#ffb469'),cool=hex('#cfe6ff');
 for(const sd of[-1,1])for(let row=0;row<3;row++){let z=14;while(z>-150){const w=3.4+R()*2.6,h=2.6+R()*1.6,fl=R()<.45?2:1,x0=sd*(7.6+row*6.2+R()*1.0),y0=1.35+row*1.9,d=5.4,cz=z-w/2,col=P[R()*P.length|0];z-=w+(R()<.2?1.1:.12);if(cz<-57&&cz>-67)continue;
  const H=h*fl,X=x0+sd*d/2;A.push(box(d,H,w,X,y0+H/2,cz,hex(col,.55)));const face=x0-sd*.03;
  A.push(box(d+1.5,.12,w+.5,X-sd*.5,y0+H+.35,cz,hex(RF[R()*RF.length|0],.7),0,0,0,sd*(.13+R()*.1)));
  if(row==0){for(const dz of[-w*.42,w*.42])for(const dx of[0,1.6])A.push(rod(V(x0-sd*(1.1-dx),-1,cz+dz),V(x0-sd*(1.1-dx),y0,cz+dz),.07,'#3a2c20'));A.push(box(1.5,.1,w+.1,x0-sd*.65,y0-.02,cz,'#4a3524'));A.push(box(.05,.05,w,x0-sd*1.35,y0+.9,cz,'#6b5038'));for(let k=0;k<6;k++)A.push(box(.04,.9,.04,x0-sd*1.35,y0+.45,cz-w/2+k*w/5,'#6b5038'))}
  for(let f=0;f<fl;f++){const y=y0+f*h;const nW=2;for(let k=0;k<nW;k++){const zz=cz+(k-.5)*w*.46,on=R()<.66,L=on?(R()<.75?warm:cool):hex('#10141c');A.push(box(.06,1.05,.95,face-sd*.0,y+1.45,zz,L,on?1.5+R()*1.2:0));A.push(box(.09,1.15,.05,face-sd*.02,y+1.45,zz,'#e8e0cc'));A.push(box(.09,.05,1.0,face-sd*.02,y+1.45,zz,'#e8e0cc'));A.push(box(.12,.06,1.15,face-sd*.03,y+.88,zz,'#e8e0cc'));if(R()<.4)A.push(box(.5,.05,1.2,face-sd*.25,y+2.12,zz,hex(P[R()*9|0],.6),0,0,0,sd*.35))}
   if(f==0&&R()<.7){A.push(box(.08,1.9,.8,face-sd*.01,y+.95,cz,hex(P[R()*9|0],.45)))}else if(f==1)A.push(box(.7,.08,w*.95,x0-sd*.35,y,cz,'#5a4634'))}
  if(R()<.45&&row==0){const y=y0+1.9,x=x0-sd*1.2;A.push(rod(V(x,y,cz-w/2),V(x,y,cz+w/2),.012,'#222'));for(let k=0;k<5;k++)A.push(box(.03,.45+R()*.35,.38,x,y-.3-R()*.1,cz-w*.38+k*w*.19,hex(P[R()*9|0],.95)))}
  if(R()<.5)for(let k=0;k<3;k++)A.push(sph(.18+R()*.16,x0-sd*(.9+R()*.3),y0+.25,cz-w*.35+k*.5,hex('#2d6b35',.7)),cyl(.12,.15,.2,x0-sd*1,y0,cz-w*.35+k*.5,'#8a3a22'));
  if(R()<.3)A.push(sph(.5,X,y0+H+1.1,cz,'#b8bcc0',0,.25,1,1));if(R()<.3)A.push(cyl(.5,.5,1.1,X,y0+H+.4,cz,hex('#d8661e',.7)))}
  // barranco
  A.push(box(3,2.2,170,sd*8.7,-.2,-68,'#2a2119'))}
 for(let i=0;i<46;i++){const sd=R()<.5?-1:1,z=10-R()*150,x=sd*(6.6+R()*.8);for(let k=0;k<9;k++){const r=.14+R()*.22;A.push(sph(r,x+(R()-.5)*.9,.75+R()*.75,z+(R()-.5)*1.5,hex(k%3?'#1f4a26':'#35662c',.45+R()*.4),0,1,.7+R()*.8,1))}}
 // varal de lâmpadas cruzando o rio
 for(const [z,y] of[[-9,4.4],[-17,4.9],[-26,4.5],[-37,5.0],[-47,4.6],[-78,4.8],[-92,4.6]]){let q=null;for(let k=0;k<=18;k++){const u=k/18*2-1,p=V(u*7.4,y+u*u*1.3-1.0,z+u*1.2);if(q)A.push(rod(q,p,.012,'#151515',0,4));q=p;if(k%2)A.push(sph(.085,p.x,p.y-.12,p.z,hex(k%4==1?'#ffc070':(z%2?'#ff7a4a':'#ffe0a0')),7))}}
 // ponte ferroviária
 const bz=-62;for(const x of[-9,-3.2,3.2,9])A.push(box(.9,7,2.4,x,2.4,bz,'#6a675f'));A.push(box(60,.7,5,0,6.2,bz,'#5b5850'),box(60,.9,.2,0,6.9,bz+2.4,'#3f5f58'),box(60,.9,.2,0,6.9,bz-2.4,'#3f5f58'));for(let i=0;i<20;i++)A.push(rod(V(-28+i*3,6.6,bz+2.45),V(-26.5+i*3,9.4,bz+2.45),.09,'#48655e'),rod(V(-26.5+i*3,9.4,bz+2.45),V(-25+i*3,6.6,bz+2.45),.09,'#48655e'));A.push(box(60,.22,.22,0,9.4,bz+2.45,'#48655e'));
 // canoa amarrada
 A.push(sph(.55,-4.6,.12,-22,hex('#2f6f9a',.8),0,1,.55,4.2),box(.7,.05,3.4,-4.6,.36,-22,'#6b4a2c'),sph(.55,4.9,.12,-41,hex('#a8432c',.8),0,1,.55,4.2),box(.7,.05,3.4,4.9,.36,-41,'#6b4a2c'));
 s.add(new T.Mesh(merge(A),prop(.28)));
 // trem
 const tr=[];for(let c=0;c<5;c++){const x=c*20.4;tr.push(box(20,2.7,2.8,x,1.9,0,hex('#c9ccce',.7)),box(20.02,.5,2.84,x,.75,0,hex('#c8281e',.8)),box(20.02,.16,2.85,x,1.1,0,hex('#e8b22a',.8)),box(19.6,.3,2.4,x,3.35,0,'#555a5e'));for(let k=0;k<9;k++)tr.push(box(1.35,.95,2.88,x-8.6+k*2.15,2.15,0,hex('#fff0d0'),k%3==1?2.2:2.8))}
 const train=new T.Mesh(merge(tr),prop(.6));train.position.set(0,6.5,bz);s.add(train);
 // torres ao fundo
 {const n=90,g=new T.BoxGeometry(1,1,1);g.translate(0,.5,0);const im=new T.InstancedMesh(g,mat(`out vec3 w,l,d;flat out float k;void main(){l=position;mat4 m=modelMatrix*instanceMatrix;d=vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz));k=h2(m[3].xz);vec4 q=m*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`in vec3 w,l,d;flat in float k;void main(){clipIt(w);vec3 n=normalize(cross(dFdx(w),dFdy(w)));float u=abs(n.x)>.5?l.z*d.z:l.x*d.x;vec2 q=vec2(u/2.6,l.y*d.y/3.6),id=floor(q),f=fract(q);float r=h3(vec3(id,k*91.));float on=step(1.-.42*h2(vec2(id.y,k*7.))-.04,r);float m=step(.12,f.x)*step(f.x,.88)*step(.2,f.y);vec3 c=vec3(.02,.026,.045)+m*on*mix(vec3(1.,.66,.34),vec3(.7,.88,1.),step(.75,fract(r*31.)))*(.10+.95*pow(fract(r*17.),3.));if(l.y*d.y>d.y-3.&&k>.5)c+=k>.75?vec3(.1,.7,1.):vec3(1.,.3,.12);c=mix(c,sky0(normalize(w-cameraPosition)),.25+.4*smoothstep(220.,560.,-w.z));o_=vec4(c,1);}`),n);const m=new T.Matrix4(),q=new T.Quaternion();for(let i=0;i<n;i++){const x=(R()-.5)*420,z=-260-R()*330;m.compose(V(x,0,z),q,V(20+R()*18,50+Math.pow(R(),1.6)*170*Math.exp(-Math.pow(x/150,2))+20,20+R()*16));im.setMatrixAt(i,m)}im.frustumCulled=false;s.add(im)}
 // a pessoa do guarda-chuva vermelho, na margem
 const hero=new T.Group(),um=new T.Mesh(tint(umbrella(64,20),hex('#d8180f')),prop(.7,{},{},ribs+'em+=a*.22;'));um.position.y=1.98;um.rotation.z=.1;hero.add(um,new T.Mesh(person(rng(4)),prop(.2)));hero.position.set(5.6,.55,-46.5);hero.rotation.y=-1.9;s.add(hero,new T.Mesh(box(2.4,.12,3,5.9,.5,-46.5,'#5a4230'),prop(.3)));
 const r=rain(1700,V(26,16,26),.55,.006,.32);s.add(r,skyDome());
 const W=water(420,'',{uCol:{value:V(.022,.026,.020)},uRip:{value:.22},uRain:{value:.16}});W.position.z=-100;s.add(W);const B=boat();B.material.uniforms.uE.value=1;B.scale.setScalar(.56);s.add(B);
 const LP=[[-6,3.2,-6],[6,3.2,-15],[-6,3.2,-27],[6,3.4,-44],[0,5.4,-62],[-6,3.2,-46],[6,3.4,-76],[-6,3.2,-88]];LP.forEach((p,i)=>{G.uLP.value[i].set(...p);G.uLC.value[i].copy(hex(['#ff9a4a','#ffb060','#ff8a50','#ffb878','#cfe0ff'][i%5],11))});
 const Z=t=>path([[0,6],[2.5,-9],[5.5,-29],[7.5,-45],[9,-60]],t)[0];
 return{n:7,dur:9,scene:s,sub:6,mirrorY:0,hide:[W,r],post:t=>({ex:1.35,bl:.2,sh:.5,vg:.85,fade:1-ss(0,.5,t),wh:[.93,.72,.55]}),
 update(t){G.uTime.value=t+2;r.material.uniforms.uRT.value=t;const z=Z(t),bz2=z-2.15-.3*Math.sin(t),bx=.5*Math.sin(t*.7)+.25;B.position.set(bx,-.015+.03*Math.sin(t*3.6),bz2);B.rotation.set(.05*Math.sin(t*3.1),Math.PI/2+.5*Math.sin(t*.8),.07*Math.sin(t*2.7));train.position.x=lerp(-120,46,t/9);
  const lk=ss(6.0,7.6,t)*(1-ss(8.2,9,t));return{p:V(.9*Math.sin(t*.55)-.3,lerp(.85,.62,ss(0,3,t))+.05*Math.sin(t*2),z),t:V(lerp(bx*.7,2.6,lk),lerp(.55,1.0,lk),bz2-5),fov:58,roll:.035*Math.sin(t*1.3),near:.05}},
 hud:t=>({a:ss(.5,1,t),nome:'RIO CILIWUNG',sub:'kampung ribeirinho',alt:0,hora:'19:26 WIB'})}}
