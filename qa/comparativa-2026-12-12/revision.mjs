import {readFileSync as read,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
const f=n=>new URL('./'+n,import.meta.url)
export const base=JSON.parse(read(f('../estres-luna-2026-12-12/evaluacion.json')))
export const id=r=>r.id+'-'+r.rep
export const casos=base.casos
export const mods=['sol','astra']
export const textos=new Map(),notas=new Map(),origen=new Map()
export const hash=(c,a)=>c.id+'-'+createHash('sha256').update(a.respuesta).digest('hex').slice(0,7)
export const filas=Object.fromEntries(mods.map(m=>[m,new Map((existsSync(f(m+'.ndjson'))?read(f(m+'.ndjson'),'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)):[]).map(r=>[id(r),r]))]))
for(const c of casos){
 const registrar=(t,nota,notaTexto)=>{
   const clave=hash(c,t)
   if(notas.has(clave)&&notas.get(clave)!==nota) throw Error('inconsistente '+clave)
   if(!notas.has(clave)){notas.set(clave,nota);textos.set(clave,notaTexto)}
 }
 registrar(c.web.at(-1),c.calidad,c.notaCalidad)
 registrar(c.guia.at(-1),c.g,c.otra)
 for(const r of c.repeticiones)registrar(r.turnos.at(-1),r.nota,r.comentario)
}
if(existsSync(f('revision.txt')))for(const l of read(f('revision.txt'),'utf8').trim().split('\n').filter(Boolean)){
 const [clave,tipo,...exp]=l.split(' ')
 if(notas.has(clave)||!['C','I','P'].includes(tipo)||!exp.length)throw Error('Revisión incorrecta '+clave)
 notas.set(clave,tipo);textos.set(clave,exp.join(' '))
}
export const nota=(c,t)=>notas.get(hash(c,t))||'?'
export const turno=(m,c,r=0)=>filas[m].get(c.id+'-'+r)?.turnos.at(-1)
for(const m of mods)for(const r of filas[m].values()){
 const c=casos.find(c=>c.id===r.id)
 const t=r.turnos.at(-1)
 for(const [fase,a] of [['final',t],['primera',t.primera]]){
 if(!a)continue
 const h=hash(c,a)
 if(!origen.has(h))origen.set(h,{c,a,usos:[]})
 origen.get(h).usos.push(m[0]+r.rep+fase[0])
 }
}
if(process.argv[1]?.endsWith('/revision.mjs')){
 for(const m of mods) {
 const t=[...filas[m].values()].flatMap(r=>r.turnos)
 console.log(m,filas[m].size,t.length,t.filter(t=>t.fallo).map(a=>a.fallo),t.flatMap(t=>t.llamadas).filter(l=>l.http!==200).length)
 }
 for(const [k,{c,a,usos}] of [...origen].sort()){
 if(notas.has(k)||!c.id.match(process.argv[2]||'.')||(!usos.some(u=>u.endsWith('f'))&&process.argv[3]!=='pre'))continue
 console.log(k,usos.join(','),c.q.at(-1),'\n=',c.criterio,'\n→',a.respuesta.replace(/\s+/g,' '),a.enlaces.map(l=>l.label).join('/'))
 }
}

