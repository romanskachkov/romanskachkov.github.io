async function fetchMotion(path,options){
 try{
  const response=await fetch(path,options)
  if(response.status<500)return response
 }catch{}
 await new Promise(resolve=>setTimeout(resolve,380))
 return fetch(path,{...options,cache:'reload'})
}
motionChoice.apply()
// A file contains unchanged WebPs in playback order. Resolve each frame group as
// its bytes arrive, so the first pose needn't wait for the rest of the download.
const motionBank=(()=>{
 const table={"i432-0.bin":[["assets/i432/0.webp",116062],["assets/i432/1.webp",233170],["assets/i432/2.webp",350452],["assets/i432/3.webp",467328],["assets/i432/4.webp",583996],["assets/i432/5.webp",695010]],"p432-0.bin":[["assets/p432/0.webp",77660],["assets/p432/1.webp",155120],["assets/p432/2.webp",232662],["assets/p432/3.webp",310392],["assets/p432/4.webp",386112],["assets/p432/5.webp",460954]],"c432-0.bin":[["assets/c432/0.webp",80920],["assets/c432/1.webp",160890],["assets/c432/2.webp",237894],["assets/c432/3.webp",314342],["assets/c432/4.webp",390364],["assets/c432/5.webp",468462]],"i680-0.bin":[["assets/i680/0.webp",200952],["assets/i680/1.webp",404762],["assets/i680/2.webp",610162],["assets/i680/3.webp",816208],["assets/i680/4.webp",1022310],["assets/i680/5.webp",1217256]],"p680-0.bin":[["assets/p680/0.webp",132002],["assets/p680/1.webp",263976],["assets/p680/2.webp",397230],["assets/p680/3.webp",529766],["assets/p680/4.webp",661592],["assets/p680/5.webp",789200]],"c680-0.bin":[["assets/c680/0.webp",137460],["assets/c680/1.webp",274366],["assets/c680/2.webp",407132],["assets/c680/3.webp",538212],["assets/c680/4.webp",669460],["assets/c680/5.webp",799014]],"bridge736-0.bin":[["assets/bridge736/0.webp",152970],["assets/bridge736/1.webp",325762],["assets/bridge736/2.webp",573254],["assets/bridge736/3.webp",836996],["assets/bridge736/4.webp",1099734],["assets/bridge736/5.webp",1360434],["assets/bridge736/6.webp",1624530]],"bridge736-1.bin":[["assets/bridge736/7.webp",260108],["assets/bridge736/8.webp",505434],["assets/bridge736/9.webp",725032],["assets/bridge736/10.webp",933628],["assets/bridge736/11.webp",1150062],["assets/bridge736/12.webp",1356756],["assets/bridge736/13.webp",1556574]],"bridge736-2.bin":[["assets/bridge736/14.webp",195668]],"bridge480-0.bin":[["assets/bridge480/0.webp",92024],["assets/bridge480/1.webp",194944],["assets/bridge480/2.webp",345890],["assets/bridge480/3.webp",504348],["assets/bridge480/4.webp",665940],["assets/bridge480/5.webp",824748],["assets/bridge480/6.webp",984010]],"bridge480-1.bin":[["assets/bridge480/7.webp",153204],["assets/bridge480/8.webp",297078],["assets/bridge480/9.webp",427952],["assets/bridge480/10.webp",551696],["assets/bridge480/11.webp",676764],["assets/bridge480/12.webp",799886],["assets/bridge480/13.webp",920124]],"bridge480-2.bin":[["assets/bridge480/14.webp",120864]],"stage-a480-0.bin":[["assets/stage/a480/0.webp",142702],["assets/stage/a480/1.webp",282666],["assets/stage/a480/2.webp",405138],["assets/stage/a480/3.webp",513164],["assets/stage/a480/4.webp",619114],["assets/stage/a480/5.webp",636158]],"stage-a736-0.bin":[["assets/stage/a736/0.webp",238440],["assets/stage/a736/1.webp",473906],["assets/stage/a736/2.webp",684092],["assets/stage/a736/3.webp",871098],["assets/stage/a736/4.webp",1052002],["assets/stage/a736/5.webp",1083174]],"stage-b480-0.bin":[["assets/stage/b480/0.webp",93810],["assets/stage/b480/1.webp",182926],["assets/stage/b480/2.webp",272438]],"stage-b736-0.bin":[["assets/stage/b736/0.webp",154950],["assets/stage/b736/1.webp",306162],["assets/stage/b736/2.webp",456714]],"macro-0.bin":[["assets/macro/0.webp",447758],["assets/macro/1.webp",983274],["assets/macro/2.webp",1702200]],"macro-1.bin":[["assets/macro/3.webp",1132302],["assets/macro/4.webp",2541774],["assets/macro/5.webp",3642180]],"macro-2.bin":[["assets/macro/6.webp",132206]],"assembly-304.bin":[["assets/assembly/304-0.webp",191160],["assets/assembly/304-1.webp",386472],["assets/assembly/304-2.webp",582400],["assets/assembly/304-3.webp",786262],["assets/assembly/304-4.webp",991996]],"assembly-304-end.bin":[["assets/assembly/304-5.webp",207254],["assets/assembly/304-6.webp",425676],["assets/assembly/304-7.webp",660750],["assets/assembly/304-8.webp",904480],["assets/assembly/304-9.webp",1155410],["assets/assembly/304-10.webp",1406164]],"assembly-480.bin":[["assets/assembly/480-0.webp",247682],["assets/assembly/480-1.webp",501028],["assets/assembly/480-2.webp",755910],["assets/assembly/480-3.webp",1015702],["assets/assembly/480-4.webp",1285094]],"assembly-480-end.bin":[["assets/assembly/480-5.webp",270948],["assets/assembly/480-6.webp",552818],["assets/assembly/480-7.webp",854344],["assets/assembly/480-8.webp",1181868],["assets/assembly/480-9.webp",1524076],["assets/assembly/480-10.webp",1857766]],"quotes.bin":[["assets/voice-glass/v00.webp",18936],["assets/voice-glass/v01.webp",37840],["assets/voice-glass/v02.webp",56946],["assets/voice-glass/v03.webp",75994],["assets/voice-glass/v04.webp",94956],["assets/voice-glass/v05.webp",113944],["assets/voice-glass/v06.webp",132754],["assets/voice-glass/v07.webp",151712],["assets/voice-glass/v08.webp",170918],["assets/voice-glass/v09.webp",190242],["assets/voice-glass/v10.webp",209406],["assets/voice-glass/v11.webp",228762],["assets/voice-glass/v12.webp",248098],["assets/voice-glass/v13.webp",267316],["assets/voice-glass/v14.webp",286552],["assets/voice-glass/v15.webp",305558],["assets/voice-glass/v16.webp",324392],["assets/voice-glass/v17.webp",343260],["assets/voice-glass/v18.webp",362148],["assets/voice-glass/v19.webp",380966],["assets/voice-glass/v20.webp",399642],["assets/voice-glass/v21.webp",418370],["assets/voice-glass/v22.webp",437038],["assets/voice-glass/v23.webp",455684],["assets/voice-glass/v24.webp",474276],["assets/voice-glass/v25.webp",492958],["assets/voice-glass/v26.webp",511716],["assets/voice-glass/v27.webp",530520],["assets/voice-glass/v28.webp",549206],["assets/voice-glass/v29.webp",567898],["assets/voice-glass/v30.webp",586668],["assets/voice-glass/v31.webp",605566],["assets/voice-glass/v32.webp",624468],["assets/voice-glass/v33.webp",643490],["assets/voice-glass/v34.webp",662568],["assets/voice-glass/v35.webp",681572],["assets/voice-glass/v36.webp",700766],["assets/voice-glass/v37.webp",720020],["assets/voice-glass/v38.webp",739656],["assets/voice-glass/v39.webp",759152],["assets/voice-glass/v40.webp",778702],["assets/voice-glass/v41.webp",798232],["assets/voice-glass/v42.webp",817660],["assets/voice-glass/v43.webp",837250],["assets/voice-glass/v44.webp",857032],["assets/voice-glass/v45.webp",876886],["assets/voice-glass/v46.webp",896764],["assets/voice-glass/v47.webp",916902],["assets/voice-glass/v48.webp",937022]],"optic-m-0.bin":[["assets/optic-m/0.webp",504166],["assets/optic-m/1.webp",1027344],["assets/optic-m/2.webp",1561000],["assets/optic-m/3.webp",2086262]],"optic-m-1.bin":[["assets/optic-m/4.webp",518900],["assets/optic-m/5.webp",1031662],["assets/optic-m/6.webp",1538098],["assets/optic-m/7.webp",2056744]],"optic-m-2.bin":[["assets/optic-m/8.webp",518674],["assets/optic-m/9.webp",1033922],["assets/optic-m/10.webp",1546948],["assets/optic-m/11.webp",2057230]],"optic-m-3.bin":[["assets/optic-m/12.webp",518040],["assets/optic-m/13.webp",1031396],["assets/optic-m/14.webp",1510158],["assets/optic-m/15.webp",1954678]],"optic-m-4.bin":[["assets/optic-m/16.webp",405236],["assets/optic-m/17.webp",788904],["assets/optic-m/18.webp",1153480],["assets/optic-m/19.webp",1498354]],"optic-m-5.bin":[["assets/optic-m/20.webp",344268],["assets/optic-m/21.webp",686348],["assets/optic-m/22.webp",1029946],["assets/optic-m/23.webp",1382728]],"optic-m-6.bin":[["assets/optic-m/24.webp",363480],["assets/optic-m/25.webp",744556],["assets/optic-m/26.webp",1150106],["assets/optic-m/27.webp",1579034]],"optic-m-7.bin":[["assets/optic-m/28.webp",460034],["assets/optic-m/29.webp",952514]],"optic-d-0.bin":[["assets/optic-d/0.webp",975734],["assets/optic-d/1.webp",1985656],["assets/optic-d/2.webp",3024994],["assets/optic-d/3.webp",4055532]],"optic-d-1.bin":[["assets/optic-d/4.webp",1023702],["assets/optic-d/5.webp",2037948],["assets/optic-d/6.webp",3039312],["assets/optic-d/7.webp",4028788]],"optic-d-2.bin":[["assets/optic-d/8.webp",984524],["assets/optic-d/9.webp",1964098],["assets/optic-d/10.webp",2945884],["assets/optic-d/11.webp",3920428]],"optic-d-3.bin":[["assets/optic-d/12.webp",969926],["assets/optic-d/13.webp",1931860],["assets/optic-d/14.webp",2897950],["assets/optic-d/15.webp",3884902]],"optic-d-4.bin":[["assets/optic-d/16.webp",954916],["assets/optic-d/17.webp",1848356],["assets/optic-d/18.webp",2670148],["assets/optic-d/19.webp",3426506]],"optic-d-5.bin":[["assets/optic-d/20.webp",717434],["assets/optic-d/21.webp",1400842],["assets/optic-d/22.webp",2055062],["assets/optic-d/23.webp",2691036]],"optic-d-6.bin":[["assets/optic-d/24.webp",626500],["assets/optic-d/25.webp",1253498],["assets/optic-d/26.webp",1883320],["assets/optic-d/27.webp",2521738]],"optic-d-7.bin":[["assets/optic-d/28.webp",651244],["assets/optic-d/29.webp",1320642],["assets/optic-d/30.webp",2008788],["assets/optic-d/31.webp",2724072]],"optic-d-8.bin":[["assets/optic-d/32.webp",776704],["assets/optic-d/33.webp",1586610],["assets/optic-d/34.webp",2466074],["assets/optic-d/35.webp",3399560]]}, pending=new Map()
 async function read(file,rows,tasks){
  let done=0
  try{
   const res=await fetchMotion(file)
   if(!res.ok)throw Error(file)
   const reader=res.body?.getReader(), chunks=[]
   let total=0,base=0
   for(;;){
    const next=reader?await reader.read():{value:new Uint8Array(await res.arrayBuffer())}
    if(next.done)break
    chunks.push(next.value);total+=next.value.length
    if(total>=rows[done][1]){
     const data=new Blob(chunks);chunks.length=0
     let end=base
     while(done<rows.length&&total>=rows[done][1]){
      const stop=rows[done][1]
      tasks[done++].resolve(data.slice(end-base,stop-base,'image/webp'))
      end=stop
     }
     if(done===rows.length)return
     chunks.push(data.slice(end-base));base=end
    }
    if(!reader)break
   }
   throw Error('Incomplete animation '+file)
  }catch(error){
   pending.delete(file)
   for(const t of tasks.slice(done))t.reject(error)
  }
 }
 function start(file){
  if(pending.has(file))return pending.get(file)
  const rows=table[file], tasks=rows.map(()=>{
   const t={}
   t.ready=new Promise((yes,no)=>{t.resolve=yes;t.reject=no})
   t.ready.catch(()=>{})
   return t
  })
  pending.set(file,tasks)
  read(file,rows,tasks)
  return tasks
 }
 const index=new Map()
 for(const [file,rows] of Object.entries(table))rows.forEach(([url],i)=>index.set(url,[file,i]))
 function get(url){
  const [file,i]=index.get(url.split('?')[0])
  return start(file)[i].ready
 }
 async function image(pic,url){
  let src
  try{
   src=URL.createObjectURL(await get(url));pic.src=src
   await pic.decode()
  }catch{if(!pic.naturalWidth)pic.onerror?.()}
  finally{if(src)URL.revokeObjectURL(src)}
 }
 return {get,image}
})()
;
const one = s => document.querySelector(s)
const all = s => document.querySelectorAll(s)
const motion = motionChoice.media
const header = one('header')
const menu = one('#menu')

function toggleMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = () => toggleMenu(!header.classList.contains('open'))
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
header.addEventListener('focusout', e => { if (!header.contains(e.relatedTarget)) toggleMenu(false) })
let frame = 0
function update(){
  frame = 0
  header.classList.toggle('solid', scrollY > 36)
}
function requestUpdate(){ if(!frame) frame=requestAnimationFrame(update) }
addEventListener('scroll',requestUpdate,{passive:true})
addEventListener('resize', requestUpdate)
motion.addEventListener('change',update)
update()

const rail = one('.rail')
if (rail) {
  const end = () => rail.scrollWidth - rail.clientWidth
  const second = () => rail.scrollLeft > end()/2
  function go(next){
    rail.scrollTo({left:next?end():0, behavior:motion.matches?'instant':'smooth'})
  }
  rail.addEventListener('scroll', () => {
    const value = second()?'02':'01'
    if (one('.count b').textContent !== value) one('.count b').textContent=value
  }, {passive:true})
  all('.care .controls button').forEach(btn => btn.onclick = () => go(!second()))
  rail.onkeydown = e => {
    if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
      e.preventDefault()
      go(e.key==='ArrowRight')
    }
  }
}
const options=all('[data-treatment]')
function choose(id) {
  document.body.dataset.topic=id
  options.forEach(button => {
    const selected=button.dataset.treatment===id
    button.setAttribute('aria-pressed', String(selected))
    document.getElementById(button.getAttribute('aria-controls')).hidden=!selected
  })
}
if (options.length) {
  function fromHash(){
    if (['#bridge','#implant'].includes(location.hash)) choose(location.hash.slice(1))
    if(location.hash==='#prices'&&history.state?.choice)choose(history.state.choice)
  }
  fromHash()
  addEventListener('hashchange',fromHash)
  options.forEach(button => button.onclick = () => {
    const id=button.dataset.treatment
    choose(id)
    try { history.replaceState(null,'','#'+id) } catch { location.hash=id }
  })
}

if (options.length) {
  document.querySelectorAll('nav a[href^="treatment.html?v=73#"]').forEach(a => a.addEventListener('click', e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
    e.preventDefault()
    choose(a.hash.slice(1))
    history.replaceState(null,'',a.hash)
    document.querySelector('.rewind').click()
  }))
}

if(options.length){
  all('a[href="#prices"]').forEach(link=>link.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
    e.preventDefault()
    history.pushState({choice:document.body.dataset.topic},'', '#prices')
    one('#prices').scrollIntoView({behavior:motion.matches?'instant':'smooth'})
  }))
}

