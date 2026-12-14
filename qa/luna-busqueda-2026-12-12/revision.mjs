import {readFileSync as read,existsSync} from 'node:fs'
import {base,casos,id,hash,notas,textos,nota,turno as antes} from '../comparativa-2026-12-12/revision.mjs'
export {base,casos,id,hash,notas,textos,nota,antes}
const file=n=>new URL('./'+n,import.meta.url)
export const mods=['max','medio','web']
export const etiquetas={max:'Luna Max',medio:'Luna Medium',web:'Luna Medium con búsqueda'}
export const filas=Object.fromEntries(mods.map(m=>[m,new Map((existsSync(file(m+'.ndjson'))?read(file(m+'.ndjson'),'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)):[]).map(r=>[id(r),r]))]))
export const turno=(m,c,r=0)=>filas[m].get(c.id+'-'+r)?.turnos.at(-1)
if(existsSync(file('revision.txt')))for(const l of read(file('revision.txt'),'utf8').trim().split('\n').filter(Boolean)){
 const [clave,tipo,...exp]=l.split(' ')
 if(notas.has(clave)||!['C','I','P'].includes(tipo)||!exp.length)throw Error('Revisión incorrecta '+clave)
 notas.set(clave,tipo);textos.set(clave,exp.join(' '))
}
if(process.argv[1]?.endsWith('/revision.mjs')){
 const origen=new Map()
 for(const m of mods) {
  const r=[...filas[m].values()]
  const t=r.flatMap(r=>r.turnos)
  const l=t.flatMap(t=>t.llamadas)
  const web=l.flatMap(l=>l.web||[])
  console.log(m,r.length,t.length,'API',l.length,'>180',l.filter(l=>l.tokens>180).length,'respaldo',r.filter(r=>r.turnos.some(t=>t.fallo)).map(r=>r.id+' '+r.turnos.find(t=>t.fallo).fallo),'http',l.filter(l=>l.http!==200).length,'búsquedas',web.length,web.filter(w=>w.n===0).length)
  for(const row of r){
   const c=casos.find(c=>c.id===row.id),t=row.turnos.at(-1)
   for(const [tipo,a] of [['final',t],['previa',t.primera]]){
    if(!a)continue
    const k=hash(c,a)
    if(!origen.has(k))origen.set(k,{a,c,usos:[]})
    origen.get(k).usos.push(m.slice(0,2)+row.rep+tipo[0])
   }
  }
 }
 if(process.argv[2]!=='stats')for(const [k,{a,c,usos}] of [...origen].sort()){
   if(notas.has(k)||!c.id.match(process.argv[2]||'.')||(!usos.some(u=>u.endsWith('f'))&&process.argv[3]!=='pre'))continue
   console.log(k,usos.join(','),c.q.at(-1),'\n=',c.criterio,'\n→',a.respuesta.replace(/\s+/g,' '),a.enlaces.map(l=>l.label).join('/'))
 }
}
