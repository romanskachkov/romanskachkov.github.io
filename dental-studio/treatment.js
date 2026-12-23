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
 const sky=$('.sky'),pearl=$('.tooth .pearl'),mist=$('.mist'),care=$('.care')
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
   camera()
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
   lastT=-1;sync();run()
 }
 let scheduled=false
 function sync(){
  scheduled=false
  const t=low.matches||travel<=0?0:clamp((scrollY-overflow)/travel)
  if(lastT===t)return
  lastT=t
  if(covered!==(t>=.957)){
    covered=t>=.957
    if(window.optics){optics.covered=covered;optics.sync()}
    sky.style.visibility=gem.style.visibility=covered?'hidden':''
  }
  mist.style.opacity=ease((t-.617)/.34)
  const words=1-ease((t-hold)/(.56-hold))
  for(const el of copy){
    el.style.opacity=words
    el.style.translate='0 '+(-65*Math.max(0,t-hold))+'px'
  }
  gem.classList.toggle('polishing',t>0)
  pearl.style.maskImage=t>=.58?'none':''
  const edge=1.12-1.26*ease(t/.58)
  if(window.optics)window.optics.polish=edge
  pearl.style.setProperty('--polish',edge*100+'%')
  grow=1+t*.24+ease((t-.5)*2)*1.45
  zoom=1+.18*t
  camera();run()
  const hidden=t>.52
  const unveil=low.matches||travel<=0?1:ease((t-.552)/.438)
  care.style.setProperty('--unveil',unveil)
  care.style.setProperty('--corners',((1-unveil)*72)+'px')
  care.style.pointerEvents=unveil<.3?'none':''
  for(const link of links)if(link.inert!==hidden)link.inert=hidden

 }
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sync)}},{passive:true})
 low.addEventListener('change',size)
 const observer=new ResizeObserver(size)
 observer.observe(land);observer.observe(hero)
 size()
})();


