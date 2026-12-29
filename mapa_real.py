"""python mapa_real.py NOME LAT LON  -> cria cidades/NOME.js com avenidas, rio e parque REAIS do OpenStreetMap.
Use o ponto central como LAT LON (ex.: Av. Paulista: -23.5614 -46.6559). Precisa de internet.
Obrigatório: escreva "Dados de mapa © colaboradores do OpenStreetMap" no vídeo ou na legenda do post."""
import json,math,re,sys,os,urllib.parse,urllib.request
def simplifica(p,e):
  if len(p)<3:return p
  (x0,y0),(x1,y1)=p[0],p[-1];L=math.hypot(x1-x0,y1-y0) or 1e-9;d=[abs((x1-x0)*(y0-y)-(x0-x)*(y1-y0))/L if L>1e-6 else math.hypot(x-x0,y-y0) for x,y in p];i=max(range(len(p)),key=lambda k:d[k])
  return simplifica(p[:i+1],e)[:-1]+simplifica(p[i:],e) if d[i]>e else [p[0],p[-1]]
def comp(p):return sum(math.dist(a,b) for a,b in zip(p,p[1:]))
def emenda(ls):
  ls=[list(l) for l in ls];ok=True
  while ok:
    ok=False
    for i in range(len(ls)):
      for j in range(len(ls)):
        if i!=j and math.dist(ls[i][-1],ls[j][0])<30:ls[i]+=ls[j][1:];del ls[j];ok=True;break
      if ok:break
  return ls
def converte(dados,lat,lon,nome):
  mx=111320*math.cos(math.radians(lat));xy=lambda g:[[round((q['lon']-lon)*mx),round(-(q['lat']-lat)*110574)] for q in g];vias={};rios=[];pq=None
  for e in dados['elements']:
    if 'geometry' not in e:continue
    g=xy(e['geometry']);t=e.get('tags',{})
    if 'highway' in t:vias.setdefault((t.get('name') or t.get('ref') or '?',t['highway']),[]).append(g)
    elif t.get('waterway')=='river':rios.append(g)
    elif t.get('leisure')=='park':
      xs,zs=[q[0] for q in g],[q[1] for q in g];r=dict(x=min(xs),z=min(zs),w=max(xs)-min(xs),d=max(zs)-min(zs))
      if r['w']>200 and r['d']>200 and max(r['w'],r['d'])<1800 and (not pq or r['w']*r['d']>pq['w']*pq['d']):pq=r
  A=[]
  for (n,k),ls in vias.items():
    for l in emenda(ls):
      if comp(l)>1200:A.append((n,k,simplifica(l,18)))
  if not A:sys.exit('Nenhuma avenida longa encontrada nesse ponto; confira LAT e LON.')
  perto=lambda p:min(math.hypot(*q) for q in p)
  A.sort(key=lambda q:-(comp(q[2])/(300+perto(q[2]))));A=A[:22];c=A[0][2];rot=min(c,key=lambda q:math.hypot(*q))
  W={'motorway':46,'trunk':42,'primary':36,'secondary':28};rio=max(map(lambda l:simplifica(l,25),emenda(rios)),key=comp,default=None)
  js=lambda o:json.dumps(o,separators=(',',':'))
  return f"""// {nome}: gerado por mapa_real.py. Dados de mapa © colaboradores do OpenStreetMap (ODbL). Prédios são procedurais.
import {{T}} from '../motor/lib.js';
const avenidas=[
"""+''.join(f" {{w:{W.get(k,28)},c:{1.4 if i==0 else 1 if i<6 else .8},p:{js(p)}}}, // {re.sub(r'[^\w .-]','',n)}\n" for i,(n,k,p) in enumerate(A))+f"""];
export default {{nome:{json.dumps(nome.upper(),ensure_ascii=False)},centro:[0,0],avenidas,
 {'rio:'+js(rio)+',' if rio else ''}{'parque:'+js(pq)+',' if pq else ''}rotatoria:{js(rot)},
 torres:[{{eixo:avenidas[0].p,raio:240,forca:1,quando:(x,z)=>Math.exp(-(x*x+z*z)/5e6)}},{{x:0,z:0,raio:700,forca:.35}}],
 marco:()=>new T.Group()}};
"""
if __name__=='__main__':
  if len(sys.argv)<4:sys.exit(__doc__)
  nome,lat,lon=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]);d=.036;dl=d/math.cos(math.radians(lat));bb=f'{lat-d},{lon-dl},{lat+d},{lon+dl}'
  q=f'[out:json][timeout:90];(way["highway"~"^(motorway|trunk|primary|secondary)$"]({bb});way["waterway"="river"]({bb});way["leisure"="park"]({bb}););out geom;'
  r=urllib.request.Request('https://overpass-api.de/api/interpreter',data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'filme-3d-em-codigo/1.0'})
  arq=re.sub(r'\W+','_',nome.lower());os.chdir(os.path.dirname(os.path.abspath(__file__)));open(f'cidades/{arq}.js','w',encoding='utf8').write(converte(json.load(urllib.request.urlopen(r,timeout=120)),lat,lon,nome));print(f'cidades/{arq}.js criado. Agora ponha "cidade": "{arq}" em roteiro.json')