;
const heroPainted=new Promise(resolve=>{
 const finish=()=>{
   clearTimeout(deadline)
   for(const event of events)removeEventListener(event,finish)
   resolve()
 }
 const events=['scroll','touchstart','wheel','keydown','hashchange']
 const deadline=setTimeout(finish,1800)
 if(scrollY||location.hash||!window.heroStream)return finish()
 for(const event of events)addEventListener(event,finish,{passive:true})
 window.heroStream.addEventListener('playing',finish,{once:true})
 addEventListener('prism-ready',finish,{once:true})
})
// Three synchronized panels in one silent video: glass, porcelain, and their alpha.
// The CPU never reads back pixels. One shader also performs the moving mirror reveal.
;(()=>{
 const twin=document.querySelector('.twin')
 if(!twin)return
 const v=window.heroStream||document.createElement('video'),layer=document.createElement('canvas')
 const images=twin.querySelectorAll('img')
 const small=innerWidth<=720,stillURL='twin-still.webp'
 const source=''+(small?'prism-m60':'prism60')+'.mp4'
 const fallback='twin'+(small?'-small':'')+'.webp'
 const quiet=motionChoice.media
 const optical=window.optics={polish:1.12,x:.5,y:.5,r:0}
 // One decoder for the whole loop. Never swap sources mid-turn on slow links.
 const save=!!motionChoice.save
 let gl,program,tex,scan,progress,parallel,visible=true,running=false,failed=false,af=0,ready=false,last=0,timeout
 const setPictures=url=>{for(const img of images)if(img.getAttribute('src')!==url)img.src=url}
 function stop(){
  running=false;clearTimeout(timeout);cancelAnimationFrame(af);af=0;v.pause()
 }
 function backup(){
  if(failed)return
  failed=true;stop();stream?.close();stream=null
  optical.source='webp'
  layer.hidden=true;twin.classList.remove('live60')
  v.removeAttribute('src');v.load()
  setPictures(quiet.matches||save?stillURL:fallback)
 }
 function texture(){
   const value=gl.createTexture()
   gl.bindTexture(gl.TEXTURE_2D,value)
   for(const name of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,name,gl.LINEAR)
   for(const name of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,name,gl.CLAMP_TO_EDGE)
   return value
 }
 function prepare(){
  if(location.protocol==='file:')return false
  v.muted=v.defaultMuted=v.loop=v.playsInline=true
  v.setAttribute('muted','');v.setAttribute('playsinline','')
  v.className='prism-stream';v.disablePictureInPicture=true
  v.addEventListener('error',()=>{if(v.hasAttribute('src'))direct()})
  v.preload='auto'
  if(!window.prismFetch&&!v.hasAttribute('src'))v.src=source
  gl=layer.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,stencil:false,depth:false,powerPreference:'low-power'})
  if(!gl)return false
  const vertex='attribute vec2 p;varying vec2 uv;void main(){gl_Position=vec4(p,0.,1.);uv=.5+.5*vec2(p.x,-p.y);}'
  const fragment=`precision highp float;
   varying vec2 uv;
   uniform sampler2D frame;
   uniform vec4 mirror;
   uniform float edge;
   void main(){
    vec2 coord=vec2(uv.x/3.,uv.y);
    float a=texture2D(frame,coord+vec2(2./3.,0.)).r;
    a=clamp((a-.018)/.964,0.,1.);
    if(a<.001){gl_FragColor=vec4(0.);return;}
    vec2 delta=uv-mirror.xy;
    delta.x*=.8;
    float reveal=mirror.z>0.?1.-smoothstep(mirror.z-mirror.w,mirror.z+mirror.w,length(delta)):0.;
    float k=max(reveal,smoothstep(edge-.06,edge+.04,dot(uv,vec2(.216,.784))));
    vec3 glass=texture2D(frame,coord).rgb;
    vec3 porcelain=texture2D(frame,coord+vec2(1./3.,0.)).rgb;
    gl_FragColor=vec4(mix(glass,porcelain,k)*a,a);
   }`
  program=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,src);gl.compileShader(shader)
    gl.attachShader(program,shader);gl.deleteShader(shader)
  }
  parallel=gl.getExtension('KHR_parallel_shader_compile')
  gl.linkProgram(program)
  layer.className='crystal60'
  layer.width=small?352:544;layer.height=small?440:680
  layer.addEventListener('webglcontextlost',backup)
  twin.prepend(v);twin.append(layer)
  return true
 }
 function bindProgram(){
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false
  gl.useProgram(program)
  const pos=gl.getAttribLocation(program,'p')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
  scan=gl.getUniformLocation(program,'mirror');progress=gl.getUniformLocation(program,'edge')

  tex=texture()
  gl.viewport(0,0,layer.width,layer.height)
  return true
 }
 // Alternate renderer for browsers that suspend inline playback. The two
 // bundled, silent AVC files have a single contiguous 60 Hz track each.
 // Decode the original packets, including B-frame order. Keep a short queue.
 function decodeLoop(){
  const frames=[]
  let received=0,complete=false,decoder,packets=[],sent=0,consumed=0,epoch=null,closed=false,started=0
  const abort=new AbortController()
  function close(){
   closed=true;abort.abort()
   if(decoder&&decoder.state!=='closed')decoder.close()
   for(const frame of frames)frame.close()
   frames.length=packets.length=0
  }
  function fill(){
   if(!decoder||closed||!running)return
   while(sent-consumed<12){
    const p=packets[sent%packets.length]
    if(p.end>received)return
    decoder.decode(new EncodedVideoChunk({type:p.type,timestamp:Math.round((sent+p.shift)*1e6/60),data:p.data}))
    sent++
   }
  }
  function next(t){
   if(!started)started=t
   if(!frames.length){
    if(t-started>(complete?1800:12000))backup()
    return
   }
   started=t
   if(epoch===null)epoch=t-consumed*1000/60
   const target=Math.round((t-epoch)*.06)
   if(target<consumed)return
   // Skip stale presentations after a long main-thread pause, never decode a burst.
   if(target-consumed>=frames.length)epoch=t-consumed*1000/60
   else while(consumed<target&&frames.length>1){frames.shift().close();consumed++}
   const frame=frames.shift()
   try{
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,frame)
    optical.frame=consumed++%packets.length
   }finally{frame.close()}
   fill()
   return true
  }
  async function load(){
   const early=await window.prismFetch
   window.prismFetch=null
   const res=early?.ok?early:await fetchMotion(source,{signal:abort.signal,priority:'high'})
   if(!res.ok)throw Error('Missing stream')
   const length=Number(res.headers.get('content-length'))
   if(!res.body||length<8192||length>8*1024*1024){
     const bytes=new Uint8Array(await res.arrayBuffer())
     if(closed)return
     received=bytes.length;complete=true;configure(bytes)
     return
   }
   const reader=res.body.getReader(),data=new Uint8Array(length)
   abort.signal.addEventListener('abort',()=>reader.cancel().catch(()=>{}),{once:true})
   while(!closed){
     const {done,value}=await reader.read()
     if(done||closed)break
     data.set(value,received);received+=value.length
     if(!decoder&&received>=8192)configure(data)
     else fill()
   }
   if(received!==length)throw Error('Incomplete stream')
   complete=true
  }
  function configure(data){
   const view=new DataView(data.buffer),read=i=>view.getUint32(i)
   const head=new TextDecoder('latin1').decode(data.subarray(0,8192))
   function table(tag){
    const pos=head.indexOf(tag)
    if(pos<4)throw Error('Missing video table')
    return pos+8
   }
   const avc=table('avcC')-4,sz=table('stsz'),keys=table('stss'),ct=table('ctts')
   const description=data.slice(avc,avc+read(avc-8)-8)
   const codec='avc1.'+Array.from(description.slice(1,4),n=>n.toString(16).padStart(2,'0')).join('')
   let offset=read(table('stco')+4),sync=0,run=0,left=0,delay
   const n=read(sz+4),unit=read(table('stts')+8)
   if(n!==(small?300:360)||!unit||read(sz)!==0)throw Error('Unexpected track')
   for(let i=0;i<n;i++){
    if(!left){left=read(ct+4+run*8);delay=read(ct+8+run*8)/unit;run++}
    left--
    const size=read(sz+8+i*4),key=sync<read(keys)&&read(keys+4+sync*4)===i+1
    if(key)sync++
    if(!size||offset+size>data.length)throw Error('Incomplete stream')
    packets.push({type:key?'key':'delta',shift:delay,end:offset+size,data:data.subarray(offset,offset+size)})
    offset+=size
   }
   decoder=new VideoDecoder({output:f=>{if(closed)f.close();else frames.push(f)},error:backup})
   decoder.configure({codec,description,codedWidth:layer.width*3,codedHeight:layer.height})
   started=0;fill()
  }
  load().catch(()=>{if(!closed)backup()})
  return {close,next,resume(){epoch=null;started=0;fill()}}
 }

 let stream=null
 function direct(){
   if(stream||failed||!running)return
   if(!window.VideoDecoder||!window.EncodedVideoChunk||!gl||gl.isContextLost())return backup()
   clearTimeout(timeout)
   optical.source='webcodecs'
   stream=decodeLoop()
   v.pause();v.removeAttribute('src');v.load()
 }
 let uploadedTime=-1, advancedAt=0, lastCheck=-1
 // Some in-app players accept play() but never advance their clock.
 function watch(t){
   if(stream)return
   if(v.currentTime!==lastCheck){lastCheck=v.currentTime;advancedAt=t;return}
   if(!advancedAt){advancedAt=t;return}
   if(t-advancedAt>(v.readyState>=2?550:4800))direct()
 }
 function paint(t){
  af=0
  if(!running)return
  watch(t)
  if(failed)return
  if(!tex){
   if(parallel&&!gl.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR)){af=requestAnimationFrame(paint);return}
   if(!bindProgram())return backup()
  }
  if((stream||v.readyState>=2&&v.videoWidth)&&t-last>=9.5){
   last=t
   try{
    if(stream){
      const changed=stream.next(t)
      if(failed)return
      if(!changed&&!ready){af=requestAnimationFrame(paint);return}
    }else if(uploadedTime!==v.currentTime||!ready){
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v)
      uploadedTime=v.currentTime
    }
    gl.uniform4f(scan,optical.x,optical.y,optical.r,1/layer.height)
    gl.uniform1f(progress,optical.polish)
    gl.drawArrays(gl.TRIANGLES,0,3)
    if(!stream)optical.frame=Math.round(v.currentTime*60)
    if(!ready){
      if(gl.getError()!==gl.NO_ERROR)return backup()
      clearTimeout(timeout);ready=true;twin.classList.add('live60')
      if(stream)window.dispatchEvent(new Event('prism-ready'))
    }
   }catch{return backup()}
  }
  af=requestAnimationFrame(paint)
 }
 function sync(){
  const still=quiet.matches||save
  if(failed){setPictures(still?stillURL:fallback);return}
  if(still||!visible||optical.covered||document.hidden){
    stop()
    if(still){ready=false;twin.classList.remove('live60');setPictures(stillURL)}
    return
  }
  if(running)return

  try{
   if(!gl&&!prepare())return backup()
   advancedAt=0;running=true
   if(stream)stream.resume()
   else if(window.prismFetch)direct()
   else{
    optical.source='inline'
    if(!ready)timeout=setTimeout(direct,10000)
    try{v.play()?.catch(e=>{if(running&&e.name!=='AbortError'&&!document.hidden)direct()})}catch{direct()}
   }
   af=requestAnimationFrame(paint)
  }catch{backup()}
 }
 optical.sync=sync
 function resume(){
   if(stream||!running||!v.paused||failed||document.hidden)return
   v.play()?.catch(()=>{if(running&&!document.hidden)direct()})
 }
 document.addEventListener('pointerdown',resume,{passive:true})
 document.addEventListener('keydown',resume)
 quiet.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 addEventListener('pageshow',sync)
 addEventListener('pagehide',stop)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(twin)
 sync()
})()

