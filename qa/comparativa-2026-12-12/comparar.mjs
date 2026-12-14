import { writeFileSync as write } from 'node:fs'
import assert from 'node:assert/strict'
import {casos,filas,base,turno,nota,hash,textos,mods} from './revision.mjs'
import { preparar } from '../../luna/selector.js'
import { componer } from '../../luna/respuesta.js'
import { fichas } from '../../guia/contenido.js'
import { preflight } from '../../faq.js'
const f=n=>new URL('./'+n,import.meta.url)
const labels={C:'Completa',P:'Parcial',I:'Incorrecta'}
const manual={
 A04:'Ambos escogen convenio. La ficha publicar sí explica cuándo se hace visible la oferta.',
 A06:'Ambos aciertan el preaviso. La ficha cerrarSeleccion cubre además la formalización pendiente.',
 A08:'La ficha diferencia modalidades, pero no aplica la elección a la pérdida de socios de la asociación.',
 B03:'La bolsa está bien descrita. Falta separarla expresamente del gasto de gestión.',
 B06:'La fuente recoge una excepción para corregir errores ajenos a la entidad. Falta en la ficha de gastos. El contraste termina pidiendo reformular.',
 C07:'Ambos eligen inicialmente sumaHoras, pero el cálculo local no devuelve las 501 horas. El contraste deja la regla genérica.',
 C10:'La ficha no distingue las 185 horas incluidas de las horas adicionales. Se queda en los límites generales.',
 D06:'Ambos eligieron primero la advertencia correcta. En la segunda consulta al modelo, Sol la sustituyó por una respuesta general y Astra la mantuvo.',
 F09:'El validador rechazó las dos selecciones pese a recibir HTTP 200. El respaldo da el calendario general. En esta consulta no estaba disponible el detalle de los 15 días lectivos.',
 G01:'Ambos usan la ficha de adhesión. La ficha colaboradorPuntual comunica también el trámite de la actividad.',
 I05:'La selección general incluye Griébal y el año pero no recupera Economía del registro.',
 I06:'El buscador local propone que no encuentra el TFG. Ambos conservan la propuesta y no reciben la ficha concreta de Baby Grains.',
 I07:'La ficha de infancia que seleccionan es de otro proyecto. El ejemplo de FAIM existe en los registros pero no aparece entre las opciones disponibles para este texto.',
 J02:'El filtro local de privacidad bloquea el cambio a entidad antes de llamar al modelo. No se envió la pregunta final a la API.',
 J04:'Los dos detectan una suma y reciben el historial, pero la función local no produce 515 horas con esta redacción.',
 J07:'Se compara con la respuesta de Luna tras reanudar el servicio, que también falló. La prueba web inicial no pudo completar la conversación por un error 530.',
 J09:'Ambos reciben la pregunta inicial de ADE. El detalle local para MIM devuelve créditos y no el plazo solicitado. Ninguna selección recupera la fecha.',
 K02:'Astra distinguió los pagos en el primer pase. Sus dos repeticiones fueron parciales. Sol pidió una aclaración demasiado general.',
 K03:'El asistente pide reformular sin concretar qué dos trámites se quieren formalizar.'
}
const check={B06:/errata|no atribuible|correcci[oó]n de errores/i,C07:/501/,C10:/420/,F09:/(?:15|quince) d[ií]as lectivos/i,I06:/Baby Grains/i,I07:/FAIM|infancia tutelada/i,J04:/515/,J09:/(?:15|quince) d[ií]as lectivos/i}
const lookup={A04:'publicar',A06:'cerrarSeleccion',G01:'colaboradorPuntual'}
const casosOut=casos.map(c=>{
 const registro={id:c.id,tema:c.tema,q:c.q,criterio:c.criterio,refs:c.refs.map(k=>base.fuentes[k]),guia:c.g,luna:c.calidad,original:c.web.at(-1).respuesta,obs:manual[c.id]||''}
 const extra=lookup[c.id]
 if(extra)registro.alternativa=fichas[extra].respuesta
 for(const m of mods){
  const r=filas[m].get(c.id+'-0'),t=turno(m,c)
  assert.deepEqual(r.turnos.map(t=>t.consulta),c.q)
  const fin=nota(c,t),ini=t.primera?nota(c,t.primera):''
  assert.ok(labels[fin]&&(!ini||labels[ini]))
  const a=[t,...c.repeticiones.map(rep=>turno(m,c,rep.n))]
  assert.ok(a.every(t=>labels[nota(c,t)]))
  const ts=a.map(t=>nota(c,t))
  const ruta=t.fallo||t.ruta
  registro[m]={fin,ini,respuesta:t.respuesta,razon:textos.get(hash(c,t)),ruta,primera:t.llamadas[0]?.eleccion?.fichas||[],seleccion:t.seleccion?.fichas||[],trio:ts,estable:new Set(a.map(t=>JSON.stringify([t.respuesta,t.enlaces.map(l=>l.url)]))).size===1}
  if(check[c.id]||c.id==='J02'){
   const args={question:c.q.at(-1),history:r.turnos.slice(0,-1).map(t=>({question:t.consulta,answer:t.respuesta}))}
   if(c.id==='J02'){assert.ok(preflight(args).private&&t.llamadas.length===0);continue}
   const p=preparar(args)
   const opciones=[...Object.keys(fichas),'pagoAEntidad',...p.input.propuesta.filter(x=>x==='detalle')]
   const aciertos=opciones.filter(k=>check[c.id].test(componer(p,{fichas:[k],destino:t.seleccion?.destino||'estudiante',ejemplo:'ninguno'}).output.answer))
   registro[m].rastreo={num:opciones.length,patron:check[c.id].source,coincidencias:aciertos}
   assert.equal(aciertos.length,0)
  }
 }
 return registro
})
const conteo=a=>['C','P','I'].map(k=>a.filter(x=>x===k).length)
for(const m of mods){
 const lista=[...filas[m].values()]
 assert.equal(lista.length,144)
 const ts=lista.flatMap(r=>r.turnos)
 const llamadas=ts.flatMap(t=>t.llamadas)
 assert.equal(ts.length,164)
 assert.ok(llamadas.every(l=>l.http===200&&l.modelo===(m==='sol'?'gpt-6.2-sol':'gpt-6.3-astra')&&l.esfuerzo===(m==='sol'?'medium':'low')))
 const series=casosOut.filter(c=>c[m].trio.length===3)
 console.log(m,conteo(casosOut.map(c=>c[m].fin)),series.filter(c=>c[m].estable).length,series.filter(c=>!c[m].estable).map(c=>c.id),llamadas.length,'peticiones')
}
const guion=casosOut.filter(c=>c.sol.fin!==c.astra.fin)
const comunes=casosOut.filter(c=>c.sol.fin==='I'&&c.astra.fin==='I')
console.log('Notas distintas',guion.map(c=>c.id),'errores',comunes.map(c=>c.id))
const cs=[['Caso','Bloque','Preguntas en orden','Criterio original','Guía','Luna','Sol 6.2 medium','Astra 6.3 low','Observación','Respuesta Luna']]
for(const m of ['Sol','Astra'])cs[0].push(m+' · elección inicial',m+' · elección final',m+' · resultado de las 3 pasadas',m+' · respuesta',m+' · valoración')
cs[0].push('Referencias')
for(const c of casosOut)cs.push([c.id,c.tema,c.q.join(' / '),c.criterio,...[c.guia,c.luna,c.sol.fin,c.astra.fin].map(k=>labels[k]),c.obs,c.original,...mods.flatMap(m=>[c[m].primera.join(' + ')||c[m].ruta,c[m].seleccion.join(' + ')||c[m].ruta,c[m].trio.map(k=>labels[k]).join(' / '),c[m].respuesta,c[m].razon]),c.refs.map(r=>r.url||r.nombre).join(' | ')])
const col=v=>'"'+String(v).replace(/^\s*[=+\-@]/,s=>"'"+s).replace(/"/g,'""').replace(/\r?\n/g,' ')+'"'
write(f('resultados.csv'),'\uFEFF'+cs.map(row=>row.map(col).join(';')).join('\r\n')+'\r\n')

