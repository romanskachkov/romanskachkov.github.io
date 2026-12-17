const $=s=>document.querySelector(s), root=document.documentElement
const cord=$('.cord'),v=$('video'),panel=$('.player'),seek=$('#seek'),volume=$('#volume'),full=$('#full')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function syncTheme(){
 const dark=root.classList.contains('dark')
 cord.setAttribute('aria-label',dark?'Включить светлую тему':'Включить тёмную тему')
 $('meta[name=theme-color]').content=dark?'#181411':'#f8f1e6'
}
syncTheme()
function switchTheme(){
 const change=()=>{
  const dark=root.classList.toggle('dark')
  try{localStorage.setItem('cinema-light',dark?'off':'on')}catch{}
  syncTheme()
 }
 if(document.startViewTransition && !reduced.matches && v.paused)document.startViewTransition(change)
 else change()
}
let startY=null
function resetPull(){
 startY=null
 cord.firstElementChild.style.cssText=''
}
cord.onpointerdown=e=>{
 if(e.button!==0)return
 cord.style.animation='none'
 startY=e.clientY
 cord.setPointerCapture(e.pointerId)
}
cord.onpointermove=e=>{
 if(startY===null)return
 const dy=Math.max(0,Math.min(e.clientY-startY,72))
 cord.firstElementChild.style.cssText='transition:none;transform:translateY('+dy+'px)'
}
cord.onpointerup=cord.onpointercancel=resetPull
cord.onclick=switchTheme
let timer
function wake(){
 panel.classList.remove('hidebar')
 clearTimeout(timer)
 if(!v.paused)timer=setTimeout(()=>panel.classList.add('hidebar'),2400)
}
function state(){
 document.body.classList.toggle("watching",!v.paused)
 panel.classList.toggle("playing",!v.paused)
 let label=v.ended?'Смотреть ещё раз':v.paused?(v.currentTime?'Продолжить':'Смотреть ролик'):'Пауза'
 $('.watch b').textContent=label
 for(const b of [$('.watch'),$('#toggle'),$('.surface')]){
  b.setAttribute('aria-label',label)
  b.querySelector('use')?.setAttribute('href',v.ended?'#replay':v.paused?'#play':'#pause')
 }
 wake()
}
function fail(){$('.fallback').hidden=false}
async function toggle(){
 if(!v.paused){v.pause();return}
 try{await v.play()}catch(e){if(e.name!=='AbortError')fail()}
}
for(const b of [$('.watch'),$('#toggle'),$('.surface')])b.onclick=toggle
v.onplay=v.onpause=v.onended=()=>{state();sync()}
v.onerror=fail
if(v.error)fail()
v.onplaying=()=>{$('.fallback').hidden=true}
function stamp(t){return String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')}
function sync(){
 if(!isFinite(v.duration))return
 seek.max=v.duration
 seek.value=v.currentTime
 seek.style.setProperty('--pos',100*v.currentTime/v.duration+'%')
 $('time').textContent=stamp(v.ended?Math.round(v.duration):v.currentTime)
 seek.setAttribute('aria-valuetext',$('time').textContent+' из '+stamp(Math.round(v.duration)))
 $('.watch small').textContent=stamp(Math.round(v.duration))
}
v.ontimeupdate=v.onloadedmetadata=sync
seek.oninput=()=>{v.currentTime=Number(seek.value);sync();wake()}
volume.onclick=()=>{v.muted=!v.muted;wake()}
v.onvolumechange=()=>{
 volume.classList.toggle('muted',v.muted)
 volume.setAttribute('aria-label',v.muted?'Включить звук':'Выключить звук')
}
panel.onpointermove=panel.onpointerdown=panel.onfocusin=wake
function screenLabel(){full.setAttribute('aria-label',document.fullscreenElement||panel.classList.contains('expanded')?'Свернуть':'На весь экран')}
document.onfullscreenchange=screenLabel
full.onclick=async()=>{
 try{
  if(panel.classList.contains('expanded'))panel.classList.remove('expanded')
  else if(document.fullscreenElement)await document.exitFullscreen()
  else if(panel.requestFullscreen&&document.fullscreenEnabled)await panel.requestFullscreen()
  else if(v.webkitEnterFullscreen && v.readyState)v.webkitEnterFullscreen()
  else panel.classList.add('expanded')
 }catch{panel.classList.add('expanded')}
 screenLabel();wake()
}
document.onkeydown=e=>{
 if(e.key==='Escape'){panel.classList.remove('expanded');screenLabel()}
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle()}
}
sync()
$('.watch').hidden=false
v.controls=false
panel.classList.add('ready')

// Match the plane's folded tail to the line as it draws.
const line=$('.ink path'),plane=$('.plane')
if(!reduced.matches && plane.offsetWidth && plane.animate){
 const length=line.getTotalLength()
 let lastAngle=0
 const flight=Array.from({length:161},(_,i)=>{
  const d=length*i/160,pos=line.getPointAtLength(d),next=line.getPointAtLength(Math.min(d+2,length))
  let angle=i===160?0:Math.atan2(next.y-pos.y,next.x-pos.x)*180/Math.PI+27
  angle+=360*Math.round((lastAngle-angle)/360)
  lastAngle=angle
  return {transform:'translate('+((pos.x-400)/1.1)+'%,'+((pos.y-56)*100/94.29)+'%) rotate('+angle+'deg)',opacity:Math.min(1,i/9)}
 })
 const ride=plane.animate(flight,{duration:1900,easing:'cubic-bezier(.35,.05,.15,1)'})
 const trace=$('.ink').getAnimations()[0]
 if(trace?.startTime!=null)ride.startTime=trace.startTime
}