;
(() => {
 const $=s=>document.querySelector(s)
 const $$=s=>Array.from(document.querySelectorAll(s))
 const clamp=x=>Math.max(0,Math.min(x,1))
 const ease=x=>clamp(x)**2*(3-2*clamp(x))
 const low=motionChoice.media
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
   if (e.isIntersecting) { e.target.classList.remove('waiting'); reveal.unobserve(e.target) }
 }),{rootMargin:'0px 0px -4%'})
 $$('.g-head,.docintro,.doc,.prices h2,.switch,.places>div,.footgrid>div:first-child,.faq-inner h2,details,.bottom').forEach((node,i)=>{
   if(node.getBoundingClientRect().top<innerHeight||low.matches)return
   node.classList.add('waiting','reveal')
   if(node.matches('.doc,.places>div,details'))node.style.transitionDelay=(i%3)*.06+'s'
   reveal.observe(node)
 })
 const land=$('.land')
 if(!land) return
 const rail=$('.rail')
 const focus=()=>{
   const selected=rail.scrollLeft>(rail.scrollWidth-rail.clientWidth)/2?1:0
   $$('.slide').forEach((s,i)=>s.classList.toggle('focus',selected===i))
 }
 rail.addEventListener('scroll',focus,{passive:true});focus()
 const hero=$('.hero'),gem=$('.tooth')
 const sky=$('.sky'),pearl=$('.tooth .pearl'),mist=$('.mist'),care=$('.care'),body=$('.care-body')
 const copy=$$('.hero .lead,.side,.hero-bottom'),links=$$('.hero-action,.hero-bottom')
 let zoom=1,grow=1,lastT=-1,covered=false
 function camera(){
   sky.style.transform='translate3d('+(-x*.5)+'px,'+(-y*.5)+'px,0) scale('+zoom+')'
   gem.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) scale('+grow+')'
 }
 const canvas=$('.breeze'),ctx=canvas.getContext('2d')
 let w,h,travel,overflow=0,hold=0,frame=0,x=0,y=0,tx=0,ty=0,vis=false,prev=0,paint=0
 const seeds = Array.from({length:44},(_,i)=>({
   x:Math.random(),y:Math.random(),r:(i%11===0?3.6:1.7)*Math.random()+.45,s:.5+Math.random()*1.2,phase:Math.random()*6.28
 }))
 function light(t){
  ctx.clearRect(0,h*.2,w,h*.8)
  ctx.fillStyle='#fff8ce'
  for(const p of seeds){
   const u=((p.x+ t*.009*p.s)%1.15-.075)*w + 30*Math.sin(t*.25+p.phase)
   const v=(.91-(p.y+t*.014*p.s)%.66)*h+16*Math.sin(p.phase+t*.56)
   if(u<w*.31&&v<h*.68)continue
   const a=(.6+.4*Math.cos(t*1.5+p.phase))*clamp((.91-v/h)*8)*clamp((v/h-.24)*5)
   ctx.beginPath();ctx.arc(u,v,p.r,0,Math.PI*2)
   ctx.globalAlpha=.67*a;ctx.fill()
   ctx.beginPath();ctx.arc(u,v,p.r*2.2,0,Math.PI*2)
   ctx.globalAlpha=.1*a;ctx.fill()
  }
 }
 function animate(now){
  frame=0
  if(!vis||covered||low.matches||document.hidden)return
  const dt=Math.min(50,now-prev);prev=now
  const k=1-Math.exp(-dt/160)
  if(Math.abs(tx-x)>.03||Math.abs(ty-y)>.03){
   x+=(tx-x)*k;y+=(ty-y)*k
   // Scroll and parallax use the same camera. Commit once if their
   // callbacks land on the same frame.
   if(!scheduled)camera()
  }
  if(now-paint>=9.5){light(now/1000);paint=now}
  run()
 }
 function run(){if(vis&&!covered&&!frame&&!low.matches&&!document.hidden)frame=requestAnimationFrame(animate)}
 document.addEventListener('visibilitychange',run)
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;run()}).observe(land)
 hero.addEventListener('pointermove',e=>{
   if (e.pointerType!=='mouse')return
   tx=(e.clientX/w-.5)*27;ty=(e.clientY/h-.5)*18;run()
 })
 hero.addEventListener('pointerleave',()=>{tx=0;ty=0})
 function size(){
   w=hero.clientWidth;h=hero.clientHeight;travel=land.offsetHeight-h
   const style=getComputedStyle(hero)
   hold=parseFloat(style.getPropertyValue('--hold'))||0
   // Let a tall offer scroll into view before starting the transition.
   overflow=hold?Math.max(0,h-parseFloat(style.minHeight)):0
   hero.style.top=-overflow+'px'
   // The diffuse particles occupy only the lower 80% of the hero.
   const dpr=Math.min(1.25,devicePixelRatio,1440/w)
   canvas.width=w*dpr;canvas.height=h*.8*dpr
   ctx.setTransform(dpr,0,0,dpr,0,-h*.2*dpr)
   lastT=prevCopy=prevCover=-1;sync();run()
 }
 const twinLive=gem.querySelector('.twin')
 let scheduled=false,prevCopy=-1,prevCover=-1
 function sync(){
  scheduled=false
  const t=low.matches||travel<=0?0:clamp((scrollY-overflow)/travel)
  if(lastT===t){camera();return}
  lastT=t
  if(covered!==(t>=.957)){
    covered=t>=.957
    if(window.optics){optics.covered=covered;optics.sync()}
    // The opaque mist covers the sky. Retain the existing textures on reverse scroll.
  }
  mist.style.opacity=ease((t-.617)/.34)
  const words=1-ease((t-hold)/(.56-hold))
  if(prevCopy!==words){
    prevCopy=words
    const shift='0 '+(-65*Math.max(0,Math.min(t,.56)-hold))+'px'
    for(const el of copy){
      el.style.opacity=words
      el.style.translate=shift
    }
  }
  const fallback=!twinLive?.classList.contains('live60')
  if(fallback){
    gem.classList.toggle('polishing',t>0)
    pearl.style.maskImage=t>=.58?'none':''
  }
  const edge=1.12-1.26*ease(t/.58)
  if(window.optics)window.optics.polish=edge
  if(fallback)pearl.style.setProperty('--polish',edge*100+'%')
  grow=1+t*.24+ease((t-.5)*2)*1.45
  zoom=1+.18*t
  camera();run()
  const hidden=t>.52
  for(const link of links)if(link.inert!==hidden)link.inert=hidden
  const unveil=low.matches||travel<=0?1:ease((t-.552)/.438)
  // Restrict the camera move to the cover, not every descendant of the rail.
  if(prevCover===unveil)return
  prevCover=unveil
  if(!low.matches&&innerHeight>=561&&travel>0){
    body.style.transform='translate3d(0,'+((1-unveil)*60)+'svh,0)'
    body.style.borderTopLeftRadius=body.style.borderTopRightRadius=Math.max(.1,(1-unveil)*72)+'px'
  }else{
    body.style.transform=body.style.borderTopLeftRadius=body.style.borderTopRightRadius=''
  }
  care.style.pointerEvents=unveil<.3?'none':''

 }
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sync)}},{passive:true})
 low.addEventListener('change',size)
 const observer=new ResizeObserver(size)
 observer.observe(land);observer.observe(hero)
 size()
})();


