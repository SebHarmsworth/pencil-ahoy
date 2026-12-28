// Measurement and rendering share the actual lesson paths. No network assets.

const ns='http://www.w3.org/2000/svg'
const measure=document.createElementNS(ns,'svg')
measure.setAttribute('width',0)
measure.setAttribute('height',0)
measure.style.cssText='position:absolute;pointer-events:none;overflow:hidden'
document.body.append(measure)
function stepList(i){
 if(page==='Drawing'&&doc?.i===i&&originalGuides.has(i)){
 if(doc.edition===3&&!doc.updatedShapes&&earlierShapes.has(i))return earlierShapes.get(i)
 if(doc.edition===3&&!doc.redrawn&&beforeRedraw.has(i))return beforeRedraw.get(i)
 if(!doc.edition)return originalGuides.get(i)
 if(doc.edition===2)return priorStudies.get(i)
 }
 return lessons[i][3]
}
function measureStudy(i,steps=lessons[i][3]){
 const info=steps===lessons[i][3]?libraryInfo.get(i):steps
 if(info.bounds)return info.bounds
 const nodes=steps.slice(1,-2).map(([,fill,d,tr])=>{
 const el=document.createElementNS(ns,'path')
 el.setAttribute('d',d)
 el.setAttribute('transform',tr)
 return el
 })
 measure.replaceChildren(...nodes)
 const whole=measure.getBBox()
 const boxes=nodes.map((el,k)=>{
 const b=el.getBBox(),m=el.transform.baseVal.consolidate().matrix
 const pts=[0,1,2,3].map(q=>new DOMPoint(b.x+(q%2)*b.width,b.y+(q>>1)*b.height).matrixTransform(m))
 const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),x=Math.min(...xs),y=Math.min(...ys)
 return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y,k}
 })
 measure.replaceChildren()
 const fix=n=>Math.round(n*10)/10
 const {x,y,width:w,height:h}=whole
 const rect=(X,Y,W,H)=>'M'+[X,Y]+'h'+W+'v'+H+'h-'+W+'Z'
 const group=Math.floor((i-100)/100)
 let shape=rect(x,y,w,h)+'M'+[x+w/2,y-5]+'v'+(h+10)+'M'+[x-5,y+h/2]+'h'+(w+10)
 const round=[0,1,2,3,5].includes(group)
 const major=boxes.slice().sort((a,b)=>b.w*b.h-a.w*a.h)
 for(const b of major.slice(group===8?1:0,group===8?3:2)){
 if(round)shape+='M'+[b.x,b.y+b.h/2]+'a'+[b.w/2,b.h/2,0,1,0,b.w,0]+'a'+[b.w/2,b.h/2,0,1,0,-b.w,0]
 else shape+=rect(b.x,b.y,b.w,b.h)
 }
 const intro=steps[0]
 intro[0]='Draw a light box, '+boxShape(w/h)+'. Mark the middle in both directions, then sketch the largest shapes inside it. You will rub these lines out as you go.'
 intro[2]=shape
 intro[3]='scale(1)'
 const p=steps[1+major[group===8?1:0].k]
 for(const end of steps.slice(-2)){end[2]=p[2];end[3]=p[3]}
 info.bounds={whole,boxes}
 return info.bounds
}
function boxShape(r){
 const wide=r>1,k=wide?r:1/r,than=wide?'wider than it is tall':'taller than it is wide'
 return k<1.08?'about as wide as it is tall':k<1.3?'a little '+than:k<1.75?'about half as '+(wide?'wide again as it is tall':'tall again as it is wide'):k<2.35?'about twice as '+(wide?'wide as it is tall':'tall as it is wide'):'much '+than
}
function studyArt(i,n,replay,ghost){
 const rows=stepList(i),last=rows.length-1,show=Math.min(n,last)
 if(rows===lessons[i][3]||rows===earlierShapes.get(i)||rows===beforeRedraw.get(i))measureStudy(i,rows)
 const paths=rows.slice(0,show+1).map(([,ink,d,tr,stage],k)=>{
 const outline=stage==='construction',current=k===show
 const hide=outline&&show>2||stage==='values'||stage==='tone'
 const stroke=outline?'#90674e':current&&show<last-1?'#bf4623':'#432b2324'
 const fill=ghost||outline?'none':ink
 return '<path transform="'+tr+'" d="'+d+'" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(current&&show<last-1?1.9:.75)+'" '+(outline?'stroke-dasharray="4 4" ':'')+(hide?'visibility="hidden" ':'')+(replay&&current?'class="draw"':'')+'/>'
 }).join('')
 const shade=!ghost&&show===last&&i>=200&&i<600?'<ellipse cx="200" cy="268" rx="100" ry="9" fill="#432b2312"/>':''
 const fillOpacity=ghost||show===last?1:show===last-1?.78:.56
 return '<svg viewBox="0 0 400 300" aria-label="'+lessons[i][0]+'" style="background:'+(ghost?'transparent':tones[(i-100)%5])+'">'+shade+'<g fill-opacity="'+fillOpacity+'" '+(replay&&show>=last-1?'class="wash-in"':'')+'>'+paths+'</g></svg>'
}
function studyNote(i,n){
 const rows=lessons[i][3],{whole,boxes}=measureStudy(i)
 if(n===0)return 'Construction · Use very light lines.'
 if(n===rows.length-2)return 'Colour pass · Start with the largest shapes.'
 if(n===rows.length-1)return 'Finishing pass · Compare the lights and darks.'
 const b=boxes[n-1]
 const u=(b.x+b.w*.5-whole.x)/whole.width,v=(b.y+b.h*.5-whole.y)/whole.height
 const loc=(v<.35?'upper':v>.65?'lower':'middle')+' '+(u<.36?'left':u>.64?'right':'centre')
 return 'New marks in orange · '+loc+' · '+Math.max(1,Math.round(b.w/whole.width*100))+'% of the drawing width'
}

