// A recipe is a set of measured parts from the same tubes as the studio.
// Build a small colour index once. The actual strokes use the mixed colour.
const paintTubes=Object.entries(pigments).map(([name,hex])=>({name,hex,rgb:[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16))}))
const hexColour=rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')
const mixes=[],colourIndex=new Map()
function stir(parts){
 const total=parts.reduce((n,[,count])=>n+count,0)
 return [0,1,2].map(k=>Math.round(parts.reduce((n,[tube,count])=>n+tube.rgb[k]*count,0)/total))
}
function stock(parts){
 const rgb=stir(parts)
 mixes.push({parts,rgb,hex:hexColour(rgb)})
}
for(const [a,A] of paintTubes.entries()){
 stock([[A,1]])
 for(let b=0;b<a;b++){
 const B=paintTubes[b]
 for(let u=1;u<10;u++)stock([[A,u],[B,10-u]])
 for(let c=0;c<b;c++)for(let u=1;u<9;u++)for(let v=1;v<10-u;v++)stock([[A,u],[B,v],[paintTubes[c],10-u-v]])
 }
}
function recipe(r,g,b){
 const key=(r>>3)*1024+(g>>3)*32+(b>>3)
 if(colourIndex.has(key))return colourIndex.get(key)
 // Quantise consistently regardless of which lesson the learner opens first.
 r=(r&248)+4;g=(g&248)+4;b=(b&248)+4
 let best,score=Infinity
 for(const entry of mixes){
 const c=entry.rgb,d=(r-c[0])**2+(g-c[1])**2+(b-c[2])**2+entry.parts.length*14
 if(d<score){score=d;best=entry}
 }
 colourIndex.set(key,best)
 return best
}
const mixForHex=hex=>recipe(...[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)))
function oilPaper(width=400,height=300){
 const image=new ImageData(width,height)
 image.data.fill(255)
 return {width,height,data:image.data,image,wet:new Uint8Array(width*height)}
}
function copyPaper(src){
 const out=oilPaper(src.width,src.height)
 out.data.set(src.data);out.wet.set(src.wet)
 return out
}
function makeCanvas(w=400,h=300){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 return c
}
// The contour artwork supplies only a colour and coverage map for the stroke
// planner. Never composite it onto the reference or onto a learner's work.
function planStrokes(row,before,after){
 const [,ink,,,label,size,,brush]=row
 const strokes=[],mask=new Uint8Array(120000)
 const vertical=/Pool spray|Water curtain|Split the flow|trunk|Grass and stems|Uprights|Reed heads|Saguaro|pier posts|Tree line|Spine ridges|Distant firs|Reflected shore/i.test(label)
 const angle=brush==='Knife'?-32:brush==='Flat'&&!vertical?77:0
 const wet=brush==='Wash'?86:brush==='Knife'?22:brush==='Flat'?55:29
 const load=brush==='Wash'?82:94
 function add(x,y,X,Y,width,colour,pressure=1,tilt=angle){
 const length=Math.hypot(X-x,Y-y),points=[[x,y,pressure]]
 const steps=Math.ceil(length/Math.max(1.5,width*.34))
 for(let n=1;n<=steps;n++)points.push([x+(X-x)*n/steps,y+(Y-y)*n/steps,pressure])
 strokes.push({brush,colour:colour.hex,recipe:colour,width,points,wet,load,angle:tilt,force:1})
 }
 function colourAt(x,y){
 const k=(Math.max(0,Math.min(299,Math.floor(y)))*400+Math.max(0,Math.min(399,Math.floor(x))))*4
 return recipe(after[k],after[k+1],after[k+2])
 }
 if(['Prime the sky','Light in the air','Water underpainting','Open meadow','Snowfield','Desert floor'].includes(label)){
 const glaze=brush==='Wash',width=size/3
 const horizon=+row[2].split(' ')[1].split('h')[0]
 const first=label==='Prime the sky'?0:glaze?307:horizon+width*.39
 for(let j=0;j<=42;j++){
 const y=first+j*width*(glaze?-.29:.47)
 if(glaze?y<0:y>316)break
 // Sample a glaze across its width so side lighting stays local to the sun.
 if(glaze){
 // Shift the joins of overlapping strokes to avoid vertical seams.
 const count=7,span=400/(count-1),offset=(j*.61803398875%1)*span
 for(let k=0;k<count;k++){
 const a=(j%2?count-1-k:k)*span-offset,b=a+span
 add(j%2?b:a,y,j%2?a:b,y,width,colourAt((a+b)/2,y),1.12)
 }
 continue
 }
 const col=colourAt(195,y)
 add(j%2?406:-6,y,j%2?-6:406,y,width,col,glaze?1.18:1.25)
 }
 return strokes
 }
 if(label==='Long swell'){
 const h=+row[2].split(' ')[1].split('h')[0]
 // Compress the swells into the distance and break their lit edges.
 for(let k=0;k<24;k++){
 const t=(k/24)**1.55,y=h+2+(295-h)*t
 const crest=x=>y+Math.sin(x*.026+h+k*.48)*(.45+4*t)
 for(let x=-4;x<400;x+=52){
 add(x,crest(x),x+52,crest(x+52),3+t*8,colourAt(x+26,crest(x+26)),1.14)
 for(const q of strokes.at(-1).points)q[1]=crest(q[0])
 }
 if(k>6)for(let j=0;j<7;j++){
 const x=(j*83+k*71+h)%396
 if(Math.cos(x*.026+h+k*.48)<.28)continue
 const a=crest(x)
 add(x,a,x+4+t*14,a-1,1+t*2,colourAt(x,h+1),.68)
 }
 }
 return strokes
 }
 if(label==='Source of light'||label==='Moonlight'){
 const [left,y,r]=row[2].match(/-?[0-9.]+/g).map(Number)
 const x=left+r
 add(x,y,x,y,Math.min(33,r*2.7),colourAt(x,y-r),.72)
 for(let k=0;k<4;k++)add(x,y,x,y,r*2,colourAt(x,y))
 return strokes
 }
 if(label==='Cloud rims'||label==='Cloud shadows'||label==='Pool spray'){
 for(const part of row[2].split('M').slice(1)){
 const [x,y,r,h]=part.match(/-?[0-9.]+/g).map(Number)
 const spray=label==='Pool spray',count=spray?130:20
 for(let j=0;j<count;j++){
 const t=j/count,X=x+r*(1+Math.sin(j*2.72)),Y=y+h*Math.cos(j*12.18)
 add(X,Y,X+r*.18,Y+Math.cos(j)*2,Math.min(size/3,Math.max(3,r*(.32+.16*t))),colourAt(X,Y),.95,j*57%180-90)
 }
 }
 return strokes
 }
 if(label==='Fir branches'||label==='Needles in light'){
 const coords=row[2].match(/-?[0-9.]+/g).map(Number)
 const highlight=label==='Needles in light',x=coords[0],y=coords[1]
 const H=highlight?(coords.at(-3)-y)/.77:(coords[3]-y)/.92
 for(let j=1;j<=76;j++){
 const t=j/80
 for(const side of highlight?[Math.sign(coords[2])]:[-1,1]){
 const dx=side*H*(.025+t)*(.115+.08*Math.abs(Math.sin(j*83)))
 const b=y+H*t+Math.sin(j*23+side)*H*.014
 add(x+dx*(highlight?.52:0),b,x+dx,b+Math.abs(dx)*(.33+.28*Math.sin(j*6.78)),Math.max(3,Math.min(size/3,H*(.016+t*.045))),mixForHex(ink),1,side*58)
 }
 }
 return strokes
 }
 if(label==='Grass and stems'||label==='Branch structure'||label==='Arching fronds'||label==='Final light'){
 for(const part of row[2].split('M').slice(1)){
 const [x,y,A,B,C,D]=part.match(/-?[0-9.]+/g).map(Number)
 if(part.includes('Q')){
 const width=Math.max(2,size/3)
 add(x,y,C,D,width,mixForHex(ink))
 const points=strokes.at(-1).points
 points.forEach((q,j)=>{
 const t=j/Math.max(1,points.length-1),u=1-t
 q[0]=u*u*x+2*u*t*A+t*t*C;q[1]=u*u*y+2*u*t*B+t*t*D;q[2]=1.16-.62*t
 })
 if(label==='Arching fronds'){
 for(let k=1;k<=20;k++){
 const [u,v]=points[Math.floor((points.length-1)*k/21)]
 add(u,v,u+(C-x)*.11,v+5+Math.abs(Math.sin(k*5))*13,2.4,mixForHex(ink))
 }
 }
 }else if(part.includes('v'))add(x,y,x,y+A,size/3,mixForHex(ink))
 else add(x,y,x+A,y+B,size/3,mixForHex(ink))
 }
 return strokes
 }
 let left=400,right=0,top=300,bottom=0
 for(let n=0;n<mask.length;n++){
 const k=n*4
 if(Math.abs(after[k]-before[k])+Math.abs(after[k+1]-before[k+1])+Math.abs(after[k+2]-before[k+2])<9)continue
 const x=n%400,y=n/400|0
 mask[n]=1
 left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
 }
 // Merge very small changes into adjacent marks at the scale of the brush.
 const cell=/Cloud|Ridge texture|Valley mist|Undulating|Reflected shore|Long swell|Curtain of light|Pool spray/.test(label)?4:
 /Pinpricks|Window lights|Wings in flight|Doors and light|Wild |Uprights|Reed heads/.test(label)?1:2
 if(cell>1){
 for(let y=top;y<=bottom;y+=cell)for(let x=left;x<=right;x+=cell){
 let n=0
 for(let b=y;b<Math.min(y+cell,bottom+1);b++)for(let a=x;a<Math.min(x+cell,right+1);a++)n+=mask[b*400+a]
 const on=n>=cell*cell*.24?1:0
 for(let b=y;b<Math.min(y+cell,bottom+1);b++)for(let a=x;a<Math.min(x+cell,right+1);a++)mask[b*400+a]=on
 }
 }
 const start=vertical?top:left,stop=vertical?bottom:right,first=vertical?left:top,last=vertical?right:bottom
 const at=vertical?(u,v)=>u*400+v:(u,v)=>v*400+u
 const fan=brush==='Fan',knife=brush==='Knife',wash=brush==='Wash'
 const limit=Math.max(1,Math.round(size/3*(knife?.48:fan?.44:wash?.44:.72)))
 // Fit broad sweeps to unbroken regions and narrower marks along their edges.
 for(let v=first;v<=last;v++){
 for(let u=start;u<=stop;){
 const origin=at(u,v)
 if(!mask[origin]){u++;continue}
 let depth=1
 while(depth<limit&&v+depth<=last&&mask[at(u,v+depth)])depth++
 let end=u,r=0,g=0,b=0,n=0
 for(;end<=stop;end++){
 const a=at(end,v)
 if(!mask[a]||!mask[at(end,v+depth-1)])break
 const k=at(end,v+(depth>>1))*4
 if(n&&Math.abs(after[k]-r/n)+Math.abs(after[k+1]-g/n)+Math.abs(after[k+2]-b/n)>74)break
 for(let j=0;j<depth;j++){
 const idx=at(end,v+j),p=idx*4
 if(!mask[idx])continue
 r+=after[p];g+=after[p+1];b+=after[p+2];n++;mask[idx]=0
 }
 }
 const len=end-u
 if(n&&(!strokes.length||len>1||depth>1||strokes.length<280||origin%7===0)){
 const width=Math.max(2.1,Math.min(size/3,depth*(fan?2.25:knife?2.2:wash?2:1.33)))
 const mid=v+depth*(.5+.12*Math.sin(u*19+v*59)),trim=Math.min((len-1)*.5,width*(brush==='Flat'?.1:.21))
 const A=u+.5+trim,B=end-.5-trim
 const col=recipe(r/n,g/n,b/n)
 if(vertical)add(mid,A,mid+Math.sin(v*17+u)*Math.min(depth*.34,len*.14),B,width,col)
 else add(A,mid,B,mid+Math.sin(v*17+u)*Math.min(depth*.34,len*.14),width,col)
 }
 u=end
 }
 }
 // Give the night ridge enough separation to read against the dark sky.
 if(label==='Ridge texture'&&ink==='#344264'){
 const ridge=row[2].split(/[ML]/).filter(Boolean)
 for(let j=4;j<ridge.length-3;j+=3){
 const [x,y]=ridge[j].split(' ').map(Number)
 add(x,y+4,x+6,y+7,5,recipe(85,99,138),1.2,14)
 }
 }
 if(!strokes.length)throw Error('Empty painting stage '+label)
 return strokes
}
function paintMark(surface,stroke){
 const mark={...stroke,surface}
 for(let j=0;j<mark.points.length;j++)oilStroke(mark,j)
}
const thumbnails=new Map()
let activeLandscape
function stagePainting(i,n){
 const end=Math.min(n,landscapePlans.get(i).length-1)
 let state=activeLandscape
 if(!state||state.i!==i||state.step>end){
 const plan=makeCanvas().getContext('2d',{willReadFrequently:true})
 state=activeLandscape={i,plan,step:-1,surface:oilPaper(),canvas:makeCanvas(),map:new Uint8Array(480000)}
 }
 while(state.step<end){
 const step=++state.step
 landscapePlans.get(i)[step](state.plan)
 const next=state.plan.getImageData(0,0,400,300).data
 state.strokes=planStrokes(lessons[i][3][step],state.map,next)
 state.map=next
 if(step===end)state.before=copyPaper(state.surface)
 for(const s of state.strokes)paintMark(state.surface,s)
 }
 state.canvas.getContext('2d').putImageData(state.surface.image,0,0)
 return state
}
function paintedCanvas(i,n,small=false){
 if(small&&thumbnails.has(i))return thumbnails.get(i)
 const state=stagePainting(i,n)
 if(small)thumbnails.set(i,state.canvas)
 return state.canvas
}

