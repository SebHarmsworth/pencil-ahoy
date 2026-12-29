const $=s=>document.querySelector(s), view=$('section'), nav=$('nav')
const tabs=['Learn','Explore','Create','Challenge','Sketchbook','Paint','Colour']
const tones=['#f2e6cd','#e7edda','#dbeaf0','#f6dfd1','#f3dedb']
const palette=['#293842','#8b5844','#d96035','#edaa43','#648451','#36888b','#436ca2','#95548d']
let db,applyPaint,book={},page,doc,stroke,redo=[],brush,colour,width,layer,trace,day
const inkNames=['Ink blue','Earth brown','Orange','Gold','Leaf green','Teal','Blue','Plum']
const niceDate=(value,long)=>new Date(typeof value==='string'?value+'T12:00':value).toLocaleDateString('en-GB',long?{weekday:'long',day:'numeric',month:'long'}:{day:'numeric',month:'short',year:'numeric'})
const dateKey=()=>new Date().toLocaleDateString('sv-SE')
function temporaryPages(){
 db=null
 if(!$('#storageWarning')){
 const notice=document.createElement('p')
 notice.id='storageWarning'
 notice.setAttribute('role','alert')
 notice.textContent='Local saving is unavailable. Keep this tab open and save each drawing as a PNG before leaving.'
 view.before(notice)
 }
 if(!page)go('Learn')
}
function openSketchbook(){
let request
try{request=indexedDB.open('drawingDesk',1)}catch{temporaryPages();return}
request.onupgradeneeded=()=>request.result.createObjectStore('pages',{keyPath:'id'})
request.onsuccess=()=>{
 db=request.result
 db.onversionchange=()=>{db.close();temporaryPages()}
 const read=db.transaction('pages').objectStore('pages').getAll()
 read.onerror=temporaryPages
 read.onsuccess=e=>{
  for(const item of e.target.result) book[item.id]=item
  go('Learn')
 }
}
request.onerror=temporaryPages
}
queueMicrotask(openSketchbook)
function art(i,n=99,replay=false,ghost=false){
 const rows=stepList(i)
 if(paintings.has(i))return paintingArt(i,n,replay,ghost)
 if(libraryInfo.has(i)&&(rows===lessons[i][3]||rows===priorStudies.get(i)||rows===earlierShapes.get(i)||rows===beforeRedraw.get(i)))return studyArt(i,n,replay,ghost)
 const paths=rows.slice(0,n+1).map(([,fill,d,transform=""],j)=>
 '<path transform="'+transform+'" vector-effect="non-scaling-stroke" class="'+(replay&&j===n?'draw':'')+'" fill="'+(ghost?'none':fill)+'" stroke="'+(ghost||drillInfo.has(i)?'#143951':j===n&&n<99?'#793827':'#432b2330')+'" stroke-width="'+(j===n?2.4:1.2)+'" stroke-linejoin="round" d="'+d+'"/>').join('')
 return '<svg viewBox="0 0 400 300" aria-label="'+lessons[i][0]+'" style="background:'+(ghost?'transparent':tones[i%5])+'">'+(ghost||level(i)>50||i>=100?'':'<ellipse cx="200" cy="249" rx="139" ry="14" fill="#42301c12"/>')+paths+'</svg>'
}
function cards(list){
 return '<div class="grid">'+list.map(i=>'<button class="card" onclick="start('+i+')">'+art(i)+'<div><small>Level '+level(i)+(completed(i)?' ✓':'')+'</small><br><span>'+lessons[i][1]+' · '+lessons[i][3].length+' steps</span><h3>'+lessons[i][0]+'</h3>'+lessons[i][2]+'</div></button>').join('')+'</div>'
}
function completed(i){return Object.values(book).some(d=>d.i===i&&d.done&&!d.date)}
function chapterFor(i){return Math.floor((level(i)-1)/10)}
function chapterMenu(selected,all=false){
 return '<select id="chapter" aria-label="Course chapter">'+(all?'<option value="-1">All chapters</option>':'')+
 chapters.map((name,j)=>'<option value="'+j+'" '+(selected===j?'selected':'')+'>'+(j+1)+'. '+name+'</option>').join('')+'</select>'
}
function showChapter(j){
 const ids=course.slice(j*10,j*10+10)
 $('article').innerHTML='<p>Levels '+(j*10+1)+'–'+(j*10+10)+' · '+ids.filter(completed).length+' of 10 complete</p>'+cards(ids)
}
function releasePaper(){
 if(stroke)finish()
 workbench.leave()
 const paper=$('.paper > canvas')
 if(paper)paper.width=0
}
function go(tab){
 releasePaper()
 page=tab;day=dateKey()
 nav.innerHTML=tabs.map(t=>'<button class="'+(t===tab?'active':'')+'" onclick="go(\''+t+'\')">'+t+'</button>').join('')
 const saved=Object.values(book).sort((a,b)=>b.time-a.time)
 const today=library[(Math.floor(Date.parse(day)/86400000)*137)%library.length].i
 const daily=tab==='Challenge'
 const i=daily?(saved.find(d=>d.date===day&&!drillInfo.has(d.i))?.i??today):(course.find(id=>!completed(id))??course[0])
 if(tab==='Paint'){paintShelf();scrollTo(0,0);return}
 if(tab==='Colour'){colourShelf();scrollTo(0,0);return}
 if(tab==='Create')return start(-1)
 if(tab==='Sketchbook'){
 view.innerHTML='<h2>My sketchbook</h2><p>Select a page to reopen it. Your drawings are kept in this browser only.</p>'+backupBar()+(saved.length?'<div class="grid">'+saved.map(d=>'<button class="card" data-id="'+d.id+'"><img alt="" src="'+d.thumb+'"><div><span>'+(d.done?'Completed':'Draft')+' · '+niceDate(d.date||d.time)+'</span><h3>'+title(d)+'</h3></div></button>').join('')+'</div>':'<button class="primary" onclick="go(\'Create\')">Start a sketch</button>')
 view.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>edit(book[b.dataset.id]))
 workbench.organise(saved)
 wireBackup()
 }else if(tab==='Explore'){
 browse()
 }else{
 const existing=saved.find(d=>d.date===day&&!drillInfo.has(d.i))
 view.innerHTML='<div class="hero"><div class="intro"><small>'+(daily?'Daily challenge · '+niceDate(day,true):'Level '+level(i)+' of 100 · '+lessons[i][3].length+' steps')+'</small><h1>'+lessons[i][0]+'</h1><p>'+(daily?'Try the silhouette from memory. Then reveal the guide and add the details in '+lessons[i][2].toLowerCase()+'.':studies[level(i)-1][1])+'</p><button class="primary" id="begin">'+(daily&&existing?(existing.done?'View finished drawing':'Resume challenge'):daily?'Start challenge':'Start lesson')+' →</button></div>'+art(i)+'</div>'
 if(!daily){
 view.innerHTML+='<div class="row"><h2>Your course</h2><button onclick="go(\'Explore\')">Explore 1,000 →</button></div><div class="row">'+chapterMenu(chapterFor(i))+'<b>'+course.filter(completed).length+' / 100 complete</b></div><article></article>'
 showChapter(chapterFor(i))
 $('#chapter').onchange=e=>showChapter(+e.target.value)
 if(saved.length&&!saved[0].done&&(saved[0].i!==i||saved[0].date)){
 const resume=document.createElement('button')
 resume.textContent='Resume '+title(saved[0])
 resume.onclick=()=>edit(saved[0])
 $('.intro').append(' ',resume)
 }
 }
 penToday()
 const draft=daily?existing:saved.find(d=>d.i===i&&!d.date&&!d.done)
 if(!daily&&draft)$('#begin').textContent='Continue lesson →'
 if(!daily&&course.every(completed))$('.intro small').textContent='100 of 100 complete · Practise again'
 if(!daily){
 const quick=document.createElement('button')
 quick.id='simpleStart'
 quick.textContent='Learn with tracing'
 quick.onclick=()=>draft?edit(Object.assign(draft,{simple:true})):start(i,null,true)
 if(draft?.simple)quick.hidden=true
 // The first chapter opens with tracing unless the learner asks for a blank page.
 if(level(i)<=10&&!draft){
 quick.textContent='Start with tracing →'
 quick.className='primary'
 $('#begin').className=''
 $('#begin').textContent='Draw without tracing'
 $('#begin').before(quick,' ')
 }else $('#begin').after(' ',quick)
 }
 $('#begin').onclick=()=>draft?edit(draft):start(i,daily?day:null)
 }
 scrollTo(0,0)
}
function checkDay(){if(['Learn','Challenge'].includes(page)&&day!==dateKey())go(page)}
setInterval(checkDay,15000)
window.addEventListener('focus',checkDay)
function title(d){return lessons[d.i]?.[0]||'Free drawing'}
function start(i,date=null,simple=false,quiet=false){
 edit({id:crypto.randomUUID(),edition:3,updatedShapes:true,redrawn:true,simple,quiet,i,date,n:0,lines:[],done:false})
}
function edit(d){
 releasePaper()
 doc=d;page='Drawing';redo=[];layer=0;trace=!!d.simple;colour=palette[0]
 brush=lessons[d.i]?.[2]||'Pencil'
 const guided=d.i>=0
 view.innerHTML='<div class="row"><h2>'+(guided?(level(d.i)?'Level '+level(d.i)+' · ':drillInfo.has(d.i)?'Pen practice · ':''):'')+title(d)+'</h2><span id="status" role="status"></span><div><button id="download">Save PNG</button> <button class="primary" id="done">Finish ✓</button></div></div><div class="work">'+(guided?'<aside></aside>':'')+'<div class="desk"><div class="tools" id="pens"></div><div class="tools" id="inks"></div><div class="paper"><canvas aria-label="Drawing surface" width="1200" height="900"></canvas><div id="ghost"></div></div></div></div>'
 if(!guided)$('.work').style.display='block'
 const studio=paintings.has(d.i)||!guided
 const drawing=['Pencil','Pen','Charcoal','Blend','Lift','Eraser']
 const tools=studio?[...Object.keys(oilTools),...drawing]:['Pencil','Pen','Charcoal','Paint','Fan','Wash','Blend','Lift','Eraser']
 $('#pens').innerHTML=tools.map(t=>'<button data-tool="'+t+'">'+(studio&&oilTools[t]?oilTools[t][1]:t)+'</button>').join('')+'<select aria-label="Layer"><option>Sketch</option><option>Ink</option><option>Colour</option></select><button id="undo">Undo</button><button id="redo">Redo</button>'
 $('#inks').innerHTML=palette.map((c,k)=>'<button aria-label="'+inkNames[k]+'" title="'+inkNames[k]+'" class="dot" style="background:'+c+'"></button>').join('')+'<input aria-label="Custom colour" type="color"><label> Size <input type="range" min="1" max="100"></label>'
 $('#inks').insertAdjacentHTML('afterend',`<div class="tools" id="shade">
 <label id="lead">Lead <select id="grade">${grades.map(g=>'<option>'+g+'</option>').join('')}</select></label>
 <label>Pressure <input type="range" id="pressure" min="10" max="150" value="80"></label><output>80%</output>
 <button id="light">Light study</button></div>
 <div id="lamp" hidden><div id="ball"></div><label>Move light <input id="angle" type="range" min="-1" max="1" step=".05" value="-.75"></label><p>Leave the lit side pale. Blend into the core shadow, lift a narrow reflected edge and shade the ground opposite the lamp.</p></div>
 <div id="tip"></div>`)
 if(studio){
 $('#inks').insertAdjacentHTML('afterbegin','<button id="openMix" class="primary">Mix paint</button>')
 $('#openMix').onclick=()=>studioPalette.open((tool,first,second)=>{
 workbench.standard()
 if(tool!==brush)choose(tool)
 ink(first)
 $('#doubleLoad').checked=!!second
 if(second)$('#secondInk').value=second
 $('#doubleLoad').onchange()
 $('#tip').textContent=oilTools[tool][1]+' loaded with '+first+(second?' and '+second:'')+'. '+oilTools[tool][2]
 })
 $('#shade').insertAdjacentHTML('afterend',`<div id="oilPanel" hidden>
 <div class="tools"><label>Wetness <input id="wet" type="range" min="0" max="100" value="72"><span></span></label>
 <label>Load <input id="load" type="range" min="5" max="100" value="80"><span></span></label>
 <label>Angle <input id="oilAngle" type="range" min="-90" max="90" value="0"><span></span></label>
 <label id="doubleLabel"><input id="doubleLoad" type="checkbox"> Two colours</label>
 <input id="secondInk" type="color" aria-label="Second brush colour" value="#fff6d8" hidden>
 <button id="dry">Dry layer</button><small id="film" role="status"></small></div>
 <div id="pigments" class="tools"></div></div>`)
 $('#doubleLoad').onchange=()=>{
 $('#secondInk').hidden=!$('#doubleLoad').checked
 $('#tip').textContent=oilTools[brush][2]+($('#doubleLoad').checked?' Pick the second colour beside the checkbox. Rotate the angle to turn the two loaded edges.':'')
 }
 for(const id of ['wet','load','oilAngle']){
 const slider=$('#'+id)
 slider.oninput=()=>slider.nextElementSibling.textContent=slider.value+(id==='oilAngle'?'°':'%')
 slider.oninput()
 }

 for(const [name,color] of Object.entries(pigments)){
 const b=document.createElement('button')
 b.className='tube';b.dataset.ink=color;b.style.background=color;b.title=name;b.setAttribute('aria-label',name)
 b.onclick=()=>ink(color)
 $('#pigments').append(b)
 }
 $('#dry').onclick=()=>{
 if(stroke||!workbench.canPaint()||!hasWetPaint(layer))return
 const dry={brush:'Dry',layer,points:[[0,0,1]]}
 d.lines.push(dry);redo=[];d.done=false;segment(dry,0);filmStatus();save()
 }
 }
 $('#grade').selectedIndex=2
 $('#pressure').oninput=e=>$('output').textContent=e.target.value+'%'
 $('#light').onclick=()=>$('#lamp').hidden=!$('#lamp').hidden
 $('#angle').oninput=()=>{
  const x=+$('#angle').value
  $('#ball').innerHTML=`<svg viewBox="0 0 200 140"><defs><radialGradient id="sphere" cx="${.5+.26*x}" cy=".25" r=".77"><stop stop-color="#fff"/><stop offset=".34" stop-color="#c3c7c8"/><stop offset=".79" stop-color="#364050"/><stop offset="1" stop-color="#78838e"/></radialGradient></defs><ellipse cx="${100-34*x}" cy="118" rx="${38+20*Math.abs(x)}" ry="9" fill="#14395140"/><circle cx="100" cy="72" r="48" fill="url(#sphere)"/><circle cx="${100+85*x}" cy="11" r="8" fill="#edaa43"/></svg>`
 }
 $('#angle').oninput()
 const tips={Fan:'Tap for foliage or drag lightly for broken, textured strokes.',Pen:'Use a steady ink line. Pen pressure changes the width on supported devices.',Pencil:'4H is light, 8B is soft and dark. Build tone with repeated strokes or tilt a supported pen.',Charcoal:'Use broad strokes and light pressure. Add another pass for darker shadows.',Wash:'Overlap transparent colours to mix them.',Paint:'Opaque colour for solid shapes.',Blend:'Drag from a dark area into a light one on the same layer.',Lift:'Dab to lighten a mark gradually on this layer.',Eraser:'Remove marks completely on this layer.'}
 const choose=t=>{
 $('#lead').hidden=t!=='Pencil'
 $('#pressure').parentElement.hidden=$('output').hidden=t==='Eraser'||t==='Paint'||t==='Pen'
 $('#tip').textContent=tips[t]
 brush=t;width={Fan:42,Pen:5,Pencil:14,Charcoal:38,Paint:42,Wash:70,Blend:48,Lift:32,Eraser:60}[t]
 $('input[type=range]').value=width
 if(studio){
 const tool=oilTools[t]
 $('#oilPanel').hidden=!tool
 if(tool){
 width=tool[0];$('input[type=range]').value=width
 $('#pressure').parentElement.hidden=$('output').hidden=false
 $('#tip').textContent=tool[2]+(orientedOil(t)&&$('#doubleLoad').checked?' Rotate the angle to turn the two loaded edges.':'')
 $('#load').parentElement.hidden=t==='Mop'
 $('#doubleLabel').hidden=$('#oilAngle').parentElement.hidden=!orientedOil(t)
 $('#secondInk').hidden=!orientedOil(t)||!$('#doubleLoad').checked
 $('#oilAngle').value=t==='Knife'?-32:0
 $('#oilAngle').oninput()
 filmStatus()
 }
 }
 document.querySelectorAll('[data-tool]').forEach(b=>{
 b.classList.toggle('active',b.dataset.tool===t)
 if(t!=='Eraser')b.classList.toggle('lastBrush',b.dataset.tool===t)
 })
 }
 document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>choose(b.dataset.tool))
 choose(brush)
 $('select').onchange=e=>{layer=e.target.selectedIndex;filmStatus()}
 $('input[type=range]').oninput=e=>width=+e.target.value
 function ink(c){
 colour=c
 $('.desk').style.setProperty('--currentInk',c)
 if(['Eraser','Blend','Lift','Mop'].includes(brush))choose(studio?'Paint':'Pencil')
 $('input[type=color]').value=c
 workbench.colourChanged()
 document.querySelectorAll('.tube').forEach(b=>b.classList.toggle('chosen',b.title!==''&&b.dataset.ink===c))
 document.querySelectorAll('.dot').forEach((b,i)=>b.classList.toggle('chosen',palette[i]===c))
 }
 document.querySelectorAll('.dot').forEach((b,i)=>b.onclick=()=>ink(palette[i]))
 $('input[type=color]').oninput=e=>ink(e.target.value)
 ink(colour)
 if(paintings.has(d.i)||level(d.i)){
 applyPaint=(tool,color,size)=>{
 workbench.standard()
 choose(tool);ink(color);width=size;$('input[type=range]').value=size
 }
 }
 $('#undo').onclick=()=>{if(d.lines.length){redo.push(d.lines.pop());render();save()}}
 $('#redo').onclick=()=>{if(redo.length){d.lines.push(redo.pop());render();save()}}
 $('#download').onclick=()=>{
 const a=document.createElement('a');a.download=title(d)+'.png';a.href=$('.paper > canvas').toDataURL();a.click()
 }
 $('#done').onclick=async()=>{
 if(!d.lines.length)return $('#status').textContent='Draw something first'
 if(stroke)finish()
 if($('#done').disabled)return
 $('#done').disabled=true
 d.done=true
 const stored=await save()
 if(doc!==d||page!=='Drawing')return
 $('#done').disabled=false
 if(!stored){d.done=false;return}
 if(!d.done)return
 go('Sketchbook')
 const endCard=finishedCard(d)
 if(drillInfo.has(d.i)){
 const earlier=Object.values(book).filter(x=>x.done&&x.i===d.i&&x.id!==d.id).sort((a,b)=>b.time-a.time)[0]
 const comparison=document.createElement('div')
 comparison.className='comparison'
 const attempt=(drawing,label)=>'<figure><img src="'+drawing.thumb+'" alt="'+label+'"><figcaption>'+label+' · '+niceDate(drawing.date||drawing.time)+'</figcaption></figure>'
 comparison.innerHTML='<h2>'+title(d)+'</h2><p>'+drillInfo.get(d.i).check+'</p><div>'+(earlier?attempt(earlier,'Previous attempt'):'')+attempt(d,'Just finished')+'</div>'
 view.prepend(comparison)
 }
 if(paintings.has(d.i)){
 const next=landscapePlans.has(d.i)&&paintOrder[paintings.get(d.i).level]
 if(next){
 const button=document.createElement('button')
 button.className='primary'
 button.textContent='Next painting · '+next.title+' →'
 button.onclick=()=>startPaint(next.i)
 endCard.append(button)
 }
 endCard.insertAdjacentHTML('beforeend',"<button onclick=\"go('Paint')\">More landscapes</button>")}
 if(drillInfo.has(d.i)||libraryInfo.has(d.i)){
 const back=document.createElement('button')
 back.className='primary'
 back.textContent=d.date?'Today’s challenge →':'Back to library →'
 back.onclick=()=>go(d.date?'Challenge':'Explore')
 endCard.append(back)
 }
 if(level(d.i)>0&&!d.date&&course.every(completed)){
 endCard.insertAdjacentHTML('beforebegin','<h3>You finished all 100 drawings!</h3>')
 }else if(level(d.i)>0&&!d.date&&level(d.i)<course.length){
 const next=course[level(d.i)]
 const button=document.createElement('button')
 button.className='primary'
 button.textContent='Next level · '+lessons[next][0]+' →'
 button.onclick=()=>{
 const pending=Object.values(book).filter(x=>x.i===next&&!x.done&&!x.date).sort((a,b)=>b.time-a.time)[0]
 pending?edit(pending):start(next,null,!!d.simple,!!d.quiet)
 }
 endCard.append(button)
 }}
 workbench.init(d,ink);workbench.startClock()
 if(level(d.i)||landscapePlans.has(d.i))simpleControls(d)
 const c=$('.paper > canvas')
 let touchStarted=false
 workbench.dropTouch=early=>{
 if(!stroke)return true
 if(!touchStarted||!early)return false
 cancelStroke();return true
 }
 c.onpointerdown=e=>{
 if(e.pointerType==='pen'){
 // A palm often lands just before the tip. Drop its mark and let the pen draw.
 if(stroke&&touchStarted)cancelStroke()
 workbench.penSeen()
 }
 if(stroke||e.button!==0||workbench.block(e))return
 c.setPointerCapture(e.pointerId)
 const tilt=e.pointerType==='pen'&&['Pencil','Charcoal'].includes(brush)?Math.min(1,Math.hypot(e.tiltX,e.tiltY)/70):0
 touchStarted=e.pointerType==='touch'
 stroke={brush,colour,width:width*(1+tilt),layer,points:[],pointer:e.pointerId,
  model:2,grade:$('#grade').selectedIndex,force:$('#pressure').value/100/(1+tilt*.6)}
 if(studio&&oilTools[brush])Object.assign(stroke,{model:3,wet:+$('#wet').value,load:+$('#load').value,angle:+$('#oilAngle').value,second:orientedOil(brush)&&$('#doubleLoad').checked?$('#secondInk').value:null})
 workbench.prepare(stroke)
 undone=redo;redo=[];d.lines.push(stroke);d.done=false;move(e)
 }
 c.onpointermove=move
 c.onpointercancel=c.onpointerup=c.onlostpointercapture=e=>{if(stroke?.pointer===e.pointerId)finish()}
 if(guided){
 guide()
 if(d.date&&!d.lines.length&&!drillInfo.has(d.i)){
 $('aside').innerHTML='<small>Daily challenge</small><p>Draw the silhouette from memory. When you’re ready, compare it with the guide.</p><button id="reveal">Reveal guide</button>'
 $('#reveal').onclick=()=>guide()
 }
}
 openPage()
 scrollTo(0,0)
 const bar=$('.toolbox').getBoundingClientRect(),paper=$('.paper > canvas').getBoundingClientRect()
 const foot=Math.max(paper.bottom,$('aside')?.getBoundingClientRect().bottom||0)
 if(foot>innerHeight-8)scrollTo(0,Math.min(bar.top-8,foot-innerHeight+12))
}
function guide(keepBrush=false){
 const {i,n}=doc,steps=stepList(i)
 if(libraryInfo.has(i)&&(steps===lessons[i][3]||steps===earlierShapes.get(i)||steps===beforeRedraw.get(i)))measureStudy(i,steps)
 $('aside').innerHTML='<small>'+lessons[i][1]+' · Step '+(n+1)+' of '+steps.length+'</small><div id="ref">'+art(i,n)+'</div><p>'+steps[n][0]+'</p><div class="row"><button id="back" '+(!n?'disabled':'')+'>Back</button><button id="next" class="primary">'+(n===steps.length-1?'Finish ✓':'Next →')+'</button></div><hr><button id="goal">Final</button> <button id="play">Show me</button> <button id="trace">'+(trace?'Hide tracing':'Trace')+'</button>'
 const info=libraryInfo.get(i)||drillInfo.get(i)
 if(paintings.has(i)){
 const [tip,color,,_,label,size,end,tool]=steps[n]
 $('aside small').textContent=(landscapePlans.has(i)?'Painting '+paintings.get(i).level:'Earlier guide')+' · '+label+' · '+(n+1)+' / '+steps.length
 if(!keepBrush)applyPaint(tool,color,size)
 const controls=document.createElement('div')
 controls.className='paintTools'
 controls.innerHTML='<button style="--sample:'+color+'">'+(oilTools[tool]?.[1]||tool)+' · '+size+'</button>'+(end?'<button style="--sample:'+end+'">Blend colour</button>':'')
 controls.firstChild.onclick=()=>applyPaint(tool,color,size)
 if(end)controls.lastChild.onclick=()=>applyPaint('Wash',end,95)
 if(!n&&!doc.lines.length){
 const base=document.createElement('button')
 base.textContent='Lay in sky wash'
 base.onclick=()=>{
 if(!workbench.canPaint())return
 doc.lines.push({brush:'Sky',wet:+$('#wet').value,colour:color,end,layer,points:[[0,0,1]]})
 redo=[];doc.done=false;render();save();guide()
 }
 controls.append(base)
 }
 $('#ref').after(controls)
 $('#ref').setAttribute('role','button')
 $('#ref').tabIndex=0
 $('#ref').onclick=()=>openStudy(i,n)
 $('#ref').onkeydown=e=>{if(e.key==='Enter')openStudy(i,n)}
 const zoom=document.createElement('button')
 zoom.textContent=landscapePlans.has(i)?'Mix colours & brush details':'Enlarge steps'
 zoom.onclick=()=>openStudy(i,n)
 if(landscapePlans.has(i)){zoom.className='lessonDemo';controls.after(zoom)}else $('aside').append(zoom)
 if(landscapePlans.has(i)&&n===0){
 const aim=document.createElement('p')
 aim.textContent=paintings.get(i).goal
 aim.className='paintAim'
 $('aside').append(aim)
 }
 }
 if(drillInfo.get(i)?.labels){
 $('aside small').textContent='Exercise '+(n+1)+' of 4 · '+info.labels[n]
 }
 if(libraryInfo.has(i)&&steps===lessons[i][3]){
 const note=document.createElement('div')
 note.className='position-note'
 note.textContent=studyNote(i,n)
 $('#ref').after(note)
 $('#ref').title='Enlarge reference'
 $('#ref').setAttribute('role','button')
 $('#ref').tabIndex=0
 $('#ref').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#ref').click()}}
 $('#ref').onclick=()=>openStudy(i,n)
 if(!steps[n][4]&&/^#[0-9a-f]{6}/i.test(steps[n][1])){
 const swatch=document.createElement('button')
 swatch.className='pickStep'
 swatch.textContent='Use step colour'
 const colour=steps[n][1].slice(0,7)
 swatch.style.setProperty('--sample',colour)
 swatch.onclick=()=>{
 const input=$('input[aria-label="Custom colour"]')
 input.value=colour
 input.dispatchEvent(new Event('input'))
 swatch.textContent='Colour selected'
 }
 note.after(swatch)
 }
 const enlarge=document.createElement('button')
 enlarge.textContent='Enlarge steps'
 enlarge.onclick=()=>openStudy(i,n)
 $('#trace').after(enlarge)
 }
 if(libraryInfo.has(i)&&steps!==lessons[i][3]){
 const fresh=document.createElement('button')
 fresh.id='newEdition'
 fresh.textContent='Start updated guide'
 fresh.onclick=()=>start(i)
 $('aside').append(fresh)
 }
 if(info){
 const extra=document.createElement('p')
 extra.className='check'
 extra.textContent=n===steps.length-1?'Self-check · '+info.check+(info.variation?' Try again · '+info.variation:''):info.theme?info.theme+' · '+info.difficulty+' · ~'+info.minutes+' min':info.labels?'Use one row per exercise. Start slowly, then try one smooth pass.':'One row at a time. Try a slow pass, then a confident one.'
 $('aside').append(extra)
 if(!doc.date){
 const back=document.createElement('button')
 back.id='returnLibrary'
 back.textContent='Library'
 back.onclick=()=>go('Explore')
 $('aside').append(back)
 }
 }
 if(n===0&&level(i)>0){
 $('aside p').prepend(studies[level(i)-1][1]+' ')
 const rank=level(i)
 const solo=Math.floor(steps.length*(rank-1)/100)
 if(solo>0){
 const challenge=document.createElement('button')
 challenge.id='memory'
 challenge.textContent='Try '+solo+' step'+(solo===1?'':'s')+' from memory'
 challenge.onclick=()=>{
 trace=false
 paperShow.stop()
 $('#ghost').innerHTML=''
 $('#trace').textContent='Trace'
 $('#ref').innerHTML=art(i,solo-1)
 $('aside p').textContent='Study these shapes and their spacing. Hide the picture and draw them, then check your work against the steps.'
 challenge.textContent='Hide picture'
 challenge.onclick=()=>{
 $('#ref').innerHTML=''
 $('#ghost').innerHTML=''
 challenge.textContent='Check step by step'
 challenge.onclick=()=>guide()
 }
 }
 $('aside').append(challenge)
 }
 }
 $('#goal').onclick=()=>{
 const final=$('#goal').textContent==='Final'
 $('#ref').innerHTML=art(i,final?99:n)
 $('#goal').textContent=final?'Step':'Final'
 if($('.position-note'))$('.position-note').textContent=final?'Finished reference · Step returns to your drawing.':studyNote(i,n)
 }
 $('#play').onclick=$('#showMe').onclick=()=>{$('.toolbox').scrollIntoView({block:'nearest'});paperShow.toggle(i,n)}
 $('#trace').onclick=$('#barTrace').onclick=()=>{trace=!trace;guide(true)}
 $('#barTrace').setAttribute('aria-pressed',String(trace))
 $('#ghost').innerHTML=trace?art(i,n,false,true):''
 if(trace){
 const svg=$('#ghost svg')
 svg.style.opacity=1
 const marks=[...svg.querySelectorAll('path')]
 const active=marks[n]
 const finishing=['tone','values'].includes(steps[n][4])
 for(const mark of marks){
 const current=mark===active
 mark.setAttribute('stroke',current?'#e74322':'#244965')
 mark.setAttribute('stroke-opacity',current?'.92':'.29')
 mark.setAttribute('stroke-width',current?'2.6':'1.1')
 mark.setAttribute('vector-effect','non-scaling-stroke')
 if(current)mark.removeAttribute('visibility')
 if(!current)mark.setAttribute('stroke-dasharray','4 3')
 }
 const key=document.createElement('div')
 key.className='traceLegend'
 key.innerHTML='<b>━ '+(finishing?'Main shape':'This step')+'</b> ┄ Earlier steps'
 $('#trace').after(key)
 }
 if(doc.simple&&level(i)&&!keepBrush){
 const shade=steps[n][1].slice(0,7)
 if(/^#[0-9a-f]{6}$/i.test(shade)){
 const tool=lessons[i][2]
 applyPaint(tool,n===4&&i===4?'#497988':shade,tool==='Paint'?(n===steps.length-1?6:n<3?38:14):tool==='Pen'?5:14)
 }
 }
 // Offer the exact colour the step asks for, beside the everyday ones.
 const stepColour=(steps[n][1]||'').slice(0,7),offer=$('#stepInk')
 offer.hidden=!/^#[0-9a-f]{6}$/i.test(stepColour)||drillInfo.has(i)||['construction','tone','values'].includes(steps[n][4])
 offer.dataset.ink=stepColour;offer.style.setProperty('--sample',stepColour)
 paperShow.stop()
 // Let quick taps on Next settle before the demonstration starts.
 if(trace&&!stroke)paperShow.play(i,n,350)
 coachStep(i,n,steps)
 const returnButton=document.createElement('button')
 returnButton.className='guideReturn'
 returnButton.textContent='Back to paper ↑'
 returnButton.onclick=()=>$('.studioBar').scrollIntoView({block:'start'})
 $('aside').append(returnButton)
 $('#back').onclick=()=>{doc.n--;guide();save()}
 $('#next').onclick=()=>{if(n===steps.length-1)return $('#done').onclick();doc.n++;guide();save()}
}
function save(){
 if(!doc.lines.length&&!book[doc.id])return
 askToKeep()
 const d=doc,status=$('#status')
 d.time=Date.now()
 const thumb=document.createElement('canvas');thumb.width=320;thumb.height=240
 thumb.getContext('2d').drawImage($('.paper > canvas'),0,0,320,240)
 d.thumb=thumb.toDataURL('image/jpeg',.85);book[d.id]=d
 status.textContent='Saving…'
 const revision=Symbol()
 status.revision=revision
 return new Promise(resolve=>{
 const settled=ok=>{
 if(status.revision===revision)status.textContent=ok?'Saved locally':'Session only · save a PNG'
 resolve(ok)
 }
 const fail=()=>settled(false)
 if(!db)return fail()
 try{
 const tx=db.transaction('pages','readwrite')
 tx.objectStore('pages').put(d)
 tx.oncomplete=()=>settled(true)
 tx.onabort=fail
 }catch{fail()}
 })
}
const layers=[0,1,2].map(()=>{
 const c=document.createElement('canvas');c.width=1200;c.height=900;return c.getContext('2d',{willReadFrequently:true})
})
function filmStatus(){
 if(!$('#film'))return
 const wet=hasWetPaint(layer)
 $('#film').textContent=wet?'Wet · mixes on this layer':'Dry · ready for paint'
 $('#dry').disabled=!wet
}
function segment(s,i){
 if(s.operation)return atelierPlus.apply(s)
 if(s.custom)return atelierPlus.customMark(s,i)
 if(s.brush==='Clear'){layers[s.layer].clearRect(0,0,1200,900);wetLayers[s.layer].fill(0);return}
 if(s.brush==='Dry'){wetLayers[s.layer].fill(0);return}
 if(s.model===3)return oilStroke(s,i)
 if(s.model===2&&s.brush==='Eraser')clearWetStroke(s,i)
 if(s.brush==='Sky'){
 wetLayers[s.layer].fill(Math.round((s.wet||0)*2.55))
 const ctx=layers[s.layer],wash=ctx.createLinearGradient(0,0,0,900)
 wash.addColorStop(0,s.colour);wash.addColorStop(1,s.end)
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=wash;ctx.fillRect(0,0,1200,900);return
 }
 if(s.model===2&&!['Pen','Paint','Fan','Eraser'].includes(s.brush))return shade(s,i)
 const ctx=layers[s.layer], [x,y,p]=s.points[i], [a,b]=s.points[i-1]||[x+.1,y]
 ctx.globalCompositeOperation=s.brush==='Eraser'?'destination-out':'source-over'
 ctx.lineCap='round';ctx.strokeStyle=s.colour
 const chalk=s.brush==='Charcoal', w=s.width*p
 if(s.brush==='Fan'){
 ctx.globalAlpha=.72
 for(let k=0;k<34;k++){
 const t=(k/33-.5),dx=t*w,dy=(Math.cos(k*17)*.15+Math.abs(t)*.4)*w
 ctx.lineWidth=Math.max(1,w*(.025+.038*Math.abs(Math.sin(k*4))))
 ctx.beginPath();ctx.moveTo(a+dx*.94,b+dy);ctx.lineTo(x+dx,y+dy-w*.09);ctx.stroke()
 }
 return
 }
 ctx.globalAlpha=chalk?.24:s.brush==='Pencil'?.74:1
 for(let j=0;j<(chalk?26:1);j++){
 const dx=j?Math.sin(j*32)*w*.4:0,dy=j?Math.cos(j*17)*w*.4:0
 ctx.lineWidth=chalk?j?Math.max(1,w*.06):w*.82:w
 ctx.beginPath();ctx.moveTo(a+dx,b+dy);ctx.lineTo(x+dx,y+dy);ctx.stroke()
 }
}
function composite(){
 workbench.compose($('.paper > canvas').getContext('2d'))
 workbench.refresh()
}
function render(){
 const from=restoreSnapshot(doc.lines)
 for(let k=from;k<doc.lines.length;k++){
 const s=doc.lines[k]
 if(s.paths)workbench.drawGroup(s);else s.points.forEach((_,i)=>segment(s,i))
 // The last few steps back should be quick straight after reopening too.
 if(k>=doc.lines.length-5)takeSnapshot(doc,k+1)
 }
 composite();filmStatus()
}
// What Redo held before the current mark, in case the mark is dropped.
let undone=[]
function cancelStroke(){
 redo=undone
 doc.lines=doc.lines.filter(line=>line!==stroke)
 $('#markPreview')?.remove();oilState.delete(stroke);stroke=null;render()
}
// A long painting takes a while to rebuild after a reload, so say so first.
function openPage(){
 const d=doc,cost=d.lines.slice(matchingSnapshot(d.lines)?.lines.length||0).length
 if(cost<40)return render()
 const work=$('.work'),note=document.createElement('div')
 work.inert=true;note.className='opening';note.textContent='Opening your drawing…'
 $('.paper').append(note)
 const g=$('.paper > canvas').getContext('2d'),img=new Image()
 img.onload=()=>{if(work.inert&&doc===d)g.drawImage(img,0,0,1200,900)}
 img.src=d.thumb||''
 setTimeout(()=>{
 if(doc!==d||page!=='Drawing')return
 render();note.remove();work.inert=false
 },120)
}
function move(e){
 if(e.pointerId!==stroke?.pointer)return
 const r=e.target.getBoundingClientRect()
 // Use the pressure samples between pen events, compositing only once per frame of input.
 const samples=e.pointerType==='pen'&&e.type==='pointermove'?e.getCoalescedEvents?.():null
 let changed=false
 for(const sample of samples?.length?samples:[e]){
 if(!workbench.move(sample,r)){segment(stroke,stroke.points.length-1);changed=true}
 }
 if(changed)composite()
}
function finish(){
 if(!stroke)return
 if(stroke.paths){$('#markPreview')?.remove();workbench.drawGroup(stroke);composite()}
 workbench.record();oilState.delete(stroke);stroke=null;takeSnapshot(doc);filmStatus();save()
}

function showCourseSearch(){
 view.innerHTML='<div class="row"><h2>Course levels</h2><button id="libraryBack">All 1,000 subjects</button>'+chapterMenu(-1,true)+'<input type="search" placeholder="Search subject, tool or skill" aria-label="Search guides"></div><article></article>'
 $('#libraryBack').onclick=browse
 const search=$('input')
 search.oninput=()=>{
 const matches=course.filter(i=>(+$('#chapter').value===-1||+$('#chapter').value===chapterFor(i))&&[level(i),...lessons[i].slice(0,3)].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))
 $('article').innerHTML=matches.length?cards(matches):'No matching guides.'
 }
 $('#chapter').onchange=search.oninput
 search.oninput()
}
