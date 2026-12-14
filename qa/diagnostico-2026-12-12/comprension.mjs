// Contraste aislado de intención. Solo se transmite la conversación ficticia en texto de usuario.
// No se usan criterios, documentos, sugerencias de la guía ni respuestas previas como entrada.
import {readFileSync as read,appendFileSync as append,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {preflight,isSensitive} from '../../faq.js'
const file=n=>new URL('./'+n,import.meta.url)
const banco=read(file('../estres-luna-2026-12-12/casos.json'),'utf8')
assert.equal(createHash('sha256').update(banco).digest('hex'),'2a7c7271295d6f43dc105910fe4b65df67cb30810f8c6f0e4aeded031802f1e2')
const ids='A04 A06 A08 B03 B06 C07 C10 F09 I05 I06 I07 J04 J09 K03'.split(' ')
const modelos=['gpt-6.2-sol','gpt-6-luna']
const destino=file('reformulaciones.ndjson')
const prev=existsSync(destino)?read(destino,'utf8').trim().split('\n').filter(Boolean).map(l=>JSON.parse(l)):[]
const lote=JSON.parse(banco).filter(c=>ids.includes(c.id)).flatMap(({id,q})=>modelos.map(model=>({id,q,model}))).filter(x=>!prev.some(p=>p.id===x.id&&p.model===x.model))
const instructions='Recibirás los mensajes de un usuario en orden, en una consulta sobre SocialFECEM de la Universidad de Zaragoza. Reescribe lo que pregunta al final como una pregunta autónoma, inequívoca y natural, usando solo lo que ha dicho. Respeta sus correcciones y todos los matices necesarios. Si la intención es indeterminada, indica qué hay que aclarar en vez de adivinar. No contestes la consulta, ni uses conocimientos externos. Devuelve solo la reformulación, en español y en menos de 90 palabras.'
if(!process.argv.includes('--en-vivo')||!process.env.OPENAI_API_KEY)throw Error('Indica --en-vivo y configura la API')
async function tarea(){
 while(lote.length){
  const {id,q,model}=lote.shift()
  assert.ok(q.every(question=>!preflight({question})?.private&&!isSensitive(question)))
  const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model,store:false,reasoning:{effort:'medium'},instructions,input:JSON.stringify(q),max_output_tokens:4096}),signal:AbortSignal.timeout(60000)})
  const body=await r.json()
  if(!r.ok || body.status!=='completed'||body.model!==model||body.reasoning?.effort!=='medium')throw Error([r.status,body.status,body.error?.code].join(' '))
  const texto=body.output.flatMap(t=>t.content||[]).find(t=>t.type==='output_text')?.text
  assert.ok(texto?.trim())
  append(destino,JSON.stringify({id,model,texto})+'\n')
 }
}
await Promise.all(Array.from({length:6},()=>tarea()))
console.log('Acumulado',read(destino,'utf8').trim().split('\n').length)