// A learner can inspect a later stage without advancing their saved drawing.
function openStudy(i,n){
 const dialog=document.createElement('dialog'),rows=lessons[i][3]
 dialog.className='large-study'
 dialog.setAttribute('aria-label',lessons[i][0]+' step viewer')
 dialog.innerHTML='<div class="row"><h3>'+lessons[i][0]+'</h3><button id="closeStudy">Close</button></div><div id="studyView"></div><div class="row"><button id="studyPrev">← Back</button><small></small><button id="studyNext">Next →</button></div><p></p><div class="row"><button id="studyReturn">My step</button><button id="studyEnd">Finished drawing</button><button id="studyUse" class="primary">Draw this step</button></div>'
 const painting=landscapePlans.has(i)
 const instructions=dialog.querySelector('p')
 instructions.setAttribute('aria-live','polite')
 const compare=document.createElement('button')
 if(painting){
 const panel=document.createElement('div')
 panel.className='oilDemo'
 dialog.querySelector('#studyView').after(panel)
 compare.id='studyCompare'
 dialog.querySelector('#studyReturn').after(compare)
 dialog.querySelector('#studyEnd').textContent='Final painting'
 dialog.querySelector('#studyUse').textContent='Paint this step'
 }
 document.body.append(dialog)
 let step=$('#goal').textContent==='Step'?rows.length-1:n
 if(!painting){
 dialog.querySelector('#studyReturn').after(compare)
 compare.id='studyCompare'
 }
 const show=index=>{
 step=Math.min(rows.length-1,Math.max(0,index))
 $('#studyView').innerHTML=art(i,step)
 dialog.querySelector('p').textContent=rows[step][0]
 dialog.querySelector('small').textContent='Step '+(step+1)+' / '+rows.length
 if(!painting){
 compare.disabled=step===0
 compare.textContent='Show before'
 compare.setAttribute('aria-pressed','false')
 }
 if(painting){
 const [,ink,,,name,size,,brush]=rows[step]
 const info=dialog.querySelector('small')
 info.textContent+=' · '+name
 info.style.borderLeft='12px solid '+ink
 info.style.paddingLeft='6px'
 dialog.querySelector('.oilDemo').hidden=false
 demoPanel(dialog,i,step)
 compare.disabled=step===0
 compare.textContent='Show before'
 compare.setAttribute('aria-pressed','false')
 }
 $('#studyPrev').disabled=step===0
 $('#studyNext').disabled=step===rows.length-1
 }
 compare.onclick=()=>{
 const before=compare.getAttribute('aria-pressed')==='false'
 compare.setAttribute('aria-pressed',String(before))
 compare.textContent=before?'Show after':'Show before'
 $('#studyView').innerHTML=art(i,before?step-1:step)
 if(!painting){
 instructions.textContent=before?'Previous step · '+rows[step-1][0]:rows[step][0]
 dialog.querySelector('small').textContent='Step '+(before?step:step+1)+' / '+rows.length
 return
 }
 dialog.querySelector('.oilDemo').hidden=before
 if(!before)demoPanel(dialog,i,step)
 }
 $('#studyPrev').onclick=()=>show(step-1)
 $('#studyNext').onclick=()=>show(step+1)
 $('#studyReturn').onclick=()=>show(n)
 $('#studyEnd').onclick=()=>show(rows.length-1)
 $('#studyUse').onclick=()=>{dialog.close();doc.n=compare.getAttribute('aria-pressed')==='true'&&!painting?step-1:step;guide();save()}
 $('#closeStudy').onclick=()=>dialog.close()
 dialog.onkeydown=e=>{
 if(e.target.matches('input,select'))return
 if(e.key==='ArrowRight')show(step+1)
 if(e.key==='ArrowLeft')show(step-1)
 }
 dialog.onclose=()=>dialog.remove()
 show(step)
 dialog.showModal()
}
