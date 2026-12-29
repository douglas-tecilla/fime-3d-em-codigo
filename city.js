import {T,V,hex,cl,lerp,ss,rng,G,mat,prop,tint,box,cyl,merge,rod} from './lib.js';
export const EX={x0:-4300,z0:-4000,s:8000};
export const ROADS=[{w:46,c:1.5,p:[[-465,-700],[-465,750],[-465,2180],[-480,2850],[-900,3900],[-1405,4960],[-1700,5600]]},
 {w:40,c:1.1,p:[[-465,-560],[540,-640],[560,560],[540,800],[-465,760]]},{w:34,c:1,p:[[-465,-700],[-640,-900],[-950,-2100],[-1300,-3300],[-1540,-4470]]},
 {w:30,c:1,p:[[540,800],[620,1700],[1200,2900],[2100,3900]]},{w:30,c:.9,p:[[-4300,1300],[-2200,1150],[-465,1320],[600,1500],[1900,1250],[3700,1500]]},
 {w:30,c:.9,p:[[-4300,2900],[-1900,2700],[-480,2850],[1200,2900],[3700,2600]]},{w:30,c:.9,p:[[-4300,-1300],[-2000,-1500],[-760,-1400],[900,-1300],[3700,-1700]]},
 {w:26,c:.8,p:[[560,-640],[900,-1300],[1100,-2800],[1300,-4000]]},{w:26,c:.8,p:[[-2200,-4000],[-2100,-1500],[-2200,1150],[-1900,2700],[-2300,4000]]},{w:26,c:.8,p:[[2300,-4000],[1900,-1500],[1900,1250],[2500,4000]]}];
