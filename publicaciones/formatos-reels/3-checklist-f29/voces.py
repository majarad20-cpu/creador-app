import asyncio, json, edge_tts, os, subprocess
L=[
 ('g','¿Vas a enviar tu efe veintinueve? Revisa estas cinco cosas antes de apretar enviar.'),
 ('i1','Uno. Compara la propuesta del ese i i con tu registro de compras y ventas. Cada compra debe estar bien clasificada: del giro, activo fijo o no deducible.'),
 ('i2','Dos. Si el mes pasado te quedó remanente de crédito fiscal, súmalo reajustado en u te eme. Va en el código quinientos cuatro.'),
 ('i3','Tres. Si vendes con boleta y con máquina de tarjetas, revisa que la misma venta no quede contada dos veces.'),
 ('i4','Cuatro. Revisa la tasa de tu pe pe eme. En el régimen Pro Pyme General está rebajada a la mitad hasta diciembre de dos mil veintisiete.'),
 ('i5','Cinco. Aunque no hayas vendido nada, igual debes declarar. Es la declaración sin movimiento.'),
 ('f','Cinco de cinco. Ahora sí, envíalo tranquilo.'),
]
async def main():
  out={}
  for k,t in L:
    c=edge_tts.Communicate(t,'es-CL-LorenzoNeural',rate='+6%',proxy=os.environ['HTTPS_PROXY'],boundary='WordBoundary')
    words=[];f=open(f'voces/{k}.mp3','wb')
    async for ch in c.stream():
      if ch['type']=='audio': f.write(ch['data'])
      elif ch['type']=='WordBoundary': words.append([ch['text'],ch['offset']/1e7,ch['duration']/1e7])
    f.close()
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'voces/{k}.mp3']))
    out[k]={'t':t,'words':words,'dur':d}
  json.dump(out,open('voces/palabras.json','w'),ensure_ascii=False)
  open('data.js','w').write('const P='+json.dumps(out,ensure_ascii=False)+';')
  for k,v in out.items(): print(k,round(v['dur'],2),len(v['words']),' | '.join(f'{i}:{w[0]}' for i,w in enumerate(v['words'])))
asyncio.run(main())