// Playback owns its own wet film. A seek starts at the preceding stage,
// never on the live editor or on a screenshot of the finished painting.
class PaintedStudy extends HTMLElement{
 connectedCallback(){
 if(this.shadowRoot)return
 const root=this.attachShadow({mode:'open'})
 const i=+this.dataset.id,n=+this.dataset.step
 if(this.closest('.card')){
 const img=document.createElement('img')
 img.alt='';img.style='display:block;width:100%'
 img.onerror=()=>{const c=paintedCanvas(i,n,true);c.style.width='100%';img.replaceWith(c)}
 img.src='paintings/'+paintings.get(i).level+'.webp'
 root.append(img)
 return
 }
 const canvas=this.canvas=makeCanvas()
 canvas.style='display:block;width:100%;height:100%;object-fit:contain'
 root.append(canvas)
 if(this.hasAttribute('replay'))this.play()
 else this.pending=requestAnimationFrame(()=>this.still())
 }
 disconnectedCallback(){this.stop()}
 stop(){cancelAnimationFrame(this.pending);this.playing=false}
 still(){
 this.stop()
 this.canvas.getContext('2d').drawImage(paintedCanvas(+this.dataset.id,+this.dataset.step),0,0)
 }
 prepare(){
 this.stop()
 if(this.commands)return
 const {before,strokes}=stagePainting(+this.dataset.id,+this.dataset.step)
 this.before=before;this.strokes=strokes
 this.commands=[]
 strokes.forEach((mark,k)=>{
 this.commands.push({mark,k,start:this.total||0})
 this.total=(this.total||0)+mark.points.length
 })
 }
 seek(value,marker=true){
 const goal=Math.min(this.total,Math.max(0,Math.round(value)))
 if(!this.paper||goal<this.position){
 this.paper=copyPaper(this.before)
 this.position=0;this.k=0;this.run=null
 }
 while(this.position<goal){
 const {mark,start}=this.commands[this.k],j=this.position-start
 if(!j)this.run={...mark,surface:this.paper}
 oilStroke(this.run,j)
 this.point=mark.points[j]
 this.current=this.k
 this.position++
 if(j===mark.points.length-1)this.k++
 }
 const ctx=this.canvas.getContext('2d')
 ctx.putImageData(this.paper.image,0,0)
 if(marker&&goal&&goal<this.total){
 const [x,y]=this.point
 ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke()
 ctx.strokeStyle='#c13e17';ctx.lineWidth=1.6;ctx.stroke()
 }
 if(this.report)this.report(goal,goal?this.current:0)
 }
 play(rate=1){
 this.prepare()
 if(!this.position||this.position===this.total)this.seek(0)
 const from=this.position,start=performance.now()
 const duration=Math.max(3800,Math.min(16000,this.strokes.length*92+this.total*2))
 this.playing=true
 const frame=now=>{
 if(!this.isConnected||!this.playing)return
 this.seek(from+Math.max(0,now-start)*rate*this.total/duration)
 if(this.position<this.total)this.pending=requestAnimationFrame(frame)
 else{this.playing=false;this.onend?.()}
 }
 this.pending=requestAnimationFrame(frame)
 }
}
customElements.define('painted-study',PaintedStudy)

