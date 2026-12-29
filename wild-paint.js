// Painting a picture: every colour is brushed on by hand, and nothing fills itself in.
{
const pale=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return r*.3+g*.59+b*.11<140}
const COVERED=.92
// The edges between areas, as smooth lines.
function outline(map,w,h){
 const W=w+1,links=new Uint8Array(W*(h+1)) // 1 right, 2 down, 4 left, 8 up
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=y*w+x
 if(x&&map[j]!==map[j-1]){links[y*W+x]|=2;links[(y+1)*W+x]|=8}
 if(y&&map[j]!==map[j-w]){links[y*W+x]|=1;links[y*W+x+1]|=4}}
 const go={1:1,2:W,4:-1,8:-W},back={1:4,2:8,4:1,8:2},many=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],out=[]
 const walk=(n,d)=>{
 const start=n,pts=[n%W,Math.floor(n/W)]
 for(;;){links[n]&=~d;n+=go[d];links[n]&=~back[d];pts.push(n%W,Math.floor(n/W));if(n===start||joint[n]||!links[n])break;d=links[n]&-links[n]}
 return pts
 }
 const joint=links.map(l=>many[l]>2||many[l]===1?1:0)
 const draw=p=>{
 const n=p.length/2,ring=n>4&&p[0]===p[2*n-2]&&p[1]===p[2*n-1]
 for(let pass=0;pass<4;pass++){const q=p.slice();for(let i=1;i<n-1;i++){p[2*i]=(q[2*i-2]+2*q[2*i]+q[2*i+2])/4;p[2*i+1]=(q[2*i-1]+2*q[2*i+1]+q[2*i+3])/4}
 if(ring){p[0]=p[2*n-2]=(q[2]+2*q[0]+q[2*n-4])/4;p[1]=p[2*n-1]=(q[3]+2*q[1]+q[2*n-3])/4}}
 let s='M'+p[0].toFixed(1)+' '+p[1].toFixed(1);for(let i=3;i<n-2;i+=3)s+='L'+p[2*i].toFixed(1)+' '+p[2*i+1].toFixed(1)
 return s+'L'+p[2*n-2].toFixed(1)+' '+p[2*n-1].toFixed(1)
 }
 for(let n=0;n<links.length;n++)if(joint[n])for(const d of [1,2,4,8])if(links[n]&d)out.push(draw(walk(n,d)))
 for(let n=0;n<links.length;n++)while(links[n])out.push(draw(walk(n,links[n]&-links[n])))
 return out.join('')
}
const ready=new Map()
async function prepare(p){
 if(ready.has(p.id))return ready.get(p.id)
 const {spots,map}=await wild.fetch(p),img=new Image();img.src=map;await img.decode()
 const c=document.createElement('canvas');c.width=p.w;c.height=p.h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0)
 const px=x.getImageData(0,0,p.w,p.h).data,N=p.w*p.h,ink=new Uint8Array(N),area=new Int16Array(N).fill(-1),n=spots.length/3,size=new Int32Array(n)
 for(let j=0;j<N;j++)ink[j]=Math.round((px[4*j]-3)/6)
 const stack=new Int32Array(N)
 for(let k=0;k<n;k++){let top=0;const s=spots[3*k+1]*p.w+spots[3*k],v=ink[s];area[s]=k;stack[top++]=s
 while(top){const j=stack[--top],u=j%p.w;size[k]++
 for(const [ok,i] of [[u>0,j-1],[u<p.w-1,j+1],[j>=p.w,j-p.w],[j<N-p.w,j+p.w]])if(ok&&area[i]<0&&ink[i]===v){area[i]=k;stack[top++]=i}}}
 const made={spots,ink,area,size,n,lines:outline(area,p.w,p.h)};ready.clear();ready.set(p.id,made);return made
}
wild.brush=async p=>{
 releasePaper();page='Colouring';wild.turnTo(p)
 view.innerHTML='<div class="cbn"><div class="row cbnTop"><button id="cbnBack">← Pictures</button><h2>'+p.name+'</h2><span id="status" role="status">Opening…</span></div></div>'
 $('#cbnBack').onclick=()=>go('Colour')
 const box=$('.cbn');await new Promise(r=>setTimeout(r,30))
 let made;try{made=await prepare(p)}catch{
 if(!box.isConnected)return
 $('#status').textContent='';box.insertAdjacentHTML('beforeend','<p class="cbnTip">This picture did not open. Check your connection, then try again.</p><p class="cbnTip"><button class="primary" id="cbnRetry">Try again</button></p>');$('#cbnRetry').onclick=()=>wild.brush(p);return
 }
 const {spots,ink,area,size,n,lines}=made,N=p.w*p.h
 let bits=null;try{bits=await detailBook.load(p.id)}catch{}
 if(!box.isConnected)return
 $('#status').textContent=''
 box.insertAdjacentHTML('beforeend','<div class="cbnBody"><div class="cbnStage"><div class="cbnFrame brushOn" tabindex="0" aria-label="'+p.name+' to paint"><div class="cbnPaper"><canvas class="cbnGuide"></canvas><svg class="cbnNumbers" viewBox="0 0 '+p.w+' '+p.h+'" aria-hidden="true"></svg><canvas class="cbnPaint"></canvas><svg class="cbnLines" viewBox="0 0 '+p.w+' '+p.h+'" aria-hidden="true"><path d="'+lines+'"/><circle class="cbnRing" hidden/></svg></div></div></div><div class="cbnSide"><div class="cbnTools"><button id="cbnFind">Find</button><button id="cbnUndo">Undo</button><button id="cbnOut" aria-label="Zoom out">−</button><button id="cbnIn" aria-label="Zoom in">+</button></div><label class="cbnSize">Brush <input type="range" min="4" max="60" value="20" aria-label="Brush size"></label><div class="cbnColours"></div><p class="cbnTip" role="status"></p><details class="cbnMore"><summary>Save, print or start again</summary><button id="cbnSave">Save picture</button><button id="cbnSheet">Save blank sheet to print</button><button id="cbnAgain">Start again</button></details></div></div>')
 const frame=$('.cbnFrame'),paper=$('.cbnPaper'),numbers=$('.cbnNumbers'),ring=$('.cbnRing'),say=t=>$('.cbnTip').textContent=t
 const layer=s=>{const c=$(s);c.width=p.w;c.height=p.h;return c.getContext('2d')},guide=layer('.cbnGuide'),paint=layer('.cbnPaint')
 numbers.innerHTML=Array.from({length:n},(_,k)=>{const [x,y,r]=spots.slice(3*k,3*k+3),t=ink[y*p.w+x]+1;return '<text data-k="'+k+'" x="'+x+'" y="'+y+'" font-size="'+Math.max(5,Math.min(26,r*(t>9?1.05:1.4))).toFixed(1)+'">'+t+'</text>'}).join('')
 const rgb=p.colours.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),wet=new Uint8Array(N),coat=paint.createImageData(p.w,p.h),dye=coat.data,covered=new Int32Array(n)
 // Bristle marks: fine streaks that run a slightly different way in each area.
 const streak=new Float32Array(1024);for(let i=0;i<1024;i++)streak[i]=(Math.sin(i*127.1)*43758.5453%1)*6
 const turn=Array.from({length:n},(_,k)=>{const a=Math.sin(k*7.3)*.7;return [-Math.sin(a)*.8,Math.cos(a)*.8]})
 const shade=(j,x,y)=>{const t=turn[area[j]],v=x*t[0]+y*t[1]+area[j]*37+4096,i=Math.floor(v),f=v-i;return streak[i&1023]*(1-f)+streak[(i+1)&1023]*f}
 // Put paint on the listed pixels, or take it off.
 function lay(list,on){
 if(!list.length)return
 let x0=p.w,y0=p.h,x1=0,y1=0
 for(const j of list){const x=j%p.w,y=(j-x)/p.w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(on!==!!wet[j]){wet[j]=on?1:0;covered[area[j]]+=on?1:-1}}
 for(const j of list){const i=4*j;if(on){const x=j%p.w,c=rgb[ink[j]],s=shade(j,x,(j-x)/p.w);dye[i]=c[0]+s;dye[i+1]=c[1]+s;dye[i+2]=c[2]+s;dye[i+3]=255}else dye[i+3]=0}
 paint.putImageData(coat,0,0,x0,y0,x1-x0+1,y1-y0+1)
 }
 if(bits){const list=[];for(let j=0;j<N;j++)if(bits[j>>3]>>(j&7)&1)list.push(j);lay(list,true)}
 const done=k=>covered[k]>=size[k]*COVERED
 let colour=0,zoom=100,fit=1,undo=[],stroke=null,saving=0,brush=20,finished=!!detailBook.get(p.id)?.done,pen=false
 const spot=k=>spots.slice(3*k,3*k+3),inkOf=k=>{const [x,y]=spot(k);return ink[y*p.w+x]}
 const kin=p.colours.map(()=>[]);for(let k=0;k<n;k++)kin[inkOf(k)].push(k)
 const left=c=>kin[c].filter(k=>!done(k)).length
 function shadeGuide(){
 const im=guide.createImageData(p.w,p.h),d=new Uint32Array(im.data.buffer)
 for(let j=0,y=0;y<p.h;y++)for(let x=0;x<p.w;x++,j++)d[j]=ink[j]===colour?((x>>3)+(y>>3)&1?0xffd6cbc2:0xfff2eeeb):0xffffffff
 guide.putImageData(im,0,0)
 }
 function tray(){
 $('.cbnColours').innerHTML=p.colours.map((c,i)=>{const m=left(i);return '<button data-i="'+i+'" class="'+(i===colour?'on ':'')+(pale(c)?'pale':'')+'" aria-pressed="'+(i===colour)+'" aria-label="Colour '+(i+1)+', '+(m?m+' areas left':'finished')+'" style="--c:'+c+'"><b>'+(i+1)+'</b><i>'+(m||'✓')+'</i></button>'}).join('')
 for(const b of $('.cbnColours').children)b.onclick=()=>pick(+b.dataset.i)
 $('#cbnUndo').disabled=!undo.length
 }
 function pick(i){colour=i;ring.setAttribute('hidden','');shadeGuide();tray();say('Colour '+(i+1)+(left(i)?'. Brush it over the shaded areas.':' is finished.'))}
 const part=()=>{let s=0;for(let k=0;k<n;k++)s+=covered[k];return s/N}
 async function keep(){
 clearTimeout(saving);saving=0
 const b=new Uint8Array(N+7>>3);for(let j=0;j<N;j++)if(wet[j])b[j>>3]|=1<<(j&7)
 try{await detailBook.save(p.id,b,part(),finished);if($('#status'))$('#status').textContent='Saved · '+Math.floor(part()*100)+'%'}catch{if($('#status'))$('#status').textContent='Not saved'}
 }
 const later=()=>{clearTimeout(saving);saving=setTimeout(keep,500)}
 const hide=()=>{if(saving)keep();if(!box.isConnected){document.removeEventListener('visibilitychange',hide);removeEventListener('pagehide',hide)}}
 document.addEventListener('visibilitychange',hide);addEventListener('pagehide',hide)

 // ---- The brush
 const at=e=>{const r=paper.getBoundingClientRect();return [(e.clientX-r.left)/r.width*p.w,(e.clientY-r.top)/r.height*p.h]}
 function begin(e){stroke={id:e.pointerId,last:null,px:[],met:-1};draw(e)}
 function draw(e){
 const [x,y]=at(e),unit=p.w/paper.getBoundingClientRect().width,R=Math.max(1.2,brush/2*unit*(e.pointerType==='pen'&&e.pressure?.6+.8*e.pressure:1)),[a,b]=stroke.last||[x,y],steps=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/(R*.4))),fresh=[]
 const under=Math.floor(y)*p.w+Math.floor(x);if(stroke.met<0&&x>=0&&y>=0&&x<p.w&&y<p.h)stroke.met=ink[under]
 for(let i=1;i<=steps;i++){const cx=a+(x-a)*i/steps,cy=b+(y-b)*i/steps
 for(let v=Math.max(0,Math.ceil(cy-R));v<=Math.min(p.h-1,cy+R);v++){const half=Math.sqrt(Math.max(0,R*R-(v-cy)**2));for(let u=Math.max(0,Math.ceil(cx-half));u<=Math.min(p.w-1,cx+half);u++){const j=v*p.w+u;if(ink[j]===colour&&!wet[j]){wet[j]=2;fresh.push(j)}}}}
 for(const j of fresh)wet[j]=0
 lay(fresh,true);for(const j of fresh)stroke.px.push(j)
 stroke.last=[x,y]
 }
 function lift(){
 const s=stroke;stroke=null
 if(!s.px.length){if(s.met>=0&&s.met!==colour)say('That one is '+(s.met+1)+'. You have colour '+(colour+1)+' on your brush.');return}
 askToKeep();undo.push(s.px);if(undo.length>60)undo.shift()
 const m=left(colour);tray();later();ring.setAttribute('hidden','')
 say(m?m+(m===1?' area':' areas')+' of colour '+(colour+1)+' to go.':'Colour '+(colour+1)+' is finished. Pick another.')
 if(!finished&&kin.every((_,i)=>!left(i)))finish()
 }
 const drop=()=>{if(stroke){lay(stroke.px,false);stroke=null}}
 function finish(){finished=true;keep();askToKeep();const following=wild.pictures.find(q=>q.number>p.number&&!detailBook.get(q.id)?.done)||wild.pictures.find(q=>q!==p&&!detailBook.get(q.id)?.done);box.classList.add('whole');$('.cbnSide').insertAdjacentHTML('afterbegin','<div class="cbnEnd"><h3>Finished: '+p.name+'</h3><p>'+(p.latin?'<em>'+p.latin+'</em><br>':'')+p.where+'.'+(p.months?'<br>In flower: '+p.months+'.':'')+'</p><button class="primary" id="cbnSave2">Save picture</button>'+(following?'<button id="cbnNextOne">Next: '+following.name+' →</button>':'')+'</div>');$('#cbnSave2').onclick=save;if(following)$('#cbnNextOne').onclick=async()=>{if(saving)await keep();wild.brush(following)};layout()}

 // ---- Size and zoom
 function layout(){
 if(!frame.isConnected){removeEventListener('resize',layout);return}
 const wide=innerWidth>innerHeight&&innerWidth>700,stage=$('.cbnStage')
 $('.cbnBody').classList.toggle('wide',wide);frame.style.width=frame.style.height='0'
 const side=wide?0:$('.cbnSide').offsetHeight-$('.cbnMore').offsetHeight,room=innerHeight-$('.cbnTop').offsetHeight-side-(wide?22:26)
 fit=Math.min(stage.clientWidth/p.w,Math.max(240,room)/p.h)
 frame.style.width=Math.floor(p.w*fit)+'px';frame.style.height=Math.floor(p.h*fit)+'px';setZoom(zoom)
 }
 function setZoom(z){zoom=Math.max(100,Math.min(900,z));paper.style.width=zoom+'%';$('#cbnOut').disabled=zoom<=100;$('#cbnIn').disabled=zoom>=900}
 function step(by){const r=paper.getBoundingClientRect(),u=(frame.scrollLeft+frame.clientWidth/2)/r.width,v=(frame.scrollTop+frame.clientHeight/2)/r.height;setZoom(zoom*by);const q=paper.getBoundingClientRect();frame.scrollLeft=u*q.width-frame.clientWidth/2;frame.scrollTop=v*q.height-frame.clientHeight/2}
 let found=-1
 function find(){
 const l=kin[colour].filter(k=>!done(k)).sort((a,b)=>spot(b)[2]-spot(a)[2]);if(!l.length)return say('Colour '+(colour+1)+' is finished.')
 found=l[(l.indexOf(found)+1)%l.length];const [x,y,r]=spot(found),need=13/(r*fit)*100;if(need>zoom)setZoom(need)
 const b=paper.getBoundingClientRect();frame.scrollLeft=x/p.w*b.width-frame.clientWidth/2;frame.scrollTop=y/p.h*b.height-frame.clientHeight/2
 ring.setAttribute('cx',x);ring.setAttribute('cy',y);ring.setAttribute('r',Math.max(r+5,26*p.w/b.width));ring.style.strokeWidth=4*p.w/b.width;ring.removeAttribute('hidden');say('Here is a '+(colour+1)+'.')
 }
 pinchPaper(frame,paper,{largest:900,zoom:()=>zoom,setZoom,done:()=>{},waits:()=>false,tap:()=>{},drop:early=>{if(!stroke)return true;if(!early)return false;drop();return true}})
 // Once a Pencil has touched the paper, a finger slides it instead of painting.
 let slide=null
 frame.addEventListener('pointerdown',e=>{
 if(e.button||stroke)return
 if(e.pointerType==='pen')pen=true
 e.preventDefault();frame.focus({preventScroll:true})
 if(e.pointerType==='touch'&&pen){slide={id:e.pointerId,x:e.clientX,y:e.clientY};return}
 try{frame.setPointerCapture(e.pointerId)}catch{}
 begin(e)
 })
 frame.addEventListener('pointermove',e=>{
 if(stroke?.id===e.pointerId){const all=e.getCoalescedEvents?.();for(const q of all?.length?all:[e])draw(q)}
 else if(slide?.id===e.pointerId){frame.scrollLeft+=slide.x-e.clientX;frame.scrollTop+=slide.y-e.clientY;slide.x=e.clientX;slide.y=e.clientY}
 })
 for(const t of ['pointerup','pointercancel'])frame.addEventListener(t,e=>{if(stroke?.id===e.pointerId)lift();if(slide?.id===e.pointerId)slide=null})
 frame.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();step(e.deltaY<0?1.12:1/1.12)},{passive:false})
 const back=()=>{const l=undo.pop();if(!l)return;lay(l,false);const i=ink[l[0]];if(finished){finished=false;box.classList.remove('whole');$('.cbnEnd')?.remove();layout()}pick(i);say('Undone.');later()}
 frame.onkeydown=e=>{if(e.key==='f'||e.key==='F')find();else if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();back()}}

 // ---- Pictures to keep
 function picture(sheet){
 const s=2,extra=sheet?Math.ceil(p.colours.length/12)*70+60:0,c=document.createElement('canvas'),x=c.getContext('2d');c.width=p.w*s;c.height=(p.h+extra)*s
 x.scale(s,s);x.fillStyle='#fff';x.fillRect(0,0,p.w,p.h+extra)
 x.textAlign='center';x.textBaseline='middle'
 if(!sheet)x.drawImage($('.cbnPaint'),0,0)
 else{x.fillStyle='#4a5a66';for(let k=0;k<n;k++){const [u,v,r]=spot(k),t=inkOf(k)+1;x.font=Math.max(4.5,Math.min(17,r*(t>9?.95:1.25)))+'px system-ui,sans-serif';x.fillText(t,u,v)}}
 if(sheet||!finished){x.strokeStyle=sheet?'#7b8a94':'#7b8a9466';x.lineWidth=.8;x.stroke(new Path2D(lines))}
 if(sheet){p.colours.forEach((h,i)=>{const u=p.w/12*(i%12+.5),v=p.h+44+Math.floor(i/12)*70;x.beginPath();x.arc(u,v,25,0,7);x.fillStyle=h;x.fill();x.stroke();x.fillStyle=pale(h)?'#fff':'#143951';x.font='700 20px system-ui,sans-serif';x.fillText(i+1,u,v+1)});x.fillStyle='#4a5a66';x.font='18px system-ui,sans-serif';x.fillText(p.name+' · Pencil Ahoy by Seagulls Can’t Fly',p.w/2,p.h+extra-22)}
 return new Promise(r=>c.toBlob(r,'image/png'))
 }
 async function save(){try{await saveFile(await picture(false),p.name+'.png');say('Picture saved.')}catch{say('The picture was not saved. Please try again.')}}
 $('#cbnSave').onclick=save
 $('#cbnSheet').onclick=async()=>{try{await saveFile(await picture(true),p.name+' to paint.png');say('Blank sheet saved, with its colour key.')}catch{say('The sheet was not saved. Please try again.')}}
 let sure=false
 $('#cbnAgain').onclick=async e=>{if(!sure){sure=true;e.target.textContent='Tap again to clear all the paint';setTimeout(()=>{sure=false;if(e.target.isConnected)e.target.textContent='Start again'},4000);return}clearTimeout(saving);saving=0;try{await detailBook.clear(p.id)}catch{}wild.brush(p)}
 $('#cbnBack').onclick=async()=>{if(saving)await keep();go('Colour')}
 $('#cbnFind').onclick=find;$('#cbnUndo').onclick=back;$('#cbnIn').onclick=()=>step(1.6);$('#cbnOut').onclick=()=>step(1/1.6)
 $('.cbnSize input').oninput=e=>brush=+e.target.value
 addEventListener('resize',layout)
 const first=kin.findIndex((_,i)=>left(i));pick(first<0?0:first);layout()
 if(finished)finish()
 $('.cbn').scrollIntoView()
}
}
