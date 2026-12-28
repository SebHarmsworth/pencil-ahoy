// Fixed paper coordinates and distance-based spacing keep strokes reproducible.
const grades=['4H','2H','HB','2B','4B','6B','8B']
const graphite=[.036,.055,.085,.12,.17,.23,.31]
const grain=new Float32Array(256*256)
let seed=47
for(let i=0;i<grain.length;i++){
 seed=(Math.imul(1664525,seed)+1013904223)>>>0
 grain[i]=seed/4294967296
}
function dab(ctx,s,x,y,p,dx,dy){
 const pencil=s.brush==='Pencil',chalk=s.brush==='Charcoal'
 const wet=s.brush==='Wash',blend=s.brush==='Blend',lift=s.brush==='Lift'
 const radius=Math.max(1,s.width*.5*(.78+.22*p))
 const l=Math.max(0,Math.floor(x-radius)),t=Math.max(0,Math.floor(y-radius))
 const w=Math.min(1200,Math.ceil(x+radius))-l,h=Math.min(900,Math.ceil(y+radius))-t
 if(w<=0||h<=0)return
 const patch=ctx.getImageData(l,t,w,h),a=patch.data
 const colour=parseInt(s.colour.slice(1),16)
 const rgb=[colour>>16,(colour>>8)&255,colour&255]
 const strength=(pencil?graphite[s.grade]:chalk?.22:wet?.08:blend?.48:.18)*s.force*p
 // Pick up pigment behind the moving stump or wet brush.
 const mix=blend||wet
 const src=mix?ctx.getImageData(l-Math.round(dx),t-Math.round(dy),w,h).data:null
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const r=((l+i+.5-x)**2+(t+j+.5-y)**2)/(radius*radius)
  if(r>=1)continue
  const k=4*(j*w+i),old=a[k+3]/255
  const tooth=grain[((t+j)&255)*256+((l+i)&255)]
  const texture=(pencil||chalk)?(.12+1.65*tooth**(chalk?1.6:1.2)):1
  const f=Math.min(1,strength*(1-r)**(wet?.45:1.25)*texture)
  if(lift){a[k+3]*=1-f;continue}
  const pickup=mix?src[k+3]/255:0
  // Interpolate premultiplied colour and coverage for the stump.
  // This keeps an evenly shaded area at the same value after blending.
  const add=blend?pickup*f:f
  if(!add&&!blend)continue
  const alpha=old*(1-(blend?f:add))+add
  if(!alpha){a[k+3]=0;continue}
  for(let c=0;c<3;c++){
   const pigment=blend?src[k+c]:wet?rgb[c]*(1-.65*pickup)+src[k+c]*.65*pickup:rgb[c]
   a[k+c]+=(pigment-a[k+c])*add/alpha
  }
  a[k+3]=alpha*255
 }
 ctx.putImageData(patch,l,t)
}
function shade(s,i){
 const ctx=layers[s.layer],[x,y,p]=s.points[i]
 const step=Math.max(.8,s.width*.14)
 if(!i){
  s.remaining=step
  dab(ctx,s,x,y,p,0,0)
  return
 }
 const [a,b,q]=s.points[i-1],distance=Math.hypot(x-a,y-b)
 if(!distance)return
 let pos=s.remaining
 for(;pos<=distance;pos+=step){
  const f=pos/distance
  dab(ctx,s,a+(x-a)*f,b+(y-b)*f,q+(p-q)*f,(x-a)*step/distance,(y-b)*step/distance)
 }
 s.remaining=pos-distance
}
