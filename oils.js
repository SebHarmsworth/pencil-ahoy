// Pigment and water live on the working layer. Only the stroke recipe is saved.
// Replaying the same strokes restores the same wet areas, even after a reload.
const oilTools={
 Paint:[42,'Round','Press for a wider stroke. Cross wet colour to pick it up. A fresh stroke reloads your chosen colour.'],
 Flat:[100,'Flat','Sweep broad bands across the sky. Turn the angle to cut a crisp edge or work across the bristles.'],
 Filbert:[64,'Filbert','Roll the rounded edge over clouds and foliage. Use less load for a softer transition.'],
 Fan:[52,'Fan','Tap for foliage or flick upwards for grass. Rotate the fan to change the direction of the tips.'],
 Knife:[74,'Palette knife','Pull a loaded edge down a mountain. Light pressure leaves broken flecks. Press harder for a continuous plane.'],
 Liner:[6,'Liner','Pull tapered twigs, rigging and ripples. Lift slowly to finish with a fine point.'],
 Mop:[85,'Soft mop','Start on wet paint and sweep through the boundary. This clean brush moves colour without adding any.'],
 Wash:[79,'Wash','Glaze thin colour over a dry layer or feather it into wet paint. Use broad overlapping strokes.']
}
const wetLayers=Array.from({length:3},()=>new Uint8Array(1200*900))
function hasWetPaint(layer){
 const film=wetLayers[layer]
 for(let i=0;i<film.length;i++)if(film[i])return true
 return false
}
// Clear the same round footprint as an eraser, including the middle of long swipes.
function clearWetStroke(s,i){
 const [x,y,p]=s.points[i],[a,b]=s.points[i-1]||[x,y],r=s.width*p/2
 const n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/Math.max(1,r*.25)))
 for(let k=1;k<=n;k++){
 const X=a+(x-a)*k/n,Y=b+(y-b)*k/n
 for(let row=Math.max(0,Math.ceil(Y-r));row<Math.min(900,Y+r);row++){
 const span=Math.sqrt(Math.max(0,r*r-(row-Y)**2))
 const l=Math.max(0,Math.ceil(X-span)),end=Math.min(1200,Math.ceil(X+span))
 if(end>l)wetLayers[s.layer].fill(0,row*1200+l,row*1200+end)
 }
 }
}
const oilState=new WeakMap()
const orientedOil=t=>['Flat','Knife','Fan','Filbert'].includes(t)
function oilStroke(s,i){
 const [x,y,p]=s.points[i]
 const step=Math.max(.72,s.width*(s.brush==='Knife'?.035:s.brush==='Liner'?.095:.088))
 if(i===0){
 const a=s.angle*Math.PI/180
 const state={spacing:step,c:Math.cos(a),s:Math.sin(a),
   rgb:[1,3,5].map(k=>parseInt(s.colour.slice(k,k+2),16)),
   second:s.second&&[1,3,5].map(k=>parseInt(s.second.slice(k,k+2),16)),
   paint:new Float32Array(32*4),samples:new Float32Array(32*4)}
 oilState.set(s,state)
 oilStamp(s,state,x,y,p)
 return
 }
 const state=oilState.get(s)
 const [a,b,q]=s.points[i-1],len=Math.hypot(x-a,y-b)
 if(!len)return
 let pos=state.spacing
 for(;pos<=len;pos+=step){
 const f=pos/len
 oilStamp(s,state,a+(x-a)*f,b+(y-b)*f,q+(p-q)*f)
 }
 state.spacing=pos-len
}
// Interpolate fine and coarse canvas tooth so the knife catches connected ridges.
function canvasTooth(x,y){
 const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y
 const a=Y&255,b=(Y+1)&255,l=X&255,r=(X+1)&255
 return (grain[a*256+l]*(1-u)+grain[a*256+r]*u)*(1-v)+(grain[b*256+l]*(1-u)+grain[b*256+r]*u)*v
}
function oilStamp(s,st,x,y,p){
 const target=s.surface,ctx=target?null:layers[s.layer],wet=target?target.wet:wetLayers[s.layer]
 const stride=target?target.width:1200,rows=target?target.height:900
 const knife=s.brush==='Knife',flat=s.brush==='Flat',fan=s.brush==='Fan',filbert=s.brush==='Filbert'
 const mop=s.brush==='Mop',wash=s.brush==='Wash',liner=s.brush==='Liner'
 const pressure=Math.min(1.55,s.force*p)
 const r=Math.max(.9,s.width*.5*(liner?Math.min(1.6,pressure+.16):.84+.2*pressure))
 const depth=knife?.075+.18*pressure:flat?.39:filbert?.61:fan?.37:1
 const extent=flat||fan?1.42:1
 const rx=r*extent*Math.hypot(st.c,depth*st.s)+2,ry=r*extent*Math.hypot(st.s,depth*st.c)+2
 const l=Math.max(0,Math.floor(x-rx)),t=Math.max(0,Math.floor(y-ry))
 const w=Math.min(stride,Math.ceil(x+rx))-l,h=Math.min(rows,Math.ceil(y+ry))-t
 if(w<=0||h<=0)return
 const patch=target||ctx.getImageData(l,t,w,h),a=patch.data
 const {paint,samples,second}=st
 const dual=[0,0,0]
 samples.fill(0)
 const mix=s.wet/100,load=s.load/100
 const flow=(wash?.074:mop?.39:fan?.7:knife?1.13:liner?.98:filbert?.32:.54)*pressure
 for(let j=0;j<h;j++){
 const Y=t+j,dy=Y+.5-y
 for(let z=0;z<w;z++){
 const X=l+z,dx=X+.5-x,u=(dx*st.c+dy*st.s)/r,v=(dy*st.c-dx*st.s)/r
 if(u>1||u< -1)continue
 const U=Math.abs(u),V=Math.abs(v)
 const tooth=grain[(Y&255)*256+(X&255)]
 const bristle=grain[4400+Math.floor((u+1)*r*.84)]
 let mask
 if(knife){
 const edge=(v+.04)/(depth*(1.02-.76*U))
 if(edge< -1||edge>1)continue
 const ridge=.24*tooth+.43*canvasTooth(X*.21,Y*.19)+.33*canvasTooth(X*.058,Y*.079)
 if(ridge+.06*bristle<.81-.52*pressure+.09*(1-load))continue
 mask=.61+.38*ridge
 }else if(flat){
 mask=Math.min(1,(1-U)*16,(1-V/depth)*9)*(.5+.5*bristle)
 }else if(fan){
 const bend=v-.31*U*U+.15
 if(Math.abs(bend)>.065+bristle*.13||bristle<.29)continue
 mask=.42+.58*bristle
 }else{
 const d=1-u*u-v*v/(depth*depth)
 if(d<=0)continue
 mask=mop||wash?d*d:Math.min(1,d*(filbert?2.4:6))*(.8+.2*bristle)
 }
 if(mask<=0)continue
 const idx=Y*stride+X,k=target?idx*4:(j*w+z)*4,old=a[k+3]/255
 const moist=wet[idx]/255*old
 // Separate lanes let the bristles pick up more than one colour at once.
 const lane=4*(Math.min(7,Math.floor((u+1)*4))+8*Math.min(3,Math.max(0,Math.floor((v+1)*2))))
 if(moist){
 const weight=moist*mask
 samples[lane]+=weight*a[k];samples[lane+1]+=weight*a[k+1];samples[lane+2]+=weight*a[k+2];samples[lane+3]+=weight
 }
 const cargo=paint[lane+3]
 if(mop&&(!cargo||!mix))continue
 const carry=mop?1:Math.min(.94,cargo*mix*(1-.58*load)*(knife?.24:1))
 const contact=mop?0:mix*moist*(1-.73*load)*(knife?.12:.75)
 const amount=Math.min(1,mask*flow*(mop?mix*cargo:load)*(.78+.28*tooth))
 if(amount<=0)continue
 const alpha=old+(1-old)*amount,ratio=amount/alpha
 // A double-loaded brush keeps two colours across the long edge.
 let rgb=st.rgb
 if(second){
 const f=Math.min(1,Math.max(0,.5+u*.89+(bristle-.5)*.21))
 for(let c=0;c<3;c++)dual[c]=rgb[c]+(second[c]-rgb[c])*f
 rgb=dual
 }
 const edgeLight=knife&&V>depth*.55?14:0
 // Blue and yellow pigments overlap in green. Restore some chroma where
 // straight RGB interpolation would turn this combination grey.
 let green=0
 if(!mop&&contact+carry>.01){
 const blue=Math.max(0,rgb[2]-rgb[0]),yellow=Math.max(0,Math.min(rgb[0],rgb[1])-rgb[2])
 const overlap=(red,g,b)=>Math.max(blue*Math.max(0,Math.min(red,g)-b),yellow*Math.max(0,b-red))/255
 green=(overlap(a[k],a[k+1],a[k+2])*contact*(1-contact)+overlap(paint[lane],paint[lane+1],paint[lane+2])*carry*(1-carry))*.97
 }
 for(let c=0;c<3;c++){
 const incoming=rgb[c]+(paint[lane+c]-rgb[c])*carry
 const pigment=incoming+(a[k+c]-incoming)*contact+edgeLight+green*(c===1?1:-.47)
 a[k+c]+=(pigment-a[k+c])*ratio
 }
 a[k+3]=alpha*255
 wet[idx]=Math.round(wet[idx]*(1-amount)+255*mix*amount)
 }
 }
 for(let q=0;q<128;q+=4){
 const n=samples[q+3]
 if(n>0){
 const uptake=paint[q+3]?(mop?.32:.2):1
 for(let c=0;c<3;c++)paint[q+c]+=(samples[q+c]/n-paint[q+c])*uptake
 paint[q+3]=Math.min(1,paint[q+3]+(mop?.47:.24))
 }else paint[q+3]*=mop?.93:.87
 }
 if(!target)ctx.putImageData(patch,l,t)
}

const pigments={'Titanium white':'#fffef7','Lemon yellow':'#ffdf19','Yellow ochre':'#dfa443','Burnt sienna':'#994727','Crimson':'#ab1838','Sap green':'#43672a','Phthalo blue':'#074f95','Ultramarine':'#28399c','Van Dyke brown':'#412f28','Ivory black':'#161823'}