;
;(()=>{
 const $=s=>document.querySelector(s)
 const cut=x=>Math.max(0,Math.min(x,1))
 const ease=x=>cut(x)**2*(3-2*cut(x))
 const narrow=matchMedia('(max-width:800px) and (orientation:portrait),(max-aspect-ratio:4/5)')
 const reduced=motionChoice.media
 if(!$('.ocean')){
  // A scroll over the cards is not a request for the next page.
  // Only warm it after deliberate pointer or keyboard interest.
  if(!motionChoice.save&&!/2g|3g/.test(navigator.connection?.effectiveType||'')){
   const rail=$('.rail')
   let timer=0,ready=false
   function cancel(){clearTimeout(timer);timer=0}
   function warm(){
    if(ready||timer)return
    timer=setTimeout(()=>{
     timer=0
     if(document.hidden||!rail.querySelector('.slide:is(:hover,:focus-visible)'))return
     ready=true
     removeEventListener('scroll',cancel)
     for(const url of ['treatment.html?v=73','treatment.css?v=73','treatment.js?v=73','bay.webp','crown.webp']){
      const link=document.createElement('link')
      link.rel='prefetch';link.href=url;link.fetchPriority='low'
      document.head.append(link)
     }
    },320)
   }
   addEventListener('scroll',cancel,{passive:true})
   rail?.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')warm()},{passive:true})
   rail?.addEventListener('focusin',warm)
   rail?.addEventListener('pointerleave',cancel)
  }
  let leaving=false
  for(const card of document.querySelectorAll('.slide'))card.addEventListener('click',e=>{
   if(reduced.matches||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!card.animate)return
   e.preventDefault()
   if(leaving)return
   leaving=true
   const r=card.getBoundingClientRect(),img=card.querySelector('canvas.live')||card.querySelector('img'),p=img.getBoundingClientRect()
   const fly=document.createElement('div');fly.className='sea-flight'
   const live=card.querySelector('canvas.live'),picture=live?document.createElement('canvas'):img.cloneNode(true)
   if(live){picture.width=picture.height=live.width;picture.getContext('2d').drawImage(live,0,0)}
   Object.assign(fly.style,{position:'fixed',inset:'0',zIndex:50,background:'linear-gradient(90deg,#eff9ffad,transparent 65%),url(bay.webp) center/cover'})
   fly.style.background=narrow.matches?'linear-gradient(90deg,#eef8ffc4,transparent 68%),url(bay.webp) 78% center/auto 100%':'linear-gradient(90deg,#eef8ffc4,transparent 68%),url(bay.webp) center/100% 100%'
   picture.style.cssText='position:absolute;object-fit:contain;inset:0'
   fly.append(picture);document.body.append(fly)
   const config={duration:710,easing:'cubic-bezier(.54,0,.14,1)',fill:'both'}
   const opening=fly.animate([{clipPath:'inset('+r.top+'px '+(innerWidth-r.right)+'px '+(innerHeight-r.bottom)+'px '+r.left+'px round 26px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)'}],config)
   const low=narrow.matches&&innerHeight<=720,short=!narrow.matches&&innerHeight<=560
   const sz=narrow.matches?Math.min(innerHeight*(low?.34:.39),innerWidth*.87):short?innerHeight*.61:Math.min(innerHeight*.74,innerWidth*.47,1050)
   picture.style.width=picture.style.height=sz+'px'
   picture.style.transformOrigin='0 0'
   picture.animate([{transform:'translate3d('+p.x+'px,'+p.y+'px,0) scale('+(p.width/sz)+','+(p.height/sz)+')'},{transform:'translate3d('+(innerWidth*(narrow.matches?.5:.74)-sz*.5)+'px,'+(innerHeight*(narrow.matches?(low?.60:.59):short?.48:.495)-sz*.5)+'px,0) scale(1,1)'}],config)
   if(card.hash==='#bridge'){
    const single=new Image()
    single.src='crown.webp'
    single.style.cssText="position:absolute;width:"+sz+"px;height:"+sz+"px;left:"+(innerWidth*(narrow.matches?.5:.74)-sz*.5)+"px;top:"+(innerHeight*(narrow.matches?(low?.60:.59):short?.48:.495)-sz*.5)+"px"
    fly.append(single)
    picture.animate([{opacity:1},{offset:.45,opacity:1},{opacity:0}],config)
    single.animate([{opacity:0,scale:.47},{offset:.45,opacity:0,scale:.47},{opacity:1,scale:1}],config)
   }else if(live){
    const start=Number(live.dataset.frame)
    const draw=film(picture,(card===document.querySelector('.slide')?'i':'p')+picture.width,48,false,true)
    function settle(){
     const t=Math.min(1,opening.currentTime/config.duration)
     draw(start*(1-ease(t)))
     if(t<1&&fly.isConnected)requestAnimationFrame(settle)
    }
    settle()
   }
   opening.finished.then(()=>location.assign(card.href))
  })
  addEventListener('pageshow',()=>{$('.sea-flight')?.remove();leaving=false})
  return
 }
})();
const poses=(()=>{
 let pool,serial=0,workerOK=location.protocol!=='file:'&&!!window.Worker&&!!window.createImageBitmap
 const requests=new Map()
 function dropWorker(){
   workerOK=false
   pool?.terminate();pool=null
   for(const task of requests.values()){
     clearTimeout(task.record.guard)
     task.basic()
   }
   requests.clear()
 }
 function release(sheet){
   clearTimeout(sheet?.guard)
   sheet?.image?.close?.();if(sheet?.tiles){for(const tile of sheet.tiles)tile.close();sheet.tiles=null}
   if(sheet?.id&&requests.delete(sheet.id))pool?.postMessage({id:sheet.id,stop:true})
 }
 function load(url,w,h,cols,count,notify){
   const record={id:++serial}
   function basic(){
     const img=new Image()
     record.image=img
     img.decoding='async'
     const show=()=>{if(img.naturalWidth){record.decoded=true;notify()}}
     img.onload=()=>img.decode().then(show,show)
     motionBank.image(img,url)
   }
   if(workerOK){
     try{
       if(!pool){
         pool=window.cardWorker||new Worker('poses.js?v=73');window.cardWorker=null
         pool.onmessage=({data:{id,frames,sheet}})=>{
           const task=requests.get(id);requests.delete(id)
           if(!task){sheet?.close();frames?.forEach(t=>t.close());return}
           clearTimeout(task.record.guard)
           if(sheet){task.record.image=sheet;task.record.decoded=true;task.notify();return}
           if(!frames){task.basic();return}
           task.record.tiles=frames;task.record.decoded=true;task.notify()
         }
         pool.onerror=pool.onmessageerror=dropWorker
       }
       requests.set(record.id,{record,notify,basic})
       record.guard=setTimeout(()=>{if(requests.has(record.id))dropWorker()},12000)
       pool.postMessage({sheet:true,id:record.id,url,w,h,cols,count})
     }catch{if(requests.has(record.id))dropWorker();else{workerOK=false;basic()}}
   }else basic()
   return record
 }
 function draw(ctx,item,i,cols,w,h){
   if(item.tiles)ctx.drawImage(item.tiles[i],0,0)
   else ctx.drawImage(item.image,(i%cols)*w,Math.floor(i/cols)*h,w,h,0,0,w,h)
 }
 const warmed=new Set()
 function prefetch(url){
   if(motionChoice.save||warmed.has(url))return
   warmed.add(url)
   if(pool)pool.postMessage({prefetch:true,url})
   else motionBank.get(url).catch(()=>warmed.delete(url))
 }
 return {load,release,draw,prefetch}
})()
// A small sliding window of decoded sheets. Paint on demand, including a cold deep-link.
function film(canvas,dir,count,highlight=false,continuous=highlight,shadow=null){
 const frames=new Map, ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 const cast=shadow||(dir.startsWith('bridge')?softShadow(canvas,'bridge'):null)
 let lastSheet=-1,lastDirection=0,light=null
 let target=-1,last=-1
 function present(){
  if(target<0||target===last)return
  const i=Math.floor(target),a=frames.get(i>>3),b=frames.get((i+1)>>3)
  if(!a?.decoded)return
  // Blend only adjacent, closely spaced views of a continuous turn, in premultiplied alpha.
  // Exact integer positions remain unblended.
  const f=b?.decoded?target-i:0
  if(i+f===last&&!highlight)return
  ctx.clearRect(0,0,w,h)
  ctx.globalAlpha=1-f
  poses.draw(ctx,a,i%8,4,w,h)
  if(f){
    ctx.globalCompositeOperation='lighter'
    ctx.globalAlpha=f
    poses.draw(ctx,b,(i+1)%8,4,w,h)
    ctx.globalCompositeOperation='source-over'
    ctx.globalAlpha=1
  }
  // Source-atop preserves every alpha value of the actual, currently drawn model.
  if(highlight){
    const x=(target/(count-1)*1.28-.14)*w
    if(!light){
      light=ctx.createLinearGradient(-w*.17,h*.42,w*.17,h*.53)
      light.addColorStop(0,'#cdedff00')
      light.addColorStop(.46,'#ecfbff26')
      light.addColorStop(.56,'#ffffff64')
      light.addColorStop(.63,'#ffffff26')
      light.addColorStop(1,'#cdedff00')
    }
    ctx.translate(x,0)
    ctx.globalCompositeOperation='source-atop'
    ctx.fillStyle=light
    ctx.fillRect(-x,0,w,h)
    ctx.resetTransform()
    ctx.globalCompositeOperation='source-over'
  }
  cast?.()
  last=i+f
  const pose=String(Math.round(last))
  if(canvas.dataset.frame!==pose)canvas.dataset.frame=pose
  if(!canvas.classList.contains('live'))canvas.classList.add('live')
 }
 function load(j){
  if(j<0||j*8>=count||frames.has(j))return
  frames.set(j,poses.load('assets/'+dir+'/'+j+'.webp',w,h,4,Math.min(8,count-j*8),present))
 }
 function draw(k){
  const next=Math.min(count-1,Math.max(0,continuous?k:Math.round(k)))
  if(next===target)return
  target=next
  const index=target>>3
  // Lead in the direction of travel, including reverse scroll and card turnarounds.
  const direction=last>=0&&next<last?-1:1
  // Sliding window changes only at an atlas boundary or a reversal.
  if(index!==lastSheet||direction!==lastDirection){
    lastSheet=index;lastDirection=direction
    load(index)
    load(index+direction)
    load(index-direction)
    const ahead=dir!=='macro'&&!motionChoice.save?2:1
    if(ahead>1)load(index+direction*2)
    for(const j of frames.keys()){
      const d=(j-index)*direction
      if(d < -1||d>ahead){poses.release(frames.get(j));frames.delete(j)}
    }
  }
  present()
 }
 // Only the displayed pose is needed while the card is below the fold.
 // Start the surrounding sliding window when motion actually begins.
 draw.stage=pose=>{
   if(target>=0)return
   target=pose
   const i=Math.floor(pose)
   load(i>>3)
   if(i!==pose)load((i+1)>>3)
   present()
 }
 draw.warm=pose=>{
  const idx=Math.max(0,Math.round(pose))>>3
  load(idx)
  if(!motionChoice.save)load(idx+1)
 }
 draw.clear=()=>{lastSheet=-1;for(const item of frames.values())poses.release(item);frames.clear();target=last=-1}
 return draw
}

// Cast a soft shadow from the actual animated alpha on a dedicated surface.
// Only the diffuse mask uses a coarser grid. The visible image is untouched.
function softShadow(image,kind){
 const quote=kind==='quote',price=kind==='price'
 const shadow=document.createElement('canvas')
 shadow.className=quote||kind==='bridge'?'penumbra':'turn penumbra'
 shadow.setAttribute('aria-hidden','true')
 const ctx=shadow.getContext('2d')
 if(!ctx)return ()=>{}
 image.after(shadow)
 const host=quote?image.parentElement:image
 let width=0,height=0,unit=0
 const margin=quote?80:58
 const size=()=>{
   const w=image.clientWidth,h=image.clientHeight
   if(!w||!h){width=0;return}
   if(w*.4===width&&h*.4===height&&shadow.style.left===image.offsetLeft-margin+'px'&&shadow.style.top===image.offsetTop-margin+'px')return
   unit=.4
   width=w*unit;height=h*unit
   shadow.width=Math.ceil(width+margin*unit*2)
   shadow.height=Math.ceil(height+margin*unit*2)
   Object.assign(shadow.style,{
     padding:'0',margin:'0',inset:'auto',left:image.offsetLeft-margin+'px',top:image.offsetTop-margin+'px',
     width:w+2*margin+'px',height:h+2*margin+'px',
     objectFit:'fill',filter:'none',pointerEvents:'none'
   })
 }
 new ResizeObserver(size).observe(image)
 return ()=>{
   if(!width)return
   const edge=margin*unit,offset=shadow.width*2
   const factor=Math.min(width/image.width,height/image.height)
   const w=image.width*factor,h=image.height*factor
   ctx.clearRect(0,0,shadow.width,shadow.height)
   function cast(color,x,y,blur){
     ctx.shadowColor=color
     ctx.shadowBlur=blur*2*unit
     ctx.shadowOffsetX=offset+x*unit
     ctx.shadowOffsetY=y*unit
     ctx.drawImage(image,edge+(width-w)*.5-offset,edge+(height-h)*.5,w,h)
   }
   if(quote){
     cast('#b9f0ff35',0,0,22)
     cast('#061c3866',0,18,14)
   }else if(kind==='bridge')cast('#1b335621',0,18,16)
   else if(price)cast('#12283a3b',8,16,14)
   else cast('#09223547',7,18,14)
   if(!host.classList.contains('cast')){
     host.classList.add('cast')
     shadow.classList.add('lit-shadow')
   }
 }
}

