async function fetchMotion(path,options){
 try{
  const response=await fetch(path,options)
  if(response.status<500)return response
 }catch{}
 await new Promise(resolve=>setTimeout(resolve,380))
 return fetch(path,{...options,cache:'reload'})
}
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
// Independently decodable groups with colour and the matching coverage plane.
// Only the requested sheets are expanded, entirely inside this worker.
const packed = (() => {
 const catalog={"flow-assembly-304":{"codec":"avc1.64001f","keys":["assets/assembly/304-0.webp","assets/assembly/304-1.webp","assets/assembly/304-2.webp","assets/assembly/304-3.webp","assets/assembly/304-4.webp","assets/assembly/304-5.webp","assets/assembly/304-6.webp","assets/assembly/304-7.webp","assets/assembly/304-8.webp","assets/assembly/304-9.webp","assets/assembly/304-10.webp"],"ends":[52586,116909,184021,253616,324209,385848,454537,532729,614065,695894,760848]},"flow-assembly-480":{"codec":"avc1.640020","keys":["assets/assembly/480-0.webp","assets/assembly/480-1.webp","assets/assembly/480-2.webp","assets/assembly/480-3.webp","assets/assembly/480-4.webp","assets/assembly/480-5.webp","assets/assembly/480-6.webp","assets/assembly/480-7.webp","assets/assembly/480-8.webp","assets/assembly/480-9.webp","assets/assembly/480-10.webp"],"ends":[89206,194294,304763,418306,534530,640046,756524,886535,1021281,1158978,1269669]},"flow-bridge480":{"codec":"avc1.64001f","keys":["assets/bridge480/0.webp","assets/bridge480/1.webp","assets/bridge480/2.webp","assets/bridge480/3.webp","assets/bridge480/4.webp","assets/bridge480/5.webp","assets/bridge480/6.webp","assets/bridge480/7.webp","assets/bridge480/8.webp","assets/bridge480/9.webp","assets/bridge480/10.webp","assets/bridge480/11.webp","assets/bridge480/12.webp","assets/bridge480/13.webp","assets/bridge480/14.webp"],"ends":[29898,68311,122785,177260,228443,278312,331692,384425,433732,477683,512888,554147,595954,636839,670714]},"flow-bridge736":{"codec":"avc1.64002a","keys":["assets/bridge736/0.webp","assets/bridge736/1.webp","assets/bridge736/2.webp","assets/bridge736/3.webp","assets/bridge736/4.webp","assets/bridge736/5.webp","assets/bridge736/6.webp","assets/bridge736/7.webp","assets/bridge736/8.webp","assets/bridge736/9.webp","assets/bridge736/10.webp","assets/bridge736/11.webp","assets/bridge736/12.webp","assets/bridge736/13.webp","assets/bridge736/14.webp"],"ends":[54517,123996,223121,323083,417598,509169,608497,708557,800609,881863,947747,1024534,1101731,1176967,1241064]},"flow-c432":{"codec":"avc1.64001f","keys":["assets/c432/0.webp","assets/c432/1.webp","assets/c432/2.webp","assets/c432/3.webp","assets/c432/4.webp","assets/c432/5.webp"],"ends":[27313,54173,81001,106983,133347,158406]},"flow-c680":{"codec":"avc1.640028","keys":["assets/c680/0.webp","assets/c680/1.webp","assets/c680/2.webp","assets/c680/3.webp","assets/c680/4.webp","assets/c680/5.webp"],"ends":[52800,106303,159458,211185,262441,311963]},"flow-i432":{"codec":"avc1.64001f","keys":["assets/i432/0.webp","assets/i432/1.webp","assets/i432/2.webp","assets/i432/3.webp","assets/i432/4.webp","assets/i432/5.webp"],"ends":[46313,92722,139637,186144,232299,272271]},"flow-i680":{"codec":"avc1.640028","keys":["assets/i680/0.webp","assets/i680/1.webp","assets/i680/2.webp","assets/i680/3.webp","assets/i680/4.webp","assets/i680/5.webp"],"ends":[85905,171850,260489,349970,437662,514247]},"flow-macro":{"codec":"avc1.640020","keys":["assets/macro/0.webp","assets/macro/1.webp","assets/macro/2.webp","assets/macro/3.webp","assets/macro/4.webp","assets/macro/5.webp","assets/macro/6.webp"],"ends":[91759,221642,394468,681400,1081522,1340220,1401736]},"flow-p432":{"codec":"avc1.64001f","keys":["assets/p432/0.webp","assets/p432/1.webp","assets/p432/2.webp","assets/p432/3.webp","assets/p432/4.webp","assets/p432/5.webp"],"ends":[27756,55829,84209,112205,139760,165479]},"flow-p680":{"codec":"avc1.640028","keys":["assets/p680/0.webp","assets/p680/1.webp","assets/p680/2.webp","assets/p680/3.webp","assets/p680/4.webp","assets/p680/5.webp"],"ends":[50989,103854,157415,209620,261729,309949]},"flow-stage-a480":{"codec":"avc1.64001f","keys":["assets/stage/a480/0.webp","assets/stage/a480/1.webp","assets/stage/a480/2.webp","assets/stage/a480/3.webp","assets/stage/a480/4.webp","assets/stage/a480/5.webp"],"ends":[48798,103367,152776,196994,236902,245099]},"flow-stage-a736":{"codec":"avc1.64002a","keys":["assets/stage/a736/0.webp","assets/stage/a736/1.webp","assets/stage/a736/2.webp","assets/stage/a736/3.webp","assets/stage/a736/4.webp","assets/stage/a736/5.webp"],"ends":[88863,188056,276811,356377,427896,441419]},"flow-stage-b480":{"codec":"avc1.64001f","keys":["assets/stage/b480/0.webp","assets/stage/b480/1.webp","assets/stage/b480/2.webp"],"ends":[34110,67369,98891]},"flow-stage-b736":{"codec":"avc1.64002a","keys":["assets/stage/b736/0.webp","assets/stage/b736/1.webp","assets/stage/b736/2.webp"],"ends":[61759,121492,179398]}}
 const byPath=new Map(), downloads=new Map()
 for(const [name,c] of Object.entries(catalog)){
  c.name=name
  c.keys.forEach((url,i)=>byPath.set(url,[c,i]))
 }
 let gl,surface,decoder,format,job,tail=Promise.resolve(),disabled=false
 function begin(c){
  if(downloads.has(c))return downloads.get(c)
  const bytes=new Uint8Array(c.ends[c.ends.length-1])
  const gates=c.keys.map(()=>{
   const t={}
   t.promise=new Promise((ok,fail)=>{t.ok=ok;t.fail=fail})
   t.promise.catch(()=>{})
   return t
  })
  const value={bytes,gates}
  downloads.set(c,value)
  ;(async()=>{
   const res=await fetchMotion(c.name+'.bin',{priority:c.name==='flow-macro'?'low':'high'})
   if(!res.ok)throw Error('motion stream '+res.status)
   const reader=res.body.getReader()
   let n=0,index=0
   for(;;){
    const {done,value}=await reader.read()
    if(done)break
    bytes.set(value,n);n+=value.length
    while(index<gates.length&&n>=c.ends[index])gates[index++].ok()
   }
   if(n!==bytes.length)throw Error('partial stream')
  })().catch(error=>{downloads.delete(c);for(const g of gates)g.fail(error)})
  return value
 }
 function setup(){
  surface=new OffscreenCanvas(1,1)
  gl=surface.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true})
  if(!gl)throw Error('WebGL unavailable')
  const program=gl.createProgram()
  function add(type,src){
    const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
    gl.attachShader(program,s);gl.deleteShader(s)
  }
  add(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){gl_Position=vec4(p,0.,1.);uv=(p*vec2(1.,-1.)+1.)*vec2(.25,.5);}')
  add(gl.FRAGMENT_SHADER,`precision highp float;
   varying vec2 uv;uniform sampler2D tex;
   void main(){
    float a=texture2D(tex,uv+vec2(.5,0.)).r;
    a=clamp((a-.009)/.982,0.,1.);
    gl_FragColor=vec4(texture2D(tex,uv).rgb*a,a);
   }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('program')
  gl.useProgram(program)
  const i=gl.getAttribLocation(program,'p')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST)
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 }
 function raster(frame){
  try{
   const {w,h,cols}=job
   const i=job.n++
   gl.viewport(i%cols*w,surface.height-(Math.floor(i/cols)+1)*h,w,h)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,frame)
   gl.drawArrays(gl.TRIANGLES,0,3)
  }catch(e){job.error=e}finally{frame.close()}
 }
 async function render(m,c,idx,bytes){
  if(!pending.has(m.id))return
  if(disabled)throw Error('fallback')
  if(!gl)setup()
  if(gl.isContextLost())throw Error('lost graphics context')
  const {w,h,cols}=m
  const width=w*cols,height=h*2
  if(surface.width!==width)surface.width=width
  if(surface.height!==height)surface.height=height
  gl.clear(gl.COLOR_BUFFER_BIT)
  job={w,h,cols,n:0}
  if(!decoder||decoder.state==='closed')decoder=new VideoDecoder({output:raster,error:e=>{job.error=e}})
  // Each atlas starts with a key frame. Reuse the flushed decoder across
  // adjacent groups of identical dimensions, including on reverse scroll.
  const nextFormat=c.codec+':'+w+'x'+h
  if(decoder.state!=='configured'||format!==nextFormat){
    decoder.configure({codec:c.codec,codedWidth:w*2,codedHeight:h,optimizeForLatency:true})
    format=nextFormat
  }
  let pos=idx?c.ends[idx-1]:0,count=0
  while(pos<c.ends[idx]){
   const size=bytes[pos]*65536+bytes[pos+1]*256+bytes[pos+2]
   pos+=3
   if(!size||pos+size>c.ends[idx])throw Error('broken group')
   decoder.decode(new EncodedVideoChunk({type:count?'delta':'key',timestamp:16667*count++,data:bytes.subarray(pos,pos+size)}))
   pos+=size
  }
  let guard
  try{
   await Promise.race([decoder.flush(),new Promise((_,reject)=>{
    guard=setTimeout(()=>reject(Error('stalled decoder')),1800)
   })])
  }catch(error){
   if(decoder.state!=='closed')decoder.close()
   disabled=true
   throw error
  }finally{clearTimeout(guard)}
  if(job.error||job.n!==count||gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('video frame')
  if(!pending.has(m.id))return
  const sheet=surface.transferToImageBitmap()
  postMessage({id:m.id,sheet},[sheet])
 }
 const canRun=typeof VideoDecoder==='function'&&typeof OffscreenCanvas==='function'&&typeof EncodedVideoChunk==='function'
 return async m=>{
  if(!canRun||disabled||!byPath.has(m.url))return false
  const [c,i]=byPath.get(m.url)
  if(c.name==='flow-macro'){
   for(const [stream,loading] of downloads)if(stream.name.startsWith('flow-assembly-'))await loading.gates[loading.gates.length-1].promise.catch(()=>{})
  }
  const {bytes,gates}=begin(c)
  if(m.prefetch)return true
  try{
   await gates[i].promise
   if(!pending.has(m.id))return true
   const piece=tail.then(()=>render(m,c,i,bytes))
   tail=piece.catch(()=>{})
   await piece
   return true
  }catch(e){
   if(!disabled)console.warn('Using original WebP sheets',e.message)
   disabled=true
   return false
  }
 }
})()

const pending=new Set()
onmessage=async({data:m})=>{
 const {id,url,w,h,cols,count}=m
 if(m.prefetch){if(await packed(m))return;motionBank.get(url).catch(()=>{});return}
 if(m.stop){pending.delete(id);return}
 pending.add(id)
 let sheet,frames=[]
 try{
  if(m.sheet&&await packed(m))return
  if(!pending.has(id))return
  const file=await motionBank.get(url)
  if(!pending.has(id))return
  sheet=await createImageBitmap(file)
  if(!pending.has(id))return
  if(m.sheet){
   // Materialize lazy WebP pixels on the decoder thread before first use.
   // Use the original atlas dimensions, including the padded terminal sheet.
   if(typeof OffscreenCanvas==='function' && /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium/.test(navigator.userAgent)){
     try{
       const surface=new OffscreenCanvas(sheet.width,sheet.height)
       const ctx=surface.getContext('2d')
       ctx.drawImage(sheet,0,0)
       const raster=surface.transferToImageBitmap()
       sheet.close();sheet=raster
       surface.width=surface.height=0
     }catch{}
   }
   postMessage({id,sheet},[sheet]);sheet=null
   return
  }
  for(let i=0;i<count&&pending.has(id);i++){
   frames.push(await createImageBitmap(sheet,(i%cols)*w,Math.floor(i/cols)*h,w,h))
  }
  if(pending.has(id)){postMessage({id,frames},frames);frames=[]}
 }catch(e){if(pending.has(id))postMessage({id})}
 finally{
  sheet?.close()
  for(const frame of frames)frame.close()
  pending.delete(id)
 }
}
