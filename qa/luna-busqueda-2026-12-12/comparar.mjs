import { readFileSync as read,writeFileSync as write,existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import {casos,filas,base,mods,turno,nota,hash,textos,antes,etiquetas,id} from './revision.mjs'
const file=n=>new URL(n,import.meta.url)
const lecturas=existsSync(file('control-max.ndjson'))?read(file('control-max.ndjson'),'utf8').trim().split('\n').filter(Boolean).map(l=>JSON.parse(l)):[]
const control=new Map(lecturas.map(r=>[id(r),r]))
const abc={C:'Completa',P:'Parcial',I:'Incorrecta'}
const resultados={},contar=a=>Object.fromEntries(['C','P','I'].map(k=>[k,a.filter(v=>v===k).length]))
const conjunto = m=>casos.map(c=>nota(c,turno(m,c)))
for (const m of mods){
 const arr=[...filas[m].values()]
 const turnos=arr.flatMap(r=>r.turnos)
 const conAPI=turnos.filter(t=>t.llamadas.length)
 const tiempos=conAPI.map(t=>t.ms).sort((a,b)=>a-b)
 const ps=p=>tiempos[Math.ceil(p*tiempos.length)-1]
 const calls=turnos.flatMap(t=>t.llamadas)
 const web=calls.flatMap(l=>l.web||[]).filter(w=>w.estado==='completed')
 assert.equal(arr.length,144)
 assert.equal(turnos.length,164)
 assert.ok(calls.every(l=>l.modelo==='gpt-6-luna'&&l.esfuerzo===(m==='max'?'max':'medium')&&l.http===200))
 assert.ok(web.every(w=>w.fuentes.every(s=>/(^|\.)(unizar|aragon)\.es$/.test(s))))
 if(m==='web')assert.ok(conAPI.every(t=>t.llamadas[0].web?.some(w=>w.tipo==='search'&&w.estado==='completed')))
 else assert.equal(web.length,0)
 for(const r of arr){
  const c=casos.find(c=>c.id===r.id)
  assert.deepEqual(r.turnos.map(t=>t.consulta),c.q)
  const t=r.turnos.at(-1)
  for(const a of [t,t.primera].filter(Boolean))assert.ok(abc[nota(c,a)],hash(c,a))
 }
 const fallos=arr.filter(r=>r.turnos.some(t=>t.fallo))
 const suavizados=arr.filter(r=>r.turnos.some(t=>t.llamadas.some(l=>l.error==='max_output_tokens'))).map(id).sort()
 const rep=casos.filter(c=>c.repeticiones.length===2)
 const cambian=rep.filter(c=>new Set([0,1,2].map(i=>{const t=turno(m,c,i);return JSON.stringify([t.respuesta,t.enlaces.map(l=>l.url)])})).size>1)
 const prim=c=>nota(c,turno(m,c).primera||turno(m,c))
 const efec=c=>nota(c,turno(m,c))
 const info={...contar(conjunto(m)),mediana:ps(.50),p95:ps(.95),previa:contar(casos.map(prim)),cambiosSegunda:casos.filter(c=>prim(c)!==efec(c)).map(c=>c.id+' '+prim(c)+'→'+efec(c)),nConAPI:conAPI.length,peticiones:calls.length,
   busquedas:web.length,conFuentes:web.filter(w=>w.n>0).length,repConCambios:cambian.map(c=>c.id+' '+[0,1,2].map(i=>nota(c,turno(m,c,i))).join('')),
   sinResolver:casos.filter(c=>efec(c)==='I').map(c=>c.id),respaldo:fallos.map(id),truncadas:suavizados,mas180:calls.filter(l=>l.tokens>180).length}
 resultados[m]=info
 console.log(m,info)
}
const sube=[],baja=[],igual=[],claves=['C','P','I']
for(const c of casos){
 const a=nota(c,turno('medio',c)),b=nota(c,turno('web',c))
 if(a===b)igual.push(c.id)
 else (claves.indexOf(b)<claves.indexOf(a)?sube:baja).push(c.id+' '+a+'→'+b)
}
console.log({sube,baja,igual:igual.length,fallanTres:casos.filter(c=>mods.every(m=>nota(c,turno(m,c))==='I')).map(c=>c.id)})
console.log('Controles',lecturas.map(r=>[id(r),nota(r,r.turnos.at(-1)),r.turnos.at(-1).ruta]))
if(process.argv.includes('--previo'))process.exit()
assert.deepEqual([...control.keys()].sort(),resultados.max.truncadas)
for(const r of lecturas){
 const c=casos.find(c=>c.id===r.id)
 assert.deepEqual(r.turnos.map(t=>t.consulta),c.q)
 assert.ok(abc[nota(c,r.turnos.at(-1))])
}
const casosCSV=[['ID','Tema','Conversación','Criterio original','Guía','Luna original','Sol 6.2 medium','Astra 6.3 low',...mods.map(m=>etiquetas[m]),'Efecto de la web','Fuentes devueltas por la búsqueda en el último turno','Dominios en el último turno','Control Max con 16.384 tokens']]
for(const m of mods)casosCSV[0].push(...['Resultado previo al contraste','Fichas iniciales','Fichas finales','Origen','Respuesta final','Evaluación','Tres pasadas','Duración final en ms'].map(v=>etiquetas[m]+' · '+v))
casosCSV[0].push('Fuentes de la rúbrica')
for(const c of casos){
 const a=nota(c,turno('medio',c)),b=nota(c,turno('web',c))
 const w=turno('web',c).llamadas.flatMap(l=>l.web||[]).filter(o=>o.estado==='completed')
 const test=control.get(c.id+'-0')?.turnos.at(-1)
 casosCSV.push([c.id,c.tema,c.q.join(' / '),c.criterio,...[c.g,c.calidad,nota(c,antes('sol',c)),nota(c,antes('astra',c)),...mods.map(m=>nota(c,turno(m,c)))].map(v=>abc[v]),
 a===b?'Igual':claves.indexOf(b)<claves.indexOf(a)?'Mejora':'Empeora',w.length?w.reduce((n,l)=>n+l.n,0):'Sin petición', [...new Set(w.flatMap(l=>l.fuentes))].join(' / '),test?abc[nota(c,test)]:'',
 ...mods.flatMap(m=>{const t=turno(m,c)
 return [abc[nota(c,t.primera||t)],t.llamadas[0]?.fichasDevueltas?.join(' + ')||'',t.seleccion?.fichas.join(' + ')||'',t.fallo||t.ruta,t.respuesta,textos.get(hash(c,t)),c.repeticiones.length?[0,1,2].map(i=>abc[nota(c,turno(m,c,i))]).join(' / '):'',t.ms]}),
 c.refs.map(k=>base.fuentes[k].url||base.fuentes[k].nombre).join(' | ')])
}
const col=v=>'"'+String(v).replace(/^\s*[=+\-@]/,s=>"'"+s).replace(/"/g,'""').replace(/\r?\n/g,' ')+'"'
write(file('resultados.csv'),'\uFEFF'+casosCSV.map(row=>row.map(col).join(';')).join('\r\n')+'\r\n')
write(file('metricas.json'),JSON.stringify({resultados,efectoWeb:{sube,baja,igual:igual.length},control:lecturas.map(r=>({id:id(r),original:nota(r,turno('max',r,r.rep)),nuevo:nota(r,r.turnos.at(-1))}))},null,2)+'\n')
const inter=casos.filter(c=>mods.every(m=>turno(m,c).ruta==='modelo')&&['sol','astra'].every(m=>antes(m,c).ruta==='modelo')&&c.web.at(-1).origen==='luna')
const controlado=casos.map(c=>nota(c,control.get(c.id+'-0')?.turnos.at(-1)??turno('max',c)))
const fmt=(n,d=1)=>n.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d})
const ci=m=>inter.filter(c=>nota(c,turno(m,c))==='C').length
const modFila=m=>{
 const v=resultados[m]
 return '| '+etiquetas[m]+' | '+v.C+' | '+v.P+' | '+v.I+' | '+fmt(100*v.C/120)+' % | '+fmt(v.mediana/1000,2)+' s | '+fmt(v.p95/1000,2)+' s |'
}
const tabla=mods.map(modFila).join('\n')
const informe=[
 '# SocialFECEM · Luna y búsqueda web · 12 de diciembre de 2026',
 'La búsqueda elevó el número de respuestas completas de 98 a 99 en la primera pasada. La diferencia no se sostuvo al repetir las dos consultas que pasaron a estar completas. Seguiría recomendando Sol 6.2 Medium para este asistente. Si se usa Luna, elegiría Medium sin búsqueda.',
 '## Resultados de la prueba',
 '| Configuración | Completas | Parciales | Incorrectas | Acierto | Mediana | Percentil 95 |',
 '|---|---:|---:|---:|---:|---:|---:|',
 tabla,'',
 'Como referencia, la guía local resolvió 68 de 120, Luna sin razonamiento 96, Sol 6.2 Medium 102 y Astra 6.3 Low 104. Se reutilizaron las mediciones anteriores. Se comparó la respuesta recuperada de Luna tras el corte del túnel en J07, que tampoco fue correcta.',
 'La mediana y el percentil 95 incluyen todos los turnos que llamaron a la API, incluidas las repeticiones y el contraste. La prueba se hizo en paralelo y mide la duración de cada turno del motor, sin las demoras de la web pública. Cada variante gestionó 144 conversaciones con 164 turnos, de los cuales 157 requirieron API. Se generaron 208 peticiones para Max, 217 para Medium y 220 para Medium con búsqueda.',
 '## Qué cambió al activar la búsqueda',
 '| Caso | Sin búsqueda | Con búsqueda | Diferencia observada |',
 '|---|---|---|---|',
 '| A04 | Parcial | Incorrecta | Se confundió la publicación de la oferta con el alta de la entidad. |',
 '| C10 | Incorrecta | Parcial | Se recuperó el intervalo de horas, sin aclarar que las 185 están incluidas en las 420. |',
 '| D09 | Incorrecta | Completa | Identificó el cuestionario de la entidad. En los dos intentos adicionales contestó como si preguntara el alumno. |',
 '| K02 | Parcial | Completa | Distinguió los sentidos del pago. Las dos repeticiones fueron parciales. |',
 '| K06 | Completa | Parcial | El contraste descartó el bloque con la antelación mínima del aviso. |','',
 'En 115 de las 120 preguntas la nota fue idéntica entre las dos variantes Medium. En la variante web se pidió una búsqueda al seleccionar las fichas. De 157 búsquedas completadas con las repeticiones, 153 devolvieron fuentes. Se limitaron a unizar.es y aragon.es y sus subdominios. El modelo pudo consultar fuentes para elegir las fichas. El texto y los enlaces visibles siguieron saliendo del servidor. No se ha medido la calidad de un asistente que redacte respuestas libres con los resultados de Internet.',
 '## Qué limita al asistente',
 'Las tres variantes fallaron en B06, F09, I06, I07, J02, J07 y J09. En J02 la consulta activó el filtro local de privacidad antes de acceder al modelo. En B06 la ficha de gastos omite la excepción sobre erratas. Los casos de plazos y antecedentes requieren recuperar el dato concreto del registro o de la guía docente.',
 'En J07, Luna con búsqueda propuso correctamente el acceso al cuestionario de la entidad y el segundo paso del modelo lo sustituyó por información general sobre entidades. En la misma variante, el contraste corrigió dos respuestas y empeoró tres. Los aciertos completos bajaron de 100 a 99. La nota inicial se obtiene sobre el mismo historial observado y no equivale a una ejecución independiente sin contraste.',
 'En el subconjunto de '+inter.length+' casos en los que el turno final utilizó efectivamente el modelo en las seis configuraciones de modelo comparadas, los aciertos de Max, Medium y Medium con búsqueda fueron '+mods.map(ci).join(', ')+', respectivamente. Es una comprobación secundaria que excluye bloqueos y respuestas de respaldo, por lo que no sustituye a la muestra completa.',
 '## Límite de salida y estabilidad',
 'Con el mismo máximo de 4.096 tokens de salida de la comparativa de Sol y Astra, Max agotó el presupuesto en siete conversaciones originales y una repetición. Se conservó la respuesta del sistema de respaldo. Al repetir solo esas conversaciones con un máximo de 16.384 tokens, el recuento combinado habría sido de '+contar(controlado).C+' completas, '+contar(controlado).P+' parciales y '+contar(controlado).I+' incorrectas sobre 120. Se trata de una comprobación de sensibilidad con nuevas ejecuciones. El resto de las preguntas no se repitió con ese límite.',
 'Medium recurrió al respaldo por una selección inválida en C10 y la variante web en C07. En ambos casos el modelo eligió detalle sin que se ofreciera esa opción. En ningún caso se contabilizó un respaldo como una selección del modelo.',
 'En los 12 tríos de estabilidad coincidieron el texto y los destinos de la respuesta final en 11 de 12 para Max, 11 de 12 para Medium y 9 de 12 con búsqueda. En C07 con búsqueda cambió el texto pero se mantuvo la calificación parcial.',
 '## Datos y método',
 'Se mantuvieron las 120 consultas y las 24 repeticiones del [protocolo inicial](../estres-luna-2026-12-12/metodo.txt). Se conservó la nota de las respuestas ya revisadas para la misma pregunta y se contrastaron las variantes nuevas con los criterios originales. Se puntúa la última pregunta en contexto. La muestra es intencional, de casos difíciles, y las repeticiones no se suman al porcentaje. El motor de producción se dejó intacto. El modo web habilitó la búsqueda solo en el selector inicial y eliminó de esa etapa las instrucciones incompatibles con navegar.',
 'El [CSV comparativo](resultados.csv) contiene las notas, la pregunta, las respuestas finales, los dominios devueltos, las fichas elegidas, los controles y las fuentes de evaluación. Para regenerarlo sin más llamadas a la API, usa desde la raíz del proyecto el comando `node qa/luna-busqueda-2026-12-12/comparar.mjs`.'
]
write(file('resumen.md'),informe.map((t,i)=>t+((t.startsWith('|')||!t)?'\n':'\n\n')).join(''))
console.log('Control ampliado',contar(controlado))

