import { readFileSync,writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import {casos,mods,turno,nota,antes} from '../luna-busqueda-2026-12-12/revision.mjs'
import {localChat,preflight} from '../../faq.js'
import {preparar} from '../../luna/selector.js'
import {componer} from '../../luna/respuesta.js'
import {byDegree} from '../../guia/ejemplos.js'
import {normalize} from '../../intro.js'
import {periodosExtra} from '../../guia/conversacion.js'
const f=n=>new URL(n,import.meta.url)
const modelos=['sol','astra',...mods]
const reform=readFileSync(f('reformulaciones.ndjson'),'utf8').trim().split('\n').map(l=>JSON.parse(l))
const pares=casos.map(c=>{
 const t=modelos.map(m=>mods.includes(m)?turno(m,c):antes(m,c))
 const cal=[c.calidad,...t.map(v=>nota(c,v))]
 assert.ok(cal.every(x=>['C','P','I'].includes(x)))
 return {c,t,cal,ok:cal.filter(x=>x==='C').length}
})
const comunes=pares.filter(v=>v.ok===0)
const controles=pares.flatMap(({c,t})=>t.flatMap((v,i)=>v.llamadas[1]?.tipo==='contraste'?[{id:c.id,config:modelos[i],ini:nota(c,v.primera),fin:nota(c,v)}]:[]))
console.log('6/6, variables y 0/6',pares.filter(p=>p.ok===6).length,pares.filter(p=>p.ok>0&&p.ok<6).length,comunes.length)
console.log('Contrastes',controles.length,controles.filter(r=>r.ini!==r.fin))
assert.equal(reform.length,28)
for(const {c,t} of comunes){
 const {q,id}=c, question=q.at(-1),history=c.guia.slice(0,-1).map(({consulta,respuesta})=>({question:consulta,answer:respuesta}))
 const rs=reform.filter(r=>r.id===id)
 if(id==='J02'){
  assert.equal(rs.length,0)
  assert.ok(t.every(v=>!v.llamadas.length))
  assert.ok(preflight({question,history})?.private)
  assert.ok(!preflight({question:question.replace('en nombre de','en representación de'),history})?.private)
  continue
 }
 assert.equal(new Set(rs.map(r=>r.model)).size,2)
 const p=preparar({question,history})
 const guia=q=>localChat({question:q,history}).answer
 if(id==='I06'){
  assert.equal(byDegree(normalize(question)),'FICO')
  assert.match(guia(question),/No dispongo/)
  assert.match(guia(question.replace('de FICO o de Marketing','de qué titulación')),/MIM.*Baby Grains.*A Vecinal/)
 }
 if(id==='I07')assert.match(guia('¿Hay algún TFG sobre inteligencia artificial e infancia tutelada?'),/FAIM/)
 if(id==='I05')for(const r of rs)assert.match(guia(r.texto),/2024.*Economía.*Griébal/)
 if(id==='F09')assert.match(guia(question.replace('los 15 días','los 15 días de entrega al director')),/15 días lectivos/)
 if(id==='J09'){
  assert.match(p.input.anteriores[0],/memoria/)
  assert.match(p.input.textoPropuesto,/ECTS/)
  assert.match(guia('Me corrijo, soy de MIM, asignatura 27632. ¿Cuándo debo entregar la memoria del TFG al director?'),/15 días lectivos/)
 }
 if(id==='C07'||id==='J04'){
  assert.equal(periodosExtra(p.c),undefined)
  const [a,b,total]=id==='C07'?[267,234,501]:[325,190,515]
  assert.ok(guia('Ya he hecho '+a+' horas de prácticas extracurriculares y quiero hacer otras '+b+' en otra empresa este curso. ¿Me paso?').includes('suman '+total))
 }
 if(id==='A04'||id==='A06'){
  const fichas=id==='A04'?['publicar']:['cerrarSeleccion']
  const r=componer(p,{destino:'entidad',fichas,ejemplo:'ninguno'}).output
  assert.match(r.answer,id==='A04'?/Tras la validación, la oferta la verá/:/una semana.*Anexo I firmado/s)
 }
}
const headers=['Caso','Mensajes del usuario','Criterio de la primera evaluación','Luna original','Sol','Astra','Luna Max','Luna Medium','Luna Medium web','Reformulación de Sol','Reformulación de Luna','Respuesta local original','Respuesta local tras reformular con Sol','Respuesta local tras reformular con Luna']
const rows=comunes.map(({c,cal})=>{
 const reformulaciones=['gpt-6.2-sol','gpt-6-luna'].map(m=>reform.find(r=>r.id===c.id&&r.model===m)?.texto)
 return [c.id,c.q.join(' / '),c.criterio,...cal,...reformulaciones.map(r=>r||'Bloqueo local previo'),c.guia.at(-1).respuesta,...reformulaciones.map(r=>r?localChat({question:r}).answer:'Sin envío')]
})
const cell=x=>'"'+x.replace(/"/g,'""').replace(/[\r\n]+/g,' ').replace(/^\s*[=+\-@]/,m=>"'"+m)+'"'
writeFileSync(f('casos.csv'),'\ufeff'+[headers,...rows].map(row=>row.map(cell).join(';')).join('\r\n')+'\r\n')