;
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
         pool=window.stageWorker||new Worker('poses.js?v=73');window.stageWorker=null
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
 let target=-1,last=-1,parked=false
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
  if(next===target&&!parked)return
  parked=false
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
 draw.warm=pose=>{
  const idx=Math.max(0,Math.round(pose))>>3
  load(idx)
  if(!motionChoice.save)load(idx+1)
 }
 // Prime the reverse transition while the detail view still covers it.
 draw.approachEnd=()=>{
  const idx=(count-1)>>3
  load(idx);load(idx-1);load(idx-2)
 }
 // Retain the last displayed sheet and its neighbour when switching services.
 draw.park=(reverse=false)=>{
  lastSheet=-1
  parked=true
  const idx=Math.max(0,target)>>3
  for(const j of frames.keys())if(j!==idx&&j!==idx+(reverse?-1:1)){poses.release(frames.get(j));frames.delete(j)}
 }
 draw.prime=()=>{
  if(target>=0)return
  parked=true
  target=0
  load(0)
  present()
 }
 draw.clear=()=>{lastSheet=-1;for(const item of frames.values())poses.release(item);frames.clear();target=last=-1;parked=false}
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
(() => {
  const section = document.querySelector('#assembly')
  const scene = section.querySelector('.assembly-stage')
  const model = section.querySelector('.assembly-object')
  const sheen=scene.querySelector('.sheen'),ceramic=scene.querySelector('.ceramic-view')
  const marks=scene.querySelector('.dial'),viewport=model.parentElement
  let modelW=0,modelH=0,pinX=0,pinY=0
  function placePin(){
    pin.style.translate=(pinX*modelW)+'px '+(pinY*modelH)+'px'
  }
  new ResizeObserver(([entry])=>{
    modelW=entry.contentRect.width;modelH=entry.contentRect.height;placePin()
  }).observe(model)
  const canvas = model.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const pin = model.querySelector('.model-pin')
  const parts = [...section.querySelectorAll('.titanium-grid .part')]
  const still = motionChoice.media
  const width = Math.min(screen.width, innerWidth) < 700 ? 304 : 480
  const height = width * 2
  canvas.width = width
  canvas.height = height
  const clamp = t => Math.min(1, Math.max(0,t))
  const smooth = t => clamp(t)**2 * (3-2*clamp(t))
  const stops = [0,60,120]
  const inner=section.querySelector('.inside-btn')
  let on=false
  const detail=section.querySelector('.detail')
  const lens=section.querySelector('.loupe canvas')
  const closeUp=film(lens,'macro',49,false,true)
  let detailMix=0
  // Keep the current view if the macro texture is still travelling over the network.
  const showDetail=()=>viewport.style.setProperty('--detail',lens.classList.contains('live')?detailMix:0)
  new MutationObserver(showDetail).observe(lens,{attributes:true,attributeFilter:['class']})
  const inside=section.querySelector('.inner-note'),macro=section.querySelector('.macro-note')
  const last=202, lead=70
  function move(k){
    manual=k
    if (!distance){sync();return}
    scrollTo({top:origin+distance*(k+lead)/(last+lead),behavior:'smooth'})
  }
  detail.onclick=()=>move(detail.getAttribute('aria-pressed')==='true'?151:last)
  let scanFrame=-2
  function xray(k){
    const key=k<118?-1:Math.max(120,k)
    if(key===scanFrame)return
    scanFrame=key
    const p=smooth((k-121)/29)
    scene.style.setProperty('--scan',p)
    pin.style.visibility = p>.18 ? "hidden" : "visible"
    if(k>=118)closeUp(k-153)
    else if(k<24)closeUp.clear()
    detailMix=smooth((k-152)/3);showDetail()
    for(const el of [viewport,marks])el.style.setProperty('--ring',smooth((k-157)/11))
    if(detail.getAttribute('aria-pressed')!==String(k>164)){
      detail.setAttribute('aria-pressed',String(k>164))
      detail.setAttribute('aria-label',k>164?'Уменьшить':'Рассмотреть соединение крупным планом')
    }
    if(macro.hidden!==(k<=164))macro.hidden=k<=164
    const selected=p>.47
    if(inside.hidden!==(!selected||!macro.hidden))inside.hidden=!selected||!macro.hidden
    if(selected===on) return
    on=selected
    inner.setAttribute('aria-pressed',String(on))
    inner.querySelector('span').textContent=on?'Вид снаружи':'Вид изнутри'
    inside.hidden=!on||!macro.hidden
    if(active===2) document.getElementById('part-2').hidden=on
  }
  inner.onclick=()=>move(on?120:151)
  const cache = new Map()
  let active = -1, drawn = -1, current = 0, target = 0, raf = 0, before = 0
  let inRange = false, distance = 0, origin = 0, manual = -70
  function queue() { if (!raf && inRange && !document.hidden) raf = requestAnimationFrame(tick) }

  // One atlas holds eleven transparent frames, six across. Only keep nearby sheets.
  function sheet(index) {
    if (index < 0 || index > 10) return
    if (cache.has(index)) return cache.get(index)
    const img=poses.load('assets/assembly/'+width+'-'+index+'.webp',width,height,6,11,queue)
    cache.set(index,img)
    return img
  }
  function clearSheets(){
    for(const item of cache.values())poses.release(item)
    cache.clear()
  }
  // Per-pair motion measured from transparent gaps in the two original atlases.
  // Columns: dx,dy in half pixels, then source cuts and dx,dy for the next part.
  const motionRows=width===304?
    [[0,0,201,201,0,0,366,366,1,0],[0,0,201,201,0,0,366,366,0,0],[0,0,201,201,-1,0,366,366,0,-1],[0,2,201,201,0,0,366,366,0,0],[0,0,201,201,0,0,366,366,1,-1],[-1,0,201,201,0,0,366,366,0,0],[0,1,201,200,0,0,366,366,1,0],[-1,1,200,200,0,0,366,366,1,-1],[-1,0,200,200,0,0,366,367,0,-1],[-1,1,200,199,0,1,367,367,0,-1],[-1,1,199,199,0,0,367,367,1,0],[-1,1,199,199,0,0,367,367,2,-2],[-1,1,199,199,1,0,367,367,1,0],[-2,0,199,199,0,0,367,367,0,0],[-1,1,199,198,1,0,367,367,1,-1],[-2,-1,198,198,-2,0,367,368,2,-2],[-1,3,198,198,1,0,368,368,1,0],[-2,1,198,197,-2,0,368,368,0,-2],[-2,0,197,197,0,0,368,368,2,0],[-2,1,197,197,0,0,368,368,1,-1],[-1,1,197,197,0,0,368,369,3,-1],[-2,1,197,196,1,0,369,369,1,0],[-2,0,196,196,-2,0,369,369,2,-1],[-3,0,196,197,0,-3,369,369,0,0],[-2,0,197,197,2,0,369,370,3,0],[-2,0,197,197,-2,-2,370,370,2,0],[-2,0,197,197,-1,0,370,370,4,0],[-2,0,197,198,2,-3,370,371,-2,0],[-3,0,198,198,0,-2,371,371,3,0],[-3,0,198,199,-1,-2,371,371,0,0],[-1,0,199,199,2,-2,371,371,4,1],[-1,-1,199,200,-1,-3,371,372,1,0],[-3,0,200,201,-2,-3,372,373,3,1],[-3,-1,201,202,-1,-3,373,373,0,1],[-3,0,202,202,1,-2,373,373,1,1],[-1,-1,202,204,0,-4,373,374,3,0],[-3,0,204,205,2,-5,374,375,1,1],[-3,-1,205,205,-2,-2,375,375,2,1],[-2,-1,205,206,0,-3,375,376,2,1],[-2,-1,206,207,2,-2],[-3,0,207,208,-2,-1],[-3,-1,208,209,2,-1],[-1,0,209,210,-2,-2],[-3,-1,210,211,1,-2],[-2,-1,211,212,1,-1],[-3,-1,212,214,-1,-2],[-2,-1,214,214,0,-1],[-1,0,214,215,0,-1],[-3,-1,215,216,1,-1],[-2,0,216,217,0,-1],[-2,0,217,218,0,-1],[-1,-1,218,219,1,-1],[-3,0,219,219,2,0],[-1,-1,219,220,-1,-2],[-1,0,220,220,0,0],[-2,-1,220,221,1,0],[-1,0,221,221,0,0],[-3,0,221,221,-1,0],[0,0,221,221,1,0],[0,0,221,221,0,0],[0,0,221,221,1,0],[1,0,221,221,0,0],[0,0,221,221,3,0],[1,0,221,221,0,0],[0,0,221,221,0,0],[1,0,221,221,0,0],[1,-1,221,221,0,0],[1,-1,221,220,-2,2],[0,0,220,220,0,1],[1,-1,220,220,2,2],[1,-1,220,220,-1,1],[2,0,220,219,-2,1],[0,0,219,219,1,2],[1,-1,219,218,-1,2],[1,-1,218,218,0,3],[1,-2,218,218,-3,2],[1,-1,218,217,0,3],[1,-1,217,216,1,2],[1,-2,216,216,-1,3],[1,-1,216,215,-2,3],[1,-2,215,214,1,5],[2,-2,214,214,1,2],[0,0],[1,0],[2,1],[0,0],[1,1],[1,0],[1,0],[2,0],[0,1],[2,0],[0,1],[1,0],[1,0],[1,0],[2,1],[0,0],[1,1],[1,0],[0,0],[1,0],[1,0],[0,1],[0,1],[1,0],[0,0],[1,0],[1,0],[0,1],[0,-1],[1,1],[0,0],[0,-1],[-1,1],[1,0],[0,0],[1,0],[0,0],[0,0]]:
    [[0,1,318,318,0,0,578,578,0,0],[0,0,318,318,0,0,578,578,0,-1],[0,0,318,318,0,0,578,578,0,0],[-1,0,318,318,0,0,578,578,0,0],[-1,2,318,317,0,0,578,578,2,-1],[-1,0,317,317,-1,0,578,578,0,-1],[-1,2,317,317,0,0,578,579,2,-1],[0,0,317,317,0,0,579,579,1,-1],[-2,1,317,316,0,0,579,579,0,0],[-1,1,316,316,0,0,579,579,2,-2],[-3,2,316,316,0,0,579,579,1,-1],[-1,1,316,315,-1,1,579,580,2,-2],[-2,2,315,314,0,0,580,580,1,0],[-2,1,314,314,0,0,580,580,2,-2],[-2,1,314,314,0,0,580,580,1,-1],[-3,2,314,313,0,0,580,581,2,-2],[-2,1,313,313,0,0,581,581,2,-1],[-2,1,313,312,-1,0,581,581,2,-2],[-4,2,312,311,0,1,581,582,2,-2],[-2,0,311,311,0,0,582,582,2,0],[-3,2,311,311,0,0,582,582,3,-1],[-3,1,311,311,0,-2,582,583,3,-2],[-4,0,311,311,-1,0,583,583,2,0],[-3,1,311,311,0,-2,583,583,3,0],[-2,0,311,311,-1,-1,583,584,3,-1],[-4,0,311,311,0,-3,584,584,3,1],[-4,0,311,312,0,-2,584,585,3,0],[-3,0,312,312,-1,-3,585,585,2,0],[-4,-1,312,314,0,-4,585,586,3,0],[-4,0,314,314,0,-3,586,587,2,0],[-3,0,314,315,-1,-4,587,587,3,1],[-4,-1,315,316,0,-4,587,588,3,1],[-3,0,316,317,-1,-5,588,589,2,0],[-4,-1,317,319,0,-4,589,589,3,2],[-3,-1,319,320,0,-5,589,590,3,1],[-5,-1,320,322,0,-5,590,591,2,1],[-4,-1,322,323,0,-5,591,592,2,2],[-3,-1,323,325,0,-6,592,593,2,0],[-5,-1,325,326,0,-5,593,594,3,2],[-3,-1,326,328,0,-5,594,594,1,2],[-4,-1,328,329,0,-2],[-4,-1,329,331,0,-2],[-3,0,331,333,0,-4],[-4,-1,333,334,0,-2],[-4,-2,334,336,1,-1],[-4,-1,336,337,0,-2],[-3,-1,337,339,0,-2],[-3,-1,339,340,1,-2],[-3,-1,340,342,1,-2],[-4,-1,342,343,0,-2],[-3,-2,343,345,1,-1],[-2,0,345,345,0,-1],[-4,-1,345,346,1,-1],[-2,-1,346,347,0,-1],[-2,0,347,348,0,-1],[-3,-1,348,348,1,0],[-2,0,348,348,0,0],[-3,-1,348,349,1,0],[-1,0,349,349,1,0],[1,0,349,349,1,0],[0,0,349,349,1,0],[1,0,349,349,0,0],[0,0,349,349,1,0],[1,0,349,349,1,0],[1,0,349,349,1,0],[1,0,349,349,0,0],[2,-1,349,349,-1,1],[1,-1,349,348,0,1],[1,-1,348,348,0,1],[2,-1,348,348,0,3],[0,-1,348,347,-1,2],[2,0,347,347,-1,2],[1,-2,347,346,-1,3],[2,-1,346,345,-1,3],[1,-2,345,345,-2,4],[1,-2,345,344,-1,4],[2,-2,344,343,0,4],[2,-2,343,342,-1,4],[2,-2,342,341,-1,5],[1,-2,341,340,-1,5],[2,-3,340,339,-1,6],[2,-2,339,337,0,5],[1,-3,337,336,-1,6],[2,0],[2,1],[2,1],[1,1],[1,0],[3,1],[1,-1],[1,2],[2,0],[1,1],[2,0],[2,1],[1,-1],[1,1],[2,0],[0,1],[2,0],[1,1],[1,0],[1,0],[1,0],[1,1],[1,1],[1,1],[0,0],[1,0],[1,0],[0,0],[1,1],[0,0],[1,1],[-1,-2],[1,1],[0,1],[1,-2],[0,1],[0,0]]
  function between(a,b,i,f){
    const row=motionRows[i]
    const ax=i%11%6*width,ay=i%11>=6?height:0
    const bx=(i+1)%11%6*width,by=(i+1)%11>=6?height:0
    // Align the moving parts before weighting the neighbouring camera views.
    // As soon as they meet the part boundaries disappear.
    let topA=0,topB=0
    ctx.globalAlpha=1-f
    for(let j=0;j<row.length;j+=4){
      const end=row[j+2]??height
      ctx.drawImage(a.image,ax,ay+topA,width,end-topA,-.5*f*row[j],topA-.5*f*row[j+1],width,end-topA)
      topA=end
    }
    ctx.globalCompositeOperation='lighter'
    ctx.globalAlpha=f
    for(let j=0;j<row.length;j+=4){
      const end=row[j+3]??height
      ctx.drawImage(b.image,bx,by+topB,width,end-topB,.5*(1-f)*row[j],topB+.5*(1-f)*row[j+1],width,end-topB)
      topB=end
    }
    ctx.globalAlpha=1
    ctx.globalCompositeOperation='source-over'
  }
  function draw(k) {
    if(k>58)warmInside()
    xray(k)
    k=Math.min(120,k)
    if (drawn===k && cache.size) return
    const i=Math.floor(k),index=Math.floor(i/11)
    const img=sheet(index)
    const direction=drawn>k?-1:1
    const leadBy=!still.matches&&!motionChoice.save&&k<117?2:1
    if(!still.matches){
      sheet(index+direction)
      sheet(index-direction)
      if(leadBy>1)sheet(index+2*direction)
    }
    for (const n of cache.keys()) if((n-index)*direction < -1||(n-index)*direction>leadBy){poses.release(cache.get(n));cache.delete(n)}
    if(!img.decoded)return
    const next=k>i?sheet(Math.floor((i+1)/11)):null
    ctx.clearRect(0,0,width,height)
    if(next?.decoded&&img.image&&next.image)between(img,next,i,k-i)
    else {k=i;poses.draw(ctx,img,i%11,6,width,height)}
    drawn=k
    if(!model.classList.contains('ready'))model.classList.add('ready')
    const pose=String(Math.round(k))
    if(model.dataset.frame!==pose)model.dataset.frame=pose
    const step = k<24 ? 0 : k<66 ? 1 : 2
    if (step !== active) {
      active = step
      parts.forEach((part,i) => {
        part.setAttribute('aria-pressed', String(i===step))
        document.getElementById(part.getAttribute('aria-controls')).hidden = i!==step || on
      })
      pin.firstElementChild.textContent = '0'+(step+1)
    }
    const limits = [0,24,66,120]
    parts.forEach((part,i) => {
      const t = clamp((k-limits[i])/(limits[i+1]-limits[i]))
      part.style.setProperty('--fill', (i===step ? .15+.85*t : t))
    })
    // Project the selected part's edge with the same roll, zoom and pitch as the Blender camera.
    const t = k/120, a = smooth((t-.17)/.31), b = smooth((t-.54)/.37)
    const stud = 4.8*(1-a), crown = stud+7.62*(1-b)
    const ortho = 37.5-5.3*a-7.5*b-.66*smooth(t/.2)-.51*smooth((t-.9)*10)
    const pitch = (15-9*smooth(t/.48)+5*smooth((t-.58)/.42))*Math.PI/180
    const roll = (-9+14*smooth(t/.58)-5*smooth((t-.5)*2))*Math.PI/180
    const z = (.38-crown*.5+[-4.2,stud+1.14,crown+6.2][step])*Math.cos(pitch)
    const x = [-1.6,-1.5,-3.55][step]
    const left = (x*Math.cos(roll)+z*Math.sin(roll))/ortho*2+.5
    const top = .5-(z*Math.cos(roll)-x*Math.sin(roll))/ortho
    pinX=left;pinY=top;placePin()
    pin.style.opacity = smooth(Math.min(Math.abs(k-23.5), Math.abs(k-65.5))/5)
    model.style.setProperty('--shift', (-Math.sin(roll)*135)+'%')
    model.style.setProperty('--shadow',.62+.36*t)
    sheen.style.transform='translateX('+((t-.5)*18)+'%)'
  }

  const isBridge=()=>document.body.dataset.topic==='bridge'
  const bridgeGrid=section.querySelector('.ceramic-grid')
  const bridgeCanvas=bridgeGrid.querySelector('canvas')
  const resolution=innerWidth<=600?480:736
  bridgeCanvas.width=bridgeCanvas.height=resolution
  // No empty stage on a cold, fast scroll.
  bridgeCanvas.style.background='url(bridge.webp) center/contain no-repeat'
  const hidePoster=new MutationObserver(()=>{
    if(bridgeCanvas.classList.contains('live')){
      bridgeCanvas.style.background='none'
      hidePoster.disconnect()
    }
  })
  hidePoster.observe(bridgeCanvas,{attributes:true,attributeFilter:['class']})
  const movie=film(bridgeCanvas,'bridge'+resolution,120,false,true)
  const overhead=bridgeGrid.querySelector('.overhead')
  const steps=[...bridgeGrid.querySelectorAll('.part')]
  const bridgeMove=k=>move(k*last/119)
  let bridgeFrame=-1
  steps.forEach((el,i)=>el.onclick=()=>bridgeMove([28,58,80][i]))
  bridgeGrid.querySelector('.replay').onclick=()=>bridgeMove(28)
  overhead.onclick=()=>bridgeMove(bridgeFrame>95?80:119)
  function drawBridge(k){
    const position=clamp(k/last)*119
    const n=position
    movie(position)
    if(bridgeFrame===position)return
    bridgeFrame=position
    const view=n>95,active=n<40?0:n<77?1:2
    if(n>75||scene.style.getPropertyValue('--scan')!=='0')scene.style.setProperty('--scan',smooth((n-75)/26))
    sheen.style.transform='translateX('+(-10+20*n/119)+'%)'
    ceramic.style.setProperty('--level',smooth((n-5)/21))
    ceramic.style.setProperty('--seat',smooth((n-38)/42))
    if(overhead.getAttribute('aria-pressed')!==String(view)){
      overhead.setAttribute('aria-pressed',String(view))
      overhead.querySelector('span').textContent=view?'Вид сбоку':'Вид сверху'
    }
    const edges=[0,40,77,119]
    steps.forEach((el,i)=>{
      if(el.getAttribute('aria-pressed')!==String(i===active))el.setAttribute('aria-pressed',String(i===active))
      const label=document.getElementById('bridge-'+i);if(label.hidden!==(i!==active))label.hidden=i!==active
      const progress=clamp((n-edges[i])/(edges[i+1]-edges[i]))
      el.style.setProperty('--fill',(i===active?.15+.85*progress:progress))
    })
  }
  // Two equal, critically damped stages smooth wheel steps without shifting
  // the camera relative to the model. Use elapsed time instead of frame count.
  let intermediate=current
  function tick(now) {
    raf = 0
    if (!inRange) return
    const elapsed=now-before
    const dt=elapsed>90||elapsed<=0?16.67:Math.min(40,elapsed)
    before=now
    if(still.matches||Math.max(Math.abs(target-current),Math.abs(target-intermediate))<.012){
      current=intermediate=target
    }else{
      const t=dt/26, decay=Math.exp(-t)
      current=target+((current-target)+(intermediate-target)*t)*decay
      intermediate=target+(intermediate-target)*decay
    }
    if(target<current&&current<52&&current>0&&!motionChoice.save)window.prepareReturn?.()
    window.showIntro?.(clamp(1+current/lead),now,current!==target)
    if(isBridge()){
      if(current>-50)drawBridge(current)
    }else if(current>-50||still.matches||drawn===-1&&cache.get(0)?.decoded)draw(Math.max(0,current))
    if (current!==target||intermediate!==target) queue()
  }
  // Prepare the next camera angle while the preceding scene is visible.
  function warm(next){
    if(still.matches||motionChoice.save||!inRange)return
    if(next<=-69&&(!studioWarm||performance.now()<settleUntil))return

    if(!isBridge()){
      if(next<0&&current<20){sheet(0);sheet(1)}
      if(next>-62||studioWarm)poses.prefetch('assets/assembly/'+width+'-5.webp')
      if(next>45)poses.prefetch('assets/macro/0.webp')
      if(next>55)poses.prefetch('assets/macro/3.webp')
      if(next>59)poses.prefetch('assets/macro/6.webp')
    }
    if(isBridge()){
      if(next<0&&current<20)movie.warm(0)
      if(next>-62||studioWarm)poses.prefetch('assets/bridge'+resolution+'/7.webp')
      if(next>-32)poses.prefetch('assets/bridge'+resolution+'/14.webp')
    }else if(next>58&&next<118&&current<118){
      closeUp.warm(0)
    }
  }
  // Decode the section view before the first scroll exposes its clip mask.
  const innerView=model.querySelector('.inner-view')
  innerView.decoding='async'
  function warmInside(){
    if(innerView.hasAttribute('src'))return
    innerView.src=innerView.dataset.src
    innerView.decode?.().catch(()=>{})
  }
  let settleUntil=0,settleTimer=0
  let studioWarm=false
  function stageAhead(){
    studioWarm=true
    if(inRange&&!still.matches&&!motionChoice.save&&target<=-69){
      warmInside()
      warm(target)
      if(!isBridge())closeUp.warm(0)
    }
  }
  setTimeout(stageAhead,580)
  function sync() {
    target = distance ? (last+lead)*clamp((scrollY-origin)/distance)-lead : manual
    if(!inRange||document.hidden)return
    if(target!==current||still.matches)queue()
    warm(target)
  }
  function measure() {
    origin = section.getBoundingClientRect().top + scrollY
    distance = Math.max(0,section.offsetHeight-scene.offsetHeight)
    sync()
  }
  parts.forEach((button,i) => button.onclick = () => {
    manual = stops[i]
    if (!distance) { sync();return }
    window.scrollTo({top:origin+distance*(manual+lead)/(last+lead),behavior:'smooth'})
  })
  new IntersectionObserver(entries => {
    inRange = entries[0].isIntersecting
    if (inRange) {measure();intermediate=current=target;warm(target);queue()}
    else {clearSheets();closeUp.clear();movie.clear();drawn=bridgeFrame=scanFrame=-2;window.releaseIntro?.()}
  }, {rootMargin:'450px 0px'}).observe(section)
  new ResizeObserver(measure).observe(section)
  window.addEventListener('resize',measure)
  window.addEventListener('pageshow',measure)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)measure()})
  window.addEventListener('scroll',sync,{passive:true})
  still.addEventListener('change',measure)

  section.querySelector('.ride').onclick=()=>isBridge()?bridgeMove(28):move(0)
  section.querySelectorAll('.rewind').forEach(el=>el.onclick=()=>{move(-lead);if(!distance)scrollTo({top:origin,behavior:'instant'})})
  let previousTopic=isBridge()
  new MutationObserver(()=>{
    if(previousTopic===isBridge())return
    previousTopic=isBridge()
    // Avoid starting the offscreen assembly in the input frame.
    clearTimeout(settleTimer)
    settleUntil=performance.now()+310
    settleTimer=setTimeout(()=>{settleUntil=0;if(target<=-69)warm(target)},330)
    clearSheets();closeUp.clear();movie.clear();bridgeFrame=-1;drawn=-1
    scanFrame=-2
    scene.style.setProperty('--scan',0)
    marks.style.setProperty('--ring',0)
    viewport.style.setProperty('--ring',0)
    viewport.style.setProperty('--detail',0)
    if(!distance)manual=-lead
    measure();queue()
  }).observe(document.body,{attributes:true,attributeFilter:['data-topic']})
  measure()
})()