export const RIVER=[[2300,4000],[2000,3200],[2250,2500],[1750,1900],[1500,1100],[900,300],[800,-300],[620,-900],[760,-2000],[600,-3000],[700,-4000]];
const dseg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
const dpl=(x,z,p)=>{let m=1e9;for(let i=0;i<p.length-1;i++)m=Math.min(m,dseg(x,z,p[i],p[i+1]));return m};
export function city(opt={}){const clr=opt.clear||[];const g=new T.Group(),R=rng(11);const N=4096,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');const sx=x=>(x-EX.x0)/EX.s*N,k=N/EX.s;
 // R=road glow  G=green  B=water
 c.fillStyle='#000';c.fillRect(0,0,N,N);
 const D=[];for(let i=0;i<34;i++)D.push([EX.x0+R()*EX.s,EX.z0+R()*EX.s,(R()-.5)*1.1,24+R()*8]);
 const M=[],A=[];const cell=(d,L)=>{const [cx,cz,an,st]=D[d],ca=Math.cos(an),sa=Math.sin(an);const n=Math.ceil(1900/st);
  for(let i=-n;i<n;i++)for(let j=-n;j<n;j++){const u=i*st,v=j*st,x=cx+u*ca-v*sa,z=cz+u*sa+v*ca;if(x<EX.x0||x>EX.x0+EX.s||z<EX.z0||z>EX.z0+EX.s)continue;let b=0,bd=1e18;for(let q=0;q<D.length;q++){const e=(x-D[q][0])**2+(z-D[q][1])**2;if(e<bd){bd=e;b=q}}if(b!==d)continue;
   const rd=((i%5)+5)%5==0||((j%7)+7)%7==0;const park=x>-430&&x<520&&z>-540&&z<720;if(park)continue;
   if(rd){c.save();c.translate(sx(x),(z-EX.z0)*k);c.rotate(an);const a=.12+R()*.3;c.fillStyle=`rgba(${(a*255)|0},0,0,1)`;const w=st*k*1.05;if(((i%5)+5)%5==0)c.fillRect(-w*.16,-w/2,w*.32,w);if(((j%7)+7)%7==0)c.fillRect(-w/2,-w*.16,w,w*.32);c.restore();if(((i%5)+5)%5==0&&((j%7)+7)%7==0)continue;}
   let bad=0;for(const r of ROADS)if(dpl(x,z,r.p)<r.w*.5+16){bad=1;break}if(bad||dpl(x,z,RIVER)<38)continue;
   if(Math.hypot(x+465,z-2180)<115)continue;if(clr.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]))continue;
   const dt=dpl(x,z,ROADS[0].p),south=ss(300,1500,z);const core=Math.exp(-dt/230)*south+Math.exp(-Math.hypot(x-900,z-3300)/500)*.7+.012;
   if(rd)continue;
   if(R()<core*.5){const h=45+Math.pow(R(),1.7)*220*Math.min(1,.45+core),w=26+R()*16,dd=26+R()*16;M.push([x,z,an+(R()<.3?.3:0),w,h,dd]);A.push([0,1+Math.floor(R()*3),R(),.35+R()*.5]);if(R()<.5){M.push([x+3,z+2,an,w*1.35,14+R()*16,dd*1.35]);A.push([0,1,R(),.8])}}
   else if(R()<.93){const tree=R()<.12;if(tree){continue}const h=4+R()*6+(R()<.12?8:0);M.push([x+(R()-.5)*4,z+(R()-.5)*4,an+(R()<.5?0:Math.PI/2),st*(.62+R()*.25),h,st*(.5+R()*.3)]);A.push([2.4+R()*2.2,0,R(),R()])}}};
 for(let d=0;d<D.length;d++)cell(d);
 // far filler
 for(let i=0;i<9000;i++){const a=R()*6.283,r=4300+R()*7000,x=Math.cos(a)*r-300,z=Math.sin(a)*r;if(Math.abs(x+300)<4000&&Math.abs(z)<4000)continue;if(z<-6300)continue;const t=R()<.03+.2*Math.exp(-dseg(x,z,[-1400,4900],[-1900,9000])/500);M.push([x,z,R(),50+R()*40,t?60+R()*150:7+R()*10,50+R()*40]);A.push([t?0:3,t?1:0,R(),R()])}
 // canvas: parks, water, avenues
 const line=(p,w,s)=>{c.strokeStyle=s;c.lineWidth=w*k;c.lineJoin=c.lineCap='round';c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](sx(q[0]),(q[1]-EX.z0)*k));c.stroke()};
 c.globalCompositeOperation='lighter';c.filter='blur(14px)';for(const r of ROADS)line(r.p,r.w*1.6,`rgba(${90*r.c|0},0,0,1)`);c.filter='none';c.globalCompositeOperation='source-over';
 const rect=(x,z,w,d,s)=>{c.fillStyle=s;c.fillRect(sx(x),(z-EX.z0)*k,w*k,d*k)};
 rect(-430,-540,950,1260,'#0a5a00');c.save();c.lineCap='butt';for(const l of [[[-400,-510],[490,690]],[[490,-510],[-400,690]],[[0,-540],[0,720]],[[-430,0],[520,0]]])line(l,20,'#380000');c.fillStyle='#4c0000';c.beginPath();c.arc(sx(0),(0-EX.z0)*k,105*k,0,7);c.fill();c.restore();
 for(const q of [[-250,-330],[270,-330],[-250,420],[270,420]]){c.fillStyle='#0000c0';c.beginPath();c.ellipse(sx(q[0]),(q[1]-EX.z0)*k,60*k,34*k,0,0,7);c.fill()}
 line(RIVER,46,'#0000ff');for(const r of ROADS)line(r.p,r.w,`rgba(${Math.min(255,120*r.c)|0},0,0,1)`);
 c.fillStyle='#b40000';c.beginPath();c.arc(sx(-465),(2180-EX.z0)*k,95*k,0,7);c.fill();c.fillStyle='#0030e0';c.beginPath();c.arc(sx(-465),(2180-EX.z0)*k,48*k,0,7);c.fill();
 const tx=new T.CanvasTexture(cv);tx.flipY=false;tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.anisotropy=8;
 const gg=new T.PlaneGeometry(40000,40000);gg.rotateX(-Math.PI/2);
 const gm=new T.Mesh(gg,mat(`out vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`in vec3 w;uniform sampler2D uMap;uniform float uNight;void main(){vec2 u=(w.xz-vec2(${EX.x0}.,${EX.z0}.))/${EX.s}.;vec3 m=(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)?texture(uMap,u).rgb:vec3(.05+.12*step(.8,fract(w.x/90.)),0,0);float nn=n2(w.xz*.12);vec3 a=vec3(.035,.036,.04);a=mix(a,vec3(.018,.05,.02)*(.5+nn),smoothstep(.1,.3,m.g));
  vec3 c=a*(uAmb*4.+uKeyC*uKey.y*2.);float uN_=uNight*pw(w);float pav=smoothstep(.12,.3,m.r)*(.75+.25*step(.06,fract(w.x*.125))*step(.06,fract(w.z*.125)));a=mix(a,vec3(.13,.115,.105),pav*.6);c+=vec3(1.,.42,.12)*pav*.006*uN_;c+=vec3(1.,.42,.12)*m.r*m.r*(.6+.6*nn)*uN_*1.25;c+=vec3(1.,.5,.2)*m.r*.2*uN_;
  if(m.b>.3){vec3 v=normalize(w-cameraPosition);vec3 r=reflect(v,normalize(vec3(n2(w.xz*.2+uTime)-.5,9.,n2(w.zx*.2-uTime)-.5)));c=mix(c,sky0(r)*(.15+.8*pow(1.-abs(v.y),3.))+vec3(.004,.012,.014),smoothstep(.3,.6,m.b));}
  o_=vec4(fogIt(c,w),1);}`,{uMap:{value:tx},uNight:{value:1}}));g.add(gm);g.ground=gm;
 // building geometry: unit box w/ hip roof apex
 const P=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5]],pos=[],nor=[],kd=[];const tri=(a,b,c2,k2)=>{for(const q of [a,b,c2]){pos.push(q[0],q[1],q[2]);kd.push(k2)}};
 for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],A1=[a[0],1,a[2]],B1=[b[0],1,b[2]];tri(a,A1,B1,i%2);tri(a,B1,b,i%2)}
 const ra=[-.28,2,0],rb=[.28,2,0],q=P.map(p=>[p[0]*1.08,1,p[2]*1.08]);tri(q[0],ra,rb,2);tri(q[0],rb,q[1],2);tri(q[2],rb,ra,2);tri(q[2],ra,q[3],2);tri(q[1],rb,q[2],3);tri(q[3],ra,q[0],3);
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setAttribute('kd',new T.Float32BufferAttribute(kd,1));
 const n=M.length,im=new T.InstancedMesh(bg,mat(`in float kd;in vec4 aS;in vec3 aD;out vec3 w,l;out vec3 dm;flat out vec4 s;flat out float k;void main(){vec3 p=position;float h=min(p.y,1.)*aD.y+max(p.y-1.,0.)*aS.x;vec3 q=vec3(p.x*aD.x,h,p.z*aD.z);l=q;dm=aD;s=aS;k=kd;float gw=grw(instanceMatrix[3].xz);q.y*=gw;vec4 g=modelMatrix*instanceMatrix*vec4(q,1.);w=g.xyz;gl_Position=projectionMatrix*viewMatrix*g;}`,
 `in vec3 w,l,dm;flat in vec4 s;flat in float k;uniform float uNight,uOut;void main(){clipIt(w);vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(dot(n,cameraPosition-w)<0.)n=-n;vec3 a;vec3 em=vec3(0);float gl=.12;float ao=smoothstep(0.,14.,w.y)*.6+.4;
  if(k>1.5){float r=s.z;a=s.y>.5?vec3(.05,.055,.065):(r<.62?mix(vec3(.30,.10,.05),vec3(.19,.07,.045),fract(r*17.)):(r<.8?vec3(.12,.14,.16):vec3(.10,.16,.14)));a*=.8+.4*step(.5,fract((k<2.5?l.x:l.z)*.5));a*=.75+.5*n2(w.xz*.7);gl=.5;
   if(s.y>.5&&length(l.xz)<1.6+.0025*length(cameraPosition-w)*1.)em=vec3(4.,.15,.05)*step(.5,fract(uTime*.7+s.z))*step(110.,dm.y);}
  else{float u=k<.5?l.x:l.z,wd=k<.5?dm.x:dm.z;vec2 cs=s.y<.5?vec2(3.6,3.4):(s.y<1.5?vec2(2.6,3.6):(s.y<2.5?vec2(1.7,3.6):vec2(5.,3.6)));vec2 q=vec2(u+wd*.5,l.y)/cs;vec2 id=floor(q),f=fract(q);vec2 fw=fwidth(q);float lod=smoothstep(.6,2.4,max(fw.x,fw.y));
   float r=h3(vec3(id,s.z*91.+k*7.));float fl=h2(vec2(id.y,s.z*77.));float on=step(1.-(s.y<.5?.22:s.w*(.12+.75*fl*fl)),r);vec2 m2=smoothstep(vec2(.10)-fw,vec2(.10)+fw,f)*smoothstep(vec2(.10)-fw,vec2(.10)+fw,1.-f);m2.y*=s.y<.5?step(.3,f.y):1.;float win=m2.x*m2.y;
   float r2=fract(r*91.7);vec3 wc=r2<.62?vec3(1.,.63,.3):(r2<.88?vec3(.95,.9,.78):vec3(.55,.8,1.));float br=.18+1.5*pow(fract(r*37.),2.2);
   a=s.y<.5?mix(vec3(.26,.24,.21),vec3(.20,.16,.12),fract(s.z*7.)):mix(vec3(.05,.065,.085),vec3(.11,.11,.12),fract(s.z*5.));a=mix(a,vec3(.015,.02,.03),win*.75);
   vec3 fe=wc*on*br*win;float avg=(s.y<.5?.22:s.w*.42)*.62;vec3 ae=vec3(1.,.72,.42)*avg*.42;em=mix(fe,ae,lod)*uNight*(s.y<.5?.8:1.15);gl=s.y<.5?.1:mix(.4,1.3,win);
   if(s.y>.5&&s.z>.72){float c2=smoothstep(3.5,0.,abs(l.y-dm.y+1.5));em+=(s.z>.86?vec3(.1,.8,1.):vec3(1.,.35,.12))*c2*1.6*uNight;}
   em+=vec3(1.,.42,.13)*exp(-w.y*.16)*.16*uNight;}
  em*=pw(w);em*=uOut>0.?smoothstep(uOut-3.,uOut+6.,w.y)*.96+.04*step(.9,h2(s.zz*71.)):1.;
  o_=vec4(fogIt(lit(a*ao,n,w,gl)+em,w),1);}`,{uNight:gm.material.uniforms.uNight,uOut:{value:0}},{side:T.DoubleSide}),n);
 const m=new T.Matrix4(),qn=new T.Quaternion(),up=V(0,1,0),sc=V(1,1,1);const as=new Float32Array(n*4),ad=new Float32Array(n*3);M.forEach((b,i)=>{qn.setFromAxisAngle(up,-b[2]);m.compose(V(b[0],0,b[1]),qn,sc);im.setMatrixAt(i,m);as.set(A[i],i*4);ad.set([b[3],b[4],b[5]],i*3)});
 bg.setAttribute('aS',new T.InstancedBufferAttribute(as,4));bg.setAttribute('aD',new T.InstancedBufferAttribute(ad,3));im.frustumCulled=false;g.add(im);g.bld=im;g.count=n;
 // trees
 {const tg=new T.IcosahedronGeometry(1,3);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*Math.sin(x*7+y*5)*Math.sin(z*8+y*3)+.10*Math.sin(x*15+z*13)*Math.sin(y*14);p.setXYZ(i,x*k,y*k,z*k)}}const g2=tint(tg,'i');const tn=5200,ti=new T.InstancedMesh(g2,prop(.05,{},{},`N=normalize(lp+vec3(n2(w.xz)*.6,0,n2(w.zx)*.6));a*=.5+.8*smoothstep(-1.,1.,lp.y);`),tn);let i=0;while(i<tn){let x,z;if(i<3600){x=-420+R()*930;z=-530+R()*1240;if(Math.hypot(x,z)<125||Math.abs(x)<16||Math.abs(z)<16||Math.abs(Math.abs((x-45)/445)-Math.abs((z-90)/600))<.05)continue}else{const r=ROADS[R()*ROADS.length|0],s=R()*(r.p.length-1)|0,t=R(),a=r.p[s],b=r.p[s+1];const L=Math.hypot(b[0]-a[0],b[1]-a[1]),o=(R()<.5?-1:1)*(r.w*.5+4);x=lerp(a[0],b[0],t)+(b[1]-a[1])/L*o;z=lerp(a[1],b[1],t)-(b[0]-a[0])/L*o}const s=3.5+R()*4;m.compose(V(x,s*.8,z),qn,V(s,s*.9,s));ti.setMatrixAt(i,m);const k3=.6+R()*.6;ti.setColorAt(i,new T.Color(.03*k3,.085*k3,.03*k3));i++}g.add(ti)}
 // traffic
 {const nc=5200,cg=new T.BoxGeometry(2.2,1.6,5);cg.translate(0,1.4,0);const cs=[];for(let i=0;i<nc;i++){let r=ROADS[i<2600?0:(R()*ROADS.length|0)];cs.push([r,R(),R()<.5?-1:1,.2+.22*Math.floor(R()*4)/3*1.1,.7+R()*.6])}
 const ci=new T.InstancedMesh(tint(cg,'i'),mat(`in vec3 color;out vec3 w,c;void main(){vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*q;}`,`in vec3 w,c;uniform float uNight;void main(){clipIt(w);float d=length(w-cameraPosition);o_=vec4(fogIt(c*(.02+(.13+uNight)*pw(w))*(1.+d*.0012),w),1);}`,{uNight:gm.material.uniforms.uNight}),nc);ci.instanceMatrix.setUsage(T.DynamicDrawUsage);
 const len=ROADS.map(r=>{let L=0;const s=[];for(let i=0;i<r.p.length-1;i++){const l=Math.hypot(r.p[i+1][0]-r.p[i][0],r.p[i+1][1]-r.p[i][1]);s.push(l);L+=l}return[L,s]});
 cs.forEach((q,i)=>ci.setColorAt(i,q[2]>0?new T.Color(2.4,.12,.05):new T.Color(2.2,1.9,1.3)));
 g.traffic=t=>{cs.forEach((q,i)=>{const [r,u0,d,off,v]=q,[L,s]=len[ROADS.indexOf(r)];let u=((u0*L+d*v*22*t)%L+L)%L,j=0;while(u>s[j]){u-=s[j];j++}const a=r.p[j],b=r.p[j+1],l=s[j],nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,o=d*off*r.w;qn.setFromAxisAngle(up,Math.atan2(b[0]-a[0],b[1]-a[1]));m.compose(V(a[0]+(b[0]-a[0])*u/l+nx*o,0,a[1]+(b[1]-a[1])*u/l+nz*o),qn,sc);ci.setMatrixAt(i,m)});ci.instanceMatrix.needsUpdate=true};ci.frustumCulled=false;g.add(ci)}
 g.mon=monas(g);g.add(g.mon);return g}
export function monas(g){const o=new T.Group(),a=[];const sq=(y0,w0,y1,w1,col)=>{const c=new T.CylinderGeometry(w1*.7071,w0*.7071,y1-y0,4,1);c.rotateY(Math.PI/4);c.translate(0,(y0+y1)/2,0);a.push(tint(c.toNonIndexed(),col))};
 const W='#b9b2a4';sq(0,64,3,60,'#77726a');sq(3,20,9,20,W);sq(9,22,17,45,W);sq(17,45,18.6,45,'#d6cfc0');for(let i=0;i<14;i++){const f=u=>5.2+6.5*Math.pow(1-u,2.6);sq(18.6+i*6.8,f(i/14),18.6+(i+1)*6.8,f((i+1)/14),W)}sq(110,5.4,113,11,W);sq(113,11,117,11,'#3b3a38');sq(117,11,118,11.5,W);sq(118,7,120,6,'#8b6a30');
 const mg=merge(a);mg.computeVertexNormals();const m=new T.Mesh(mg,prop(.3,{},{},`float up=exp(-w.y*.012);em+=pw(w)*a*vec3(1.,.72,.42)*(1.1*up+.12)*(.55+.45*abs(N.x*.8+N.z*.6));if(w.y>113.&&w.y<117.){em+=pw(w)*vec3(1.,.75,.4)*step(.2,fract((w.x+w.z)*.8))*1.4;}a*=.85+.15*step(.06,fract(w.y*.34));`));o.add(m);
 const f=new T.CylinderGeometry(1,1,1,72,90,true);const p=f.attributes.position;for(let i=0;i<p.count;i++){const u=p.getY(i)+.5,an=Math.atan2(p.getZ(i),p.getX(i));const prof=Math.pow(Math.sin(Math.PI*Math.pow(u,.62)*.93+.12),.9)*3.6*(1-u*.35)+.05;const tw=an+u*2.4;const lob=1+.20*Math.sin(tw*5)*Math.sin(Math.PI*Math.min(1,u*1.1))+.10*Math.sin(tw*9+u*8)*u;const lean=Math.sin(u*3.2)*.55*u;p.setXYZ(i,Math.cos(an)*prof*lob+lean,120+u*15,Math.sin(an)*prof*lob)}f.computeVertexNormals();
 o.add(new T.Mesh(f,mat(`out vec3 w,n;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*q;}`,`in vec3 w,n;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);if(dot(N,v)<0.)N=-N;N=normalize(N+.12*(vec3(n2(w.xy*4.),n2(w.yz*4.),n2(w.zx*4.))-.5));vec3 r=reflect(-v,N);float up=.5-.5*N.y;vec3 g=vec3(1.,.62,.2);vec3 e=sky0(normalize(vec3(r.x,abs(r.y)*.6+.02,r.z)))*1.6;e+=vec3(1.,.5,.18)*pow(max(-r.y*.7+.3,0.),2.)*2.2;e+=vec3(1.,.8,.5)*pow(max(dot(r,normalize(vec3(.6,-.35,.6))),0.),18.)*7.+vec3(1.,.8,.5)*pow(max(dot(r,normalize(vec3(-.7,-.4,-.4))),0.),18.)*6.;e+=vec3(.6,.75,1.)*pow(max(dot(r,uKey),0.),30.)*2.*(1.+uFlash*8.);
  vec2 q=vec2(atan(w.z,w.x)*9.,w.y*2.4);float dr=smoothstep(.75,.95,n2(q+vec2(0,uTime*2.)));vec3 c=g*e*(.08+.92*pw(w))+dr*.12;o_=vec4(fogIt(c,w),1);}`,{},{side:T.DoubleSide})));return o}
