"""Gera a narração em português (Kokoro, voz sintética aberta) a partir de roteiro.json -> saida/voz.wav
Na 1ª vez baixa o modelo (~350 MB) do GitHub do projeto sherpa-onnx. Vozes: 42 feminina, 43 e 44 masculinas.
Para usar a sua própria voz: grave saida/voz.wav e pule este passo."""
import json,os,sys,tarfile,urllib.request,subprocess,numpy as np,onnxruntime as ort,soundfile as sf,espeakng_loader as el
from phonemizer.backend.espeak.wrapper import EspeakWrapper as W
W.set_library(el.get_library_path());W.set_data_path(el.get_data_path())
from phonemizer import phonemize
os.chdir(os.path.dirname(os.path.abspath(__file__)));VOZ=int(sys.argv[1]) if len(sys.argv)>1 else 42
M=os.environ.get('KOKORO_DIR','modelo/kokoro-multi-lang-v1_0')
if not os.path.exists(M+'/model.onnx'):
  os.makedirs('modelo',exist_ok=True);z='modelo/k.tar.bz2';print('baixando o modelo de voz...');urllib.request.urlretrieve('https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2',z);tarfile.open(z).extractall('modelo',filter='data');os.remove(z)
tok={}
for l in open(M+'/tokens.txt',encoding='utf8'):x,y=l.rstrip('\n').rsplit(' ',1);tok[x or ' ']=int(y)
V=np.fromfile(M+'/voices.bin','<f4').reshape(-1,510,1,256);S=ort.InferenceSession(M+'/model.onnx')
R=json.load(open('roteiro.json',encoding='utf8'))
def dur(n):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'saida/c{n}.mp4']))
ini={};t=0
for n in R['cenas']:ini[n]=t;t+=dur(n)
out=np.zeros(int(t*24000)+1)
for f in R['falas']:
  if not f.get('voz'):continue
  p=phonemize(f['voz'],language='pt-br',backend='espeak',preserve_punctuation=True,with_stress=True,strip=True);ids=[tok[c] for c in p if c in tok]
  a=S.run(None,{S.get_inputs()[0].name:np.array([[0]+ids+[0]],np.int64),'style':V[VOZ][len(ids)].astype(np.float32),'speed':np.array([.95],np.float32)})[0].ravel()
  i=int((ini[f['cena']]+f['de'])*24000);a=a[:len(out)-i];out[i:i+len(a)]+=a;fim=f['de']+len(a)/24000
  print(f"cena {f['cena']}: {f['de']:.1f}s a {fim:.1f}s  {f['voz']}"+('   <- mais longa que a legenda' if fim>f['ate']+.4 else ''))
sf.write('saida/voz.wav',out/max(.01,np.abs(out).max())*.85,24000)
