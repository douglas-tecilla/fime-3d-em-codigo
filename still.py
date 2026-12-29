# still.py scene f1,f2,.. [w] [sub] -> st/sN_f.jpg + contact sheet
from playwright.sync_api import sync_playwright as P
import http.server,threading,functools,sys,base64,subprocess
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start()
n=sys.argv[1];F=[float(x) for x in sys.argv[2].split(',')];w=sys.argv[3] if len(sys.argv)>3 else '960';sub=sys.argv[4] if len(sys.argv)>4 else '2'
with P() as p:
  b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();E=[]
  g.on('console',lambda m:E.append(m.text[:1500]) if m.type in('error','log') else 0);g.on('pageerror',lambda e:E.append(str(e)[:600]))
  g.goto(f'http://127.0.0.1:{s.server_port}/film.html?s={n}&w={w}&sub={sub}'+('&nohud=1' if len(sys.argv)>5 else ''))
  try:g.wait_for_function('window.ready',timeout=120000)
  except Exception as e:print('NOT READY');print('\n'.join(E[:4]));sys.exit(1)
  fs=[]
  for t in F:
    f=int(t*30);d=g.evaluate(f'shot({f})');q=f'st/s{n}_{f:04d}.jpg';open(q,'wb').write(base64.b64decode(d));fs.append(q);print(t,round(g.evaluate('ms')),'ms')
  print('\n'.join(E[:3]))
c=2 if len(fs)>1 else 1
a=['ffmpeg','-v','error','-y'];
for q in fs:a+=['-i',q]
r=-(-len(fs)//c);lay='|'.join(f"{'0' if i%c==0 else 'w0'}_{'+'.join(['h0']*(i//c)) or '0'}" for i in range(len(fs)))
if len(fs)>1:a+=['-filter_complex',f'xstack=inputs={len(fs)}:layout={lay}:fill=black']
subprocess.run(a+['-frames:v','1','-q:v','3',f'st/sheet{n}.jpg'])
