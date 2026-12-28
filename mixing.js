// The palette holds quantities of wet pigment, separate from the three drawing layers.
// A knife pass lifts a fraction of what it touches, folds it together, then lays it back.
const studioPalette=(()=>{
 const W=400,H=202,N=W*H,tubes=Object.entries(pigments),channels=tubes.length
 const colours=tubes.map(([,hex])=>[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)))
 let paint=new Float32Array(N*channels)
 const undo=[],redo=[]
 const mass=new Float32Array(N),board=new ImageData(W,H)
 const noise=k=>grain[(k*37)&65535]
 function dabAt(x,y,tube,r=17){
 for(let v=Math.max(0,y-r-2);v<=Math.min(H-1,y+r+2);v++){
 for(let u=Math.max(0,x-r-2);u<=Math.min(W-1,x+r+2);u++){
 const i=v*W+u,dx=(u-x)/r,dy=(v-y)/r
 const d=Math.hypot(dx+.1*dy,dy*1.12)+.035*noise(i)+.032*Math.sin(dx*11+dy*4)
 if(d<1)paint[i*channels+tube]+=1.75*Math.sqrt(1-d)+.46*Math.exp(-Math.hypot(dx+.29,dy+.15)*8)
 }
 }
 }
 // Start with a usable set of cool and warm paint. Clearing leaves a bare board.
 dabAt(73,52,1,20);dabAt(196,46,0,21);dabAt(324,55,6,19)
 let storage,sessionOnly=false
 const ready=new Promise(resolve=>{
 let request
 try{request=indexedDB.open('learnToDrawPalette',1)}catch{sessionOnly=true;resolve();return}
 request.onupgradeneeded=()=>request.result.createObjectStore('mixes')
 request.onerror=()=>{sessionOnly=true;resolve()}
 request.onsuccess=()=>{
 storage=request.result
 const read=storage.transaction('mixes').objectStore('mixes').get('board-v1')
 read.onsuccess=()=>{if(read.result?.length===paint.length)paint=read.result;resolve()}
 read.onerror=()=>{sessionOnly=true;resolve()}
 }
 })
 function persist(){
 if(!storage)return
 try{
 const tx=storage.transaction('mixes','readwrite')
 tx.objectStore('mixes').put(paint,'board-v1')
 tx.onabort=()=>{sessionOnly=true}
 }catch{sessionOnly=true}
 }
 function remember(){
 if(undo.length>=10)undo.shift()
 undo.push(paint.slice());redo.length=0
 }
 // Blend relative amounts, keeping yellow / blue overlap green as in oilStamp.
 function shadeAt(values,offset,out){
 let total=0,r=0,g=0,b=0
 for(let c=0;c<channels;c++){
 const q=values[offset+c]
 if(!q)continue
 total+=q;r+=q*colours[c][0];g+=q*colours[c][1];b+=q*colours[c][2]
 }
 if(!total)return 0
 const green=4*(values[offset+1]+values[offset+2]*.42)*(values[offset+6]+values[offset+7]*.8)/(total*total)
 out[0]=Math.max(0,r/total-85*green)
 out[1]=Math.min(255,g/total+18*green)
 out[2]=Math.max(0,b/total-32*green)
 return total
 }
 function renderBoard(canvas){
 const rgb=[0,0,0],pixels=board.data
 for(let i=0;i<N;i++){
 const m=mass[i]=shadeAt(paint,i*channels,rgb)
 pixels[i*4+3]=Math.min(255,Math.round(m*980))
 if(m>0)for(let c=0;c<3;c++)pixels[i*4+c]=rgb[c]
 }
 for(let i=W;i<N-W;i++){
 if(!mass[i])continue
 const slope=(mass[i+1]-mass[i-1])*.72+mass[i+W]-mass[i-W]
 const light=Math.max(-47,Math.min(88,slope*87))+2*(noise(i)-.5)
 for(let k=0;k<3;k++)pixels[4*i+k]+=light
 }
 canvas.getContext('2d').putImageData(board,0,0)
 }
 // The leading lip lays down a streak. Paint higher on the blade rides
 // farther, so a long drag can transport one pigment into a distant pile.
 const blade=new Float64Array(channels),reserve=new Float64Array(channels)
 const indices=new Int32Array(5500),weights=new Float32Array(5500)
 function pass(x,y,r,pressure,release=false){
 let n=0,sum=0
 const a=Math.max(0,Math.floor(x-r)),b=Math.min(W-1,Math.ceil(x+r))
 for(let v=Math.max(0,Math.floor(y-r));v<=Math.min(H-1,Math.ceil(y+r));v++){
 for(let u=a;u<=b;u++){
 const dx=(u-x)/r,dy=(v-y)/r
 const across=dx*.86-dy*.51,along=dx*.51+dy*.86
 const edge=Math.abs(across)+.21*Math.abs(along)
 const f=Math.min(1,(1-edge)*5,(.34-.13*across-Math.abs(along))*12)
 if(f<=0)continue
 const i=v*W+u
 indices[n]=i;weights[n]=f*(.81+noise(i)*.19);sum+=weights[n];n++
 if(release)continue
 const lift=f*(.19+pressure*.31)
 for(let k=0;k<channels;k++){
 const q=i*channels+k,picked=paint[q]*lift
 blade[k]+=picked*.54;reserve[k]+=picked*.46;paint[q]-=picked
 }
 }
 }
 if(!sum)return
 const rate=release?1:.105+.096*pressure
 for(let k=0;k<channels;k++){
 const carried=release?reserve[k]:reserve[k]*.009
 const deposit=blade[k]*rate+carried
 reserve[k]-=carried
 if(deposit===0)continue
 blade[k]*=1-rate
 for(let j=0;j<n;j++)paint[indices[j]*channels+k]+=deposit*weights[j]/sum
 }
 }
 function sample(x,y,consume=false){
 const parts=new Float64Array(channels),rgb=[0,0,0]
 for(let v=Math.max(0,y-6);v<=Math.min(H-1,y+6);v++)for(let u=Math.max(0,x-6);u<=Math.min(W-1,x+6);u++){
 const f=1-Math.hypot(u-x,v-y)/6.5
 if(f<=0)continue
 for(let k=0;k<channels;k++){
 const idx=(v*W+u)*channels+k
 parts[k]+=paint[idx]*f
 if(consume)paint[idx]*=1-.32*f
 }
 }
 const total=shadeAt(parts,0,rgb)
 if(total<.58)return null
 const label=Array.from(parts,(q,i)=>[tubes[i][0],Math.round(q*100/total)]).filter(([,percent])=>percent>=1).sort((a,b)=>b[1]-a[1]).map(([name,p])=>name+' '+p+'%').join(' · ')
 return {x,y,label,hex:hexColour(rgb)}
 }
 async function open(load){
 await ready
 if(document.querySelector('.mixDesk'))return
 const dialog=document.createElement('dialog')
 dialog.className='mixDesk';dialog.setAttribute('aria-label','Mixing palette')
 dialog.innerHTML=`<div class="row"><h3>Mixing palette</h3><button id="closeMix">Close</button></div>
 <div class="mixTubes"></div>
 <div class="tools mixModes"><button data-mode="knife">Palette knife</button><button data-mode="pick">Pick up paint</button>
 <label>Blade <input aria-label="Blade size" id="bladeSize" type="range" min="8" max="32" value="22"></label>
 <button id="mixUndo">Undo</button><button id="mixRedo">Redo</button><button id="clearMix">Clear</button></div>
 <p id="mixHelp"></p>
 <div class="mixBoard"><canvas aria-label="Mixing surface" width="400" height="202" tabindex="0"></canvas><span hidden></span></div>
 <div class="mixFoot"><div id="mixPreview"></div><div><b id="mixName"></b><div id="mixReadout" role="status"></div></div>
 <select id="mixBrush" aria-label="Load onto brush"></select><button id="loadMix" class="primary">Load brush</button></div>
 <div class="mixNote"></div>`
 document.body.append(dialog)
 const find=s=>dialog.querySelector(s),canvas=find('canvas'),cursor=find('.mixBoard span')
 const dropdown=find('#mixBrush'),button=find('#loadMix'),help=find('#mixHelp')
 let mode='knife',chosen=0,pointer=null,from,last,primary,second,dirty=false
 let keyX=196,keyY=46
 for(const [tool,settings] of Object.entries(oilTools)){
 if(tool==='Mop')continue
 dropdown.add(new Option(settings[1],tool))
 }
 dropdown.value=oilTools[brush]&&brush!=='Mop'?brush:'Flat'
 function refresh(){
 renderBoard(canvas)
 find('#mixUndo').disabled=!undo.length;find('#mixRedo').disabled=!redo.length
 find('.mixNote').textContent=sessionOnly?'Palette available for this session only.':'Shared across paintings on this device. Palette undo is separate from your sketch.'
 }
 function preview(){
 const pair=primary&&second&&orientedOil(dropdown.value)
 find('#mixPreview').style.background=primary?(pair?'linear-gradient(105deg,'+primary.hex+' 43%,'+second.hex+' 60%)':primary.hex):''
 find('#mixName').textContent=primary?primary.hex+(pair?' / '+second.hex:''):'No paint picked up'
 find('#mixReadout').textContent=primary?(pair?'Two colours on opposite edges':primary.label):'Pick up a colour from the board.'
 button.disabled=!primary
 }
 function modeTo(next){
 mode=next
 dialog.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
 dialog.querySelectorAll('[data-pigment]').forEach(b=>b.setAttribute('aria-pressed',String(mode==='tube'&&+b.dataset.pigment===chosen)))
 help.textContent=mode==='knife'?'Choose a colour above and tap to add paint. Drag the knife between piles, then fold them together with short strokes.':mode==='tube'?'Tap the board to squeeze out '+tubes[chosen][0]+'. Drag to start mixing straight away.':'Tap paint to sample it. Drag between two colours to load opposite edges on a flat brush, fan, filbert or knife.'
 cursor.className=mode
 cursor.style.setProperty('--paint',tubes[chosen][1])
 }
 for(const [idx,[name,hex]] of tubes.entries()){
 const b=document.createElement('button')
 b.dataset.pigment=idx;b.textContent=name
 b.style.setProperty('--tube',hex)
 b.onclick=()=>{chosen=idx;modeTo('tube')}
 find('.mixTubes').append(b)
 }
 function resetPick(){primary=second=null;preview()}
 function change(action){
 if(pointer!=null)return
 action();resetPick();persist();refresh()
 }
 find('#clearMix').onclick=()=>change(()=>{remember();paint.fill(0)})
 find('#mixUndo').onclick=()=>change(()=>{redo.push(paint);paint=undo.pop()})
 find('#mixRedo').onclick=()=>change(()=>{undo.push(paint);paint=redo.pop()})
 dropdown.onchange=preview
 dialog.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>modeTo(b.dataset.mode))
 function locate(e){
 const rect=canvas.getBoundingClientRect()
 return [Math.max(0,Math.min(W-1,Math.floor((e.clientX-rect.left)*W/rect.width))),Math.max(0,Math.min(H-1,Math.floor((e.clientY-rect.top)*H/rect.height)))]
 }
 function indicator([x,y]){
 cursor.hidden=false
 cursor.style.left=x*100/W+'%';cursor.style.top=y*100/H+'%'
 cursor.style.width=(mode==='knife'?+find('#bladeSize').value*2:mode==='tube'?34:13)*100/W+'%'
 }
 function begin(point){
 from=last=point
 resetPick();blade.fill(0);reserve.fill(0)
 if(mode==='pick'){primary=sample(...point);preview();return}
 remember();dirty=true
 if(mode==='tube'){dabAt(...point,chosen);modeTo('knife')}
 pass(...point,+find('#bladeSize').value,.48)
 refresh()
 }
 function move(point,pressure){
 const dx=point[0]-last[0],dy=point[1]-last[1],len=Math.hypot(dx,dy)
 if(!len)return
 if(mode==='pick'){
 const hit=sample(...point)
 if(!primary)primary=hit
 else if(Math.hypot(point[0]-from[0],point[1]-from[1])>12&&hit)second=hit
 preview()
 }else{
 const n=Math.ceil(len/2.3)
 for(let k=1;k<=n;k++)pass(last[0]+dx*k/n,last[1]+dy*k/n,+find('#bladeSize').value,pressure)
 renderBoard(canvas)
 }
 last=point
 }
 function end(){
 if(dirty){
 pass(...last,+find('#bladeSize').value,0,true)
 persist();refresh();dirty=false
 }
 pointer=null
 }
 canvas.onpointerdown=e=>{
 if(pointer!==null||e.button!==0)return
 pointer=e.pointerId;canvas.setPointerCapture(pointer)
 const point=locate(e);begin(point);indicator(point)
 }
 canvas.onpointermove=e=>{
 if(pointer!==null&&pointer!==e.pointerId)return
 const point=locate(e);indicator(point)
 if(pointer!==null)move(point,e.pointerType==='pen'?e.pressure:.55)
 }
 canvas.onpointerup=e=>{if(e.pointerId===pointer){move(locate(e),.55);end();cursor.hidden=true}}
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer)end()}
 canvas.onpointerleave=()=>cursor.hidden=true
 canvas.onkeydown=e=>{
 if(e.key==='Enter'||e.key===' '){
 e.preventDefault();begin([keyX,keyY]);end()
 }else if(e.key.startsWith('Arrow')){
 e.preventDefault()
 const old=[keyX,keyY]
 keyX=Math.max(0,Math.min(W-1,keyX+(e.key==='ArrowRight'?5:e.key==='ArrowLeft'?-5:0)))
 keyY=Math.max(0,Math.min(H-1,keyY+(e.key==='ArrowDown'?5:e.key==='ArrowUp'?-5:0)))
 if(e.shiftKey&&mode==='knife'){begin(old);move([keyX,keyY],.6);end()}
 }
 indicator([keyX,keyY])
 }
 button.onclick=()=>{
 if(!primary||pointer!==null)return
 remember()
 const pair=second&&orientedOil(dropdown.value)
 sample(primary.x,primary.y,true)
 if(pair)sample(second.x,second.y,true)
 persist()
 load(dropdown.value,primary.hex,pair?second.hex:null)
 dialog.close()
 }
 find('#closeMix').onclick=()=>dialog.close()
 dialog.onclose=()=>{end();dialog.remove()}
 modeTo(mode);refresh();preview();dialog.showModal()
 }
 return {open}
})()
