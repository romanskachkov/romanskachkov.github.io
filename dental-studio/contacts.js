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
  document.querySelectorAll('nav a[href^="treatment.html#"]').forEach(a => a.addEventListener('click', e=>{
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
;(()=>{
 const $=s=>document.querySelector(s),low=motionChoice.media
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 const tool=document.createElement('div')
 tool.className='instrument'
 tool.setAttribute('aria-hidden','true')
 tool.innerHTML='<div class="reflector"></div>'
 document.body.append(tool)
 const root=document.documentElement,gem=$('.home .gem')
 const point={x:-1,y:-1}
 const probe=document.createElement('div'),pearl=$('.gem .pearl'),rim=$('.gem .scan-light')
 let inside=false,touch=false,timer,work=0,opened=false,began=0,from=0,r=0,mask,place=[.5,.5]
 const hide=()=>{tool.classList.remove('press','testing');root.classList.remove('with-tool');inside=false;animate()}
 function animate(){if(!work&&gem)work=requestAnimationFrame(render)}
 if(gem){
  probe.className='probe';gem.append(probe)
  const enamel=gem.querySelector('.enamel')
  enamel.style.setProperty('--contour','url("'+gem.dataset.mask+'")')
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

  const box=gem.getBoundingClientRect()
  // The visible scanner shares the tooth's local coordinates, including camera zoom.
  const gw=gem.clientWidth,gh=gem.clientHeight,radius=Math.min(gw*.235,136)
  const x=(point.x-box.x)/box.width,y=(point.y-box.y)/box.height
  const hit=inside&&scrollY<innerHeight*.16&&x>0&&y>0&&x<1&&y<1&&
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
  gem.style.setProperty('--scope',(r*radius).toFixed(2)+'px')
  pearl.style.setProperty('--rx',(place[0]*100).toFixed(3)+'%')
  pearl.style.setProperty('--ry',(place[1]*100).toFixed(3)+'%')
  const pos='translate3d('+(place[0]*gw)+'px,'+(place[1]*gh)+'px,0) scale('+r+')'
  probe.style.transform=rim.style.transform=pos
  probe.style.opacity=rim.style.opacity=r
  tool.classList.toggle('testing',hit&&r>.24)
  if(opened||r)animate()
 }
 function update(e){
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
  const filmFrame=film(c,(i?'p':'i')+size,48,true)
  let vis=false,frame=0,last=0,elapsed=0,heat=0
  function start(){if(!frame&&vis&&!document.hidden&&!low.matches)frame=requestAnimationFrame(play)}
  function play(now){
   frame=0
   if(!vis||low.matches||document.hidden)return
   if(now-last>=9.5){
    const dt=last?Math.min(48,now-last):0;last=now
    heat+=((card.matches(':hover,:focus-visible')?1:0)-heat)*(1-Math.exp(-dt/316))
    elapsed+=dt*(print?.64:1+.62*heat)
    const phase=elapsed*(i?.00096:.00112)+i*1.4
    const pos=(1-Math.cos(phase))*.5
    filmFrame(47*pos)
    if(c.classList.contains("live"))cast()
    if(print){start();return}
    card.style.setProperty('--drift',Math.sin(phase)*1.55+'%')
    card.style.setProperty('--glide',Math.cos(phase)*2+'%')
   }
   start()
  }
  // Decode the first pose just before the card enters, but never animate it offscreen.
  new IntersectionObserver(([e])=>{
    if(e.isIntersecting&&!low.matches&&!motionChoice.save){
      filmFrame.warm((1-Math.cos(elapsed*(i?.00096:.00112)+i*1.4))*23.5)
    }else if(!vis)filmFrame.clear()
  },{rootMargin:print?'550px':'435px'}).observe(card)
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;last=0;start()},{rootMargin:'24px'}).observe(card)
  low.addEventListener('change',start);document.addEventListener('visibilitychange',start)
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
const seaTextures=["water-slope.webp"];
;
// Render only the strip below the shoreline. The page and the water share one camera.
;(()=>{
 const host=document.querySelector('[data-environment]'),canvas=host?.querySelector('.lake')
 if(!canvas)return
 const contact=host.classList.contains('evening')
 const low=motionChoice.media
 const portrait=matchMedia('(max-width:800px) and (orientation:portrait),(max-aspect-ratio:4/5)')
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'})
 // Animate the original waterline in 2D if the embedded player rejects WebGL.
 function shore(){
  if(!canvas.isConnected)return
  const strip=canvas.cloneNode(false),ctx=strip.getContext('2d')
  if(!ctx)return
  canvas.replaceWith(strip)
  strip.dataset.renderer='coast'
  const photo=new Image()
  let seen=false,raf=0,W,H,left,span,prev=0
  function run(){
   if(!raf&&seen&&!document.hidden&&!low.matches&&photo.naturalWidth)raf=requestAnimationFrame(tick)
  }
  function size(){
   const ratio=Math.min(1.5,devicePixelRatio,1920/Math.max(1,host.clientWidth))
   W=strip.width=Math.round(host.clientWidth*ratio)
   H=strip.height=Math.round(host.clientHeight*.27*ratio)
   span=photo.naturalWidth*(portrait.matches?Math.min(1,host.clientWidth*photo.naturalHeight/(photo.naturalWidth*host.clientHeight)):1)
   left=(photo.naturalWidth-span)*.78
  }
  function tick(now){
   raf=0
   if(!seen||document.hidden||low.matches)return
   if(now-prev>=10&&W&&H){
    prev=now
    const h=photo.naturalHeight, t=now*.001
    for(let y=0;y<H;y+=2){
     const d=y/H,phase=29*Math.log(1+5*d)
     const dx=d*(1.6*Math.sin(phase+t)+.85*Math.cos(phase*1.87-t*1.34))
     const dy=d*(1-d)*(.0039*Math.cos(phase*.83-t*.71)+.0024*Math.sin(phase*1.24+t*1.26))
     ctx.drawImage(photo,left,(.730+.270*d+dy)*h,span,h*.54/H,dx-3,y,W+6,2)
    }
   }
   run()
  }
  photo.onload=()=>{size();new ResizeObserver(size).observe(host);run()}
  photo.src=host.dataset.environment
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;run()}).observe(strip)
  document.addEventListener('visibilitychange',run)
  low.addEventListener('change',()=>{if(low.matches)ctx.clearRect(0,0,W,H);else run()})
 }
 if(!gl)return shore()

 const vertex=`
 attribute vec2 position;
 varying vec2 uv;
 void main(){
   gl_Position=vec4(position,0.,1.);
   uv=vec2(position.x*.5+.5,.73+.135*(1.-position.y));
 }`
 const fragment=`
 precision highp float;
 varying vec2 uv;
 uniform sampler2D coast,slope,objectMap;
 uniform vec4 object;
 uniform vec3 frame;
 uniform float timer,aspect,ratio;
 // 8 x 8 tiles, interpolated in time. Sample at texel centres to isolate adjacent frames.
 vec3 field(vec2 p,float t){
   float a=mod(t,64.);
   float b=mod(floor(a)+1.,64.);
   vec2 pos=(fract(p)*127.+.5)/128.;
   vec2 f=vec2(mod(floor(a),8.),floor(a/8.));
   vec2 g=vec2(mod(b,8.),floor(b/8.));
   return mix(texture2D(slope,(pos+f)/8.).rgb,texture2D(slope,(pos+g)/8.).rgb,fract(a))*2.-1.;
 }
 vec4 material(vec2 p){
   vec2 sheet=vec2(mod(frame.x,4.)+4.*mod(floor(frame.x/8.),2.),mod(floor(frame.x/4.),2.)+2.*floor(frame.x/16.));
   return texture2D(objectMap,(sheet+clamp(p,.006,.994))/vec2(8.,6.));
 }
 void main(){
   float u=(uv.x-.78)*ratio+.78;
   vec2 photo=vec2(u,uv.y);
   float d=clamp((uv.y-.739)/.261,0.,1.);
   float fade=smoothstep(0.,.125,d);
   float perspective=1./(.37+d);
   vec2 q=vec2((uv.x-.54)*aspect*.74,1.08)*perspective;
   vec3 swell=field(q*vec2(.51,.68),timer*5.85);
   vec3 mid=field(q*vec2(1.24,1.51)+.004*swell.rg,-timer*8.0);
   vec3 small=field(q*vec2(3.06,3.46)+.007*mid.rg,timer*11.8);
   vec3 n=(.62*swell+.41*mid+.21*small)*fade;
   float light=n.y+.29*n.x;
   // Soft reflection of sky on leeward faces and environment seen through the wave slopes.
   vec2 wobble=vec2(.005*n.x,.018*n.y+.009*n.z)*(.27+d);
   vec3 base=texture2D(coast,photo+wobble).rgb;
   vec3 sky=vec3(.93,.977,1.);
   vec3 color=mix(base,sky,clamp(.16*fade+.4*light,0.,.65));
   color+=vec3(.8,.91,1.)*(light*.22+.043*n.z);
   if(frame.z>.0001){
    vec2 delta=vec2((uv.x-object.x)*aspect,uv.y-object.w)/object.z;
    float offset=mix(-.163+.083*frame.x/47.,-.01,frame.y);
    vec2 loc=(delta-vec2(offset,0.))*vec2(4.3-frame.y*2.33,21.-6.*frame.y);
    float shade=exp(-dot(loc,loc)*1.26);
    color*=1.-(.19-.063*frame.y)*shade*frame.z*(1.-n.y);
    // Sample the inverted current frame. Shallow ripples break the silhouette as distance grows.
    float distance=max(0.,delta.y);
    vec2 mirrored=vec2(.5+delta.x,.5+(object.w-object.y)/object.z-distance*mix(1.24,2.68,frame.y));
    mirrored+=vec2(.48*n.x+.13*mid.y,n.y+.23*n.z)*(.061+.52*distance+.08*frame.y);
    if(delta.y>0.&&mirrored.x>0.&&mirrored.x<1.&&mirrored.y>0.&&mirrored.y<1.){
     vec4 reflection=material(mirrored);
     float strength=(.55+frame.y*.27)*exp(-distance*3.8)*frame.z;
     color=mix(color,mix(reflection.rgb,base,.13),reflection.a*strength);
    }
   }
   // The highlight sits below the sunlit edge of the actual bay.
   float sun=exp(-pow(abs((u-.94)*7.3),2.));
   float spec=smoothstep(.30,.67,light+.44*small.y+.16*mid.x);
   color+=vec3(1.,.97,.91)*spec*(.075+sun*.79)*fade;
   gl_FragColor=vec4(mix(texture2D(coast,photo).rgb,color,fade),1.);
 }`
 const parallel=gl.getExtension('KHR_parallel_shader_compile')
 const program=gl.createProgram()
 for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source);gl.compileShader(shader)
  gl.attachShader(program,shader)
  gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 // Compile water shaders without blocking the first paint.
 const linked=new Promise(resolve=>{
   function poll(){
     if(parallel&&!gl.isContextLost()&&!gl.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR))requestAnimationFrame(poll)
     else resolve()
   }
   poll()
 })
 let loc
 function bind(){
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(program));return}
  gl.useProgram(program)
  loc=Object.fromEntries(['object','frame','timer','ratio','aspect','coast','slope','objectMap'].map(n=>[n,gl.getUniformLocation(program,n)]))
  const slot=gl.getAttribLocation(program,'position')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,2,gl.FLOAT,false,0,0)
  return true
 }
 const textures=[]
 let ready=false,last,queued=0,then=0,mapUnit=-1
 function size(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const dpi=Math.min(devicePixelRatio,1.5,1920/w)
  const px=Math.round(w*dpi),py=Math.round(h*.27*dpi)
  if(canvas.width!==px)canvas.width=px
  if(canvas.height!==py)canvas.height=py
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.uniform1f(loc.aspect,w/h)
  gl.uniform1f(loc.ratio,portrait.matches?Math.min(1,w/h*9/16):1)
  if(last)draw(...last)
 }
 function draw(t,x,y,side,level,bridge,index,strength){
  last=[t,x,y,side,level,bridge,index,strength]
  if(!ready)return
  gl.uniform1f(loc.timer,t)
  gl.uniform4f(loc.object,x,y,side,level)
  gl.uniform3f(loc.frame,index,bridge,strength)
  const unit=contact?0:bridge?3:2
  if(unit!==mapUnit){gl.uniform1i(loc.objectMap,unit);mapUnit=unit}
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 window.lagoon={draw}
 let inView=true
 function evening(t){
  queued=0
  if(inView&&!document.hidden&&contact){
   if(t-then>=9.5||low.matches){draw(low.matches?0:t*.00075,0,0,1,.8,0,0,0);then=t}
   if(!low.matches)queued=requestAnimationFrame(evening)
  }
 }
 function resume(){if(inView&&contact&&!queued&&!document.hidden)queued=requestAnimationFrame(evening)}
 if(contact)new IntersectionObserver(([e])=>{inView=e.isIntersecting;resume()}).observe(host)
 const assets=[host.dataset.environment,...seaTextures.slice(0,contact?1:3)]
 Promise.all(assets.map(async(src,i)=>{
   const img=new Image();img.fetchPriority='low';img.src=src;await img.decode()
   gl.activeTexture(gl.TEXTURE0+i)
   const texture=gl.createTexture()
   textures.push(texture)
   gl.bindTexture(gl.TEXTURE_2D,texture)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
 })).then(()=>linked).then(()=>{
   if(!bind())return shore()
   ready=true
   gl.uniform1i(loc.coast,0);gl.uniform1i(loc.slope,1)
   canvas.dataset.renderer='waves'
   size()
   new ResizeObserver(size).observe(host)
   window.dispatchEvent(new Event('seaready'))
   if(contact){
    document.addEventListener('visibilitychange',resume)
    low.addEventListener('change',resume);resume()
   }
 }).catch(shore)
 canvas.addEventListener('webglcontextlost',()=>{ready=false;shore()})
})()