function mixText(parts){
 return parts.map(([tube,count])=>'<span><i style="background:'+tube.hex+'"></i>'+count+' '+tube.name+'</span>').join(' + ')
}
function demoPanel(dialog,i,n){
 const host=dialog.querySelector('#studyView painted-study')
 const panel=dialog.querySelector('.oilDemo')
 if(!panel||!host)return
 host.prepare()
 const find=s=>panel.querySelector(s)
 panel.innerHTML='<div class="row"><button class="primary" data-play>▶ Watch strokes</button><button data-prev aria-label="Previous stroke">−1</button><input type="range" aria-label="Stroke" min="1" max="'+host.strokes.length+'" value="1"><button data-next aria-label="Next stroke">+1</button><select aria-label="Playback speed"><option value=".25">¼×</option><option value=".5">½×</option><option value="1" selected>1×</option><option value="2">2×</option></select></div><div class="markInfo"></div><div class="recipe"></div><div class="row"><button data-mix>Show mixing</button><button data-use>Load this brush</button><span class="mixResult"></span></div>'
 const play=find('[data-play]'),seek=find('input'),rate=find('select'),result=find('.mixResult')
 let selected=-1,timer
 const update=(pos,k)=>{
 if(k===selected)return
 selected=k
 const s=host.strokes[k],first=s.points[0],last=s.points.at(-1)
 const dx=last[0]-first[0],dy=last[1]-first[1]
 const direction=Math.hypot(dx,dy)<2?'Dab':Math.abs(dx)>Math.abs(dy)?dx>0?'Sweep right →':'Sweep left ←':dy>0?'Pull down ↓':'Lift up ↑'
 seek.value=k+1
 find('.markInfo').textContent='Stroke '+(k+1)+' / '+host.strokes.length+' · '+direction+' · '+oilTools[s.brush][1]+' '+Math.round(s.width*3)+' · Pressure '+Math.round(s.points[0][2]*100)+'% · Wet '+s.wet+'% · Load '+s.load+'%'+(orientedOil(s.brush)?' · '+s.angle+'°':'')
 const recipeBox=find('.recipe')
 recipeBox.innerHTML='<b>Mix by parts</b> '+mixText(s.recipe.parts)+' → <i style="background:'+s.colour+'"></i>'
 result.textContent=''
 clearTimeout(timer)
 find('[data-prev]').disabled=k===0
 find('[data-next]').disabled=k===host.strokes.length-1
 }
 host.report=update
 const pause=()=>{host.stop();play.textContent=host.position===host.total?'▶ Replay':host.position?'▶ Resume':'▶ Watch strokes'}
 host.onend=pause
 const jump=k=>{
 pause()
 const cmd=host.commands[k]
 host.seek(cmd.start+cmd.mark.points.length)
 pause()
 }
 const run=()=>{
 clearTimeout(timer);result.textContent=''
 host.play(+rate.value)
 play.textContent='Pause'
 }
 play.onclick=()=>host.playing?pause():run()
 rate.onchange=()=>{if(host.playing)run()}
 seek.oninput=()=>jump(+seek.value-1)
 find('[data-prev]').onclick=()=>jump(selected-1)
 find('[data-next]').onclick=()=>jump(selected+1)
 find('[data-mix]').onclick=()=>{
 pause();clearTimeout(timer)
 const parts=host.strokes[selected].recipe.parts
 let k=0,amount=0
 const doses=parts.map(([tube])=>[tube,0])
 result.innerHTML='<span></span><div class="doses"></div><b></b>'
 const units=result.querySelector('.doses'),pot=result.querySelector('b')
 const show=()=>{
 if(!panel.isConnected||!host.isConnected)return
 const [tube,count]=parts[k]
 amount++
 doses[k][1]=amount
 const colour=hexColour(stir(doses))
 const unit=document.createElement('i')
 unit.style.background=tube.hex
 units.append(unit)
 pot.style.background=colour
 result.querySelector('span').textContent=(k?'Add ':'Start with ')+tube.name+' · '+amount+' of '+count
 if(amount===count){k++;amount=0}
 if(k<parts.length)timer=setTimeout(show,amount?325:940)
 else result.querySelector('span').textContent=parts.length===1?'Use '+tube.name+' straight from the tube.':'Ready · '+colour

 }
 show()
 }
 find('[data-use]').onclick=()=>{
 pause();clearTimeout(timer)
 const mark=host.strokes[selected]
 dialog.close()
 if(doc.n!==n){doc.n=n;guide();save()}
 applyPaint(mark.brush,mark.colour,Math.round(mark.width*3))
 $('#doubleLoad').checked=false;$('#doubleLoad').onchange()
 for(const [id,value] of [['wet',mark.wet],['load',mark.load],['oilAngle',mark.angle],['pressure',Math.round(mark.points[0][2]*100)]]){
 const input=$('#'+id);input.value=value;input.oninput({target:input})
 }
 }
 update(0,0)
 host.still()
}
