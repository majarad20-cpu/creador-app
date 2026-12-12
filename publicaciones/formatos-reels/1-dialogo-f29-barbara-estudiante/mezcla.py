import json,subprocess
P=json.load(open('voces/palabras.json'))
O=['b1','j1','j2','j3','j4','b2','j5'];G={'b1':.4,'j1':.4,'j2':.5,'j3':.5,'j4':.6,'b2':.4,'j5':.7}
D={k:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','voces/'+k+'.mp3'])) for k in O}
ST={};t=0.4
for k in O: ST[k]=t; t+=D[k]+G[k]
TC=t;TOT=TC+3.8
W=lambda k,i: ST[k]+P[k]['words'][i][1]
ev=[('a/golpe.wav',0.35,0.8)]+[('voces/'+k+'.mp3',ST[k],1.0) for k in O]
ev+=[('a/swoosh.wav',ST[k]-0.05,0.3) for k in O[1:]]
ev+=[('a/pop.wav',W('j2',12),0.5),('a/pop.wav',W('j3',12),0.5),('a/sello.wav',W('j4',3),0.6),('a/exito.wav',W('j4',3)+0.15,0.4),('a/pop.wav',W('j5',13),0.5)]
ev+=[('a/whoosh.wav',TC,0.45),('a/clic.wav',TC+1.12,0.8),('a/brillo.wav',TC+1.22,0.6)]
args=['ffmpeg','-y','-v','error','-i','mudo.mp4','-stream_loop','-1','-i','a/suave.mp3']
for f,_,_ in ev: args+=['-i',f]
fc=[f'[1:a]atrim=0:{TOT},volume=0.12,afade=t=in:st=0:d=1,afade=t=out:st={TOT-2.5}:d=2.5[m]'];labs=['[m]']
for i,(f,t,v) in enumerate(ev):
    ms=int(t*1000);fc.append(f'[{i+2}:a]aresample=44100,volume={v},adelay={ms}|{ms}[s{i}]');labs.append(f'[s{i}]')
fc.append(''.join(labs)+f'amix=inputs={len(labs)}:normalize=0,alimiter=limit=0.95,atrim=0:{TOT}[a]')
args+=['-filter_complex',';'.join(fc),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','muestra-f29-estudiante.mp4']
subprocess.run(args,check=True);print('ok',round(TOT,2))
