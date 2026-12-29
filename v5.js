import {T,V,hex,cl,lerp,ss,io,path,G,rng,mat,skyDome,rain} from './lib.js';import {street} from './street.js';import {night} from './s5.js';import {dropMat,pano} from './drop.js';import {proj,brk,ACC} from './hudv.js';
function atlas(){const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d');const cell=(i,f)=>{x.save();x.translate((i%4)*512,(i>>2)*512);x.beginPath();x.rect(0,0,512,512);x.clip();f();x.restore()};
 const el=(a,b,r,s,c,rot=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,s,rot,0,7);x.fill()},rr=(a,b,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()},ln=(p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()};
 const S='#9a6238',H='#14100e';
 const man=(X,Y,s,col,leg,o={})=>{x.save();x.translate(X,Y);x.scale(s*(o.f||1),s);ln([[-14,-150],[-18,-75],[-20,0]],30,leg);ln([[14,-150],[18,-75],[22,0]],30,leg);el(-24,0,22,9,'#111');el(28,0,22,9,'#111');rr(-40,-272,80,140,30,col);ln(o.a1||[[-34,-250],[-52,-195],[-44,-140]],21,col);ln(o.a2||[[34,-250],[54,-195],[46,-140]],21,col);const h1=(o.a1||[[0,0],[0,0],[-44,-140]])[2],h2=(o.a2||[[0,0],[0,0],[46,-140]])[2];el(h1[0],h1[1],12,12,S);el(h2[0],h2[1],12,12,S);rr(-13,-295,26,35,8,S);el(0,-318,29,35,S);x.fillStyle=H;x.beginPath();x.ellipse(0,-330,32,28,0,Math.PI,0);x.fill();if(o.long)rr(-33,-335,66,80,26,H),el(4,-314,24,29,S);if(o.hij){el(0,-316,37,43,o.hij);rr(-40,-300,80,60,26,o.hij);el(3,-316,22,27,S)}x.restore()};
 // 0 casal dançando
 cell(0,()=>{man(205,505,1.12,'#c9483a','#222a3a',{a2:[[34,-250],[85,-225],[120,-262]]});man(318,505,1.02,'#e8c25a','#7a2f4a',{long:1,f:-1,a2:[[34,-250],[60,-210],[92,-250]]})});
 // 1 alguém no notebook
 cell(1,()=>{rr(60,372,400,16,4,'#6b4428');rr(84,388,14,124,2,'#4a2f1c');rr(420,388,14,124,2,'#4a2f1c');rr(170,250,110,150,38,'#2f6f73');el(222,212,34,40,S);x.fillStyle=H;x.beginPath();x.ellipse(220,200,37,32,0,Math.PI,0);x.fill();ln([[188,280],[205,340],[285,366]],24,'#2f6f73');x.save();x.shadowColor='#9fe0ff';x.shadowBlur=40;x.fillStyle='#bfeaff';x.beginPath();x.moveTo(300,366);x.lineTo(330,290);x.lineTo(420,290);x.lineTo(395,366);x.fill();x.restore();rr(120,340,26,32,4,'#d8d2c0')});
 // 2 gato na janela
 cell(2,()=>{rr(0,440,512,22,0,'#d9cbb0');el(250,382,58,72,'#e08a34');el(250,300,40,36,'#e08a34');x.fillStyle='#e08a34';x.beginPath();x.moveTo(214,290);x.lineTo(220,240);x.lineTo(246,270);x.moveTo(286,290);x.lineTo(280,240);x.lineTo(254,270);x.fill();ln([[302,430],[360,428],[372,470],[352,505]],18,'#e08a34');el(238,300,5,8,'#111');el(264,300,5,8,'#111');rr(400,370,60,72,8,'#a24a2c');for(let i=0;i<7;i++)el(430+Math.cos(i)*34,330-i*8,13,34,'#2f7a44',i*.9)});
 // 3 criança com as mãos no vidro
 cell(3,()=>{man(250,512,.86,'#f2d24a','#2f4f8f',{a1:[[-34,-250],[-70,-290],[-62,-345]],a2:[[34,-250],[70,-290],[62,-345]]});el(250-9,512-275,4,5,'#111');el(250+9,512-275,4,5,'#111')});
 // 4 cozinha
 cell(4,()=>{rr(20,350,472,162,4,'#8a9a92');rr(20,340,472,16,2,'#dfd8c8');rr(320,300,110,42,10,'#3a3d42');for(let i=0;i<3;i++)el(350+i*24,250-i*26,16+i*4,20,'rgba(255,255,255,.18)');x.save();x.beginPath();x.rect(0,0,512,345);x.clip();man(210,560,1.1,'#7fae8c','#333',{hij:'#d86a8a',a2:[[34,-250],[80,-215],[128,-215]]});x.restore()});
 // 5 TV
 cell(5,()=>{x.save();x.shadowColor='#6fb0ff';x.shadowBlur=60;rr(330,270,150,96,4,'#9fd0ff');x.restore();rr(320,400,170,20,2,'#3b2a20');rr(30,360,220,130,26,'#3c5a50');rr(20,300,60,190,24,'#345046');el(130,280,34,40,S);x.fillStyle=H;x.beginPath();x.ellipse(126,268,38,34,0,Math.PI*.8,Math.PI*2);x.fill();rr(85,315,95,110,34,'#b9b2a0');ln([[150,420],[240,420],[250,505]],34,'#3a3f55')});
 // 6 alguém sozinho com celular
 cell(6,()=>{man(290,508,1.14,'#5a5f8a','#1f2430',{a1:[[-34,-250],[-58,-205],[-22,-222]],long:1});x.save();x.shadowColor='#fff';x.shadowBlur=40;rr(258,236,18,30,3,'#eef6ff');x.restore()});
 // 7 violão
 cell(7,()=>{rr(150,400,200,30,8,'#5d3a22');rr(165,430,16,82,2,'#3d2615');rr(320,430,16,82,2,'#3d2615');ln([[230,390],[330,395],[336,500]],36,'#2b3a5a');rr(180,240,100,165,36,'#c4622d');el(228,205,34,40,S);x.fillStyle=H;x.beginPath();x.ellipse(228,192,37,34,0,Math.PI,0);x.fill();el(262,350,56,46,'#d79a4a',-.4);el(262,350,16,16,'#3a2010');ln([[290,335],[420,262]],14,'#5a3218');ln([[200,275],[185,335],[250,352]],22,'#c4622d');ln([[268,275],[330,320],[372,290]],22,'#c4622d')});
 const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t}
