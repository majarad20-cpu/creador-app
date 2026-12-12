import json,subprocess
P=json.load(open('voces/palabras.json'))
O=['g','i1','i2','i3','i4','i5','f']
ST={};t=0.3
for k in O: ST[k]=t; t+=P[k]['dur']+(0.7 if k=='f' else 0.5)
TC=t;TOT=TC+3.8
END=lambda k: ST[k]+P[k]['dur']
W=lambda k,i: ST[k]+P[k]['words'][i][1]
ev=[('voces/'+k+'.mp3',ST[k],1.0) for k in O]
ev+=[('a/swoosh.wav',ST[k]-0.05,0.3) for k in O[1:]]
ev+=[('a/golpe.wav',W('g',6),0.6)]
ev+=[('a/exito.wav',END(k)-0.15,0.35) for k in O[1:6]]
ev+=[('a/pop.wav',W('i1',i)-0.1,0.4) for i in (22,24,27)]
ev+=[('a/pop.wav',W('i2',21),0.4),('a/pop.wav',W('i3',18),0.4),('a/pop.wav',W('i4',19),0.45),('a/sello.wav',W('i5',12),0.55),('a/brillo.wav',W('f',5),0.5)]
ev+=[('a/whoosh.wav',TC,0.45),('a/clic.wav',TC+1.12,0.8),('a/brillo.wav',TC+1.22,0.6)]
args=['ffmpeg','-y','-v','error','-i','mudo.mp4','-stream_loop','-1','-i','a/suave.mp3']
for f,_,_ in ev: args+=['-i',f]
fc=[f'[1:a]atrim=0:{TOT},volume=0.12,afade=t=in:st=0:d=1,afade=t=out:st={TOT-2.5}:d=2.5[m]'];labs=['[m]']
for i,(f,t,v) in enumerate(ev):
    ms=int(t*1000);fc.append(f'[{i+2}:a]aresample=44100,volume={v},adelay={ms}|{ms}[s{i}]');labs.append(f'[s{i}]')
fc.append(''.join(labs)+f'amix=inputs={len(labs)}:normalize=0,alimiter=limit=0.95,atrim=0:{TOT}[a]')
args+=['-filter_complex',';'.join(fc),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','prueba-checklist-f29.mp4']
subprocess.run(args,check=True);print('ok',round(TOT,2))
