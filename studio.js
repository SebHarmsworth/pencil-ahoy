// Studio tools are optional. Pages without settings use the original renderer.
const studioSections=[
 ['Drawing','Straightedge|Rectangle|Ellipse|Triangle|Five-point star|Regular polygon with adjustable sides|Arrow|Curved arc with adjustable bend|Dashed strokes|Freehand stabiliser'],
 ['Symmetry','Left and right mirror|Top and bottom mirror|Four-way mirror|Rotational symmetry|Kaleidoscope reflection|Pick a symmetry centre|Show symmetry axes|Equal width and height|Snap to 15 degrees|Stylus-only input'],
 ['Composition','Rule of thirds|Adjustable square grid|Golden sections|Corner diagonals|One-point perspective|Two-point perspective|Move the horizon|Move the vanishing point|Guide opacity|Pixel rulers'],
 ['Layers','Layer visibility|Lock a layer|Adjust layer opacity|Layer blend modes|Rename a layer|Reorder layers|Isolate one layer|Copy a layer as an editable page|Undoable layer clear|Paper colour'],
 ['Colour','Sample the canvas|Hex colour entry|Personal swatches|Recent stroke colours|Complementary pair|Analogous harmony|Triadic harmony|Tint ladder|Shade ladder|Light and dark contrast ratio'],
 ['Reference','Open a local photo|Paste an image|Zoom into a reference|Pan a zoomed photo|Mirror a reference|Desaturate a photo|Overlay the photo for tracing|Adjust photo opacity|Sample reference colour|Extract a photo palette'],
 ['View','Zoom and scroll|Flip the drawing view|Focus mode|Value check|Soft-focus check|High contrast check|Thumbnail preview|Brightness histogram|Paper texture preview|Left-handed layout'],
 ['Practice','Countdown timer|Pomodoro cycles|Break reminders|Daily drawing target|Current drawing streak|Activity calendar|Brush usage report|Original drawing prompts|Surprise lesson|Practice journal'],
 ['Collection','Name a page|Artist notes|Tag a sketch|Favourite pages|Find titles, notes or tags|Filter by brush|Filter by completion|Sort by name, date or stroke count|Duplicate an editable page|Archive and restore'],
 ['Output','Transparent PNG|Export one layer|JPEG for sharing|WebP compression control|Copy image to clipboard|Print sheet|Signature on exports|Mount and border|Replay your drawing|Scrub stroke history']
]
const studioStorage={
 get(k,defaultValue){try{return JSON.parse(localStorage.getItem('atelier.'+k))??defaultValue}catch{return defaultValue}},
 put(k,v){try{localStorage.setItem('atelier.'+k,JSON.stringify(v))}catch{$('#status').textContent='Session only'}}
}
const workbench=(()=>{
 const defaults=()=>({shape:'Freehand',left:false,sides:6,bend:30,dash:false,smooth:0,mirror:'None',count:6,cx:600,cy:450,axes:false,equal:false,snap:false,stylus:false,guide:'None',spacing:100,horizon:450,vp:600,fade:45,ruler:false,zoom:100,flip:false,look:'Normal',texture:false,focus:false,pick:'',solo:null,alpha:35,photoZoom:100,photoFlip:false,photoGrey:false,overlay:false})
 let plus
 let s=defaults(),panel,tools,brushInk,section=-1,preview,photo,photoUrl,meta,frame,timer,stamp,drag,exportOptions
 const smallButton=(label,action)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;return b}
 function mount(name){const el=document.createElement(name);panel.append(el);return el}
 function text(value){const el=mount('p');el.textContent=value;return el}
 function button(label,action){const b=smallButton(label,action);panel.append(b);return b}
 function input(label,type,value,action,min,max,step=1){
 const wrap=mount('label'),el=document.createElement('input')
 wrap.append(label+' ',el);el.type=type;el.setAttribute('aria-label',label)
 if(min!=null){el.min=min;el.max=max;el.step=step}
 if(type==='checkbox')el.checked=value
 else el.value=value
 const number=type==='range'?document.createElement('span'):null
 if(number){wrap.append(number);number.textContent=value}
 el.oninput=()=>{if(number)number.textContent=el.value;action(type==='checkbox'?el.checked:number?+el.value:el.value)}
 return el
 }
 function menu(label,choices,current,action){
 const wrap=mount('label'),el=document.createElement('select')
 wrap.append(label+' ',el);el.setAttribute('aria-label',label)
 choices.forEach(v=>el.add(new Option(v,v)));el.value=current
 el.onchange=()=>action(el.value)
 return el
 }
 const toggle=(label,key,action=update)=>input(label,'checkbox',s[key],v=>{s[key]=v;action()})
 const range=(label,key,min,max,step=1,action=update)=>input(label,'range',s[key],v=>{s[key]=v;action()},min,max,step)
 function init(d,ink){
 s=defaults();lastLock=s.stylus=penHere&&!studioStorage.get('fingers',false);section=-1;brushInk=ink;photo=null;exportOptions={caption:'',border:0,quality:88}
 meta=d.studio??={names:['Sketch','Ink','Colour'],order:[0,2,1],visible:[true,true,true],locked:[false,false,false],opacity:[100,100,100],blend:['Normal','Normal','Normal'],paper:'#fffdfa'}
 $('.paper').insertAdjacentHTML('beforebegin','<div class="studioBar"><button id="studioTools" aria-expanded="false"></button><span id="studioState"></span><span id="plusStatus"></span><b id="studioClock"></b><button id="leaveFocus" hidden>Exit focus</button></div><div class="studioPanel" hidden><div class="studioHead"><label>Tools for <select id="studioSection" aria-label="Tool section"></select></label><button id="studioList">Find a tool</button><button id="studioDone">Done</button></div><div class="studioBody"></div></div>')
 panel=$('.studioBody');tools=$('.studioPanel')
 const sections=$('#studioSection')
 for(const [n,label] of ['Essentials','More tools'].entries()){
 const group=document.createElement('optgroup');group.label=label
 studioSections.forEach(([name],k)=>{if((k<10?0:1)===n)group.append(new Option(name,k))})
 sections.append(group)
 }
 sections.onchange=()=>show(+sections.value)
 const closeTools=()=>{tools.hidden=true;plus.exit();markStrip()}
 const onStrip=k=>stripTools.some(([n])=>n===k)
 let lastMore=7
 $('#studioTools').onclick=()=>{
 if(!onStrip(section)&&section>=0)lastMore=section
 if(!tools.hidden&&!onStrip(section))closeTools()
 else show(lastMore)
 }
 $('#studioDone').onclick=closeTools
 $('#studioList').onclick=directory
 $('#leaveFocus').onclick=()=>{s.focus=false;update();show(6)}
 const desk=$('.desk'),bar=$('.studioBar')
 // Everything used while drawing lives in one box: actions, brushes and colours, then any open tool.
 const box=document.createElement('div')
 box.className='toolbox'
 const settings=smallButton('',()=>settings.setAttribute('aria-expanded',String(box.classList.toggle('showSettings'))))
 toolIcons.dress(settings,'settings','Adjust').setAttribute('aria-label','Brush settings')
 settings.id='brushSettings';settings.setAttribute('aria-expanded','false')
 const first=$('#studioState'),more=toolIcons.dress($('#studioTools'),'more','More')
 bar.insertBefore(toolIcons.dress($('#undo'),'undo','Undo'),more)
 bar.insertBefore(toolIcons.dress($('#redo'),'redo','Redo'),more)
 if(d.i>=0){
 const show=toolIcons.dress(smallButton('',()=>{}),'show','Show me');show.id='showMe'
 const follow=toolIcons.dress(smallButton('',()=>{}),'trace','Trace');follow.id='barTrace'
 bar.insertBefore(show,more);bar.insertBefore(follow,more)
 }
 for(const [k,icon,label] of stripTools){
 const b=toolIcons.dress(smallButton('',()=>!tools.hidden&&section===k?closeTools():show(k)),icon,label)
 b.dataset.section=k;b.setAttribute('aria-pressed','false')
 bar.insertBefore(b,more)
 }
 for(const b of document.querySelectorAll('#pens [data-tool]'))toolIcons.dress(b,b.dataset.tool,{Knife:'Knife',Mop:'Mop'}[b.dataset.tool]||b.textContent)
 const layerMenuBox=document.createElement('label')
 layerMenuBox.className='layerPick';layerMenuBox.append('Layer',$('#pens select'))
 $('#pens').append(settings)
 $('#inks').append(layerMenuBox)
 const stepInk=smallButton('Step',()=>ink(stepInk.dataset.ink))
 stepInk.id='stepInk';stepInk.hidden=true;stepInk.title='Colour for this step'
 stepInk.setAttribute('aria-label','Use the colour for this step')
 $('#inks').prepend(stepInk)
 const dock=document.createElement('div')
 dock.className='brushDock'
 box.append(bar,dock,tools)
 desk.prepend(box)
 for(const el of ['#pens','#inks','#shade','#oilPanel','#lamp','#tip'])if($(el))dock.append($(el))
 const checkPen=smallButton('Check pen',()=>penLab(s,()=>{
 const lock=panel.querySelector('[aria-label="Stylus only"]')
 if(lock)lock.checked=s.stylus
 update()
 }))
 checkPen.id='checkPen'
 dock.append(checkPen)
 const paper=$('.paper'),viewport=document.createElement('div')
 viewport.className='studioViewport';paper.before(viewport);viewport.append(paper)
 paper.insertAdjacentHTML('beforeend','<div id="photoOverlay"></div><div id="studioGuides"></div>')
 plus=atelierPlus.create({panel,button,text,input,menu,mount,show,point,ink,download,savePage:persist})
 const layerMenu=$('.layerPick select')
 meta.names.forEach((v,k)=>layerMenu.options[k].textContent=v)
 layerMenu.addEventListener('change',()=>{if(s.solo!==null){s.solo=layer;composite()}if(section===3)show(3);if(section===9)show(9);if(section>=10&&section<=15)show(section);update()})
 if(d.studioTitle)updateTitle()
 preview=null
 update()
 }
 function leave(){
 plus?.exit();plus=null
 document.body.classList.remove('studioFocus','studioLeft')
 if(photoUrl)URL.revokeObjectURL(photoUrl)
 photoUrl=null;photo=null;preview=null
 cancelAnimationFrame(frame)
 clearInterval(timer)
 }
 function directory(){
 const dlg=document.createElement('dialog')
 dlg.className='studioIndex'
 dlg.innerHTML='<div class="row"><h2>Find a tool</h2><button>Close</button></div><input type="search" aria-label="Find a studio feature" placeholder="Search features"><p>Choose a feature to open its tools'+(page==='Drawing'?'.':' in a new drawing.')+'</p><div class="indexGrid"></div>'
 dlg.querySelector('button').onclick=()=>dlg.close()
 const search=dlg.querySelector('input'),grid=dlg.querySelector('.indexGrid')
 const banks=document.createElement('div')
 banks.className='studioBanks'
 let bank=-1
 for(const [n,name] of ['All','Essentials','More tools'].entries()){
 const b=smallButton(name,()=>{bank=n-1;list()})
 banks.append(b)
 }
 search.after(banks)
 function list(){
 grid.replaceChildren()
 ;[...banks.children].forEach((b,j)=>b.classList.toggle('active',j===bank+1))
 studioSections.forEach(([name,items],k)=>{
 if(bank!==-1&&Math.floor(k/10)!==bank)return
 const group=document.createElement('article')
 const h=document.createElement('h3');h.textContent=name;group.append(h)
 items.split('|').forEach((v,j)=>{
 const line=v
 if(!(name+' '+line).toLowerCase().includes(search.value.toLowerCase().trim()))return
 group.append(smallButton(line,()=>{
 dlg.close()
 if(k===8&&j>=4&&j<=7){go('Sketchbook');$('.collectionFilters input')?.focus();return}
 if(page!=='Drawing')go('Create')
 show(k,j)
 tools.scrollIntoView({block:'nearest'})
 }))
 })
 if(group.childElementCount>1)grid.append(group)
 })
 if(!grid.childElementCount)grid.textContent='No matching features'
 }
 list();search.oninput=list
 dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();if(!matchMedia('(pointer:coarse)').matches)search.focus()
 }
 function show(k,feature){
 plus.exit()
 section=k;tools.hidden=false;panel.replaceChildren();preview=null
 s.pick=''
 $('#studioSection').value=k;markStrip()
 if(feature!==undefined){
 text(studioSections[k][1].split('|')[feature]).className='studioHint'
 if(k===6&&feature>=3&&feature<=5)s.look=['Value','Soft focus','Contrast'][feature-3]
 if(k===2&&[6,7].includes(feature))s.guide='One point'
 if(k===1&&feature===5)s.pick='centre'
 if(k===4&&feature===0)s.pick='colour'
 }
 const quick=(key,choices)=>{if(feature!==undefined&&choices[feature])s[key]=choices[feature]}
 if(k>=10)plus.open(k,feature)
 else if(k===0){
 const shapes=['Straightedge','Rectangle','Ellipse','Triangle','Star','Polygon','Arrow','Arc']
 quick('shape',shapes)
 menu('Mark',['Freehand',...shapes],s.shape,v=>{s.shape=v;show(0)})
 if(s.shape==='Polygon')range('Sides','sides',3,12)
 if(s.shape==='Arc')range('Bend','bend',-100,100)
 toggle('Dashes','dash');range('Stabiliser','smooth',0,90,5)
 button('Reset marks',()=>{Object.assign(s,{shape:'Freehand',dash:false,smooth:0});show(0)})
 text('Drag from the first point to the last. The stabiliser smooths freehand marks.')
 }else if(k===1){
 const modes=['Left and right','Top and bottom','Four-way','Rotation','Kaleidoscope']
 quick('mirror',modes)
 menu('Symmetry',['None',...modes],s.mirror,v=>{s.mirror=v;update()})
 range('Repeats','count',2,12)
 button('Set centre',()=>pick('centre'));button('Centre on paper',()=>{s.cx=600;s.cy=450;update()})
 toggle('Axes','axes');toggle('Equal sides','equal');toggle('15° snap','snap');toggle('Stylus only','stylus')
 }else if(k===2){
 const guides=['Thirds','Squares','Golden sections','Diagonals','One point','Two points']
 quick('guide',guides)
 menu('Guide',['None',...guides],s.guide,v=>{s.guide=v;update()})
 range('Grid size','spacing',25,300,5);range('Horizon','horizon',0,900,5)
 range('Vanishing point','vp',0,1200,5);range('Opacity','fade',5,100,5)
 toggle('Rulers','ruler')
 text('Guides stay off your saved image.')
 }else [layerPanel,colourPanel,referencePanel,viewPanel,practicePanel,collectionPanel,outputPanel][k-3]()
 update()
 }
 // Fill the open tool, and dot any tool still changing the way you draw.
 function markStrip(){
 const open=tools.hidden?-1:section,on={0:s.shape!=='Freehand'||s.dash||s.smooth>0,1:s.mirror!=='None',2:s.guide!=='None'||s.ruler,6:s.zoom!==100||s.flip||s.look!=='Normal'}
 let listed=false
 for(const b of document.querySelectorAll('.studioBar [data-section]')){
 const k=+b.dataset.section
 listed||=k===open
 b.setAttribute('aria-pressed',String(k===open));b.classList.toggle('inUse',!!on[k])
 }
 $('#studioTools').setAttribute('aria-expanded',String(open>=0&&!listed))
 }
 function pick(what){s.pick=s.pick===what?'':what;update()}
 // Once a pen has touched the paper, fingers and palms stop marking it.
 let penHere=false,lastLock=false,matchingOpen=false
 function penSeen(){
 if(penHere)return
 penHere=true
 if(s.stylus||studioStorage.get('fingers',false))return
 s.stylus=lastLock=true;update()
 $('#tip').textContent='Pen found. Your palm and fingers will not mark the paper. To draw with a finger again, use Check pen.'
 $('#status').textContent='Pen found · palm marks off'
 }
 function update(){
 if(!$('.paper'))return
 if(penHere&&s.stylus!==lastLock){lastLock=s.stylus;studioStorage.put('fingers',!s.stylus)}
 $('.paper').style.width=s.zoom+'%'
 $('.paper').style.transform=s.flip?'scaleX(-1)':''
 $('.studioViewport').classList.toggle('magnified',s.zoom>100)
 $('.paper > canvas').style.filter={'Value':'grayscale(1)','Soft focus':'blur(4px)','Contrast':'contrast(1.8)'}[s.look]||''
 $('.paper').classList.toggle('linen',s.texture)
 document.body.classList.toggle('studioFocus',s.focus)
 document.body.classList.toggle('studioLeft',s.left)
 $('#leaveFocus').hidden=!s.focus
 markStrip()
 $('#studioState').textContent=s.pick?'Tap the paper to '+(s.pick==='centre'?'place the centre':'sample colour'):[s.shape!=='Freehand'?s.shape:'',s.mirror!=='None'?s.mirror:'',s.stylus?'Stylus only':'',s.dash?'Dashes':'',meta.locked[layer]?'Locked':'',!meta.visible[layer]?'Hidden':''].filter(Boolean).join(' · ')
 let paths=''
 const line=(x,y,a,b)=>paths+='M'+x+' '+y+'L'+a+' '+b
 const grid=(x,y)=>{line(x,0,x,900);line(0,y,1200,y)}
 if(s.guide==='Thirds'||s.guide==='Golden sections'){
 const t=s.guide==='Thirds'?1/3:.382;grid(1200*t,900*t);grid(1200*(1-t),900*(1-t))
 }
 if(s.guide==='Squares')for(let a=s.spacing;a<1200;a+=s.spacing)grid(a,a)
 if(s.guide==='Diagonals'){line(0,0,1200,900);line(0,900,1200,0)}
 if(['One point','Two points'].includes(s.guide)){
 line(0,s.horizon,1200,s.horizon)
 const centers=s.guide==='One point'?[s.vp]:[s.vp/2,600+s.vp/2]
 for(const x of centers)for(let a=0;a<24;a++)line(x,s.horizon,x+1600*Math.cos(a*Math.PI/12),s.horizon+1600*Math.sin(a*Math.PI/12))
 }
 if(s.axes){
 const count=['Rotation','Kaleidoscope'].includes(s.mirror)?s.count:4
 for(let n=0;n<count;n++)line(s.cx,s.cy,s.cx+1600*Math.cos(2*Math.PI*n/count),s.cy+1600*Math.sin(2*Math.PI*n/count))
 }
 let labels=''
 if(s.ruler)for(let a=0;a<1200;a+=25){
 const size=a%100?8:23
 line(a,0,a,size);line(0,a,size,a)
 if(a&&a%100===0)labels+='<text x="'+a+'" y="45">'+a+'</text><text x="25" y="'+a+'">'+a+'</text>'
 }
 $('#studioGuides').innerHTML=paths?'<svg viewBox="0 0 1200 900" style="opacity:'+s.fade/100+'"><path stroke="#fff" stroke-width="4" d="'+paths+'"/><path stroke="#143951" stroke-width="2" d="'+paths+'"/><g font-size="22" fill="#143951">'+labels+'</g></svg>':''
 }
 function point(e,r){
 const x=(e.clientX-r.left)*1200/r.width
 return [s.flip?1200-x:x,(e.clientY-r.top)*900/r.height,e.pointerType==='pen'?.25+e.pressure*1.4:1]
 }
 function block(e){
 if(s.stylus&&e.pointerType!=='pen')return true
 if(plus.pointerStart(e))return true
 if(s.pick){
 const [x,y]=point(e,e.target.getBoundingClientRect())
 if(s.pick==='centre'){s.cx=x;s.cy=y;s.axes=true;show(1)}
 else{brushInk(samplePixel(e.target,x,y));show(4)}
 s.pick='';update();return true
 }
 if(meta.locked[layer]||!meta.visible[layer]||s.solo!==null&&s.solo!==layer){$('#status').textContent='Choose a visible, unlocked layer';return true}
 return s.stylus&&e.pointerType!=='pen'
 }
 function shape(a,b){
 let [x,y,p]=a,[X,Y]=b,dx=X-x,dy=Y-y
 if(s.equal){const r=Math.max(Math.abs(dx),Math.abs(dy));dx=Math.sign(dx||1)*r;dy=Math.sign(dy||1)*r}
 if(s.snap){
 const l=Math.hypot(dx,dy),t=Math.round(Math.atan2(dy,dx)*12/Math.PI)*Math.PI/12
 dx=l*Math.cos(t);dy=l*Math.sin(t)
 }
 X=x+dx;Y=y+dy
 let points=[[x,y],[X,Y]]
 const arc=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n,j))
 if(s.shape==='Rectangle')points=[[x,y],[X,y],[X,Y],[x,Y],[x,y]]
 if(s.shape==='Triangle')points=[[x+dx/2,y],[X,Y],[x,Y],[x+dx/2,y]]
 if(['Star','Ellipse','Polygon'].includes(s.shape)){
 const n=s.shape==='Star'?10:s.shape==='Ellipse'?96:s.sides
 points=arc(n,(t,j)=>{const r=s.shape==='Star'&&j%2?.21:.5;return [x+dx*(.5+r*Math.sin(t*2*Math.PI)),y+dy*(.5-r*Math.cos(t*2*Math.PI))]})
 }
 if(s.shape==='Arc')points=arc(50,t=>{const q=2*t*(1-t)*s.bend/100;return [x+dx*t-dy*q,y+dy*t+dx*q]})
 if(s.shape==='Arrow'){
 const q=Math.min(.35,55/(Math.hypot(dx,dy)||1))
 points.push([X-dx*q+dy*q*.55,Y-dy*q-dx*q*.55],[X,Y],[X-dx*q-dy*q*.55,Y-dy*q+dx*q*.55])
 }
 return points.map(([a,b])=>[a,b,p])
 }
 function paths(points,width){
 let list=[points]
 const reflect=(axis)=>list.push(...list.map(path=>path.map(([x,y,p])=>[axis?2*s.cx-x:x,axis?y:2*s.cy-y,p])))
 if(['Left and right','Four-way'].includes(s.mirror))reflect(true)
 if(['Top and bottom','Four-way','Kaleidoscope'].includes(s.mirror))reflect(false)
 if(['Rotation','Kaleidoscope'].includes(s.mirror)){
 const source=list.slice()
 for(let j=1;j<s.count;j++){
 const a=2*Math.PI*j/s.count,c=Math.cos(a),d=Math.sin(a)
 for(const path of source)list.push(path.map(([x,y,p])=>[s.cx+(x-s.cx)*c-(y-s.cy)*d,s.cy+(x-s.cx)*d+(y-s.cy)*c,p]))
 }
 }
 if(!s.dash)return list
 const unit=Math.max(14,width*2.2),result=[]
 for(const path of list){
 let left=unit,on=true,part=[path[0]]
 for(let k=1;k<path.length;k++){
 let [x,y,p]=path[k-1];const [X,Y]=path[k]
 let len=Math.hypot(X-x,Y-y)
 while(len>=left){
 x+=(X-x)*left/len;y+=(Y-y)*left/len;len-=left
 if(on){part.push([x,y,p]);result.push(part)}
 else part=[[x,y,p]]
 on=!on;left=unit
 }
 if(on)part.push(path[k])
 left-=len
 }
 if(on)result.push(part)
 }
 return result
 }
 function drawGroup(line){
 for(const pts of line.paths){
 const mark={...line,points:pts}
 delete mark.paths
 pts.forEach((_,j)=>segment(mark,j))
 }
 }
 function move(e,r){
 const next=point(e,r)
 if(s.shape==='Freehand'&&s.smooth&&stroke.points.length){
 const last=stroke.points.at(-1)
 for(let j=0;j<2;j++)next[j]+=(last[j]-next[j])*s.smooth/100
 }
 stroke.points.push(next)
 if(s.shape==='Freehand'&&!s.dash&&s.mirror==='None')return false
 const pts=s.shape==='Freehand'?stroke.points:shape(stroke.points[0],next)
 stroke.paths=paths(pts,stroke.width)
 let svg=$('#markPreview')
 if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='markPreview';svg.setAttribute('viewBox','0 0 1200 900');$('.paper').append(svg)}
 svg.innerHTML='<path fill="none" stroke="'+stroke.colour+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+stroke.width+'" d="'+stroke.paths.map(path=>'M'+path.map(([x,y])=>x+' '+y).join('L')).join('')+'"/>'
 return true
 }
 const blends={'Normal':'source-over','Multiply':'multiply','Screen':'screen','Overlay':'overlay','Darken':'darken','Lighten':'lighten'}
 function compose(ctx,transparent=false,only=null){
 ctx.save();ctx.clearRect(0,0,1200,900)
 const m=doc.studio||meta
 if(!transparent){ctx.fillStyle=m.paper;ctx.fillRect(0,0,1200,900)}
 for(const i of m.order){
 if(only!==null?i!==only:!m.visible[i]||s.solo!==null&&s.solo!==i)continue
 ctx.globalAlpha=m.opacity[i]/100;ctx.globalCompositeOperation=only===null?blends[m.blend[i]]:'source-over'
 ctx.drawImage(layers[i].canvas,0,0)
 }
 ctx.restore()
 }
 function persist(){const solo=s.solo;s.solo=null;composite();save();s.solo=solo;if(solo!==null)composite();update()}
 function duplicate(one=false){
 const d=structuredClone(doc);d.id=crypto.randomUUID();d.done=false;d.date=null;d.archived=false;d.star=false
 d.studioTitle=one?meta.names[layer]+' study':(doc.studioTitle||title(doc))+' copy'
 if(one){d.lines=d.lines.filter(a=>a.layer===layer);d.studio.visible[layer]=true;d.studio.locked[layer]=false}
 edit(d);save()
 }
 function layerPanel(){
 const l=layer
 text('Bottom to top · '+meta.order.map(i=>meta.names[i]).join(' → '))
 input('Layer name','text',meta.names[l],v=>{meta.names[l]=v.slice(0,36)||'Layer '+(l+1);$('.layerPick select').options[l].textContent=meta.names[l];persist()})
 for(const [key,label] of [['visible','Visible'],['locked','Lock']])input(label,'checkbox',meta[key][l],v=>{meta[key][l]=v;persist()})
 input('Opacity','range',meta.opacity[l],v=>{meta.opacity[l]=v;persist()},0,100)
 menu('Blend',Object.keys(blends),meta.blend[l],v=>{meta.blend[l]=v;persist()})
 for(const dir of [-1,1]){
 const a=meta.order.indexOf(l),b=a+dir
 button(dir<0?'Move down':'Move up',()=>{[meta.order[a],meta.order[b]]=[meta.order[b],meta.order[a]];persist();show(3)}).disabled=b<0||b>2
 }
 button(s.solo===null?'Isolate':'Show all',()=>{s.solo=s.solo===null?l:null;composite();show(3)})
 button('Copy layer to new page',()=>duplicate(true)).disabled=!doc.lines.some(a=>a.layer===l)
 button('Clear layer',()=>{doc.lines.push({brush:'Clear',layer:l,points:[[0,0,1]]});redo=[];doc.done=false;render();save()}).disabled=meta.locked[l]
 input('Paper','color',meta.paper,v=>{meta.paper=v;persist()})
 }
 function samplePixel(canvas,x,y){
 const ctx=canvas.getContext('2d'),rgb=ctx.getImageData(Math.max(0,Math.min(canvas.width-1,x)),Math.max(0,Math.min(canvas.height-1,y)),1,1).data
 return hexColour([...rgb.slice(0,3)])
 }
 function swatches(label,colors){
 const line=mount('div');line.className='studioSwatches';line.append(label)
 for(const c of colors){
 const b=smallButton('',()=>{brushInk(c);if(section===4)show(4)})
 b.style.background=c;b.setAttribute('aria-label',label+' '+c);b.title=c;line.append(b)
 }
 }
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
 function rotateColour(hex,deg){
 const c=rgb(hex),min=Math.min(...c),max=Math.max(...c),d=max-min
 if(!d)return hex
 const [r,g,b]=c
 const h=((max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4)+6+deg/60)%6
 return hexColour([5,3,1].map(n=>{const k=(n+h)%6;return min+d*Math.max(0,Math.min(k,4-k,1))}))
 }
 function colourPanel(){
 const chart=mount('div')
 chart.className='colourChart'
 colourChart.forEach((c,k)=>{
 const b=smallButton('',()=>{brushInk(c);show(4)
 // Upright, the chart covers the way to the paper, so choosing a colour goes straight back to drawing.
 if(matchMedia('(orientation:portrait)').matches)$('#studioDone').click()})
 const name=k===0?'White':k===30?'Black':colourDepths[Math.floor(k/10)]+' '+colourFamilies[k%10].toLowerCase()
 b.style.background=c;b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(c===colour));chart.append(b)
 })
 const recent=[...new Set(doc.lines.map(l=>l.colour).filter(Boolean).reverse())].slice(0,10)
 if(recent.length)swatches('Recent',recent)
 button('Pick from drawing',()=>pick('colour'))
 const hex=input('Hex','text',colour,v=>{if(/^#[0-9a-f]{6}$/i.test(v))brushInk(v)})
 hex.maxLength=7;button('Apply hex',()=>show(4))
 const saved=studioStorage.get('swatches',[])
 button('Save swatch',()=>{studioStorage.put('swatches',[colour,...saved.filter(c=>c!==colour)]);show(4)})
 if(saved.includes(colour))button('Remove swatch',()=>{studioStorage.put('swatches',saved.filter(c=>c!==colour));show(4)})
 if(saved.length)swatches('Saved',saved)
 const theory=mount('details'),home=panel
 theory.innerHTML='<summary>Matching colours</summary>'
 theory.open=matchingOpen;theory.ontoggle=()=>matchingOpen=theory.open
 panel=theory
 for(const [label,steps] of [['Complement',[0,180]],['Analogous',[-30,0,30]],['Triad',[0,120,240]]])swatches(label,steps.map(k=>rotateColour(colour,k)))
 for(const end of [255,0])swatches(end?'Tints':'Shades',Array.from({length:7},(_,j)=>hexColour(rgb(colour).map(v=>v+(end-v)*(j+1)/7))))
 const lum=c=>rgb(c).reduce((n,v,k)=>{v/=255;return n+[.2126,.7152,.0722][k]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},.05)
 const ratio=lum(colour)/lum(meta.paper)
 text('Paint to paper contrast · '+Math.max(ratio,1/ratio).toFixed(2)+' : 1')
 panel=home
 }
 function loadPhoto(file){
 if(!file||!['image/png','image/jpeg','image/webp','image/gif','image/avif'].includes(file.type))return text('Choose a PNG, JPEG, WebP, GIF or AVIF image.')
 if(photoUrl)URL.revokeObjectURL(photoUrl)
 const img=new Image(),url=photoUrl=URL.createObjectURL(file)
 img.onload=()=>{if(photoUrl!==url)return;photo=img;s.photoZoom=100;s.panX=s.panY=0;show(5)}
 img.onerror=()=>text('Could not read this image.')
 img.src=url
 }
 document.addEventListener('paste',e=>{
 if(page==='Drawing'&&section===5&&!tools.hidden&&e.clipboardData.files[0]){e.preventDefault();loadPhoto(e.clipboardData.files[0])}
 })
 function referencePanel(){
 const file=input('Photo','file','',()=>loadPhoto(file.files[0]));file.accept='image/png,image/jpeg,image/webp,image/gif,image/avif'
 if(!photo){text('Choose a photo or paste one here. It stays local and is released when you leave the page.');return}
 const img=mount('canvas');img.id='photoStudy';img.width=600;img.height=450
 const ctx=img.getContext('2d',{willReadFrequently:true})
 const overlay=$('#photoOverlay')
 function draw(){
 const scale=Math.min(600/photo.width,450/photo.height)*s.photoZoom/100
 ctx.clearRect(0,0,600,450);ctx.save();ctx.translate(300+s.panX,225+s.panY)
 if(s.photoFlip)ctx.scale(-1,1)
 if(s.photoGrey)ctx.filter='grayscale(1)'
 ctx.drawImage(photo,-photo.width*scale/2,-photo.height*scale/2,photo.width*scale,photo.height*scale);ctx.restore()
 overlay.style.opacity=s.alpha/100
 if(s.overlay){const copy=img.cloneNode();copy.removeAttribute('id');copy.getContext('2d').drawImage(img,0,0);overlay.replaceChildren(copy)}else overlay.replaceChildren()
 }
 range('Magnify','photoZoom',100,400,5,draw)
 toggle('Mirror','photoFlip',draw);toggle('Grey','photoGrey',draw);toggle('Trace photo','overlay',draw);range('Photo opacity','alpha',5,100,5,draw)
 button('Recenter',()=>{s.panX=s.panY=0;draw()})
 button('Extract colours',()=>{
 const pixels=ctx.getImageData(0,0,600,450).data,bins=new Map()
 for(let j=0;j<pixels.length;j+=44){
 if(pixels[j+3]<160)continue
 const a=[...pixels.slice(j,j+3)],k=a.map(v=>v>>5).join('')
 const group=bins.get(k)||[0,0,0,0];a.forEach((v,k)=>group[k]+=v);group[3]++;bins.set(k,group)
 }
 panel.querySelector('.studioSwatches')?.remove()
 swatches('Photo',[...bins.values()].sort((a,b)=>b[3]-a[3]).slice(0,10).map(v=>hexColour(v.slice(0,3).map(n=>n/v[3]))))
 })
 button('Remove photo',()=>{overlay.replaceChildren();photo=null;URL.revokeObjectURL(photoUrl);photoUrl=null;show(5)})
 text('Drag to pan. Tap a colour to load it onto your brush.')
 img.onpointerdown=e=>{img.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,s.panX,s.panY]}
 img.onpointermove=e=>{if(!drag)return;const f=600/img.clientWidth;s.panX=drag[2]+(e.clientX-drag[0])*f;s.panY=drag[3]+(e.clientY-drag[1])*f;draw()}
 img.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<4)brushInk(samplePixel(img,e.offsetX*600/img.clientWidth,e.offsetY*450/img.clientHeight));drag=null}
 img.onpointercancel=()=>drag=null
 draw()
 }
 function viewPanel(){
 range('Zoom','zoom',100,350,10);toggle('Mirror view','flip');toggle('Focus','focus')
 menu('Check',['Normal','Value','Soft focus','Contrast'],s.look,v=>{s.look=v;update()})
 toggle('Canvas weave','texture');toggle('Left-handed','left')
 preview=mount('div');preview.className='studioChecks'
 const thumb=document.createElement('canvas'),hist=document.createElement('canvas')
 thumb.width=160;thumb.height=120;hist.width=256;hist.height=120
 thumb.title='Thumbnail';hist.title='Brightness histogram · shadows to highlights'
 preview.append(thumb,hist)
 preview.refresh=()=>{
 const a=thumb.getContext('2d',{willReadFrequently:true}),b=hist.getContext('2d')
 a.drawImage($('.paper > canvas'),0,0,160,120)
 const pixels=a.getImageData(0,0,160,120).data,bins=new Uint32Array(256)
 for(let i=0;i<pixels.length;i+=4)bins[Math.round(.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2])]++
 b.fillStyle='#e7eeee';b.fillRect(0,0,256,120);b.fillStyle='#143951'
 const max=Math.log(1+Math.max(...bins))
 bins.forEach((n,x)=>b.fillRect(x,120,1,-118*Math.log(1+n)/max))
 }
 preview.refresh();text('Thumbnail and brightness distribution from dark to light. View checks do not affect exports.')
 }
 function refresh(){if(preview&&!tools.hidden){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>preview?.refresh())}}
 const history=()=>studioStorage.get('practice',{})
 function record(){
 const day=dateKey()
 if(stamp===doc.id+day)return
 const days=history()
 days[day]=[...new Set([...(days[day]||[]),doc.id])]
 studioStorage.put('practice',days);stamp=doc.id+day
 }
 let clockEnd=0,cycle=false,rest=false,minutes=10,breaks=0,nextBreak=0
 function tick(){
 const t=Date.now()
 if(nextBreak&&t>=nextBreak){$('#status').textContent='Rest your eyes and hands';nextBreak=t+breaks*60000}
 if(clockEnd&&t>=clockEnd){
 $('#status').textContent=cycle?(rest?'Back to drawing':'Five minute break'):'Time is up'
 rest=!rest;clockEnd=cycle?t+(rest?5:25)*60000:0
 }
 const clock=$('#studioClock')
 if(clock){
 const left=Math.max(0,Math.ceil((clockEnd-t)/1000))
 clock.textContent=clockEnd?(rest?'Rest ':'Draw ')+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):''
 }
 }
 function startTimer(length,repeating){
 rest=false;cycle=repeating;clockEnd=Date.now()+length*60000;tick()
 }
 function practicePanel(){
 input('Minutes','range',minutes,v=>minutes=v,1,60)
 button('Start timer',()=>startTimer(minutes,false));button('25 / 5 cycles',()=>startTimer(25,true))
 button('Stop timer',()=>{clockEnd=0;tick()})
 menu('Break reminder',['Off','10','20','30','45','60'],breaks?String(breaks):'Off',v=>{breaks=Number(v)||0;nextBreak=breaks?Date.now()+breaks*60000:0})
 const days=history(),day=dateKey()
 const dateAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('sv-SE')}
 const count=k=>days[k]?.length||0
 let streak=0;while(count(dateAgo(streak)))streak++
 const goal=studioStorage.get('goal',1)
 input('Pages per day','range',goal,v=>{studioStorage.put('goal',v);info.textContent=count(day)+' / '+v+' today · '+streak+' day streak'},1,12)
 const info=text(count(day)+' / '+goal+' today · '+streak+' day streak')
 const calendar=mount('div');calendar.className='activityGrid'
 for(let k=27;k>=0;k--){
 const d=dateAgo(k),cell=document.createElement('span')
 cell.textContent=+d.slice(-2);cell.title=d+' · '+count(d)+' pages';cell.classList.toggle('worked',count(d)>0);calendar.append(cell)
 }
 text('Last 28 days · one credit per page worked on each day since tracking began.')
 const usage=new Map()
 for(const page of Object.values(book))for(const line of page.lines)if(!['Clear','Dry','Sky'].includes(line.brush))usage.set(line.brush,(usage.get(line.brush)||0)+1)
 text('Strokes across saved pages · '+([...usage].sort((a,b)=>b[1]-a[1]).map(([name,n])=>name+' '+n).join(' · ')||'No strokes yet'))
 const random=a=>a[Math.floor(Math.random()*a.length)]
 const prompt=text('')
 button('New prompt',()=>{
 prompt.textContent='Draw '+random(['a glass bottle','a curled fox','a pair of boots','a bridge','a pine forest','a bicycle','a tiny harbour','an open book','a lemon','a lighthouse'])+' '+random(['from above','in the rain','from memory','at dusk','in side light','reflected in water'])+' using '+random(['only five shapes','two complementary colours','a continuous line','three values','broken edges','negative space'])+'.'
 })
 button('Surprise lesson',()=>{const id=random([...course,...library.map(x=>x.i),...paintOrder.map(x=>x.i)]);paintings.has(id)?startPaint(id):start(id)})
 const journal=mount('textarea');journal.placeholder='Practice journal · '+day;journal.setAttribute('aria-label','Practice journal');journal.value=studioStorage.get('journal'+day,'');journal.oninput=()=>studioStorage.put('journal'+day,journal.value)
 const old=Array.from({length:28},(_,j)=>dateAgo(j)).filter(d=>d===day||studioStorage.get('journal'+d,''))
 if(old.length)menu('Read journal',old,old[0],v=>{journal.value=studioStorage.get('journal'+v,'');journal.readOnly=v!==day})
 }
 function updateTitle(){const h=view.querySelector('h2');if(h)h.textContent=doc.studioTitle||title(doc)}
 function collectionPanel(){
 input('Page name','text',doc.studioTitle||'',v=>{doc.studioTitle=v.slice(0,80);updateTitle();save()})
 input('Tags','text',doc.tags||'',v=>{doc.tags=v.slice(0,200);save()})
 const notes=mount('textarea');notes.placeholder='Artist notes';notes.setAttribute('aria-label','Artist notes');notes.value=doc.notes||'';notes.oninput=()=>{doc.notes=notes.value;save()}
 input('Favourite','checkbox',doc.star||false,v=>{doc.star=v;save()})
 input('Archive','checkbox',doc.archived||false,v=>{doc.archived=v;save()})
 button('Duplicate page',()=>duplicate()).disabled=!doc.lines.length
 button('Organise sketchbook',()=>go('Sketchbook'))
 text('Draw a mark to save a new page. Search, filters and sorting are in Sketchbook.')
 }
 function organise(saved){
 const grid=view.querySelector('.grid')
 if(!grid)return
 const line=document.createElement('div')
 line.className='tools collectionFilters';grid.before(line)
 line.innerHTML='<input type="search" placeholder="Search titles, tags, notes" aria-label="Search sketchbook"><select aria-label="Page status"><option>All active</option><option>Drafts</option><option>Completed</option><option>Favourites</option><option>Archived</option></select><select aria-label="Filter brush"><option>Any brush</option></select><select aria-label="Sort pages"><option>Newest</option><option>Oldest</option><option>Name</option><option>Most strokes</option></select><span></span>'
 const [query,state,tool,sort]=line.querySelectorAll('input,select')
 for(const t of new Set(saved.flatMap(d=>d.lines.map(l=>l.brush))))tool.add(new Option(t,t))
 const cards=new Map([...grid.children].map(b=>[b.dataset.id,b]))
 function list(){
 const q=query.value.toLowerCase()
 const matches=saved.filter(d=>!!d.archived===(state.value==='Archived')&&
 (state.value!=='Completed'||d.done)&&(state.value!=='Drafts'||!d.done)&&(state.value!=='Favourites'||d.star)&&
 (!tool.selectedIndex||d.lines.some(l=>l.brush===tool.value))&&
 [d.studioTitle,title(d),d.notes,d.tags].join(' ').toLowerCase().includes(q))
 if(sort.selectedIndex===1)matches.reverse()
 if(sort.selectedIndex===2)matches.sort((a,b)=>(a.studioTitle||title(a)).localeCompare(b.studioTitle||title(b)))
 if(sort.selectedIndex===3)matches.sort((a,b)=>b.lines.length-a.lines.length)
 grid.replaceChildren()
 for(const d of matches){
 const b=cards.get(d.id);b.querySelector('h3').textContent=(d.star?'★ ':'')+(d.studioTitle||title(d));grid.append(b)
 }
 line.querySelector('span').textContent=matches.length+(matches.length===1?' page':' pages')
 }
 line.oninput=list;list()
 }
 function download(canvas,extension){
 const a=document.createElement('a')
 a.download=(doc.studioTitle||title(doc))+'.'+extension
 a.href=canvas.toDataURL('image/'+(extension==='jpg'?'jpeg':extension),exportOptions.quality/100);a.click()
 }
 function output(transparent=false,only=null){
 const c=makeCanvas(1200,900),ctx=c.getContext('2d')
 compose(ctx,transparent,only)
 if(only!==null)return c
 const {border,caption}=exportOptions
 if(caption){
 ctx.font='italic 29px Georgia';ctx.textAlign='right';ctx.fillStyle=colour
 ctx.fillText(caption,1164,864,720)
 }
 if(!border)return c
 const m=makeCanvas(1200+2*border,900+2*border),g=m.getContext('2d')
 g.fillStyle='#fffaf1';g.fillRect(0,0,m.width,m.height);g.drawImage(c,border,border)
 return m
 }
 function replay(){
 if(!doc.lines.length)return
 const dialog=document.createElement('dialog')
 dialog.className='studioIndex';dialog.innerHTML='<div class="row"><h3>Stroke history</h3><button>Close</button></div><canvas width="1200" height="900"></canvas><div class="row"><button>Play</button><input aria-label="Stroke history" type="range" min="0" value="0"><span></span></div>'
 document.body.append(dialog)
 const [close,play]=dialog.querySelectorAll('button'),slider=dialog.querySelector('input'),ctx=dialog.querySelector('canvas').getContext('2d')
 let at=0,loop
 const originals=layers.slice(),films=wetLayers.slice(),copies=layers.map(()=>makeCanvas(1200,900).getContext('2d',{willReadFrequently:true})),wet=wetLayers.map(f=>new Uint8Array(f.length))
 slider.max=doc.lines.length
 function seek(n){
 if(n<at){copies.forEach(c=>c.clearRect(0,0,1200,900));wet.forEach(f=>f.fill(0));at=0}
 try{
 copies.forEach((c,j)=>{layers[j]=c;wetLayers[j]=wet[j]})
 while(at<n){const line=structuredClone(doc.lines[at++]);if(line.paths)drawGroup(line);else line.points.forEach((_,i)=>segment(line,i))}
 compose(ctx)
 }finally{originals.forEach((c,j)=>{layers[j]=c;wetLayers[j]=films[j]})}
 slider.value=at;dialog.querySelector('span').textContent=at+' / '+doc.lines.length
 }
 function pause(){clearInterval(loop);loop=null;play.textContent='Play'}
 play.onclick=()=>{
 if(loop)return pause()
 if(at===doc.lines.length)seek(0)
 play.textContent='Pause'
 loop=setInterval(()=>{seek(at+1);if(at===doc.lines.length)pause()},140)
 }
 slider.oninput=()=>{pause();seek(+slider.value)}
 close.onclick=()=>dialog.close();dialog.onclose=()=>{pause();dialog.remove()}
 seek(0);dialog.showModal()
 }
 function outputPanel(){
 input('Signature','text',exportOptions.caption,v=>exportOptions.caption=v.slice(0,64))
 input('Border','range',exportOptions.border,v=>exportOptions.border=v,0,140,5)
 input('Compression quality','range',exportOptions.quality,v=>exportOptions.quality=v,10,100)
 button('Mounted PNG',()=>download(output(),'png'))
 button('Transparent PNG',()=>{const b=exportOptions.border;exportOptions.border=0;download(output(true),'png');exportOptions.border=b})
 button('Layer PNG',()=>download(output(true,layer),'png'))
 button('JPEG',()=>download(output(),'jpg'));button('WebP',()=>download(output(),'webp'))
 button('Copy image',async()=>{
 try{
 const png=new Promise(resolve=>output().toBlob(resolve))
 await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);$('#status').textContent='Image copied'
 }catch{$('#status').textContent='Clipboard unavailable. Save a PNG instead.'}
 })
 button('Print sheet',()=>{const c=output();c.id='printSheet';document.body.append(c);window.print();c.remove()})
 button('Replay & scrub',replay)
 text('Signature and border apply to full-page exports here. Transparent PNG omits the border. Layer PNG includes only the selected layer.')
 }
 return {penSeen,standard:()=>plus?.standard(),prepare:mark=>plus.prepare(mark),colourChanged:()=>plus?.updatePreview(),init,leave,directory,block,move,drawGroup,compose,refresh,organise,record,
 startClock(){clockEnd=breaks=nextBreak=0;rest=cycle=false;timer=setInterval(tick,1000)},
 canPaint:()=>!meta.locked[layer]&&meta.visible[layer]&&(s.solo===null||s.solo===layer)}
})()