;
;(()=>{
 const $=s=>document.querySelector(s),low=motionChoice.media
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 const tool=document.createElement('div')
 tool.className='instrument'
 tool.setAttribute('aria-hidden','true')
 tool.innerHTML='<div class="reflector"><i></i></div>'
 document.body.append(tool)
 const root=document.documentElement,gem=$('.home .gem')
 const point={x:-1,y:-1}
 const cardStreamReady=!!window.cardWorker
 const probe=document.createElement('div'),pearl=$('.gem .pearl'),rim=$('.gem .scan-light')
 let lensW=0,lensH=0,pointChanged=false
 let hasLiveScan=()=>false,inside=false,touch=false,timer,work=0,opened=false,began=0,from=0,r=0,mask,place=[.5,.5]
 const hide=()=>{tool.classList.remove('press','testing');root.classList.remove('with-tool');inside=false;animate()}
 function animate(){if(!work&&gem)work=requestAnimationFrame(render)}
 if(gem){
  probe.className='probe';probe.append(document.createElement('i'));gem.append(probe)
  new ResizeObserver(([entry])=>{
   lensW=Math.round(entry.contentRect.width);lensH=Math.round(entry.contentRect.height)
  }).observe(gem)
  const twin=gem.querySelector('.twin')
  hasLiveScan=()=>twin.classList.contains('live60')
  const enamel=gem.querySelector('.enamel')
  enamel.style.setProperty('--contour','url("'+'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAAFUCAMAAADbHZNdAAABL1BMVEVMaXH///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////82C+reAAAAZHRSTlMAgJu1M0pkBA4ezOHx+wMBDP4GEhgrNEwHV3F9mBS8JvcbL6PcxkbzPONVYHB7louwI6bJv0LV3u7o+vZmjbL80+04UGv9dluRhqyhu8Xa0p2Bp+z05fi2zuLKwd/p79fm8vX5J7EsigAAAAlwSFlzAAAD6AAAA+gBtXtSawAADnZJREFUeJztnWdb2zwUhtUW6tC+SAkUCCPsvVMIowXCbtmjey/+/294L8uSLSu2M7BsiZznQ/vN6LpzniNZks9BCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEChNEWxxYYKaWcQhkc9muLL5psVCsEuiMNLGNVJgWPRmQmJ/IKYwGImh0Rau0SGGRWMmBFvxDs6hYcNgJKYnW7kmpxkWm0mHjkgI7shmYvzBXBo2DEZidu4p19wswzI61PaiUz8kBHdkO1+0OT9YLEycJw6NUhiMxPzCI66FeYZlcrqlq0iRII2E7cEXu1qm4wxigjs6i/sUBiOxtPiYa3GJYZmbbS1120g0ChKCO2wc3aXW2XiDGGdHRifnFlwSL5efcC2/ZFgW5p/29pS6uzQKEmyHR1d3qaf36bwYxPd3DskXhqZn55c4idWVZ1wrqwzL4lJ/31ZvDwsSpIGwEx49vVt9/UtCEMfhHCvT1tL69NHjJw6JtfXnXOtrDMvy2MB2fx8LEg1sQ2weNDz6+rcHxrwg3necc78wcYE8oxQ2N/7j2thkWCYGd8YGWJBoYBvs2IWGx8DYzqAbxG8OqHPuOekIQGwKr1+1c716zbCM704MsiDRwDaY24WGx+DELg/im+ND2zl2mDhMGoLCc8jL1bXN1+3t7bk7TzmGZW9mnAUJt02KrsGeXezwmBifYUF8e/32ZGH+KQ0Thwl7G6uPC5tlFpdX1jdeCTBELMNTM06QcNtkccrpo8exy+DE7vjMlBPEX799Oj1bXHpEw8Rhwt7GOJdayDjrkIPDk7Pzqw/vjwKB3N3lhqdokHDbFNMyDXHTB7PL+Mze1DAN4t/ff32+OF9++ZiGicOEvY1xLgKZUOXt55feHL89vbh89zGEx91drmwHCbdNic41aeEoOjyYXaaGyzk7iP/9/fnjy+XVyuoTGiYOE/Y2xrkIZEJVGLGfv3Vz/enzlz/lUCA0SLhttnpSSSOE42Dpw7HLMM95R+3Df959WF97RsPEYcLexjgXgUyohkb37edv33779cN9drRttvvSSCNEwMHSB7WLMOZc+eP7jc3nNEwcJuxtjHMRyIRqevLgjf38na/ff7ZH8XBtszOQQhohfhwsfTh2EXX06vV/NEwcJuxtjHMRyIRqdu7w+MZ+/u7vv2Ep1Web3UEvjZDUcOw4PAJCOtdOw8Rhwt7GOBeBTKjmF07eXt/az9/7V42HTWRv3EsjCZmGBOHwpY+7yjBxmLC3Mc5FIBOqpcWz00/fvtrPj0qpXOUpnkZaW9oyVoo49kJ50DBxmLC3Mc5FIBOql8vnF59/ff8d+XwxRFgamZ+dHirk1XsGh+KQ00cQE/Y2xrkIZEK1unJ1+eXHz7//qjxfJLI7OLa4MDc5OqLcM4RvAtWLgzFhb2Oci0AmVGvrH979GW6vmk8FInvjE+dnJ4cH+0XFaZV4m0AN4HChuG+pIplQbW68/1j7422Vp2YuL07fHr8pKU6r2F2WNoxD4iKQCdXrV0f1Pnv4v+fPnjx+9FRxWsWuW+6NI4BMqBp4eu715trqyyW1aZW4L/lsEygWHIr0amN9ZVltWsXCnpizCaQvjru7duWewb49Mbos1RdHAkCwtCdGl6Xa4lAPBFfsidW4bHygQHBH5Z6YxuGhfJrBLg/fnpjWUjnNYIFH9Ettc3gG+3honz2UA8ESDwPsohQIqeBhAg6FWRVnjeShLKvijs6ikTwUeYbYhimZyEMREEwNs2UgDzVACDPMtnk81ADBWWaYHeN4KJlmCA0Qaphd03gomWawEyDUMHum8VDhGYve7GKGqeXQ7IEDIexml5GGUQEE85tdJhpGBRBLuAtZ5V5GUwAh4l1I8wIkfiC46l3IJgNime0YAKI6QojhKSR2INjwFBI7EMvwFAJAZEGESAIgaoEQ0yeZuIFg0yeZuIFYpk8yAEQWRIgkACIJgEgCIJIAiCQAIgmASAIgao8yLdNXqnEfdmPT32VgS1USnEJIAiCqr4dYZmfV+C8QWWYDgbN/SQBE+Q0zy2jLKLiDiI1emSm4cUeMPodQcW3XMtkzAEQSAJEEQCQBkAS+p8IGz7tKvrgjBs+7aj6nssyddwFIIp9kWsZGiKKPdi1jgSj6rBsbO80oAkKMnWZU1cqwDPWMsu/+LUOBKKsMgQ1NIupKZeTNTCLqiqlYZnoGgCRXbidrZBL5+E5V8VBiZBI5ev/hSlV5WcvEJKKyhJnlff1vzMfdSovcYbc+hDmf/ystg0h4BRGDKqqorS2LhRIiZpTMUFx9mHhFZgxJI8orqWbdul1mpBHV1ZiJW9ltx4hCiOrrdWNW+2/bjFKZ6qtTE6c65JYhxVTVA0G0fmjJlHK7CQBBboFIEwoyJwEEsTRiRMnuRICQyqLudbU3eWA9EFBA2f+6GuAkqUS6ZKCKxhB1tUh6eI6paB3iNdHSLrsmBgQJzWW8Nmsz9bVKejApxN9+yGvEN1FfM60HlEJ8DarcVo1j9bVbe2CO8TIJb+bZv6RfLkkaCLJ9w9q99gotG7VZvCYPBBHsNATunhRyiTbdmZLMqZJxhka9XKKsnVlO65wqCHdkCiNuLqmtWWZVEAEN7+rtcJeCY5hs3/Bc4m+nWl+Q5AQQAS0R6+2BmB4Q5OUSf8PdOoKE983kIAKaZtbbJTNNICigj2jtO2oMBmXBQQS0Va23j2rKQJDUaZbvqFU9vbHbEXu9dzmIgMa7dXbaTR8I8rd1367l9Ib1Nfe6M3MQAa2Z6+zFrAEQ5CHhO2q7kYN3O997/bs5iIDm3fV169YDCBJ78DqnN6GDz5X//f354wtteu91eOcgAtq719XPXRsgyM2uzulN2OBz5eGpvd/ff32+OOcwKAsOYnK6RRZf+u18/f6z3SAgyN1R2woffG54am9mfPfrt0+nZxwGZcFBjA61yWJLv+3bb79+1JJW9QGCnB21Uujg7fCYGd+dGNy5vX57wmFQFhzESCEjy1n6bd1cf/r85U/ZKCCInd6EDN4Jj4nBnbGB7ZvjQw6DsuAgsnlLFl36ld4cvz29uHz30TAgiN4TCB58joXH2MB2f9/WmwMOg7LgIDAJjLvi/sHhydn51Yf3R4YBIaGDpzxoePT3bfX2lPY5DMoiAESjF0P1AoLCBs940PDo7Sl1dxU5jEgWDVwM1QwICR68y4OGR3dX8UVnbTDqvxiqGRAUOHiBBw2PF53ZjhphGA8EB3gmVxZ40PCoB4fhQEilZ+z5VuBBw6OuZxoNBFWO3o6PXYFHfeHhY1zDG692QLDsmdywHR87Ao9Gn1jTrVDtgBDJM3ZCteNju2EeztqG7rTUcCtUOyBI8gxNqHZ8bDXMw727VMvlct2B5Khhxuz4KDXCQ7iEUVtDV92BlB3D9NvxUWyAh3B3yW35WzYYSM4OEJpQ7fho8GjR2Wlxm0JHJ1b9gGBxmnEyKk2odnw0eLRIxLbhVRKrfkCIOM2wjEoT6n2Onr3G8tUSa2pnu7V5hmdUmlDJvS+X1/LVTjqn/7UC+c0zaoMJVZ59a/hqRz/PWB6Qn9+/8ox6319LuG4ffe6jNZAfv77d8ox6Xz97iTX6+1CtgXz5/On65t4ZtfKrnagQ0RrIJf/cPI7Pq72vdiJDRGsgV+7n5nHke/fcJzJEdAayHvP8x859okNEZyBrca+QfF+Zl01ZmWF37R77LyV+ZR56wUC7lRlx1+4TsY9LCJHQ2xEae2ZwLO7I9UIk/HaExkB2BvrjL70XdcFAdyC3zmtdnE5mIRJ1O0JjINf2KjXmmjcRFwy0B3KqoihS+AUD/YGcKSmKVPV2hL5AFpWsBarejtAXyJKa1WK1o159gTxSM6ZqaVU/IJi5XGGVqKi0qh8Qwlwe+6qstrSqHxDEPBP7qqy2tKovkK3YV2U1pVVtgRwrKFVZi2e0BXKoolRlDZ7RFsicuh2aSM9oC2RW3R5epGe0BdKqbkCRntEQCKY/oMoBRXlGQyCE/oBKy4hFeEZDIIj+gCoHFOUZbYFMqjwGiPCMdscQiA1X6UFRuGf0O6hCDIjSiA33jI6OQTYQxREb6hltgUyrjVizgODsyKji8YQmES2BkHxhSHGOD00iWgJBVqZNdY4P84y2QNoUDycMiI7LEJQEkJAkouUyBCUBJCSJ6OkYlACQEM9oCgRnRwCIKJIvqNlfrppENI0QZGXU7C9XTSL6Askqn/MCk4i+QPLK5zzDgFgJ/A2DgOCs+tEEZlVdgZB8AgWig7Kqnit3hJCVwM8T4BlNV+4IIQunAkRXxyBkJfDzmAUEJfA3AEjVaUbbnIqSGE3lNKNvTkWJjKbCM/qmkGQEQKoB0TeFpANE4xSSjORpptlTCJKnmaYHgiTPNHsKQXJJrGZPIUgCAo5BAEQSAJEEQCKBwCSDfCszmGSQf2UGkwySPNPsC3cZyMd3bhGoJl2nIj+Q9x+8IlDNuU5FfiBN/yIjA2n6FxkZCKRUBEAqBBESsVQFyyD/UrXZd8sqPNPsu2UVQGDd7gcC63YJCKzbJSCQUiUgkFIlIE2/FSIBsVsuNPfeUEXx1u2+XgCCxOKtcVWQN1py8dYm3iwLKd7a5AGClBZvNVFqi7caKLXFWw3eIeqHF3/fDlE/rEH8nnEaTzb7KtXzTG+DjTgfqme6e1qBhysr86KruyWt+CBsnvf/l6rsxkRDban5BTv/6mRW3JEpZDJp5Q+Mid27kva9JI02v4xZ2MpbSXz0GCiSz1v5bGdnNm9ZeW0Whmn+MFYmUxgpFkcKmUwBXh2QU4BqdH9/dKhNfREZI4TtTgQHB5PTLbB/KXYimJtVWw7TvPfL+V543fa9X8KOrv/9shd2dKU+r7Cj6+/zWoIjEKmrKRyBSKaB7RjJNLA9JQp3ZGG7rmIXAAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEEpT/wMpV9AWD0TSMwAAAABJRU5ErkJggg=='+'")')
  enamel.classList.add('ready')
  const img=new Image()
  // Keep the existing broad hit target, independent of the smaller optical mask.
  if(location.protocol!=='file:'){
    img.onload=()=>{
      const c=document.createElement('canvas');c.width=128;c.height=160
      const ctx=c.getContext('2d');ctx.drawImage(img,0,0,256,160)
      mask=ctx.getImageData(0,0,128,160).data
    }
    img.src='twin-still.webp'
  }
 }
 function render(t){
  work=0

  if(!inside&&!opened&&!r)return
  // Only read the moving target on entry or while tracking. During
  // dismissal the lens closes at the last local position.
  const track=inside&&(opened||pointChanged)&&scrollY<innerHeight*.16
  pointChanged=false
  const box=track?gem.getBoundingClientRect():null
  // The visible scanner shares the tooth's local coordinates, including camera zoom.
  const gw=lensW||gem.clientWidth,gh=lensH||gem.clientHeight,radius=Math.min(gw*.235,136)
  const x=box?(point.x-box.x)/box.width:0,y=box?(point.y-box.y)/box.height:0
  const hit=track&&x>0&&y>0&&x<1&&y<1&&
    (mask?mask[((y*160|0)*128+(x*128|0))*4+3]>55:((x-.5)/.4)**2+((y-.5)/.45)**2<1)
  if(!hit&&!opened&&!r)return
  if(hit)place=[x,y]
  if(!!hit!==opened){
   opened=!!hit;began=t;from=r
   gem.classList.toggle('looking',opened)
  }
  const progress=low.matches?1:Math.min(1,(t-began)/(opened?310:305))
  const mix=1-(1-progress)**3
  r=from+((opened?1:0)-from)*mix
  if(window.optics){
   window.optics.x=place[0];window.optics.y=place[1]
   window.optics.r=r*radius/Math.max(1,gh)
  }
  // The WebGL shader already clips the live lens. Only the fallback
  // needs a CSS clip, scoped to the enamel image rather than the whole gem.
  if(!hasLiveScan()){
   pearl.style.setProperty('--scope',(r*radius).toFixed(2)+'px')
   pearl.style.setProperty('--rx',(place[0]*100).toFixed(3)+'%')
   pearl.style.setProperty('--ry',(place[1]*100).toFixed(3)+'%')
  }
  const pos='translate3d('+(place[0]*gw)+'px,'+(place[1]*gh)+'px,0) scale('+r+')'
  probe.style.transform=rim.style.transform=pos
  probe.style.opacity=rim.style.opacity=r
  tool.classList.toggle('testing',hit&&r>.24)
  if(opened||r)animate()
 }
 function update(e){
  pointChanged=true
  point.x=e.clientX;point.y=e.clientY
  touch=e.pointerType==='touch'
  inside=!e.target.closest('a,button,header')&&!!e.target.closest('.hero')
  if(!touch&&fine.matches){
   if(!root.classList.contains('with-tool'))root.classList.add('with-tool')
   tool.style.transform='translate3d('+(point.x-9.3)+'px,'+(point.y-8.5)+'px,0)'
   tool.classList.toggle('link',!!e.target.closest('a,button'))
  }else root.classList.remove('with-tool')
  if(inside||r)animate()
 }
 document.addEventListener('pointermove',update,{passive:true})
 document.addEventListener('pointerdown',e=>{clearTimeout(timer);update(e);tool.classList.add('press')},{passive:true})
 document.addEventListener('pointerup',()=>{tool.classList.remove('press');if(touch)timer=setTimeout(hide,1050)},{passive:true})
 document.addEventListener('pointercancel',hide)
 document.addEventListener('pointerleave',()=>{if(!touch)hide()})
 addEventListener('blur',hide)
 addEventListener('scroll',()=>{if(scrollY>innerHeight*.16){inside=false;if(r)animate()}},{passive:true})
 if(!$('.rail')&&!$('.prices'))return
 for(const [i,card] of [...document.querySelectorAll('.slide,.print')].entries()){
  const c=document.createElement('canvas');c.className='turn';c.setAttribute('aria-hidden','true')
  const size=innerWidth<=640?432:680;c.width=c.height=size
  card.prepend(c)
  const print=card.matches('.print')
  const cast=softShadow(c,print?'price':'card')
  const filmFrame=film(c,(i?'p':'i')+size,48,true,true,cast)
  const storyPanel=document.querySelector('#story')
  let vis=false,frame=0,last=0,elapsed=0,heat=0,hover=false
  if(!print){
    const over=()=>{hover=card.matches(':hover,:focus-visible')}
    for(const event of ['pointerenter','pointerleave','focus','blur'])card.addEventListener(event,over)
  }
  function start(){if(!frame&&vis&&!document.hidden&&!low.matches)frame=requestAnimationFrame(play)}
  function play(now){
   frame=0
   if(!vis||low.matches||document.hidden||storyPanel?.open)return
   if(now-last>=9.5){
    const dt=last?Math.min(48,now-last):0;last=now
    heat+=((hover?1:0)-heat)*(1-Math.exp(-dt/316))
    elapsed+=dt*(print?.64:1+.62*heat)
    const phase=elapsed*(i?.00096:.00112)+i*1.4
    const pos=(1-Math.cos(phase))*.5
    filmFrame(47*pos)
    if(print){start();return}
    card.style.setProperty('--drift',Math.sin(phase)*1.55+'%')
    card.style.setProperty('--glide',Math.cos(phase)*2+'%')
   }
   start()
  }
  // Both home cards travel into view together. The second card can start
  // outside a fixed pixel margin, particularly on tall portrait screens.
  const poseNow=()=>(1-Math.cos(elapsed*(i?.00096:.00112)+i*1.4))*23.5
  const prime=()=>{
    if(low.matches||motionChoice.save)return
    const pose=poseNow()
    if(!vis)filmFrame.stage(pose)
    filmFrame.warm(pose)
  }
  const buffer=print?1370:Math.max(1250,Math.ceil(innerHeight*2)+300)
  if(!print&&!scrollY&&!location.hash&&cardStreamReady)prime()
  const approach=new IntersectionObserver(([e])=>{
    if(e.isIntersecting)prime()
    else if(!vis)filmFrame.clear()
  },{rootMargin:buffer+'px'})
  // The translated cover clips the lower card on portrait screens.
  // Observe the section itself for staging, each card only for playback.
  approach.observe(print?card:card.closest('.care')||card)
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;last=0;start()},{rootMargin:'24px'}).observe(card)
  low.addEventListener('change',start);document.addEventListener('visibilitychange',start)
  document.querySelector('#story')?.addEventListener('close',()=>{last=0;start()})
  if(print)continue
  card.addEventListener('pointermove',e=>{
   if(low.matches||e.pointerType!=='mouse')return
   const b=card.getBoundingClientRect()
   card.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5)*24+'px')
   card.style.setProperty('--my',((e.clientY-b.top)/b.height-.5)*17+'px')
  })
  card.addEventListener('pointerleave',()=>{card.style.setProperty('--mx','0px');card.style.setProperty('--my','0px')})
 }
})()

