// The second bank shares page storage and the original undo and replay paths.
const atelierPlus=(()=>{
 const W=1200,H=900
 const sheet=()=>makeCanvas(W,H)
 const surface=c=>c.getContext('2d',{willReadFrequently:true})
 function maskFor(sel){
 const c=sheet(),g=surface(c)
 if(!sel){g.fillRect(0,0,W,H);return c}
 const {kind,pts,blur,invert,runs}=sel
 if(invert){g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out'}
 if(blur)g.filter='blur('+blur+'px)'
 const [x,y]=pts[0],[u,v]=pts.at(-1)
 g.beginPath()
 if(kind==='Oval')g.ellipse((x+u)/2,(y+v)/2,Math.abs(x-u)/2,Math.abs(y-v)/2,0,0,Math.PI*2)
 else if(kind==='Lasso')pts.forEach(([a,b])=>g.lineTo(a,b))
 else if(kind==='Wand'){
 const source=sheet(),sg=surface(source)
 for(let k=0;k<runs.length;k+=3)sg.fillRect(runs[k],runs[k+1],runs[k+2],1)
 g.drawImage(source,0,0);return c
 }else g.rect(x,y,u-x,v-y)
 g.fill()
 return c
 }
 function flood(ctx,x,y,tolerance){
 const pixels=ctx.getImageData(0,0,W,H).data,hit=new Uint8Array(W*H),todo=new Int32Array(W*H)
 const seed=y*W+x
 // Weigh colour by how solid it is, so the soft edge of a line counts as empty paper.
 const base=[0,1,2].map(j=>pixels[seed*4+j]*pixels[seed*4+3]/255);base.push(pixels[seed*4+3])
 let head=0,tail=0
 const visit=k=>{
 if(hit[k])return
 hit[k]=1
 const a=pixels[k*4+3]/255
 if(Math.abs(pixels[k*4+3]-base[3])>tolerance)return
 for(let j=0;j<3;j++)if(Math.abs(pixels[k*4+j]*a-base[j])>tolerance)return
 hit[k]=2;todo[tail++]=k
 }
 visit(seed)
 while(head<tail){
 const k=todo[head++]
 if(k%W)visit(k-1)
 if(k%W<W-1)visit(k+1)
 if(k>=W)visit(k-W)
 if(k<W*(H-1))visit(k+W)
 }
 return runsOf(k=>hit[k]===2)
 }
 function runsOf(on){
 const runs=[]
 for(let k=0;k<W*H;k++)if(on(k)){
 const start=k
 while(k%W<W-1&&on(k+1))k++
 runs.push(start%W,Math.floor(start/W),k-start+1)
 }
 return new Int32Array(runs)
 }
 function bounds(c){
 const d=surface(c).getImageData(0,0,W,H).data
 let l=W,r=-1,t=H,b=-1
 for(let i=3;i<d.length;i+=4)if(d[i]){
 const k=(i-3)/4,x=k%W,y=Math.floor(k/W)
 l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
 }
 return r<0?null:[l,t,r-l+1,b-t+1]
 }
 function clipped(source,mask){
 const c=sheet(),g=surface(c)
 g.drawImage(source,0,0);g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0)
 return c
 }
 function coating(g,q,box){
 const {type,ink,other,spacing,angle,mid}=q
 const [x,y,w,h]=box,a=angle*Math.PI/180,cx=x+w/2,cy=y+h/2
 const r=(Math.abs(w*Math.cos(a))+Math.abs(h*Math.sin(a)))/2
 let paint=ink
 if(type==='Linear')paint=g.createLinearGradient(cx-r*Math.cos(a),cy-r*Math.sin(a),cx+r*Math.cos(a),cy+r*Math.sin(a))
 if(type==='Radial')paint=g.createRadialGradient(cx,cy,0,cx,cy,Math.hypot(w,h)/2)
 if(type==='Conical')paint=g.createConicGradient(a,cx,cy)
 if(typeof paint!=='string'){
 paint.addColorStop(0,ink)
 paint.addColorStop(mid/100,hexColour([1,3,5].map(k=>(parseInt(ink.slice(k,k+2),16)+parseInt(other.slice(k,k+2),16))/2)))
 paint.addColorStop(1,other)
 }else if(type!=='Solid'){
 const tile=makeCanvas(spacing*2,spacing*2),p=surface(tile),s=spacing
 p.fillStyle=other;p.fillRect(0,0,2*s,2*s);p.fillStyle=p.strokeStyle=ink;p.lineWidth=Math.max(1,s/7)
 if(type==='Checkerboard'){p.fillRect(0,0,s,s);p.fillRect(s,s,s,s)}
 if(type==='Stripes')p.fillRect(0,0,s*.74,s*2)
 if(type==='Dots'){for(const k of [s/2,s*1.5]){p.beginPath();p.arc(k,k,s*.39,0,Math.PI*2);p.fill()}}
 if(type==='Hatching'){for(let k=0;k<2;k++){p.fillRect(0,k*s,s*2,s*.09);p.fillRect(k*s,0,s*.09,s*2)}}
 if(type==='Bricks'){p.strokeRect(0,0,s*2,s);p.strokeRect(-s,s,s*2,s);p.strokeRect(s,s,s*2,s)}
 paint=g.createPattern(tile,'repeat');paint.setTransform(new DOMMatrix().rotate(angle))
 }
 g.fillStyle=paint;g.fillRect(0,0,W,H)
 }
 function adjust(g,source,q){
 const {type,amount:v}=q
 const filters={Exposure:'brightness('+Math.pow(2,(v-50)/23)+')',Saturation:'saturate('+v*2+'%)',Hue:'hue-rotate('+v*3.6+'deg)',Negative:'invert('+v+'%)',Blur:'blur('+v*.3+'px)'}
 if(filters[type]){g.filter=filters[type];g.drawImage(source,0,0);g.filter='none';return}
 if(type==='Mosaic'){
 const down=makeCanvas(Math.max(2,Math.round(W/(1+v*.55))),Math.max(2,Math.round(H/(1+v*.55))))
 surface(down).drawImage(source,0,0,down.width,down.height);g.imageSmoothingEnabled=false;g.drawImage(down,0,0,W,H);return
 }
 g.drawImage(source,0,0)
 const img=g.getImageData(0,0,W,H),d=img.data,src=type==='Edges'?d.slice():null
 const a=[1,3,5].map(k=>parseInt(q.ink.slice(k,k+2),16)),b=[1,3,5].map(k=>parseInt(q.other.slice(k,k+2),16))
 const levels=1+Math.round(v*.14)
 for(let i=0;i<d.length;i+=4){
 if(!d[i+3])continue
 const l=(d[i]*.21+d[i+1]*.72+d[i+2]*.07)/255
 for(let j=0;j<3;j++){
 const k=i+j
 if(type==='Posterise')d[k]=Math.round(d[k]*levels/255)*255/levels
 if(type==='Grain')d[k]+=(grain[(i/4*17)&65535]-.5)*v*1.75
 if(type==='Duotone')d[k]=a[j]+(b[j]-a[j])*l
 if(type==='Edges'){
 const right=i/4%W===W-1?k:k+4,below=k+W*4<d.length?k+W*4:k
 d[k]=255-Math.hypot(src[k]-src[right],src[k]-src[below])*(1+v/8)
 }
 }
 }
 g.putImageData(img,0,0)
 }
 function lettering(g,q){
 const font=q.size,lines=q.words.split('\n'),gap=q.leading*font/100
 g.save();g.translate(q.x,q.y);g.rotate(q.tilt*Math.PI/180)
 g.font=font+'px '+q.font;g.textBaseline='middle';g.textAlign='center'
 const chars=lines.map(line=>[...line]),widths=chars.map(row=>row.reduce((w,c)=>w+g.measureText(c).width+q.tracking,0)-q.tracking)
 const w=Math.max(1,...widths),h=gap*(lines.length-1)+font
 if(q.balloon){
 g.fillStyle=q.other;g.strokeStyle=q.ink;g.lineWidth=3;g.beginPath()
 g.roundRect(-w/2-23,-h/2-19,w+46,h+38,17);g.fill();g.stroke()
 g.beginPath();g.moveTo(-14,h/2+16);g.lineTo(-27,h/2+55);g.lineTo(20,h/2+16);g.fill();g.stroke()
 }
 g.fillStyle=q.ink;g.strokeStyle=q.other;g.lineWidth=q.outline*2;g.lineJoin='round'
 if(q.shadow){g.shadowColor='#111c';g.shadowBlur=6;g.shadowOffsetX=4;g.shadowOffsetY=5}
 chars.forEach((row,j)=>{
 let x=q.align==='Left'?-w/2:q.align==='Right'?w/2-widths[j]:-widths[j]/2
 for(const char of row){
 const width=g.measureText(char).width,y=(j-(lines.length-1)/2)*gap
 if(q.outline)g.strokeText(char,x+width/2,y)
 g.fillText(char,x+width/2,y);x+=width+q.tracking
 }
 })
 g.restore()
 }
 function place(g,img,q,cx,cy,j=1){
 g.save();g.translate(cx+q.dx*j,cy+q.dy*j);g.rotate(q.rotation*j*Math.PI/180)
 g.transform(q.scaleX/100*(q.flipX?-1:1),0,Math.tan(q.skew*Math.PI/180),q.scaleY/100*(q.flipY?-1:1),0,0)
 g.drawImage(img,-cx,-cy);g.restore()
 }
 // The soft rim of a line is part line, part whatever was tapped. Swap that second part for the
 // new colour, so no pale edge is left between a fill and the line around it.
 function fillRim(target,before,mask,paint,seed){
 const d=before.data,on=surface(mask).getImageData(0,0,W,H).data,B=paint.data
 const s=(seed[1]*W+seed[0])*4,open=d[s+3]<128
 const part=(a,i,j)=>j<3?a[i+j]*a[i+3]/255:a[i+3]
 const base=[0,1,2,3].map(j=>part(d,s,j))
 const far=k=>{let n=0;for(let j=0;j<4;j++)n+=(part(d,k*4,j)-base[j])**2;return Math.sqrt(n)}
 const seen=new Uint8Array(W*H),rim=[];let edge=[]
 for(let k=0;k<W*H;k++)if(on[k*4+3]>127)seen[k]=1
 const next=(k,reach)=>{
 for(const n of [k%W?k-1:-1,k%W<W-1?k+1:-1,k-W,k+W])if(n>=0&&n<W*H&&!seen[n]){
 const f=far(n)
 // Only climb towards the middle of the line, never down its other side.
 if(f<reach)continue
 seen[n]=1;edge.push([n,f]);rim.push(n)
 }
 }
 for(let k=0;k<W*H;k++)if(on[k*4+3]>127)next(k,0)
 for(let step=0;step<3;step++){const from=edge;edge=[];for(const [k,f] of from)next(k,f)}
 // Charcoal and pencil leave pinholes in their grain. Paint goes under those too.
 if(open)for(const k of [...rim])for(const start of [k-1,k+1,k-W,k+W]){
 if(start<0||start>=W*H||seen[start]||d[start*4+3]>200)continue
 const hole=[start];seen[start]=1
 for(let j=0;j<hole.length;j++)for(const n of [hole[j]-1,hole[j]+1,hole[j]-W,hole[j]+W])if(n>=0&&n<W*H&&!seen[n]&&d[n*4+3]<=200){seen[n]=1;hole.push(n)}
 // A real gap has open paper in it, at least five spots across. Leave that alone.
 const clear=n=>{for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(!(d[(n+y*W+x)*4+3]<40))return false;return true}
 if(!hole.some(clear))for(const n of hole)rim.push(n)
 }
 if(!rim.length)return
 const now=target.getImageData(0,0,W,H),o=now.data
 for(const k of rim){
 const i=k*4,mix=[]
 if(open){const rest=1-d[i+3]/255;for(let j=0;j<4;j++)mix[j]=part(d,i,j)+rest*part(B,i,j)}
 else{
 // The line's own colour is the one furthest from the old fill close by.
 let L=k,most=0
 for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){
 const n=k+y*W+x
 if(n>=0&&n<W*H&&Math.abs(n%W-k%W)<4){const f=far(n);if(f>most){most=f;L=n}}
 }
 if(!most)continue
 let t=0,off=0
 for(let j=0;j<4;j++)t+=(part(d,i,j)-base[j])*(part(d,L*4,j)-base[j])/most**2
 t=Math.min(1,Math.max(0,t))
 for(let j=0;j<4;j++){const l=part(d,L*4,j);off+=(part(d,i,j)-t*l-(1-t)*base[j])**2;mix[j]=t*l+(1-t)*part(B,i,j)}
 // Neither line nor old fill: some other colour, so leave it be.
 if(off>900)continue
 }
 const a=mix[3]/255
 if(!a)continue
 for(let j=0;j<3;j++)o[i+j]=Math.round(mix[j]/a)
 o[i+3]=Math.round(mix[3])
 }
 target.putImageData(now,0,0)
 }
 // Raster commands remain in the stroke history. Replaying reconstructs them
 // against the original layer at that point, including on earlier checkpoints.
 function apply(mark,target=layers[mark.layer],wet=wetLayers[mark.layer]){
 const q=mark.operation,mask=maskFor(q.sel),content=sheet(),g=surface(content)
 const rect=bounds(mask)||[0,0,W,H],source=target.canvas
 let remove=false
 let paint=null,before=null
 if(q.action==='Fill'){
 coating(g,q,rect)
 if(q.rim){paint=g.getImageData(0,0,W,H);before=target.getImageData(0,0,W,H)}
 }
 if(q.action==='Lettering')lettering(g,q)
 if(q.action==='Effect'){adjust(g,source,q);remove=true}
 if(q.action==='Cut')remove=true
 if(q.action==='Outline'){
 const r=q.edge
 for(let k=0;k<32;k++)g.drawImage(mask,Math.cos(k*Math.PI/16)*r,Math.sin(k*Math.PI/16)*r)
 g.globalCompositeOperation='destination-out';g.drawImage(mask,0,0)
 g.globalCompositeOperation='source-in';g.fillStyle=q.ink;g.fillRect(0,0,W,H)
 }else if(q.action==='Transform'){
 const part=clipped(source,mask),[x,y,w,h]=bounds(part)||rect
 const cx=x+w/2,cy=y+h/2
 remove=!q.keep
 for(let j=1;j<=q.copies;j++)place(g,part,q,cx,cy,j)
 }else{
 g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0)
 }
 target.save();target.globalAlpha=1;target.globalCompositeOperation='source-over'
 if(remove){target.globalCompositeOperation='destination-out';target.drawImage(mask,0,0);target.globalCompositeOperation='source-over'}
 target.drawImage(content,0,0);target.restore()
 if(q.rim)fillRim(target,before,mask,paint,q.sel.pts[0])
 if(wet){
 const data=g.getImageData(0,0,W,H).data,cut=remove?surface(mask).getImageData(0,0,W,H).data:null
 for(let j=0;j<wet.length;j++)if(data[4*j+3]||cut?.[4*j+3])wet[j]=0
 }
 }
 function customMark(mark,index){
 const q=mark.custom,g=layers[mark.layer],to=mark.points[index],from=mark.points[index-1]||to
 const len=Math.hypot(to[0]-from[0],to[1]-from[1]),spacing=Math.max(1,mark.width*q.spacing/100)
 if(!index){mark.stamp=0;mark.left=0}
 let at=mark.left
 g.save();g.globalCompositeOperation='source-over'
 for(;at<=len;at+=spacing){
 const t=len?at/len:0,p=Math.pow(from[2]+(to[2]-from[2])*t,q.curve/100)
 const rand=()=>grain[(mark.stamp++*127+145)&65535]
 const size=Math.max(1,mark.width*p*(1-q.random*rand()*.009))
 const x=from[0]+t*(to[0]-from[0])+mark.width*q.scatter*(rand()-.5)/50
 const y=from[1]+t*(to[1]-from[1])+mark.width*q.scatter*(rand()-.5)/50
 g.globalAlpha=Math.min(1,p*mark.force);g.fillStyle=mark.colour
 if(q.hue)g.filter='hue-rotate('+((rand()-.5)*q.hue*2)+'deg)'
 if(q.tip==='Airbrush'){
 const wash=g.createRadialGradient(x,y,0,x,y,size*.6)
 wash.addColorStop(0,mark.colour+'70');wash.addColorStop(1,mark.colour+'00');g.fillStyle=wash
 g.fillRect(x-size,y-size,size*2,size*2)
 }else if(q.tip==='Rake'){
 for(let k=-3;k<=3;k++)g.fillRect(x+k*size*.112,y+k*size*.12,size*.055,size*.055)
 }else if(q.tip==='Ribbon'){
 g.beginPath();g.ellipse(x,y,size*.62,size*.093,-.76,0,2*Math.PI);g.fill()
 }else for(let k=0;k<12;k++){
 g.beginPath();g.arc(x+size*(rand()-.5),y+size*(rand()-.5),size*rand()*.095+.3,0,Math.PI*2);g.fill()
 }
 }
 mark.left=at-len;g.restore()
 }
 function create(ui){
 const {panel,button,text,input,menu,chips,close,mount,show,point,ink,download,savePage}=ui
 let sel=null,mode='',path,tab,pointer,selectionCanvas,previewTimer,stopPlayback=()=>{}
 const still={dx:0,dy:0,scaleX:100,scaleY:100,rotation:0,skew:0,flipX:false,flipY:false,keep:false,copies:1}
 const cfg={gap:70,tolerance:20,blur:0,invert:false,edge:8,dx:0,dy:0,scaleX:100,scaleY:100,rotation:0,flipX:false,flipY:false,skew:0,keep:false,copies:1,
 other:'#f9bc65',type:'Solid',angle:35,spacing:30,mid:50,amount:80,effect:'Exposure',words:'Hello',font:'Georgia',size:84,leading:120,tracking:1,align:'Center',tilt:0,outline:0,shadow:false,balloon:false,x:600,y:450}
 const lab={tip:'Off',spacing:12,scatter:0,random:0,hue:0,curve:100}
 const paper=$('.paper')
 const overlay=makeCanvas(W,H)
 overlay.className='plusOverlay'
 const ctx=surface(overlay)
 const tabMode={11:'Move',12:'Fill',14:'Text'}
 const hint=()=>{const h=$('#plusStatus');if(h)h.textContent=(lab.tip!=='Off'?lab.tip+' · ':'')+(sel?'Area selected':'')}
 const range=(label,k,min,max,step=1,obj=cfg)=>input(label,'range',obj[k],v=>{obj[k]=v;updatePreview()},min,max,step)
 const toggle=(label,k)=>input(label,'checkbox',cfg[k],v=>{cfg[k]=v;updatePreview()})
 const pickOne=(label,k,values)=>chips(label,values,cfg[k],v=>{cfg[k]=v;updatePreview()})
 const dropdown=(label,k,values)=>menu(label,values,cfg[k],v=>{cfg[k]=v;updatePreview()})
 // Say it beside the tool as well: the page status can be off the top of the screen.
 const status=msg=>{$('#status').textContent=msg;const line=panel.querySelector('.toolSay');if(line)line.textContent=msg}
 const lead=msg=>{const line=text(msg);line.className='toolSay';line.setAttribute('role','status')}
 const selectModes=['Rectangle','Oval','Lasso','Wand']
 const fills=['Solid','Linear','Radial','Conical','Checkerboard','Stripes','Dots','Hatching','Bricks']
 const effects=['Exposure','Saturation','Hue','Negative','Posterise','Mosaic','Blur','Edges','Grain','Duotone']
 const actionFor=k=>({11:'Transform',12:'Fill',14:'Lettering',15:'Effect'})[k]
 function instruction(action,area=sel){
 return {brush:action,points:[[0,0,1]],layer,operation:{...cfg,action,ink:colour,sel:area?structuredClone(area):null,type:action==='Effect'?cfg.effect:cfg.type}}
 }
 function commit(action,area=sel){
 if(!workbench.canPaint())return status('Choose a visible, unlocked layer')
 if(stroke)return
 const mark=instruction(action,area)
 // Drawings saved before this keep looking as they did.
 if(action==='Fill'&&area?.kind==='Wand'&&area!==sel)mark.operation.rim=true
 let after=null
 if(action==='Transform'){
 // The selection follows its artwork, so a second tap changes the same piece.
 const mask=sel&&maskFor(sel),box=bounds(clipped(layers[layer].canvas,maskFor(sel)))
 if(!box)return status('Nothing to move on this layer')
 if(mask){
 const g=surface(sheet());place(g,mask,cfg,box[0]+box[2]/2,box[1]+box[3]/2)
 const d=g.getImageData(0,0,W,H).data
 after={kind:'Wand',pts:[[0,0]],runs:runsOf(k=>d[k*4+3]>127),blur:0,invert:false}
 }
 }
 apply(mark)
 doc.lines.push(mark);redo=[];doc.done=false
 if(action==='Cut'||action==='Transform'){sel=after;cfg.invert=false;cfg.blur=0;drawSelection()}
 mode=tabMode[tab]||''
 composite();filmStatus();workbench.record();savePage()
  hint()
 if(action==='Transform'){Object.assign(cfg,still);if(tab===11)show(11)}
 status('Done. Undo takes it back.')
 const preview=panel.querySelector('.plusPreview')
 if(preview)preview.hidden=true
 }
 function drawSelection(){
 ctx.clearRect(0,0,W,H)
 if(!sel){overlay.remove();return}
 if(!overlay.isConnected)paper.append(overlay)
 selectionCanvas=maskFor(sel)
 ctx.drawImage(selectionCanvas,0,0)
 ctx.globalCompositeOperation='source-in';ctx.fillStyle='#109da92b';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'
 const [x,y]=sel.pts[0],[X,Y]=sel.pts.at(-1)
 ctx.beginPath()
 if(sel.kind==='Wand'){
 const d=surface(selectionCanvas).getImageData(0,0,W,H).data
 for(let k=0;k<W*H;k+=2)if(d[k*4+3]>127&&[k+1,k-1,k-W,k+W].some(n=>!(d[n*4+3]>127)))ctx.rect(k%W,Math.floor(k/W),1,1)
 }else if(sel.kind==='Rectangle')ctx.rect(x,y,X-x,Y-y)
 else if(sel.kind==='Oval')ctx.ellipse((x+X)/2,(y+Y)/2,Math.abs(X-x)/2,Math.abs(Y-y)/2,0,0,Math.PI*2)
 else{sel.pts.forEach(([a,b])=>ctx.lineTo(a,b));ctx.closePath()}
 ctx.lineWidth=3;ctx.strokeStyle='white';ctx.stroke();ctx.setLineDash([9,7]);ctx.strokeStyle='#143951';ctx.stroke();ctx.setLineDash([])
 }
 function updatePreview(){
 if(sel&&tab===10){sel.invert=cfg.invert;sel.blur=cfg.blur;drawSelection()}
 const c=panel.querySelector('.plusPreview')
 if(!c)return
 clearTimeout(previewTimer)
 previewTimer=setTimeout(()=>{
 if(!c.isConnected)return
 const copy=sheet(),g=surface(copy);g.drawImage(layers[layer].canvas,0,0)
 apply(instruction(actionFor(tab)),g,null)
 const thumb=surface(c);thumb.clearRect(0,0,c.width,c.height);thumb.drawImage(copy,0,0,c.width,c.height)
 c.hidden=false
 },110)
 }
 function clear(){sel=null;mode='';cfg.invert=false;drawSelection();hint();updatePreview()}
 function preview(action,label){
 const c=mount('canvas');c.className='plusPreview';c.width=260;c.height=195;c.title='Current layer preview'
 button(label,()=>commit(action)).className='primary'
 if(sel&&action!=='Transform')button('Deselect',clear)
 text(sel?'Changes only the area you selected.':'Changes everything on the '+doc.studio.names[layer]+' layer.')
 updatePreview()
 }
 // What a second finger has to take back: a half-made selection or a half-made move.
 let undoTouch=null
 function drop(early){
 if(!undoTouch)return true
 if(!early)return false
 undoTouch();return true
 }
 function pointerStart(e){
 if(!mode||$('.studioPanel').hidden)return false
 const p=point(e,e.target.getBoundingClientRect()).slice(0,2).map(Math.round)
 p[0]=Math.min(W-1,Math.max(0,p[0]));p[1]=Math.min(H-1,Math.max(0,p[1]))
 if(mode==='Text'){
 if(!cfg.words.trim())status('Type some words first')
 else{[cfg.x,cfg.y]=p;commit('Lettering',null)}
 return true
 }
 if(mode==='Fill'){
 const area=sel||{kind:'Wand',pts:[p],runs:flood(layers[layer],...p,cfg.gap),blur:0,invert:false}
 let size=0;if(!sel)for(let k=2;k<area.runs.length;k+=3)size+=area.runs[k]
 commit('Fill',area)
 if(size>W*H*.9)status('That filled the whole page. To fill a shape, tap Undo and close any gaps in its outline.')
 return true
 }
 if(mode==='Move'){dragArtwork(e);return true}
 if(mode==='Wand'){
 sel={kind:mode,pts:[p],runs:flood(layers[layer],...p,cfg.tolerance),blur:cfg.blur,invert:cfg.invert}
 mode='';drawSelection();hint();return true
 }
 const before=sel,shape=mode
 path=[p];pointer=e.pointerId;e.target.setPointerCapture(pointer)
 const moveEvent=ev=>{
 if(pointer!==ev.pointerId)return
 const next=point(ev,e.target.getBoundingClientRect()).slice(0,2)
 if(mode==='Lasso')path.push(next);else path[1]=next
 sel={kind:mode,pts:path,blur:cfg.blur,invert:cfg.invert}
 drawSelection()
 }
 const end=ev=>{
 if(pointer!==ev.pointerId)return
 moveEvent(ev);stop()
 mode='';hint()
 }
 const stop=()=>{
 pointer=undoTouch=null
 e.target.removeEventListener('pointermove',moveEvent);e.target.removeEventListener('lostpointercapture',end)
 }
 undoTouch=()=>{stop();sel=before;mode=shape;drawSelection();hint()}
 e.target.addEventListener('pointermove',moveEvent)
 e.target.addEventListener('lostpointercapture',end)
 return true
 }
 // The artwork itself follows the finger. It becomes one undoable change on letting go.
 function dragArtwork(e){
 if(!workbench.canPaint())return status('Choose a visible, unlocked layer')
 const target=layers[layer],paperCanvas=e.target,mask=maskFor(sel),base=sheet(),rest=sheet()
 surface(base).drawImage(target.canvas,0,0)
 const part=clipped(base,mask),r=surface(rest)
 if(!bounds(part))return status('Nothing to move on this layer. Try another under Layer.')
 r.drawImage(base,0,0);r.globalCompositeOperation='destination-out';r.drawImage(mask,0,0)
 const from=point(e,paperCanvas.getBoundingClientRect()),id=e.pointerId
 let dx=0,dy=0,due=0
 const paint=(...pieces)=>{
 target.save();target.globalAlpha=1;target.globalCompositeOperation='source-over';target.clearRect(0,0,W,H)
 for(const [img,x,y] of pieces)target.drawImage(img,x,y)
 target.restore();composite()
 }
 paperCanvas.setPointerCapture(id);overlay.hidden=true
 const moving=ev=>{
 if(ev.pointerId!==id)return
 const to=point(ev,paperCanvas.getBoundingClientRect())
 dx=Math.round(to[0]-from[0]);dy=Math.round(to[1]-from[1])
 due||=requestAnimationFrame(()=>{due=0;paint([rest,0,0],[part,dx,dy])})
 }
 const drop=ev=>{
 if(ev.pointerId!==id)return
 undoTouch=null
 cancelAnimationFrame(due);paint([base,0,0]);overlay.hidden=false
 paperCanvas.removeEventListener('pointermove',moving);paperCanvas.removeEventListener('lostpointercapture',drop)
 if(dx||dy){Object.assign(cfg,still,{dx,dy});commit('Transform')}
 }
 undoTouch=()=>{dx=dy=0;drop({pointerId:id})}
 paperCanvas.addEventListener('pointermove',moving);paperCanvas.addEventListener('lostpointercapture',drop)
 }
 function selectPanel(){
 if(!sel)mode='Rectangle'
 lead('Drag round an area on the paper. Then move it, fill it or cut it out.')
 chips('Select with',selectModes,mode,name=>{mode=name;hint()},{Rectangle:'Box',Lasso:'Draw round it',Wand:'Same colour'})
 button('Move it',()=>sel?show(11):status('Select an area first'));button('Fill it',()=>sel?show(12):status('Select an area first'))
 button('Deselect',clear)
 button('Cut',()=>sel?commit('Cut'):status('Select an area first'))
 fold('More options',()=>{
 input('Tolerance','range',cfg.tolerance,v=>{
 cfg.tolerance=v
 if(sel?.kind==='Wand'){sel.runs=flood(layers[layer],...sel.pts[0],v);drawSelection()}
 },0,255)
 toggle('Invert','invert');range('Feather','blur',0,40)
 range('Edge width','edge',1,48)
 button('Outline',()=>sel?commit('Outline'):status('Select an area first'))
 button('Save cutout',()=>{
 if(!sel)return status('Select an area first')
 const cut=clipped(layers[layer].canvas,maskFor(sel)),rect=bounds(cut)
 if(!rect)return status('No paint selected on this layer')
 const c=makeCanvas(rect[2],rect[3]);surface(c).drawImage(cut,-rect[0],-rect[1]);download(c,'png')
 })
 })
 }
 // Settings most people never need fold away, and stay open once opened.
 const unfolded={}
 function fold(title,build){
 const more=mount('details');more.innerHTML='<summary>'+title+'</summary>';more.open=unfolded[title]
 const body=document.createElement('div');body.className='studioBody';more.append(body)
 more.ontoggle=()=>unfolded[title]=more.open
 const before=panel.childElementCount
 build()
 body.append(...[...panel.children].slice(before))
 }
 function transformPanel(){
 lead(sel?'Drag the area you selected.':'Drag on the paper to move everything on this layer. To move one part, use Select first.')
 const now=change=>{Object.assign(cfg,still,change);commit('Transform')}
 button('Bigger',()=>now({scaleX:115,scaleY:115}));button('Smaller',()=>now({scaleX:87,scaleY:87}))
 button('Turn left',()=>now({rotation:-15}));button('Turn right',()=>now({rotation:15}))
 button('Flip',()=>now({flipX:true}));button('Copy',()=>now({keep:true,dx:60,dy:60}))
 button('Centre',()=>{
 const rect=bounds(clipped(layers[layer].canvas,maskFor(sel)))
 if(!rect)return status('Nothing to move on this layer')
 now({dx:Math.round(600-rect[0]-rect[2]/2),dy:Math.round(450-rect[1]-rect[3]/2)})
 })
 if(sel)button('Deselect',()=>{clear();show(11)})
 fold('Exact sizes',()=>{
 range('Move X','dx',-1200,1200,5);range('Move Y','dy',-900,900,5)
 range('Width %','scaleX',5,300);range('Height %','scaleY',5,300)
 range('Rotate','rotation',-180,180);range('Skew','skew',-65,65)
 toggle('Flip across','flipX');toggle('Flip down','flipY');toggle('Keep original','keep')
 range('Copies','copies',1,16)
 preview('Transform','Apply changes')
 })
 }
 function secondary(){input('Second colour','color',cfg.other,v=>{cfg.other=v;updatePreview()})}
 function fillPanel(){
 lead(sel?'Tap the paper to fill the area you selected.':'Pick a colour, then tap inside a shape on the paper.')
 chips('Fill style',fills,cfg.type,v=>{cfg.type=v;show(12)})
 if(cfg.type!=='Solid'){secondary();range('Direction','angle',-180,180);range('Midpoint','mid',1,99);range('Pattern size','spacing',4,160)}
 button(sel?'Fill the area':'Fill the whole layer',()=>commit('Fill'))
 if(sel)button('Deselect',()=>{clear();show(12)})
 }
 function labPanel(){
 const labTips=['Off','Airbrush','Rake','Ribbon','Splatter']
 chips('Custom tip',labTips,lab.tip,v=>{lab.tip=v;hint()})
 range('Spacing %','spacing',2,140,1,lab);range('Scatter %','scatter',0,120,1,lab)
 range('Size variation','random',0,95,1,lab);range('Hue jitter','hue',0,180,1,lab)
 range('Pressure curve','curve',20,300,5,lab)
 const stored=studioStorage.get('tips',[])
 const name=input('Preset name','text','',()=>{})
 button('Save preset',()=>{
 const key=name.value.trim().slice(0,35)
 if(!key||lab.tip==='Off')return status('Pick a custom tip and name it')
 studioStorage.put('tips',[{name:key,settings:{...lab},width,colour},...stored.filter(t=>t.name!==key)]);show(tab)
 })
 for(const tip of stored)button(tip.name,()=>{
 ink(tip.colour);width=tip.width;$('#inks input[type=range]').value=width;Object.assign(lab,tip.settings);show(tab)
 })
 button('Standard brush',()=>{lab.tip='Off';show(tab)})
 text('Custom tips replace the current brush until you choose a standard tool. Use Size, Pressure and colour above. Presets remember the tip, size and colour.')
 }
 function typePanel(){
 lead('Type your words, then tap the paper where you want them.')
 const words=mount('textarea');words.setAttribute('aria-label','Lettering');words.value=cfg.words;words.maxLength=800
 words.oninput=()=>{cfg.words=words.value;updatePreview()}
 dropdown('Font','font',['Georgia','Arial','Courier New','Trebuchet MS','Verdana','serif','cursive'])
 range('Font size','size',10,270);toggle('Speech balloon','balloon')
 fold('More options',()=>{
 range('Letter spacing','tracking',-4,50)
 range('Line spacing %','leading',70,220);dropdown('Align','align',['Left','Center','Right'])
 range('Text angle','tilt',-180,180);range('Outline','outline',0,22)
 toggle('Shadow','shadow');secondary()
 preview('Lettering','Add text')
 })
 }
 function effectPanel(){
 pickOne('Adjustment','effect',effects);range('Amount','amount',0,100)
 secondary();preview('Effect','Apply effect')
 }
 let frameIndex=0,onion=0,ping=false,playing=false,removed=null
 const onionImg=document.createElement('img')
 onionImg.className='plusOverlay';onionImg.hidden=true;paper.prepend(onionImg)
 function setOnion(){
 const src=doc.frames?.[frameIndex]?.image
 onionImg.hidden=!src||!onion
 if(src){onionImg.src=src;onionImg.style.opacity=onion/100}
 }
 function flipbook(){
 const frames=doc.frames??=[]
 frameIndex=Math.max(0,Math.min(frameIndex,frames.length-1))
 const capture=()=>{
 const c=makeCanvas(600,450);surface(c).drawImage($('.paper > canvas'),0,0,600,450)
 return c.toDataURL('image/webp',.94)
 }
 function commitFrames(){savePage();setOnion();show(16)}
 const captureButton=button('Capture frame',()=>{
 if(!doc.lines.length)return status('Draw your first frame on the paper')
 frames.splice(++frameIndex,0,{image:capture(),duration:250});commitFrames()
 })
 captureButton.className='primary'
 if(removed)button('Undo frame removal',()=>{
 frames.splice(removed.index,0,removed.frame);frameIndex=removed.index;removed=null;commitFrames()
 })
 if(!frames.length){text('Capture your artwork, change it, then capture again. Frames stay with this page at 600 × 450.');return}
 const frame=frames[frameIndex]
 const strip=mount('div');strip.className='frameStrip'
 frames.forEach((entry,j)=>{
 const b=document.createElement('button'),img=new Image()
 b.append(img,' '+(j+1));img.src=entry.image;img.alt='Frame '+(j+1)
 if(j===frameIndex)b.className='active'
 b.onclick=()=>{frameIndex=j;setOnion();show(16)}
 strip.append(b)
 })
 button('Remove frame',()=>{removed={frame:frames.splice(frameIndex,1)[0],index:frameIndex};commitFrames()})
 button('Replace frame',()=>{frame.image=capture();commitFrames()})
 button('Duplicate frame',()=>{frames.splice(++frameIndex,0,{...frame});commitFrames()})
 for(const delta of [-1,1])button(delta<0?'Earlier':'Later',()=>{
 frames.splice(frameIndex,1);frameIndex+=delta;frames.splice(frameIndex,0,frame);commitFrames()
 }).disabled=!frames[frameIndex+delta]
 input('Frame ms','range',frame.duration,v=>{frame.duration=v;savePage()},80,2000,10)
 input('Onion %','range',onion,v=>{onion=v;setOnion()},0,85)
 input('Ping-pong','checkbox',ping,v=>ping=v)
 const display=mount('canvas');display.width=600;display.height=450;display.className='moviePreview'
 const g=surface(display),images=frames.map(entry=>{const img=new Image();img.src=entry.image;return img})
 const paint=j=>g.drawImage(images[j],0,0)
 images[frameIndex].decode().then(()=>{if(display.isConnected)paint(frameIndex)})
 const play=button('Play frames',()=>run(false))
 const record=button('Record WebM',()=>run(true))
 record.disabled=!window.MediaRecorder||!display.captureStream
 button('Sprite sheet',async()=>{
 const cols=Math.ceil(Math.sqrt(frames.length)),rows=Math.ceil(frames.length/cols)
 const w=Math.min(600,Math.floor(7500/cols/4)*4)
 const c=makeCanvas(w*cols,w*.75*rows)
 await Promise.all(images.map(img=>img.decode()))
 images.forEach((img,k)=>surface(c).drawImage(img,k%cols*w,Math.floor(k/cols)*w*.75,w,w*.75))
 download(c,'png')
 })
 const note=text('Select a frame for onion skin. Play loops the sequence. Record exports one silent cycle.')
 let timeout,recorder,stream
 stopPlayback=()=>{
 playing=false;clearTimeout(timeout)
 if(recorder?.state==='recording')recorder.stop()
 stream?.getTracks().forEach(t=>t.stop())
 play.textContent='Play frames';record.disabled=!window.MediaRecorder||!display.captureStream
 }
 async function run(exporting){
 if(playing){stopPlayback();return}
 playing=true;play.textContent='Stop';record.disabled=true
 try{
 await Promise.all(images.map(img=>img.decode()))
 if(!display.isConnected||!playing)return
 const list=frames.map((_,j)=>j)
 if(ping)list.push(...list.slice(1,-1).reverse())
 let k=0
 if(exporting){
 const chunks=[]
 stream=display.captureStream(30)
 recorder=new MediaRecorder(stream,{mimeType:'video/webm'})
 recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 recorder.onstop=()=>{
 if(!chunks.length)return
 const link=document.createElement('a')
 link.download='flipbook.webm';link.href=URL.createObjectURL(new Blob(chunks,{type:'video/webm'}));link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 recorder.start();note.textContent='Recording one cycle. Keep this tab visible.'
 }
 function step(){
 if(exporting&&k===list.length){stopPlayback();note.textContent='Recording complete';return}
 const j=list[k++%list.length];paint(j);timeout=setTimeout(step,frames[j].duration)
 }
 step()
 }catch{stopPlayback();note.textContent='Recording is unavailable here. Try the sprite sheet.'}
 }
 }
 const catalog=()=>[...course,...library.map(p=>p.i),...paintOrder.map(p=>p.i)]
 let lessonPick=null
 const filters={find:'',kind:'All lessons',progress:'Any progress',length:'All lengths',page:0}
 function planner(){
 const data=studioStorage.get('plans',{stars:[],review:[],queue:[],notes:{}})
 const persist=()=>studioStorage.put('plans',data)
 const ids=catalog(),pages=Object.values(book).sort((a,b)=>b.time-a.time)
 const done=new Set(pages.filter(d=>d.done).map(d=>d.i)),pending=new Set(pages.filter(d=>!d.done&&!d.archived).map(d=>d.i))
 function open(i){
 const d=pages.find(d=>d.i===i&&!d.done&&!d.archived&&!d.date)
 if(paintings.has(i))startPaint(i);else if(d)edit(d);else start(i)
 }
 const kind=i=>paintings.has(i)?'Paint':libraryInfo.has(i)?'Explore':'Learn'
 const results=mount('div');results.className='planResults'
 function refresh(){
 results.replaceChildren()
 const query=filters.find.toLowerCase().trim().split(/\s+/)
 const list=ids.filter(i=>{
 const lesson=lessons[i],type=kind(i),n=lesson[3].length
 if(filters.kind!=='All lessons'&&filters.kind!==type)return false
 if(filters.length==='Under 12'&&n>=12||filters.length==='12 to 20'&&(n<12||n>20)||filters.length==='Over 20'&&n<=20)return false
 if(filters.progress==='Not started'&&(done.has(i)||pending.has(i))||filters.progress==='In progress'&&!pending.has(i)||filters.progress==='Finished'&&!done.has(i)||filters.progress==='Bookmarks'&&!data.stars.includes(i)||filters.progress==='Review'&&!data.review.includes(i))return false
 const words=[lesson[0],lesson[1],lesson[2],data.notes[i],libraryInfo.get(i)?.theme,type==='Paint'?lesson[3].map(r=>r[4]+' '+r[7]).join(' '):''].join(' ').toLowerCase()
 return query.every(q=>words.includes(q))
 })
 const el=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;results.append(b);return b}
 const info=document.createElement('b');info.textContent=list.length+' results · '+data.queue.length+' queued';results.append(info)
 filters.page=Math.min(filters.page,Math.max(0,Math.ceil(list.length/6)-1))
 const start=filters.page*6
 el('Previous',()=>{filters.page--;refresh()}).disabled=!start
 el('More',()=>{filters.page++;refresh()}).disabled=start+6>=list.length
 if(!list.slice(start,start+6).includes(lessonPick))lessonPick=list[start]
 for(const i of list.slice(start,start+6)){
 const b=el((data.stars.includes(i)?'★ ':'')+lessons[i][0]+' · '+kind(i)+' · '+lessons[i][3].length+' steps',()=>{lessonPick=i;refresh()})
 b.className='planItem'+(lessonPick===i?' active':'')
 }
 const i=lessonPick
 if(i!==undefined){
 const heading=document.createElement('strong');heading.textContent=lessons[i][0];results.append(heading)
 el('Open lesson',()=>open(i))
 for(const [key,label] of [['stars','Bookmark'],['review','Review'],['queue','Queue']]){
 const on=data[key].includes(i)
 el((on?'Remove ':'')+label,()=>{data[key]=on?data[key].filter(x=>x!==i):[...data[key],i];persist();refresh()})
 }
 const notes=document.createElement('textarea')
 notes.placeholder='Private lesson notes';notes.value=data.notes[i]||''
 notes.oninput=()=>{data.notes[i]=notes.value;persist()};results.append(notes)
 }
 if(data.queue.length){
 const next=data.queue.find(i=>!done.has(i))??data.queue[0]
 el('Next planned · '+lessons[next][0],()=>open(next)).className='primary'
 data.queue.forEach((x,j)=>{
 const row=document.createElement('div');row.className='planItem';row.textContent=(j+1)+'. '+lessons[x][0]+' '
 if(j)row.append(el('↑ Move up',()=>{[data.queue[j-1],data.queue[j]]=[x,data.queue[j-1]];persist();refresh()}))
 row.append(el('Remove',()=>{data.queue.splice(j,1);persist();refresh()}))
 results.append(row)
 })
 }
 }
 function change(k,v){filters[k]=v;filters.page=0;lessonPick=null;refresh()}
 input('Search all','search',filters.find,v=>change('find',v))
 for(const [k,label,choices] of [['kind','Course',['All lessons','Paint','Learn','Explore']],['progress','Progress',['Any progress','Not started','In progress','Finished','Bookmarks','Review']],['length','Length',['All lengths','Under 12','12 to 20','Over 20']]])menu(label,choices,filters[k],v=>change(k,v))
 panel.append(results);refresh()
 }
 function exercises(){
 const names=['Straight line','Circle','Parallel lines','Waves','Spiral','Right angles','Petals','Figure of eight','Zigzag','Rays']
 let j=0,phase=0,drawing=false
 const wrap=mount('div');wrap.className='exerciseBox'
 const canvas=makeCanvas(780,380),target=makeCanvas(780,380),marks=makeCanvas(780,380)
 const g=surface(canvas),t=surface(target),m=surface(marks)
 const best=studioStorage.get('best',{})
 const pick=menu('Exercise',names,names[j],v=>{j=names.indexOf(v);reset()})
 button('Try again',()=>{phase++;reset()})
 button('Check accuracy',score)
 button('Next exercise',()=>{j=(j+1)%10;pick.value=names[j];reset()})
 const note=text(''),report=text('')
 wrap.append(canvas);panel.append(wrap)
 function render(){
 g.fillStyle='#fffefa';g.fillRect(0,0,780,380)
 g.globalAlpha=.36;g.drawImage(target,0,0);g.globalAlpha=1;g.drawImage(marks,0,0)
 }
 function reset(){
 drawing=false;t.clearRect(0,0,780,380);m.clearRect(0,0,780,380)
 t.lineCap=t.lineJoin='round';t.strokeStyle='#148789';t.lineWidth=9;t.beginPath()
 const variation=(phase%4)*12
 function curve(fn){for(let k=0;k<=400;k++){const [x,y]=fn(k/400);k?t.lineTo(x,y):t.moveTo(x,y)}}
 switch(j){
 case 0:t.moveTo(50,285-variation);t.lineTo(725,65+variation);break
 case 1:t.arc(390,190,144-variation,0,Math.PI*2);break
 case 2:for(let i=0;i<8;i++){t.moveTo(55+i*81,300);t.lineTo(128+i*81+variation,65)}break
 case 3:curve(u=>[42+695*u,190+(79+variation)*Math.sin(u*6*Math.PI)]);break
 case 4:curve(u=>[390+u*155*Math.cos(u*22+variation),190+u*155*Math.sin(u*22+variation)]);break
 case 5:for(let k=0;k<6;k++){t.lineTo(55+k*105,333-k*51);t.lineTo(160+k*105,333-k*51)}break
 case 6:curve(u=>{const a=u*2*Math.PI,r=90+(48+variation*.3)*Math.cos(a*5);return [390+r*Math.cos(a),190+r*Math.sin(a)]});break
 case 7:curve(u=>[390+250*Math.sin(u*6.283),190+(105+variation)*Math.sin(u*12.566)]);break
 case 8:for(let i=0;i<=14;i++)t.lineTo(40+i*50,i%2?90+variation:290-variation);break
 case 9:for(let k=0;k<8;k++){t.moveTo(347+variation,60);t.lineTo(54+95*k,332)}break
 }
 t.stroke()
 note.textContent=['Look at the endpoint and pull one confident line.','Move your whole arm and close the circle.','Keep a consistent slant and equal gaps.','Keep a steady pace through each crest.','Open the spacing smoothly as you turn.','Stop cleanly at each corner before changing direction.','Let the tip flow around each petal.','Cross at the same point every time.','Keep the peaks at the same height.','Pull every ray from one shared point.'][j]
 report.textContent='Draw over the green guide. Personal best · '+(best[j]??0)+'%'
 render()
 }
 function score(){
 // Compare the painted paths both ways. Missing a section and straying
 // outside the target both lower the result. No image data leaves the page.
 const a=t.getImageData(0,0,780,380).data,b=m.getImageData(0,0,780,380).data
 let total=0,drawn=0,hits=0,traced=0
 function near(buf,k){
 for(let y=-9;y<=9;y+=3)for(let x=-9;x<=9;x+=3)if(buf[k+4*(y*780+x)]>100)return true
 return false
 }
 for(let k=3;k<a.length;k+=4){
 if(a[k]>100){total++;if(near(b,k))traced++}
 if(b[k]>100){drawn++;if(near(a,k))hits++}
 }
 const coverage=traced/total,precision=hits/(drawn||1),value=Math.round(100*Math.sqrt(coverage*precision))
 best[j]=Math.max(best[j]||0,value);studioStorage.put('best',best)
 report.textContent=value+'% accuracy · '+Math.round(coverage*100)+'% covered · '+Math.round(precision*100)+'% on target · best '+best[j]+'%'
 }
 const pos=e=>[780*e.offsetX/canvas.clientWidth,380*e.offsetY/canvas.clientHeight]
 canvas.onpointerdown=e=>{drawing=true;canvas.setPointerCapture(e.pointerId);m.beginPath();m.moveTo(...pos(e));m.lineCap='round';m.lineWidth=5;m.strokeStyle='#143951'}
 canvas.onpointermove=e=>{if(drawing){m.lineTo(...pos(e));m.stroke();render()}}
 canvas.onlostpointercapture=()=>{drawing=false;score()}
 reset()
 }
 function portfolio(){
 const versions=doc.versions??=[]
 const name=input('Checkpoint','text','',()=>{})
 button('Save checkpoint',()=>{
 if(!doc.lines.length)return status('Draw something first')
 const {lines,studio,n}=doc
 versions.push(structuredClone({name:name.value.trim()||'Version '+(versions.length+1),lines,studio,n,thumb:doc.thumb}))
 savePage();show(19)
 })
 const current=()=>$('.paper > canvas').toDataURL('image/jpeg',.88)
 const pieces=Object.values(book).filter(d=>d.thumb)
 const gallery=studioStorage.get('portfolio',[]).filter(x=>book[x.id])
 const saveGallery=()=>studioStorage.put('portfolio',gallery)
 function compare(a,b,split){
 const dlg=document.createElement('dialog');dlg.className='studioIndex'
 const close=document.createElement('button');close.textContent='Close';close.onclick=()=>dlg.close()
 const holder=document.createElement('div');holder.className=split?'splitStudy':'sideStudy'
 const one=new Image(),two=new Image();one.src=a;two.src=b;one.alt='Earlier';two.alt='Current'
 holder.append(one,two);dlg.append(close,holder)
 if(split){
 const slider=document.createElement('input');slider.type='range';slider.setAttribute('aria-label','Before and after')
 slider.oninput=()=>two.style.clipPath='inset(0 '+slider.value+'% 0 0)';slider.oninput();slider.style.width='100%';dlg.append(slider)
 }
 document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal()
 }
 if(versions.length){
 let index=versions.length-1
 const values=versions.map((q,j)=>(j+1)+' · '+q.name)
 const selection=menu('Saved versions',values,values[index],()=>index=selection.selectedIndex)
 button('Restore as copy',()=>{
 const version=versions[index]
 const d=structuredClone({...doc,versions:[],...version,id:crypto.randomUUID(),date:null,done:false,studioTitle:version.name+' copy'})
 edit(d);save()
 })
 button('Compare checkpoint',()=>compare(versions[index].thumb,current(),true))
 }
 if(!pieces.length){text('Save a drawing to begin curating a gallery.');return}
 const names=pieces.map((d,j)=>(j+1)+' · '+(d.studioTitle||title(d)))
 const select=menu('Saved study',names,names[0],()=>{})
 const chosen=()=>pieces[select.selectedIndex]
 button('Side by side',()=>compare(chosen().thumb,current(),false))
 button('Add to gallery',()=>{
 const d=chosen()
 if(gallery.some(x=>x.id===d.id))return status('Already in gallery')
 gallery.push({id:d.id,caption:d.studioTitle||title(d)});saveGallery();show(19)
 })
 if(!gallery.length)return
 const list=mount('div');list.className='portfolioList'
 gallery.forEach((entry,j)=>{
 const row=document.createElement('div'),img=new Image(),caption=document.createElement('input')
 img.src=book[entry.id].thumb;img.alt='Study '+(j+1)
 caption.value=entry.caption;caption.maxLength=120;caption.setAttribute('aria-label','Caption '+(j+1));caption.oninput=()=>{entry.caption=caption.value;saveGallery()}
 row.append(img,caption)
 if(j)row.append(button('Move up',()=>{[gallery[j-1],gallery[j]]=[entry,gallery[j-1]];saveGallery();show(19)}))
 row.append(button('Remove',()=>{gallery.splice(j,1);saveGallery();show(19)}))
 list.append(row)
 })
 button('Contact sheet',async()=>{
 const cols=Math.min(4,Math.ceil(Math.sqrt(gallery.length))),rows=Math.ceil(gallery.length/cols)
 const w=Math.min(350,Math.floor(8000/rows)),c=makeCanvas(cols*w,rows*w),g=surface(c)
 g.fillStyle='#fffaf1';g.fillRect(0,0,c.width,c.height);g.font='bold '+Math.max(9,w*.045)+'px Georgia';g.fillStyle='#143951'
 for(const [j,entry] of gallery.entries()){
 const img=new Image();img.src=book[entry.id].thumb;await img.decode()
 const x=j%cols*w,y=Math.floor(j/cols)*w
 g.drawImage(img,x+w*.05,y+w*.05,w*.9,w*.675)
 g.fillText(entry.caption,x+w*.05,y+w*.84,w*.9)
 }
 download(c,'png')
 })
 button('Slideshow',()=>{
 const dlg=document.createElement('dialog');dlg.className='studioSlide'
 const img=new Image(),caption=document.createElement('h3')
 let i=0
 function draw(){img.src=book[gallery[i].id].thumb;caption.textContent=gallery[i].caption}
 const timer=setInterval(()=>{i=(i+1)%gallery.length;draw()},4000)
 dlg.append(img,caption,button('Next slide',()=>{i=(i+1)%gallery.length;draw()}),button('Close',()=>dlg.close()))
 dlg.onclose=()=>{clearInterval(timer);dlg.remove()}
 draw();document.body.append(dlg);dlg.showModal()
 })
 button('Download catalogue',()=>{
 const lines=gallery.map(({id,caption},j)=>{
 const d=book[id]
 return [(j+1)+'. '+caption,d.studioTitle||title(d),d.tags||'',d.notes||'',d.lines.length+' actions',new Date(d.time).toLocaleDateString()].filter(Boolean).join('\n')
 })
 const a=document.createElement('a');a.download='portfolio.txt';a.href=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 })
 }
 function exit(){
 stopPlayback();clearTimeout(previewTimer);mode='';overlay.hidden=true;hint()
 }
 function open(index){
 tab=index;mode=tabMode[index]||''
 overlay.hidden=![10,11,12,14,15].includes(index)
 ;[selectPanel,transformPanel,fillPanel,labPanel,typePanel,effectPanel,flipbook,planner,exercises,portfolio][tab-10]()
 hint()
 }
 function standard(){
 lab.tip='Off'
 const selected=panel.querySelector('[aria-label="Custom tip"]')
 selected?.set('Off')
 hint()
 }
 // Picking up a brush means you want to draw, so put Move, Fill, Text or Select away.
 for(const b of document.querySelectorAll('[data-tool]'))b.addEventListener('click',()=>{standard();if(mode)close()})
 return {open,exit,standard,pointerStart,drop,taps:()=>['Fill','Text','Wand'].includes(mode)&&!$('.studioPanel').hidden,updatePreview,prepare(mark){
 if(lab.tip!=='Off'&&!['Eraser','Lift','Blend','Mop'].includes(mark.brush)){mark.custom={...lab};mark.brush=lab.tip}
 }}
 }
 return {create,apply,customMark}
})()