export default async E=>{night();const s=new T.Scene(),st=street();st.lightsOn();st.position.set(0,0,0);s.add(st,skyDome());st.walk(0);G.uCloud.value=.6;
 const WZ=-4.2,P=pano(E,s,V(.3,12,-1),V(.3,0,.4),100);
 const W=80,H=142,g=new T.PlaneGeometry(W,H);g.translate(0,H/2+2.2,WZ);const dp={value:V(0,0,0)},pr={value:0};
 const wall=new T.Mesh(g,mat(`out vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`in vec3 w;uniform sampler2D uA,uP;uniform vec3 uD;uniform float uTr;
 const vec2 CS=vec2(3.4,3.3);
 vec4 beads(vec2 p,float k){vec2 g=p*k;vec2 i=floor(g),f=fract(g);vec2 c=.25+.5*h22(i);float r=.05+.20*pow(h2(i+5.),2.5);vec2 d=(f-c)*vec2(1.,.85);float l=length(d);float m=smoothstep(r,r*.8,l);return vec4(d/r*m,m,l/r);}
 vec3 trails(vec2 p){vec2 r=vec2(0);float m=0.;for(int k=0;k<2;k++){vec2 g=vec2(p.x*(3.3+float(k)*1.9),p.y*.45);float id=floor(g.x);float y=g.y+uTime*(.18+.35*h1(id+float(k)*31.))+h1(id*3.1)*9.;float j=floor(y),fy=fract(y);float hx=h2(vec2(id,j));if(hx<.45)continue;float cx=.5+.22*sin(p.y*2.4+hx*20.)+.1*sin(p.y*6.+hx*9.);float dx=fract(g.x)-cx;float hd=length(vec2(dx*1.,(fy-.12)*6.5));float a=smoothstep(.13,.10,hd);float tr=smoothstep(.055*(1.-fy)+.012,.0,abs(dx))*step(.12,fy)*smoothstep(.95,.3,fy);r+=vec2(dx,(fy-.12)*3.)*a*7.+vec2(dx,0.)*tr*9.;m=max(m,max(a,tr*.55));}return vec3(r,m);}
 vec3 room(vec3 q,vec3 rd){vec2 g=vec2(q.x+100.*CS.x,q.y)/CS;vec2 id=floor(g),f=fract(g);float R=h2(id+3.),R2=h2(id*1.7+9.);vec3 l=vec3(f*CS,0.);rd.z=min(rd.z,-.02);
  float D=4.6;float tx=((rd.x>0.?CS.x:0.)-l.x)/(abs(rd.x)<1e-4?1e-4:rd.x),ty=((rd.y>0.?CS.y:0.)-l.y)/(abs(rd.y)<1e-4?1e-4:rd.y),tz=D/-rd.z;float t=min(tx,min(ty,tz));vec3 h=l+rd*t;
  vec3 pal=R<.18?vec3(.62,.40,.22):R<.34?vec3(.16,.42,.42):R<.5?vec3(.60,.22,.16):R<.66?vec3(.62,.56,.42):R<.82?vec3(.24,.40,.26):vec3(.38,.28,.46);
  float on=step(.17,R2);vec3 lc=R2<.72?vec3(1.,.66,.36):(R2<.88?vec3(1.,.88,.72):vec3(.35,.62,1.)*.7);vec3 lamp=vec3(CS.x*(.3+.4*R),CS.y-.55,-2.);
  vec3 a=pal;if(t==ty)a=rd.y>0.?vec3(.6,.56,.5):mix(vec3(.36,.2,.11),vec3(.28,.15,.08),step(.5,fract(h.x*2.5)))*(.8+.3*n2(h.xz*vec2(2.,14.)));
  if(t==tz){vec2 b=h.xy;vec2 c=vec2(.9+1.5*R2,1.9);vec2 e=abs(b-c);if(max(e.x-.35,e.y-.26)<0.)a=mix(vec3(.85,.8,.7),mix(vec3(.9,.45,.2),vec3(.1,.3,.45),step(.0,b.y-c.y+.1*sin(b.x*9.))),step(max(e.x-.29,e.y-.20),0.));if(b.y<.12)a=vec3(.7,.66,.6);
   if(R>.4){vec2 s=b-vec2(CS.x*(R>.7?.8:.2),0.);if(abs(s.x)<.42&&b.y<2.1){a=vec3(.30,.18,.10);float sh=fract(b.y/.42);if(abs(s.x)<.38&&sh>.12)a=mix(vec3(.05),mix(vec3(.7,.2,.15),vec3(.2,.4,.6),h2(vec2(floor(s.x*18.),floor(b.y/.42)))),step(sh,.55+.3*h1(floor(s.x*18.)+R*9.)));}}}
  float dl=length(h-lamp);vec3 c=a*lc*(1.9/(1.+dl*dl*.55)+.10)*on+a*vec3(.02,.03,.055);
  // abajur
  {float tl=(-2.+0.)/rd.z;vec3 q2=l+rd*tl;if(tl<t){float e=length((q2.xy-lamp.xy)*vec2(1.,1.5));c=mix(c,lc*5.5,on*smoothstep(.24,.21,e));c+=lc*on*.35*exp(-e*3.);if(abs(q2.x-lamp.x)<.012&&q2.y>lamp.y)c*=.2;}}
  // gente
  {float k=floor(fract(R*37.7)*8.);float zz=k==2.||k==3.?.35:1.5;float tp=zz/-rd.z;vec3 q2=l+rd*tp;vec2 pu=(q2.xy-vec2(CS.x*.5-1.12+(R2-.5)*.5,k==2.?-.25:.02))/vec2(2.24);pu.x+=.008*sin(uTime*2.+R*30.)*pu.y;if(k==0.)pu.x+=.02*sin(uTime*3.)*pu.y;if(tp<t&&q2.x>0.&&q2.x<CS.x&&q2.y>0.&&pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.&&fract(R2*13.)>.14){vec4 s=textureLod(uA,vec2((mod(k,4.)+clamp(pu.x,.004,.996))/4.,1.-(floor(k/4.)+1.-clamp(pu.y,.004,.996))/2.),0.);float dd=length(vec3(q2.xy,-zz)-lamp);float em=smoothstep(.6,1.,min(s.r,min(s.g,s.b)))*1.2;c=mix(c,s.rgb*(lc*(1.6/(1.+dd*dd*.5)+.14)*on+vec3(.02,.03,.05)+em*vec3(.7,.9,1.)),s.a);}}
  // cortina
  float cu=.18+.55*fract(R*5.3);vec2 bx=f*CS;float side=min(bx.x,CS.x-bx.x);if(side<cu){float fo=.55+.45*sin(bx.x*34.);vec3 cc=mix(vec3(.75,.62,.45),vec3(.5,.16,.14),step(.5,fract(R*9.)));c=mix(c,cc*fo*lc*(.42*on+.02),.86);}
  return c;}
 void main(){clipIt(w);vec2 p=w.xy;vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float lod=exp(-d*.10);
  vec4 b=beads(p,5.)*lod;vec4 b2=beads(p+3.3,12.)*lod;vec3 tr=trails(p)*lod;vec2 off=b.xy*b.z+b2.xy*b2.z*.8+tr.xy;float wet=clamp(b.z+b2.z*.8+tr.z,0.,1.);
  // a gota protagonista + rastro
  vec2 e=p-uD.xy;float hd=0.;vec2 hn=vec2(0);{vec2 q=e*vec2(1.,e.y>0.?.62:1.);float r=.135;float l=length(q)/r;hd=smoothstep(1.,.94,l);hn=q/r;float wx=.028*sin(p.y*3.1)+.012*sin(p.y*8.);float cx=uD.x+wx-(.028*sin(uD.y*3.1)+.012*sin(uD.y*8.));float dx=p.x-cx;float tw=.050*exp(-max(e.y,0.)*.35);float t=smoothstep(tw,tw*.7,abs(dx))*step(.05,e.y)*smoothstep(5.,.5,e.y);off=mix(off,vec2(dx/tw*.7,0.),t);wet=mix(wet,.8,t);}
  vec3 q3=w;vec3 rd=v;rd.xy-=off*.55;q3.xy-=off*.10;if(hd>.5){float z=1.-dot(hn,hn)*.0;rd.xy=v.xy-hn*1.25;q3.xy-=hn*.42;}
  rd=normalize(rd);vec2 f=fract(vec2(p.x+100.*CS.x,p.y)/CS)*CS;vec2 m=min(f,CS-f);float fr=1.-smoothstep(.085,.10,min(m.x,m.y-.10));vec3 c;
  vec2 fq=fract(vec2(q3.x+100.*CS.x,q3.y)/CS)*CS;vec2 mq=min(fq,CS-fq);float frq=1.-smoothstep(.085,.10,min(mq.x,mq.y-.10));
  vec3 fa=vec3(.075,.08,.09)*(.7+.5*n2(p*vec2(3.,60.)));vec3 n=vec3(0,0,1);vec3 fc=fa*(uAmb*2.+lights(w,n)*.8)+vec3(.010,.012,.018);
  c=mix(room(q3,rd),fc,frq);
  vec3 N=normalize(vec3(off*.8+(hd>.5?hn*1.0:vec2(0)),1.));vec3 r=reflect(v,N);float fre=.035+.6*pow(1.-max(dot(-v,N),0.),4.);vec3 re=sky0(normalize(vec3(r.x,abs(r.y)+.05,r.z)))*1.3+vec3(1.,.5,.2)*.10*smoothstep(.2,-.7,r.y);if(fr<.5||wet>.3)c=c*(1.-fre)+re*fre;c*=1.-.25*wet*(1.-lod*0.);
  c+=vec3(.9,.95,1.1)*wet*.55*smoothstep(.80,.97,dot(N,normalize(vec3(-.45,.75,.62))));
  if(hd>.0){float l=length(hn);c*=mix(1.,mix(1.35,.22,smoothstep(.62,1.,l)),hd);vec2 k=hn-vec2(-.36,.46);c+=hd*vec3(1.3,1.35,1.5)*smoothstep(.17,.08,length(k*vec2(1.,1.5)));c+=hd*vec3(.35,.4,.5)*smoothstep(.5,.0,abs(length(hn-vec2(0.,.08))-.80)*8.)*smoothstep(.1,-.8,hn.y);}
  o_=vec4(fogIt(c,w),1);}`,{uA:{value:atlas()},uP:{value:P},uD:dp,uTr:pr}));s.add(wall);
 const r=rain(1300,V(12,12,12),.5,.0035,.3);s.add(r);
 const ST=[[0,3,31],[.95,1,30],[1.75,-1,29],[2.55,-3,27],[3.3,-2,26],[4.05,0,25],[4.75,2,24],[5.35,3,23]];const at=t=>{let i=0;while(i<ST.length-1&&t>=ST[i+1][0])i++;const a=ST[Math.max(0,i-1)],b=ST[i],u=i?io((t-b[0])/.42):1;return[i,lerp(a[1],b[1],u),lerp(a[2],b[2],u),t-b[0]]};
 return{n:5,dur:5.8,scene:s,sub:7,post:t=>({ex:1.45,bl:.17,sh:.5,vg:.85,gli:.6*Math.max(0,1-t*8)}),
 update(t){G.uTime.value=t+12;r.material.uniforms.uRT.value=t;st.walk(t);st.bajaj.position.set(-9,0,-4.6);const[i,x,y]=at(t);dp.value.set(-900,5000,0);const X=(x+.5)*3.4,Y=(y+.5)*3.3;return{p:V(X+2.6-.5*t,Y+1.7,WZ+6.6-.25*t),t:V(X-.2,Y-.45,WZ-1.4),fov:58,roll:.03*Math.sin(t*1.3),near:.05}},
 draw(c,t){const[i,x,y,u]=at(t);if(u<.3)return;const q=ST[i],A=proj(E,V(q[1]*3.4+.12,(q[2]+1)*3.3-.12,WZ)),B=proj(E,V((q[1]+1)*3.4-.12,q[2]*3.3+.2,WZ)),C=proj(E,V(q[1]*3.4+.12,q[2]*3.3+.2,WZ)),D=proj(E,V((q[1]+1)*3.4-.12,(q[2]+1)*3.3-.12,WZ));const x0=Math.min(A[0],C[0]),y0=Math.min(A[1],D[1]),x1=Math.max(B[0],D[0]),y1=Math.max(B[1],C[1]);const k=1-ss(.3,.42,u);brk(c,x0-30*k,y0-30*k,x1-x0+60*k,y1-y0+60*k,u<.56?ACC:'#fff',q[2]+'º andar',u<.56?'lendo':'não é',1)},
 hud:t=>({nome:'EDIFÍCIO THAMRIN',sub:'varredura por andar',num:Math.floor(lerp(0,3312,t/5.6)).toLocaleString('pt-BR'),dir:'janelas verificadas',st:2})}}
