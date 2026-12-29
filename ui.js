import {cl,ss,lerp} from './lib.js';const ACC='#c6ff3d';
export const PROMPT='Crie Jacarta à noite, em 3D, com three.js. Câmera de drone. Trânsito nas avenidas. Milhares de prédios com luzes acesas.';
export const CODE=`export function city(opt = {}) {
  const g = new THREE.Group(), R = rng(11)
  // bairros: cada um com seu ângulo
  for (let i = 0; i < 34; i++)
    D.push([x0 + R()*size, z0 + R()*size])
  // perto da avenida nascem as torres
  const dt = distancia(x, z, THAMRIN)
  const core = Math.exp(-dt / 230)
  if (R() < core * .5) {
    const h = 45 + Math.pow(R(), 1.7) * 220
    predios.push([x, z, ang, w, h, d])
  }
  // rio Ciliwung, parque e Monas
  linha(RIO, 46, AGUA)
  g.add(monas(), arvores(5200))
  // 5.200 carros seguindo as ruas
  carros.forEach(c => c.anda(t * 22))
  // janelas acesas no shader
  float on = step(1. - lit, hash(id));
  em = cor * on * brilho * noite;
  return g
}
render({ fps: 30, saida: 'cidade.mp4' })`.split('\n');
export function wrap(c,tx,w){const o=[];let l='';for(const p of tx.split(' ')){if(c.measureText(l+p).width>w){o.push(l);l=''}l+=p+' '}o.push(l);return o}
// painel lateral; W,H em px do canvas; n = letras digitadas; cl_ = linhas de código; cmds = comandos de direção
export function panel(c,W,H,n,ln,cmds,t){const k=H/1080;c.save();c.scale(k,k);const w=640,x=60,y=170,h=680;c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;c.fillStyle='rgba(8,13,16,.88)';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1.5;c.stroke();c.save();c.clip();
 c.textAlign='left';c.font='500 20px JM';c.fillStyle='rgba(255,255,255,.55)';c.fillText('você',x+30,y+46);c.font='500 28px SG';c.fillStyle='#fff';const L=wrap(c,PROMPT,w-70);let r=n,yy=y+88;for(const l of L){if(r<=0)break;const s=l.slice(0,r);c.fillText(s,x+30,yy);if(r<l.length||l==L[L.length-1]&&!ln){if(Math.floor(t*2.4)%2==0||r<l.length)c.fillRect(x+34+c.measureText(s).width,yy-22,13,27)}r-=l.length;yy+=37}
 if(ln>0){const y1=y+88+37*L.length+8;c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+30,y1,w-60,1.5);c.font='500 20px JM';c.fillStyle=ACC;c.fillText('Claude',x+30,y1+40);c.save();c.beginPath();c.rect(x,y1+54,w,(cmds.length?170:h-(y1-y)-66));c.clip();const vis=cmds.length?6:Math.floor((h-(y1-y)-70)/27);const st=Math.max(0,ln-vis);c.font='500 19px JM';const a=Math.floor(st);for(let i=a;i<Math.min(CODE.length,Math.ceil(ln));i++){const f=i<Math.floor(ln)?1:ln%1;const tx=CODE[i].slice(0,Math.ceil(CODE[i].length*f));c.fillStyle=/^\s*\/\//.test(tx)?'rgba(255,255,255,.45)':/float|em =/.test(tx)?'#ffc27a':'#bfeee2';c.fillText(tx,x+30,y1+82+(i-st)*27)}c.restore();
  let yc=y1+260;for(const[s,a0]of cmds){const m=s.slice(0,Math.floor((t-a0)*26));if(t<a0)continue;c.fillStyle='rgba(198,255,61,.13)';c.beginPath();c.roundRect(x+30,yc-34,w-60,52,12);c.fill();c.fillStyle='#fff';c.font='500 26px SG';c.fillText('› '+m,x+48,yc);yc+=64}}
 c.restore();c.restore()}
export function ui(c,W,H,img,t){const r=Math.max(W/img.width,H/img.height);c.drawImage(img,(W-img.width*r)/2,(H-img.height*r)/2,img.width*r,img.height*r);panel(c,W,H,999,CODE.length,[],t)}
