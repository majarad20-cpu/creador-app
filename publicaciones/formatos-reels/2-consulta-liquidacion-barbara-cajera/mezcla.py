import json,subprocess
d='video-liq3/'; tl=json.load(open('voces/timeline.json'))
TC,TOT,st=tl['TC'],tl['TOTAL'],tl['starts']
ev=[('video-liq3/a/golpe.wav',0.05,1.0)]
ev+=[('voces/'+k+'.mp3',t,1.0) for k,t in tl['timeline']]
ev+=[('video-liq3/a/pop.wav',t,0.35) for t in st[1:]]
ev+=[('video-liq3/a/swoosh.wav',st[0],0.4),('video-liq3/a/exito.wav',st[10]+0.25,0.5),('video-liq3/a/whoosh.wav',TC,0.45),('video-liq3/a/clic.wav',TC+1.12,0.8),('video-liq3/a/brillo.wav',TC+1.22,0.6)]
args=['ffmpeg','-y','-v','error','-i',d+'mudo.mp4','-stream_loop','-1','-i','video-liq3/a/suave.mp3']
for f,_,_ in ev: args+=['-i',f]
fc=[f'[1:a]atrim=0:{TOT},volume=0.13,afade=t=in:st=0:d=1,afade=t=out:st={TOT-2.5}:d=2.5[m]']; labs=['[m]']
for i,(f,t,v) in enumerate(ev):
    ms=int(t*1000); fc.append(f'[{i+2}:a]aresample=44100,volume={v},adelay={ms}|{ms}[s{i}]'); labs.append(f'[s{i}]')
fc.append(''.join(labs)+f'amix=inputs={len(labs)}:normalize=0,alimiter=limit=0.95,atrim=0:{TOT}[a]')
args+=['-filter_complex',';'.join(fc),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',d+'me-estan-descontando-de-mas-cajera-voz.mp4']
subprocess.run(args,check=True); print('ok')
