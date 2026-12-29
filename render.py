"""python render.py                 -> renderiza todas as cenas do roteiro em saida/
python render.py --cena 2           -> só a cena 2
python render.py --previa 1:0.5,3.2 -> fotos da cena 1 nos segundos 0.5 e 3.2 (rápido; olhe ANTES de renderizar)
opções: --w 1280 (resolução do 3D; a saída é sempre 1920x1080)  --sub N (amostras por quadro)  --gpu (usa a placa de vídeo)"""
import argparse,base64,functools,http.server,json,os,subprocess,sys,threading,time
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.abspath(__file__)))
a=argparse.ArgumentParser();a.add_argument('--cena');a.add_argument('--previa');a.add_argument('--w',default='1280');a.add_argument('--sub',default='');a.add_argument('--gpu',action='store_true');a=a.parse_args()
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*x):pass
H.extensions_map={**H.extensions_map,'.js':'text/javascript'}
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
os.makedirs('saida',exist_ok=True)
R=json.load(open('roteiro.json',encoding='utf8'));cenas=[a.cena] if a.cena else [str(c) for c in R['cenas']]
if a.previa:n,ts=a.previa.split(':');cenas=[n];ts=[float(x) for x in ts.split(',')]
flags=['--ignore-gpu-blocklist']+([] if a.gpu else ['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
with sync_playwright() as p:
  for n in cenas:
    b=p.chromium.launch(args=flags);g=b.new_page();err=[]
    g.on('console',lambda m:err.append(m.text[:1500]) if m.type=='error' else None);g.on('pageerror',lambda e:err.append(str(e)[:800]))
    g.goto(f'http://127.0.0.1:{srv.server_port}/filme.html?s={n}&w={a.w}&ow=1920&sub={a.sub}')
    try:g.wait_for_function('window.ready',timeout=180000)
    except Exception:sys.exit('A cena '+n+' não abriu:\n'+'\n'.join(err[:5]))
    if a.previa:
      for t in ts:
        f=f'saida/previa_c{n}_{t}.jpg';open(f,'wb').write(base64.b64decode(g.evaluate(f'shot({int(t*30)})')));print(f)
    else:
      N=round(g.evaluate('dur')*30);t0=time.time();tmp=f'saida/tmp_{n}.mp4'
      f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','15360',tmp],stdin=subprocess.PIPE)
      for i in range(N):
        f.stdin.write(base64.b64decode(g.evaluate(f'shot({i})')))
        if i==20 or i%60==59:print(f'cena {n}: {i+1}/{N}, faltam ~{(time.time()-t0)/(i+1)*(N-i-1)/60:.1f} min',flush=True)
      f.stdin.close()
      if f.wait():sys.exit('ffmpeg falhou')
      os.replace(tmp,f'saida/c{n}.mp4')
    if err:print('\n'.join(err[:3]))
    b.close()