;
const seaTextures=["water-slope.webp"];
;
seaTextures.push(...["water-implant.webp","water-crown.webp"]);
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
 function evening(t){
  queued=0
  if(!document.hidden&&contact){
   if(t-then>=9.5||low.matches){draw(low.matches?0:t*.00075,0,0,1,.8,0,0,0);then=t}
   if(!low.matches)queued=requestAnimationFrame(evening)
  }
 }
 function resume(){if(contact&&!queued)queued=requestAnimationFrame(evening)}
 const assets=[host.dataset.environment,...seaTextures.slice(0,contact?1:3)]
 // Decode in parallel, but keep simultaneous large texture uploads out
 // of the same frame. The static coast stays in place until all are ready.
 let uploads=Promise.resolve()
 Promise.all(assets.map(async(src,i)=>{
   const img=new Image();img.fetchPriority='low';img.src=src;await img.decode()
   const turn=uploads
   uploads=turn.then(()=>new Promise(resolve=>requestAnimationFrame(resolve)))
   await turn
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

;
;(()=>{
 const $=s=>document.querySelector(s)
 const cut=x=>Math.max(0,Math.min(x,1))
 const ease=x=>cut(x)**2*(3-2*cut(x))
 const narrow=matchMedia('(max-width:800px) and (orientation:portrait),(max-aspect-ratio:4/5)')
 const reduced=motionChoice.media
 if(!$('.ocean')){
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
    const draw=film(picture,(card===document.querySelector('.slide')?'i':'p')+picture.width,48)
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
 const a=$('.assembly'),stage=$('.assembly-stage'),ocean=$('.ocean'),focus=$('.focus-box'),model=$('.assembly-object')
 const layers=[...document.querySelectorAll('.piece')]
 const screens=layers.map(el=>el.querySelector('canvas'))
 const sz=innerWidth<=600?480:736
 screens.forEach(c=>{c.width=c.height=sz})
 const roll=[film(screens[0],'stage/a'+sz,41,false,true),film(screens[1],'stage/b'+sz,24,false,true)]
 const restSize=innerWidth<=600?432:680
 const idle=layers.map((layer,i)=>{
  const c=document.createElement('canvas')
  c.width=c.height=restSize;c.className='at-rest'
  layer.append(c)
  return {phase:0,canvas:c,draw:film(c,(i?'c':'i')+restSize,48,false,true)}
 })
 // A band of light follows the enamel silhouette, including the moving cusps.
 const shine=document.createElement('canvas')
 shine.width=shine.height=restSize
 layers[1].append(shine)
 const ctx=shine.getContext('2d')
 let beam
 function sweep(t,live){
   const phase=(t%6.7-.4)/2.46
   if(!live||phase<0||phase>1){shine.style.opacity=0;return}
   const w=restSize,row=w*(.02+ease(phase)*.96)
   ctx.clearRect(0,0,w,w)
   ctx.drawImage(idle[1].canvas,0,0)
   ctx.globalCompositeOperation='source-in'
   ctx.save()
   ctx.translate(w*.5,row)
   ctx.rotate(-.15)
   if(!beam){
    beam=ctx.createLinearGradient(0,-w*.24,0,w*.085)
    beam.addColorStop(0,'#a7e2ff00')
    beam.addColorStop(.69,'#7fd1f191')
    beam.addColorStop(.73,'#ffffffef')
    beam.addColorStop(.752,'#e3faffde')
    beam.addColorStop(1,'#75cdf000')
   }
   ctx.fillStyle=beam
   ctx.fillRect(-w,-w,2*w,2*w)
   ctx.restore()
   ctx.globalCompositeOperation='source-over'
   shine.style.opacity=.95
 }

 const lake=window.lagoon
 let warmTimer=0,resizeFrame=0,enter=null,titleMove=null
 function primeOther(){
   if(topic<0||intro>.02||reduced.matches||motionChoice.save||document.hidden)return
   idle[1-topic].draw.prime()
 }
 function prepareScroll(){
   if(visible&&intro===0&&!reduced.matches&&!motionChoice.save){
     roll[topic].warm(0)

   }
 }
 let waterTime=-Infinity
 const title=$('.which'),dial=$('.dial'),grids=stage.querySelectorAll('.assembly-grid')
 let intro=0,visible=false,frame=0,time=0,previous=0,tx=0,ty=0,mx=0,my=0
 let cx=0,cy=0,w=0,h=0,dx=0,dy=0,side=0,endSide=0,plane=0,topic=-1
 const coast=$('.horizon'),opening=$('.opening'),lower=$('.lower'),lunar=$('.lunar')
 const captions=stage.querySelectorAll('.assembly-heading,.assembly-parts')
 const models=stage.querySelectorAll('.assembly-model')
 function resize(){
  const s=stage.getBoundingClientRect(),m=(topic?$('.ceramic-view'):model).getBoundingClientRect()
  w=s.width;h=s.height
  side=focus.offsetHeight;endSide=m.height;cx=focus.offsetLeft;cy=focus.offsetTop
  dx=m.left+m.width/2-s.left-focus.offsetLeft
  dy=m.top+m.height/2-s.top-focus.offsetTop
  plane=Math.max(.785*h,focus.offsetTop+side*.49)
  request()
 }
 function sync(){
  const next=Number(document.body.dataset.topic==='bridge')
  if(topic===next)return
  const first=topic<0
  topic=next
  clearTimeout(warmTimer)
  if(!first){
   idle[1-topic].draw.park()
   roll[1-topic].clear()
  }
  if(!reduced.matches&&intro<.42){
   if(intro===0){
     layers[topic].classList.remove('active')
     layers[topic].classList.add('orbit')
   }
   idle[topic].draw.prime()
   warmTimer=setTimeout(prepareScroll,first?240:120)
  }
  title.textContent=topic?'Коронка':'Имплант'
  $('.ride b').textContent=topic?'Установка моста в 3D':'Сборка импланта в 3D'
  // Batch geometry reads after all topic observers have changed their text.
  if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;resize()})
  request()
 }
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-topic']})
 sync()
 function switchModel(){
  const id=topic?'implant':'bridge'
  const direction=this.classList.contains('go-prev')?-1:1
  if(matchMedia('(pointer:coarse)').matches)this.blur()
  choose(id)
  try {history.replaceState(null,'','#'+id)}catch{}
  window.scrollTo({top:0,left:0,behavior:'instant'})
  sync()
  enter?.cancel()
  titleMove?.cancel()
  if(!reduced.matches){
   const timing={duration:255,easing:'cubic-bezier(.2,.7,.25,1)'}
   enter=layers[topic].animate?.([{transform:'translate3d('+direction*12+'px,0,0)'},{transform:'none'}],timing)
   titleMove=title.animate?.([{transform:'translateX('+direction*5+'px)'},{transform:'none'}],timing)
  }
 }
 for(const b of document.querySelectorAll('.change button')){
  b.onclick=switchModel
  b.addEventListener('pointerenter',primeOther,{passive:true})
  b.addEventListener('focus',primeOther)
 }
 function request(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
 function draw(now){
  frame=0
  if(!visible||document.hidden)return
  if(intro>=1)return
  const still=reduced.matches
  if(!still&&now-previous<9.5&&intro===0){request();return}
  const d=still?0:Math.min(60,now-previous);previous=now;time+=d*.001
  const u=ease(intro),inv=1-u
  const bridge=topic
  const catchUp=1-Math.exp(-d/289)
  mx+=(tx-mx)*catchUp;my+=(ty-my)*catchUp
  const bob=still?0:Math.sin(time*1.21)*side*.012
  const shiftX=u*dx+mx*inv, shiftY=u*dy+(bob+my)*inv
  const dim=side+(endSide-side)*u
  focus.style.transform='translate(-50%,-50%) translate3d('+shiftX+'px,'+shiftY+'px,0) scale('+(dim/side)+')'
  // Load the resting pose before the camera returns to the water.
  if(intro>.24&&intro<.4&&returning&&!still&&!motionChoice.save)idle[topic].draw.prime()
  const free=intro<(topic?.22:.09)&&!still
  if(intro>.42&&idle[topic].canvas.classList.contains('live')){
   idle[topic].phase=0
   idle[topic].draw.clear()
   idle[topic].canvas.classList.remove('live')
  }
  const action=cut((intro-.09)/.91)
  if(free){
   const item=idle[topic]
   if(item.canvas.classList.contains('live'))item.phase+=d*.001*(topic?.96:1.09)
   const spin=(.5-.5*Math.cos(item.phase))*(1-ease(intro/.09))
   item.draw(spin*47)
  }
  sweep(time,topic&&free&&intro<.01)
  if(!topic&&intro>.035)roll[0](40*action)
  if(!topic&&focus.style.getPropertyValue('--veil'))focus.style.removeProperty('--veil')
  if(topic){
    const join=ease((intro-.12)/.1)
    idle[1].canvas.style.transform='scale('+(1-(1-14.8/31.4)*ease(intro/.16))+')'
    idle[1].canvas.style.opacity=still?0:1-join
    if(intro>.04)roll[1](23*cut((intro-.19)/.81))
    screens[1].style.opacity=join
    focus.style.setProperty('--veil',1-ease(intro/.11))
  }
  const el=layers[topic]
  el.classList.toggle('active',intro>=(topic?.22:.09))
  el.classList.toggle('orbit',free)
  if(intro<.85&&(still||now-waterTime>=9.5)){
   waterTime=now
   lake?.draw(time,(cx+shiftX)/w,(cy+shiftY)/h,dim/h,
    (topic?.769:plane/h),topic,free?Number(idle[topic].canvas.dataset.frame||0):0,1-ease(intro/(topic?.13:.47)))
  }
  if(!still&&intro<.85&&!scrollDriving)request()
 }
 window.addEventListener("seaready",request)
 window.prepareReturn=()=>{if(topic>=0&&intro===1)roll[topic].approachEnd()}
 window.releaseIntro=()=>{roll.forEach(draw=>draw.clear());idle.forEach(layer=>layer.draw.clear())}
 let lastIntro=-1,scrollDriving=false,returning=false
 window.showIntro=(t,now,moving)=>{
  scrollDriving=moving&&t>0&&t<1
  if(t===lastIntro){if(!scrollDriving&&t<.85)request();return}
  returning=t<intro
  lastIntro=intro=t
  const copy=1-ease(t/.44),parts=ease((t-.49)/.46)
  // Transform just the visible layers. Avoid invalidating the entire DOM on each frame.
  const match=ease((t-.93)/.07)
  coast.style.opacity=1-ease((t-.15)/.7)
  coast.style.transform='scale('+(1+Math.min(t,.85)*.23)+')'
  opening.style.opacity=lower.style.opacity=copy
  opening.style.translate='0 '+(-55*Math.min(t,.44))+'px'
  lower.style.translate='0 '+((1-copy)*35)+'px'
  lunar.style.setProperty('--copy',copy)
  dial.style.setProperty('--parts',parts)
  for(const el of captions){
    el.style.opacity=parts
    el.style.translate='0 '+(28*(1-parts))+'px'
  }
  for(const el of models)el.style.opacity=match
  focus.style.opacity=1-match
  stage.classList.toggle('lab',t>=.49)
  stage.classList.toggle('in-studio',t>=.85)
  if(ocean.inert!==(t>.47))ocean.inert=t>.47
  for(const el of grids) if(el.inert!==(t<.49))el.inert=t<.49
  if(t===1){
   for(const layer of idle){
     layer.phase=0
     layer.draw.clear()
     layer.canvas.classList.remove('live')
   }
   // Keep the adjoining two sheets for reverse scroll, not the entire intro.
   roll[topic].park(true)
   roll[1-topic].clear()
  }
  if(visible&&t>0&&t<1){
    if(frame)cancelAnimationFrame(frame)
    frame=0
    draw(now)
  }else request()
 }
 new ResizeObserver(resize).observe(stage)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)resize()}).observe(a)
 stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduced.matches)return
  tx=16*(e.clientX/w-.5);ty=11*(e.clientY/h-.5)
 },{passive:true})
 stage.addEventListener('pointerleave',()=>{tx=ty=0})
 document.addEventListener('visibilitychange',request)
 reduced.addEventListener('change',resize)
 resize()
 let update=0,art=null
 // WebKit rasterizes the price illustration when its hidden panel is switched,
 // even several screens below the viewport. Keep layout space but defer the art.
 const prices=$('.prices')
 if(prices){
   const updateArt=near=>prices.classList.toggle('art-away',!near)
   updateArt(prices.getBoundingClientRect().top<innerHeight*2.5)
   new IntersectionObserver(([entry])=>updateArt(entry.isIntersecting),
     {rootMargin:'1850px 0px'}).observe(prices)
 }
 const watchPrint=new IntersectionObserver(entries=>{
   for(const e of entries){
     if(e.isIntersecting)art=e.target
     else if(art===e.target)art=null
   }
   if(art&&!update)update=requestAnimationFrame(track)
 },{rootMargin:'90px'})
 document.querySelectorAll('.pricepanel .print').forEach(el=>watchPrint.observe(el))
 function track(){
   update=0
   if(reduced.matches)return
   const print=art?.getBoundingClientRect()
   if(print&&print.height&&print.top<innerHeight&&print.bottom>0){
    const pos=(innerHeight-print.top)/(innerHeight+print.height)-.5
    art.style.setProperty('--depth',pos*19+'%')
    art.style.setProperty('--pitch',pos*32+'deg')
   }
   if(visible&&intro>.48&&innerWidth>800)dial.style.rotate=(scrollY*.047)+'deg'
 }
 addEventListener('scroll',()=>{if(!update)update=requestAnimationFrame(track)},{passive:true})
 track()
})()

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
  // The other tab has display:none. Observe the shared pricing section
  // so switching never has to start a cold decode on the click frame.
  const panel=card.closest('.pricepanel')
  new IntersectionObserver(([e])=>{
    if(e.isIntersecting&&!low.matches&&!motionChoice.save){
      const pose=(1-Math.cos(elapsed*(i?.00096:.00112)+i*1.4))*23.5
      if(!vis&&!panel?.hidden)filmFrame(pose)
      else filmFrame.warm(pose)
      if(panel?.hidden){
        const bg=new Image()
        bg.decoding='async';bg.fetchPriority='low'
        bg.src=i?'pearl1.webp':'pearl0.webp'
        bg.decode?.().catch(()=>{})
      }
    }else if(!vis)filmFrame.clear()
  },{rootMargin:'760px'}).observe(card.closest('.prices')||card)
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
 const heading=document.querySelector('.opening h1 span')
 const sync=()=>{
  const bridge=document.body.dataset.topic==='bridge'
  heading.textContent=bridge?'Протезирование':'Имплантация'
 }
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-topic']})
 sync()
 document.querySelectorAll('.fee-toggle').forEach(btn=>{
  const panel=document.getElementById(btn.getAttribute('aria-controls'))
  btn.addEventListener('click',()=>{
   const show=btn.getAttribute('aria-expanded')!=='true'
   btn.setAttribute('aria-expanded',String(show))
   panel.inert=!show
  })
 })
})()
if(location.hash==='#prices' && performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
 const prices=document.querySelector('#prices')
 window.addEventListener('load',()=>prices.scrollIntoView({block:'start',behavior:'instant'}),{once:true})
}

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
 new IntersectionObserver(([item])=>{
   if(!item.isIntersecting){for(const i of frames.keys())releaseFrame(i);return}
   if(!reduced()){
     prepare()
     const pos=Math.floor(24-24*Math.cos(clock*.021/44))
     for(let i=-1;i<=5;i++)requestFrame(pos+i)
   }
 },{rootMargin:'960px'}).observe(root)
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
