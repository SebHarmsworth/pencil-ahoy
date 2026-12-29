// Two fingers zoom and slide the paper. Nothing they touch on the way is left on the drawing.
// host: zoom(), setZoom(percent), done(), waits() is true when one tap would act at once,
// tap(event) does that tap, drop(early) takes back what the first finger started, or returns false to keep it.
function pinchPaper(view,paper,host){
 const touches=new Map(),SMALLEST=100,LARGEST=350,STILL=8
 let grip=null,waiting=null,began=0,penDown=false,over=false,due=0
 const pair=()=>[...touches.values()].slice(0,2)
 const measure=()=>{
 const [a,b]=pair()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,gap:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 function hold(){
 const now=measure(),box=paper.getBoundingClientRect()
 // The spot on the paper between the fingers stays between them.
 grip={gap:now.gap,x:now.x,y:now.y,zoom:host.zoom(),u:(now.x-box.left)/box.width,v:(now.y-box.top)/box.height,moving:false}
 }
 // Fingers report one after the other, so this runs once a frame, when both have.
 function follow(){
 const now=measure()
 if(!grip.moving){
 // A resting hand trembles; wait for a real movement, then start from there without a jump.
 if(Math.abs(now.gap-grip.gap)<STILL&&Math.hypot(now.x-grip.x,now.y-grip.y)<STILL)return
 hold();grip.moving=true
 }
 host.setZoom(Math.min(host.largest||LARGEST,Math.max(SMALLEST,grip.zoom*now.gap/grip.gap)))
 const box=paper.getBoundingClientRect()
 view.scrollLeft+=box.left+grip.u*box.width-now.x
 view.scrollTop+=box.top+grip.v*box.height-now.y
 }
 function release(){
 if(grip?.moving){if(host.zoom()<106)host.setZoom(SMALLEST);host.done()}
 grip=null
 }
 view.addEventListener('pointerdown',e=>{
 if(e.pointerType==='pen'){penDown=true;waiting=null;release();over=touches.size>0;return}
 if(e.pointerType!=='touch')return
 // The first finger down means no other can still be there, even if its lift was never reported.
 if(e.isPrimary){touches.clear();release()}
 if(!touches.size){began=e.timeStamp;over=false}
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY,fromX:e.clientX,fromY:e.clientY})
 if(penDown||over)return
 if(touches.size===1){
 if(host.waits()){waiting={target:e.target,clientX:e.clientX,clientY:e.clientY,pointerType:'touch',pointerId:e.pointerId,button:0};e.stopPropagation()}
 return
 }
 e.stopPropagation()
 if(touches.size>2)return
 const [first]=pair(),early=e.timeStamp-began<350||Math.hypot(first.x-first.fromX,first.y-first.fromY)<15
 // A second finger that lands late is a slip while drawing, so the line carries on.
 if(!waiting&&!host.drop(early)){over=true;return}
 waiting=null;hold()
 },true)
 view.addEventListener('pointermove',e=>{
 const t=touches.get(e.pointerId)
 if(!t)return
 t.x=e.clientX;t.y=e.clientY
 if(grip&&touches.size>1){e.stopPropagation();due||=requestAnimationFrame(()=>{due=0;if(grip&&touches.size>1)follow()})}
 },true)
 const lift=e=>{
 if(e.pointerType==='pen'){penDown=false;return}
 const t=touches.get(e.pointerId)
 if(!t)return
 if(due){cancelAnimationFrame(due);due=0;if(grip&&touches.size>1)follow()}
 touches.delete(e.pointerId)
 if(waiting){
 const tap=waiting;waiting=null
 if(e.type==='pointerup'&&Math.hypot(t.x-t.fromX,t.y-t.fromY)<24)host.tap(tap)
 }
 if(grip){release();over=touches.size>0}
 }
 view.addEventListener('pointerup',lift,true)
 view.addEventListener('pointercancel',lift,true)
 // Safari would otherwise zoom the whole page as well.
 for(const name of ['gesturestart','gesturechange'])view.addEventListener(name,e=>e.preventDefault())
}