;
;(()=>{
 const $=s=>document.querySelector(s)
 const quiet=motionChoice.media
 const root=$('#reviews'), stage=$('.voice-stage'), stack=$('.voice-stack')
 const entries=[...stack.querySelectorAll('figure')], nav=$('.voice-nav')
 const quote=$('.voice-stage>.quote-art')
 let current=0,start,turn
 function advance(dir){
   if(turn)turn.finish()
   const radius=stack.offsetWidth/2
   const old=entries[current], keyboard=old.contains(document.activeElement)
   old.inert=true
   old.setAttribute('aria-hidden','true')
   current=(current+dir+entries.length)%entries.length
   root.querySelector('.tracklight').style.transform='translateX('+current*100+'%)'
   const item=entries[current]
   item.inert=false
   item.setAttribute('aria-hidden','false')
   nav.querySelector('b').textContent=String(current+1).padStart(2,'0')
   if(keyboard)item.querySelector('button').focus({preventScroll:true})
   if(quiet.matches||!stack.animate)return
   // Adjacent faces rotate about a common axis one half-width behind the front face.
   old.classList.add('departing')
   old.style.transform='translateZ('+radius+'px)'
   item.style.transform='rotateY('+dir*90+'deg) translateZ('+radius+'px)'
   const pose=(angle,depth)=>'translateZ('+(-radius*depth)+'px) rotateY('+(-dir*angle)+'deg)'
   const anim=stack.animate([{transform:pose(0,1)},{transform:pose(45,1.51)},{transform:pose(90,1)}],{duration:860,easing:'cubic-bezier(.67,0,.23,1)',fill:'forwards'})
   quote.animate([{transform:'none'},{transform:'translateY(-6%) rotateY('+dir*35+'deg) scale(1.08)'},{transform:'none'}],{duration:940,easing:'ease-in-out'})
   function cleanup(){
     if(turn!==control)return
     turn=null
     old.classList.remove('departing')
     old.style.transform=item.style.transform=''
     anim.cancel()
   }
   const control=turn={finish:cleanup}
   anim.onfinish=cleanup
 }
 nav.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>advance(i?1:-1))
 root.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
 })
 stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 stage.addEventListener('touchcancel',()=>{start=null})
 stage.addEventListener('touchend',e=>{
   if(!start)return
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
   if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.4)advance(dx<0?1:-1)
   start=null
 },{passive:true})
 $('.plume').append(document.createElement('i'))
 const move=(x,y)=>{
   quote.style.setProperty('--qx',x+'px')
   quote.style.setProperty('--qy',y+'px')
   quote.style.setProperty('--qr',x*.19+'deg')
 }
 let cursorFrame=0,point
 root.addEventListener('pointermove',event=>{
   if(quiet.matches||event.pointerType!=='mouse')return
   point=event
   if(cursorFrame)return
   cursorFrame=requestAnimationFrame(()=>{
     cursorFrame=0
     const e=point
     const r=stage.getBoundingClientRect(), small=r.width<720
     move((small?5:31)*Math.tanh((e.clientX-r.x-r.width*(small?.87:.12))/200),(small?5:24)*Math.tanh((e.clientY-r.y-r.height*(small?.16:.5))/165))
   })
 },{passive:true})
 root.addEventListener('pointerleave',()=>{cancelAnimationFrame(cursorFrame);cursorFrame=0;move(0,0)})
 quiet.addEventListener('change',()=>{turn?.finish();move(0,0)})
})()

