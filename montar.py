"""python montar.py [musica.mp3]  -> junta as cenas + voz + música (opcional) em saida/filme.mp4"""
import json,os,subprocess,sys
mus=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else None
os.chdir(os.path.dirname(os.path.abspath(__file__)));R=json.load(open('roteiro.json',encoding='utf8'))
open('saida/lista.txt','w').write(''.join(f"file 'c{n}.mp4'\n" for n in R['cenas']))
c=['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','saida/lista.txt'];voz=os.path.exists('saida/voz.wav')
if voz:c+=['-i','saida/voz.wav']
if mus:c+=['-stream_loop','-1','-i',mus]
if voz and mus:c+=['-filter_complex','[1:a]asplit[v][k];[2:a]volume=.5[m];[m][k]sidechaincompress=threshold=.03:ratio=6:release=400[d];[v][d]amix=2:normalize=0,alimiter=limit=.9[a]','-map','0:v','-map','[a]']
elif voz or mus:c+=['-map','0:v','-map','1:a']
c+=['-c:v','copy']+(['-c:a','aac','-b:a','256k','-shortest'] if voz or mus else [])+['-movflags','+faststart','saida/filme.mp4']
subprocess.run(c,check=True);print('saida/filme.mp4')
