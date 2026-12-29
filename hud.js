import {cl,ss} from './motor/lib.js';
// Legendas: um trecho entre *asteriscos* sai na cor de destaque; | quebra a linha. Vêm de roteiro.json.
export function hud(c,W,H,sc,t,R){const A=R.cor||'#c6ff3d';c.save();c.scale(W/1920,W/1920);const h=sc.hud?sc.hud(t):null;
 if(h){c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=10;c.fillStyle='#fff';c.font='700 40px SG';c.fillText(h.nome||'',72,104);c.font='500 21px JM';c.fillStyle='rgba(255,255,255,.75)';c.fillText(h.sub||'',73,138);c.textAlign='right';c.fillText(h.dir||'',1848,138);c.fillStyle='#fff';c.font='500 34px JM';c.fillText(h.num||'',1848,104);c.textAlign='left'}
 if(sc.draw)sc.draw(c,t);
 for(const l of R.falas.filter(l=>l.cena==sc.n)){const a=l.de,b=l.ate;if(t<a-.05||t>b+.3)continue;c.globalAlpha=ss(a-.05,a+.12,t)*(1-ss(b,b+.3,t));c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=20;c.font='700 62px SG';const ls=l.legenda.split('|');ls.forEach((x_,i)=>{const p=x_.trim().split('*'),w=p.reduce((q,s)=>q+c.measureText(s).width,0);let x=960-w/2;const y=960-(ls.length-1-i)*74;p.forEach((s,j)=>{c.fillStyle=j%2?A:'#fff';c.fillText(s,x,y);c.fillText(s,x,y);x+=c.measureText(s).width})});c.globalAlpha=1}
 c.restore()}
