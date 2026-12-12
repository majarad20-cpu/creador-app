import asyncio, json, edge_tts, os
L=[
 ('b1','B','Profe, no entiendo nada del efe veintinueve. ¿Qué es esto?'),
 ('j1','J','Tranquila, Bárbara. Es tu declaración mensual de impuestos. Partamos por el IVA.'),
 ('j2','J','Vendiste un millón neto. El diecinueve por ciento es tu débito fiscal: ciento noventa mil.'),
 ('j3','J','Compraste seiscientos mil neto. Su diecinueve por ciento es tu crédito fiscal: ciento catorce mil.'),
 ('j4','J','Débito menos crédito: setenta y seis mil pesos. Ese es tu IVA a pagar.'),
 ('b2','B','¡Ah! El IVA que cobré, menos el que pagué.'),
 ('j5','J','Exacto. Y si facturas electrónico y declaras por internet, tienes hasta el día veinte del mes siguiente.'),
]
V={'B':'es-CL-CatalinaNeural','J':'es-CL-LorenzoNeural'}
async def main():
  out={}
  for k,w,t in L:
    c=edge_tts.Communicate(t,V[w],rate='+4%',proxy=os.environ['HTTPS_PROXY'],boundary='WordBoundary')
    words=[];f=open(f'voces/{k}.mp3','wb')
    async for ch in c.stream():
      if ch['type']=='audio': f.write(ch['data'])
      elif ch['type']=='WordBoundary': words.append([ch['text'],ch['offset']/1e7,ch['duration']/1e7])
    f.close(); out[k]={'w':w,'t':t,'words':words}
  json.dump(out,open('voces/palabras.json','w'),ensure_ascii=False,indent=0)
asyncio.run(main())
