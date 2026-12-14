// Uso desde la raíz del proyecto en un proceso Node independiente.
// node --env-file=.env qa/comparativa-2026-12-12/ejecutar.mjs --en-vivo
import { readFileSync, existsSync, appendFileSync } from 'node:fs'
import { AsyncLocalStorage } from 'node:async_hooks'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { orientar } from '../../chat.js'
import { localChat } from '../../faq.js'
import { clasificar } from '../../luna/selector.js'
import { componer } from '../../luna/respuesta.js'
import { addTurn } from '../../intro.js'

if (!process.argv.includes('--en-vivo') || !process.env.OPENAI_API_KEY)
  throw Error('Falta --en-vivo o la configuración de la API.')
const modelos = { sol: ['gpt-6.2-sol','medium'], astra:['gpt-6.3-astra','low'] }
const file = name => new URL('./'+name, import.meta.url)
const base = name => readFileSync(new URL('../estres-luna-2026-12-12/'+name,import.meta.url),'utf8')
const hash = s => createHash('sha256').update(s).digest('hex')
assert.equal(hash(base('casos.json')),'2a7c7271295d6f43dc105910fe4b65df67cb30810f8c6f0e4aeded031802f1e2')
assert.equal(hash(base('metodo.txt')),'3113bd510cc7035e084ba4a6ee09dee26fe914c8391701f63cf83f185413733b')
const cs = JSON.parse(base('casos.json'))
const rep = base('metodo.txt').match(/A01 B02 [A-Z0-9 ]+/)[0].trim().split(' ')
const lista = [...cs,...[1,2].flatMap(r=>rep.map(id=>({...cs.find(c=>c.id===id),rep:r})))]
assert.equal(lista.length,144)
const sleep = t => new Promise(ok=>setTimeout(ok,t))
const ctx = new AsyncLocalStorage()
const fetchNativo = globalThis.fetch
// Solo se modifica el transporte en este proceso. El resto del motor se importa sin cambios.
globalThis.fetch = async (url,req) => {
  const {mod,llamada} = ctx.getStore()
  assert.equal(url,'https://api.openai.com/v1/responses')
  const params=JSON.parse(req.body)
  assert.equal(params.store,false)
  const [model,effort]=modelos[mod]
  Object.assign(params,{model,reasoning:{effort},max_output_tokens:4096})
  const start=Date.now()
  const res=await fetchNativo(url,{...req,body:JSON.stringify(params),signal:AbortSignal.timeout(60000)})
  const data=await res.clone().json().catch(()=>({}))
  Object.assign(llamada,{ms:Date.now()-start,http:res.status,modelo:data.model,
    esfuerzo:data.reasoning?.effort,estado:data.status,error:data.error?.code||data.incomplete_details?.reason,
    parametro:data.error?.param,tokens:data.usage?.output_tokens,razonamiento:data.usage?.output_tokens_details?.reasoning_tokens,
    entrada:data.usage?.input_tokens,cache:data.usage?.input_tokens_details?.cached_tokens})
  if(data.model && !data.model.startsWith(model)) throw Error('Modelo inesperado')
  if(data.reasoning?.effort && data.reasoning.effort!==effort) throw Error('Esfuerzo inesperado')
  return res
}
const breve = o=>({respuesta:o.answer,enlaces:o.links||[],privada:!!o.private,sugerencias:o.suggestions||[]})
let abortar=false
async function ejecutar(mod,c){
  let history=[]
  const turnos=[]
  for(const question of c.q){
    const llamadas=[]
    const datos={question,history}
    const inicio=Date.now()
    const clasificador=async(input,key)=>{
      for(let intento=0;intento<4;intento++){
        const llamada={tipo:input.pagos?'pago':input.opciones?'contraste':'seleccion',
          propuesta:input.propuesta,anteriores:input.anteriores,opciones:input.opciones}
        llamadas.push(llamada)
        try{
          const r=await ctx.run({mod,llamada},()=>clasificar(input,key))
          llamada.eleccion=r.seleccion
          return r
        }catch(e){
          const http=llamada.http
          if(http && http>=400 && http<500 && (http!==429||llamada.error==='insufficient_quota') || /inesperado/.test(e.message)){
            abortar=true
            throw Error([mod,http,llamada.error,llamada.parametro,e.name].join(' '))
          }
          if(http===200||intento===3) throw e
          await sleep(1200*2**intento+Math.random()*400)
        }
      }
    }
    let r,fallo
    try{r=await orientar(datos,process.env.OPENAI_API_KEY,clasificador)}
    catch(e){
      if(abortar)throw e
      fallo=['Selección inválida','Contraste inválido','Respuesta incompleta'].includes(e.message)?e.message:e.name
      r={output:localChat(datos)}
    }
    const ms=Date.now()-inicio
    const primera=r.primera?breve(componer(r.caso,r.primera).output):undefined
    const t={consulta:question,ms,ruta:fallo?'respaldo':llamadas.length?'modelo':'directa',fallo,llamadas,
      primera,seleccion:r.seleccion,...breve(r.output)}
    turnos.push(t)
    if(!t.privada)history=addTurn(history,{question,answer:t.respuesta})
  }
  return {id:c.id,rep:c.rep||0,modelos:modelos[mod],turnos}
}
async function correr(mod){
 const destino=file(mod+'.ndjson')
 const prev=existsSync(destino)?readFileSync(destino,'utf8').trim().split('\n').filter(Boolean).map(t=>JSON.parse(t)):[]
 const hechas=new Set(prev.map(r=>r.id+'-'+r.rep))
 const queue=lista.filter(c=>!hechas.has(c.id+'-'+(c.rep||0)))
 let n=prev.length
 async function tarea(){
  if(abortar||!queue.length)return
  const c=queue.shift(),r=await ejecutar(mod,c)
  appendFileSync(destino,JSON.stringify(r)+'\n')
  n++
  if(n===1||n%20===0||n===144)console.log(mod,n,c.id,r.turnos.at(-1).ruta,r.turnos.flatMap(t=>t.llamadas.map(l=>[l.modelo,l.esfuerzo,l.http,l.tokens,l.ms])))
 }
 await tarea()
 await Promise.all(Array.from({length:8},async()=>{while(!abortar&&queue.length)await tarea()}))
}
try {await Promise.all(Object.keys(modelos).map(correr))}
catch(e){ console.error('Interrupción',e.message.slice(0,100));process.exitCode=1 }