;
;(()=>{
 const $=s=>document.querySelector(s)
 const reduce=motionChoice.media
 function show(dialog){
   dialog.showModal()
   dialog.scrollTop=0
 }
 document.querySelectorAll('.folio').forEach(d=>{
   d.querySelector('.dismiss').onclick=()=>d.close()
   d.addEventListener('click',e=>{
     if(e.target!==d)return
     const r=d.getBoundingClientRect()
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
   })
 })
 document.querySelectorAll('.read-story').forEach(button=>{
   const entry=button.closest('figure'),template=entry.querySelector('template')
   button.onclick=()=>{
     $("#doctor-label").hidden=template.dataset.title==="Отзыв о клинике"
     $('#story-title').textContent=template.dataset.title
     $('#story-date').textContent=entry.querySelector('figcaption b').textContent+' · '+entry.querySelector('time').textContent
     $('#story-text').replaceChildren(template.content.cloneNode(true))
     $('#original').href=template.dataset.url
     show($('#story'))
   }
 })
})()

;
// Continuous studio reflections on the original Blender contours.
// Source-atop keeps the exact alpha, including the transparent space between marks.
;(()=>{
 const root=document.querySelector('.voices')
 if(!root)return
 const art=root.querySelector('.quote-art'),quote=art.querySelector('canvas'),ctx=quote.getContext('2d')
 const cast=softShadow(quote,'quote')
 const silent=motionChoice.media
 const frames=new Map,w=quote.width,h=quote.height
 const cycle=2*Math.PI,dialog=document.querySelector('#story')
 const reduced=()=>silent.matches||motionChoice.save
 let active=false,timer=0,previous=0,clock=0,due=0,painted=false
 function requestFrame(i){
   if(i<0||i>48||frames.has(i))return
   // Unpack and decode review images off the UI thread, like the dental
   // views. Release every transferred bitmap when it leaves the window.
   const url='assets/voice-glass/v'+String(i).padStart(2,'0')+'.webp'
   const frame=poses.load(url,w,h,1,1,()=>{
     if(!painted&&!active&&i===0&&frames.get(0)===frame&&!reduced()){
       prepare()
       ctx.drawImage(frame.image,0,0)
       light()
       cast()
       art.classList.add('rendered')
       painted=true
     }
   })
   frames.set(i,frame)
 }
 function releaseFrame(i){
   poses.release(frames.get(i))
   frames.delete(i)
 }
 // Cache the soft light textures once. Move their sampling coordinates each frame.
 const lightMaps=[]
 function prepare(){
   if(lightMaps.length)return
   const maps=[
     [[0,'#edfcff54'],[.32,'#bfefff17'],[.66,'#225e900d'],[1,'#0e5e951d']],
     [[0,'#f5ffff6c'],[.55,'#a4eaff27'],[1,'#a6eeff00']],
     [[0,'#f9ffff'],[1,'#b4eaff00']],
     [[0,'#a3e2ff00'],[.23,'#c9f2ff24'],[.41,'#e1faff78'],[.51,'#fcffffcb'],[.535,'#f9ffffda'],[.58,'#ecfcff88'],[.74,'#d5f7ff26'],[1,'#c7f0ff00']]
   ]
   maps.forEach((stops,i)=>{
     const c=document.createElement('canvas')
     c.width=i===3?256:320;c.height=i===3?2:320
     const g=c.getContext('2d')
     const grad=i===0?g.createLinearGradient(83,29,246,282):i===3?g.createLinearGradient(0,0,256,0):g.createRadialGradient(160,160,0,160,160,160)
     for(const [k,v] of stops)grad.addColorStop(k,v)
     g.fillStyle=grad;g.fillRect(0,0,c.width,c.height)
     lightMaps.push(c)
   })
 }
 function light(){
   const phase=clock*cycle/8200
   // Same lead-in as the hero. The floating glass is lit even between sweeps.
   const p=Math.max(0,Math.min(1,(clock%8200-656)/3380))
   const x=-.22+1.56*(.5-.5*Math.cos(Math.PI*p))
   ctx.save()
   ctx.globalCompositeOperation='source-atop'
   ctx.scale(w,h)
   ctx.drawImage(lightMaps[0],-.14+.11*Math.sin(phase),0,1.28,1)
   for(let side=0;side<2;side++){
     const cx=.293+side*.428,cy=.663-side*.085
     const dx=(x-cx)*.84
     if(Math.abs(dx)<.48){
       ctx.globalAlpha=Math.min(1,(.48-Math.abs(dx))*8)
       ctx.drawImage(lightMaps[1],cx+dx-.27,cy-.39*dx-.27,.54,.54)
     }
     ctx.globalAlpha=.127+.028*Math.cos(phase*2+side*1.1)
     ctx.drawImage(lightMaps[2],cx-.233+.017*Math.sin(phase),cy-.248,.292,.292)
   }
   if(p>0&&p<1){
     ctx.globalAlpha=1
     ctx.translate(x,.5)
     ctx.rotate(.33+.048*Math.sin(phase))
     ctx.drawImage(lightMaps[3],-.19,-1,.35,2)
   }
   ctx.restore()
 }
 function step(now){
   timer=0
   if(!active||reduced()||document.hidden||dialog.open)return
   timer=requestAnimationFrame(step)
   prepare()
   if(now<due)return
   due=now+9.5
   const dt=previous?Math.min(now-previous,34):0
   previous=now
   const phase=clock*.021/44
   const pose=24-24*Math.cos(phase),j=Math.floor(pose),f=pose-j
   const dir=Math.sin(phase)<0?-1:1
   requestFrame(j);requestFrame(j+1)
   for(let n=1;n<=5;n++)requestFrame(j+n*dir)
   for(const key of frames.keys())if(Math.abs(j-key)>6)releaseFrame(key)
   const a=frames.get(j),b=frames.get(j+1)
   const mix=a?.decoded&&b?.decoded?f:0
   const base=(a?.decoded?a:[...frames.values()].find(frame=>frame.decoded))?.image
   if(!base)return
   ctx.clearRect(0,0,w,h)
   ctx.globalAlpha=1-mix
   ctx.drawImage(base,0,0)
   if(mix){
     ctx.globalCompositeOperation='lighter'
     ctx.globalAlpha=mix;ctx.drawImage(b.image,0,0)
     ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
   }
   clock+=dt
   light()
   if(!painted){art.classList.add('rendered');painted=true}
   cast()
   if(quote.dataset.frame!==String(j))quote.dataset.frame=String(j)
 }
 function sync(){
   cancelAnimationFrame(timer);previous=due=0
   if(active&&!reduced()&&!document.hidden)timer=requestAnimationFrame(step)
 }
 new IntersectionObserver(([item])=>{
   active=item.isIntersecting
   root.classList.toggle('lit',active)
   sync()
 }).observe(root.querySelector('.voice-stage'))
 heroPainted.then(()=>new IntersectionObserver(([item])=>{
   if(!item.isIntersecting){for(const i of frames.keys())releaseFrame(i);return}
   if(!reduced()){
     prepare()
     const pos=Math.floor(24-24*Math.cos(clock*.021/44))
     for(let i=-1;i<=5;i++)requestFrame(pos+i)
   }
 },{rootMargin:'160px'}).observe(root))
 document.addEventListener('visibilitychange',sync)
 document.querySelector('#story').addEventListener('close',sync)
 silent.addEventListener('change',sync)
})()
// Keep the interactive tooth in the free space even when the offer wraps differently.
;(()=>{
 const title=document.querySelector('.hero-copy'), actions=document.querySelector('.hero-action')
 if(!title)return
 const panel=title.parentElement,tooth=document.querySelector('.tooth')
 const size=()=>{
   const edge=title.offsetTop+title.offsetHeight, space=actions.offsetTop-edge
   tooth.style.setProperty('--gap-center',edge+space/2+'px')
   tooth.style.setProperty('--gap-height',Math.max(0,space-9)+'px')
 }
 const observer=new ResizeObserver(size)
 for(const el of [title,actions,panel])observer.observe(el)
 size()
})()

// Fit each reflection to one letter. Leave whitespace and wrapping to the browser.
;(()=>{
 const list=document.querySelector('.home .hero .assurances')
 if(!list)return
 const rows=Array.from(list.querySelectorAll('li>span'),el=>[el,el.textContent])
 const mobile=matchMedia('(max-width:800px) and (orientation:portrait),(max-aspect-ratio:4/5),(max-height:560px) and (orientation:landscape) and (pointer:coarse)')
 function update(){
   for(const [el,text] of rows){
     if(!mobile.matches){el.textContent=text;continue}
     el.replaceChildren(...Array.from(text,char=>{
       if(!char.trim())return char
       const pane=document.createElement('span')
       pane.className='pane'
       pane.textContent=char
       return pane
     }))
   }
 }
 mobile.addEventListener('change',update)
 if(mobile.matches)update()
})()
