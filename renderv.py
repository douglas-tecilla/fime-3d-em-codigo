from playwright.sync_api import sync_playwright as P
import http.server,threading,sys,base64,subprocess,os,time
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start()
RES={'v3':1600,'v5':1600,'v8':1440,'v9':1440}
with P() as p:
  for n in sys.argv[1].split(','):
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page()
    g.goto(f'http://127.0.0.1:{s.server_port}/film.html?s={n}&w={RES.get(n,1280)}&ow=1920');g.wait_for_function('window.ready',timeout=180000)
    N=round(g.evaluate('dur')*30);t0=time.time();tmp=f'out/tmp_{n}.mp4'
    f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','15360',tmp],stdin=subprocess.PIPE)
    for i in range(int(sys.argv[2]) if len(sys.argv)>2 else 0,N):
      f.stdin.write(base64.b64decode(g.evaluate(f'shot({i})')))
      if i%30==0:print(n,i,N,round(time.time()-t0),flush=True)
    f.stdin.close()
    if f.wait()==0:os.replace(tmp,f'out/{n}'+('_b' if len(sys.argv)>2 else '')+'.mp4');print('DONE',n,round(time.time()-t0),flush=True)
    b.close()
