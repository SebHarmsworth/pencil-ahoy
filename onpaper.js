// The step demonstration plays on the learner's own sheet. It never becomes part of the drawing.
const paperShow=(()=>{
 let run=0,layer=null
 const label=playing=>{for(const b of document.querySelectorAll('#showMe span,#play'))b.textContent=playing?'Stop':'Show me'}
 function stop(){
 run++
 layer?.remove();layer=null
 $('#ghost')?.classList.remove('showing')
 label(false)
 }
 // Walk along the outline. A jump between two samples is a lift of the pencil.
 function outline(path){
 const total=path.getTotalLength(),gap=Math.max(1,total/700),m=path.transform.baseVal.consolidate()?.matrix
 const strokes=[]
 let points,last
 for(let s=0;s<=total;s+=gap){
 const raw=path.getPointAtLength(s)
 if(!last||Math.hypot(raw.x-last.x,raw.y-last.y)>gap*1.6)strokes.push(points=[])
 last=raw
 const p=m?new DOMPoint(raw.x,raw.y).matrixTransform(m):raw
 points.push([p.x*3,p.y*3])
 }
 return strokes.filter(s=>s.length>1).map(s=>({points:s,width:9,colour:'#e74322',alpha:1}))
 }
 function shapes(i,n){
 const box=document.createElement('div')
 box.innerHTML=art(i,n,false,true)
 const path=box.querySelectorAll('path')[n]
 return path?outline(path):[]
 }
 function brushwork(i,n){
 return stagePainting(i,n).strokes.map(s=>({points:s.points.map(([x,y])=>[x*3,y*3]),width:Math.max(6,s.width*3),colour:s.brush==='Mop'?'#ffffff':s.colour,alpha:.8}))
 }
 function play(i,n,wait=0){
 stop()
 const ghost=$('#ghost'),mine=run
 if(!ghost)return
 const painting=landscapePlans.has(i),stage=stepList(i)[n][4]
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 layer=document.createElement('div')
 layer.className='showLayer'
 const canvas=document.createElement('canvas'),tip=document.createElement('i')
 canvas.width=1200;canvas.height=900;tip.hidden=true
 layer.append(canvas,tip);ghost.append(layer);label(true)
 const live=()=>mine===run&&layer?.isConnected
 setTimeout(()=>{
 if(!live())return
 const strokes=painting?brushwork(i,n):shapes(i,n)
 const total=strokes.reduce((sum,s)=>sum+s.points.length,0)
 if(!total)return stop()
 if(!painting&&['tone','values'].includes(stage)){
 const fill=document.createElement('div')
 fill.className='showFill';fill.innerHTML=art(i,n);layer.prepend(fill)
 }
 ghost.classList.add('showing')
 const ctx=canvas.getContext('2d')
 ctx.lineCap=ctx.lineJoin='round'
 let k=0,j=0,done=0
 const advance=goal=>{
 while(done<goal){
 const s=strokes[k],[x,y]=s.points[j],[a,b]=s.points[Math.max(0,j-1)]
 ctx.globalAlpha=s.alpha;ctx.strokeStyle=s.colour;ctx.lineWidth=s.width
 ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x+.01,y);ctx.stroke()
 tip.style.left=x/12+'%';tip.style.top=y/9+'%'
 done++
 if(++j===s.points.length){j=0;k++}
 }
 }
 const finish=()=>{
 tip.hidden=true
 setTimeout(()=>{if(live())stop()},still?4000:painting||!trace?1400:500)
 }
 if(still){advance(total);return finish()}
 const time=painting?Math.max(3800,Math.min(12000,strokes.length*92+total*2)):Math.max(1800,Math.min(6500,900+total*8))
 const begun=performance.now()
 tip.hidden=false
 const frame=now=>{
 if(!live())return
 advance(Math.ceil(Math.min(1,Math.max(0,now-begun)/time)*total))
 done<total?requestAnimationFrame(frame):finish()
 }
 requestAnimationFrame(frame)
 },wait)
 }
 return {play,stop,toggle:(i,n)=>layer?stop():play(i,n),playing:()=>!!layer}
})()
