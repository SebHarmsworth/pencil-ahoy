// Drawing plates. Dimensions below are in the same 100-unit study square as library.js.
const originalGuides=new Map()
function reviseLibrary({oval:O,box:B,line:L,seq:N,ring,star,S,dots,badge,poses,ear,whiskers,marks,signs}){
const dark='#342c2b',light='#fff6df',shadow='#49332e80',glow='#fffbebac'
const curve=(x,y,X,Y,rise,w=.5)=>'M'+[x,y]+'q'+[(X-x)/2,rise,X-x,Y-y]+'q'+[(x-X)/2,rise+w-(Y-y),x-X,y-Y]+'Z'
const almond=(x,y,r,h)=>'M'+[x-r,y]+'q'+[r,-2*h,2*r,0]+'q'+[-r,2*h,-2*r,0]+'Z'
const mirror=(cx,f)=>f(1,cx)+f(-1,cx)
const fan=(x,y,n,w,h)=>N(n,k=>L(x,y,x-w/2+w*k/(n-1),y+h+Math.sin(k)*1.2,.4))
const coat=['#c07838','#342f31','#e6d1b0','#cbb08b','#e7cfab','#918c85','#b9854d','#837260','#ce9e89','#d3ae75']
const anatomy=[
 ['tabby brow','white bib','short nose','dark face mask','broken patches','low folded ears','rosette markings','long cheek ruff','exposed ear folds','broad sandy cheeks'],
 ['pendulous ears','upright ear set','long curls','pale eye mask','short wrinkled muzzle','wire-haired cheeks','scattered spots','hanging fringe','slender jaw','pointed ear line'],
 ['wide poll','flat snout','woolly crown','tall ears','long blaze','pointed beard','soft forehead','low fringe','wide horns','prominent cheekbones'],
 ['rounded crown','narrow muzzle','dark eye band','slim brow','pale central stripe','black ear tips','ear tufts','broad nose','rounded ears','heavy jaw'],
 ['thick mane','dark stripes','tear marks','fan-shaped ears','paired horns','rounded ear tips','rosettes','slim muzzle','wide lower face','long bridge'],
 ['full cheeks','high round ears','small folded ears','fine muzzle','wide ears','eye band','flat nose','round ears','short snout','fine whiskers'],
 ['smoky spots','hairy brow','slim chin','rounded ears','heavy cheek ruff','ridged horns','white eyebrows','long face','tufted ears','curved horns'],
 ['large nose','tall ears','pale muzzle','broad skull','pointed ears','pink nose','round jaw','dark forehead stripe','short ears','rounded muzzle']]
function mammal(s,g,j){
 const idx=g*10+j,cat=g===0||[31,35,40,42,46,60,63,64,68].includes(idx)
 const w=[[32,29,37,25,30,35,28,36,24,34],[26,30,26,31,35,28,28,34,21,24],[28,34,30,23,22,23,24,35,36,29],[35,29,33,21,28,32,26,25,25,32],[30,22,28,30,23,28,30,21,33,26],[34,23,32,24,33,23,34,28,26,25],[32,35,22,27,31,24,34,23,29,31],[34,24,22,36,28,24,31,30,30,27]][g][j]
 const muzzle=[2,3,6].includes(g)&&!cat?82:g===1?[74,69,74,70,64,72,73,74,81,80][j]:g===5?68:70
 const chin=muzzle+10,eye=44+(idx%4),gap=Math.round(w*.49),nose=cat?5:g===5?4:7
 const fur=g===0?coat[j]:s[0][1],crown=idx===7?16:22+(idx%5),tufts=[2,7,15,17,30,35,40,64,66,68,70].includes(idx)
 const f=anatomy[g][j]
 const cheek=sign=>{const x=v=>50+sign*v
 return 'M50 '+crown+'C'+[x(w*.74),crown-2,x(w),eye-13,x(w),eye]+(tufts?'l'+[sign*4,9,-sign*4,-1,sign*5,11,-sign*6,-2,sign*3,8,-sign*7,-3]:'')+'Q'+[x(w-.5),chin-9,x(w*.35),chin]+'Q'+[x(3),chin+2,50,chin]+'Z'}
 const faceHalf=cheek(1).slice(0,-1)
 const head=faceHalf+'Q'+[47,chin+2,50-w*.35,chin]+'Q'+[50-w+.5,chin-9,50-w+(tufts?3:0),eye+(tufts?24:0)]+(tufts?'l-7 3 3 -8 -6 2 5 -11 -4 1 4 -9':'')+'C'+[50-w,eye-13,50-w*.74,crown-2,50,crown]+'Z'
 const ears=[...s[0]]
 if([0,1,2,3,4,6,7,8,9,11,18,19,31,35,36,64,68,74].includes(idx)){
 const top=[9,13,16,5,11,8,12,3,2,14][j]
 ears[2]=mirror(50,(z)=>'M'+[50+z*w,eye+2]+'Q'+[50+z*40,23,50+z*(34+j%6),top]+'Q'+[50+z*20,top+4,50+z*10,30]+'Z')
 ears[0]='Tilt the two ears out from the crown. Compare the distance between their tips with the width of the cheeks.'
 }
 const extra=s.filter(a=>/horn|antler|tusks|trunk|chisel|nostrils|curls|stalks/.test(a[0]))
 const patches=s.find(a=>marks.some(m=>m[1]===a[0]))
 const eyes=fn=>fn(50-gap)+fn(50+gap)
 let pattern=patches[2],description=patches[0],mark=patches[1]
 if(idx===1||idx===21||idx===33||idx===61){pattern='M50 28Q53 57 66 69Q50 86 34 69Q47 57 50 28';mark=light;description='Let a pale blaze widen as it reaches the muzzle.'}
 if(idx===3||idx===13||idx===32||idx===55){pattern='M23 45Q33 31 50 42Q67 31 77 45Q66 50 56 66H44Q36 50 23 45';mark=idx===13?light:'#463538';description='Wrap a mask across both eyes and narrow it towards the nose.'}
 if([6,16,42,44,46,60].includes(idx)){pattern=N(23,k=>{const a=k*2.4;return O(50+Math.cos(a)*(w-7),49+Math.sin(a)*19,1+k%3,.9+k%2)});description='Scatter unequal spots around the outer face. Keep the nose bridge clear.';mark='#41312c'}
 if(idx===41){pattern=mirror(50,z=>N(5,k=>'M'+[50+z*(16+k),34+6*k]+'l'+[-z*(8+k),-4,z*(7+k),8]+'Z'));mark=dark;description='Curve narrowing stripes in from both sides of the face.'}
 if(idx===42){pattern+=mirror(50,z=>L(50+z*(gap-4),eye,50+z*9,68,2));description+=' Carry a dark line from each inner eye to the muzzle.'}
 const steps=[ears,S(fur,head,'Broaden the head at eye height and run both cheeks down to the chin. Look for the '+f+' in the final reference.'),S(mark,pattern,description),
 S('#f1dbc0',O(44,muzzle+2,nose+4,7)+O(56,muzzle+2,nose+4,7),'Build the muzzle as two overlapping pads. Leave the middle seam just below the nose.'),
 S(dark,eyes(x=>almond(x,eye,7,4.3)),'Set the eyes on a common axis. Leave about '+((gap*2-14)/14).toFixed(1)+' eye widths between their inner corners.'),
 S(cat?'#b7ac60':'#9b6536',eyes(x=>O(x,eye,3.75)),'Let the upper eyelids overlap the tops of both irises.'),
 S(dark,eyes(x=>O(x,eye,cat?1.15:2.5,3.6))+'M'+[50-nose,muzzle-4]+'q'+[nose,-3,nose*2,0]+'l'+[-nose,6]+'Z'+L(50,muzzle+1,50,muzzle+5,.7)+curve(50,muzzle+5,41,muzzle+6,3)+curve(50,muzzle+5,59,muzzle+6,3),'Darken the pupils. Centre the nose between the pads and split the mouth into two soft curves.'),
 S(light,eyes(x=>O(x-1.3,eye-1.3,1.05))+L(48,muzzle-4,51,muzzle-4,.55),'Lift the same tiny catchlight in each eye. Leave a short glint across the nose.')]
 if(ears[2].includes('Q')&&[0,1,2,3,4,6,7,8,9,11,18,19,31,35,36,64,68,74].includes(idx)){
 const earTop=[9,13,16,5,11,8,12,3,2,14][j]
 steps.splice(1,0,S('#bd7966',mirror(50,z=>'M'+[50+z*(32+j%6),earTop+4]+'Q'+[50+z*34,earTop+12,50+z*29,35]+'L'+[50+z*17,28]+'Z'),'Inset a smaller triangle inside each ear. Keep a thin fur border around the pink cartilage.'))
 }
 if([1,2,4,5,6,7,8,9,10,11,14,16,18,21,22,30,31,32,40,42,46,55,61,66,70,75].includes(idx)){
 const under=idx===70?O(50,63,9,13):idx===21?O(50,70,13,8):'M'+[50-nose,muzzle-4]+'q'+[nose,-4,nose*2,0]+'l'+[-nose,6]+'Z'
 steps.push(S(idx===21||idx===4||idx===8?'#d3897d':'#332825',under,idx===70?'Lengthen the koala’s nose into a broad black oval.':idx===21?'Flatten the piglet’s snout into a broad horizontal oval.':'Refine the nose. Keep the top wider than the groove running down to the mouth.'))
 }
 steps.push(...extra)
 steps.push(S('#60361f59',mirror(50,z=>N(13,k=>L(50+z*(gap-5+k*.9),eye-8+Math.sin(k*.4),50+z*(gap-2+k),eye-11+Math.sin(k*.4),.38))),'Brush the hairs above each eye up and out. Follow the ridge rather than drawing a solid eyebrow.'))
 steps.push(S('#412c2550',mirror(50,z=>N(32,k=>{
 const t=k/31,dx=w*(.36+.5*t),y=eye+6+Math.sin(k*4)*3+(k%4)*2
 return L(50+z*dx,y,50+z*(dx+3+t*3),y+5-6*t,.18)
 })+N(14,k=>L(50+z*(2+k*1.14),crown+5+k%3,50+z*(4+k*1.2),crown+10+k%4,.32))),'Turn short fur strokes outwards from the bridge. Let the direction flatten beneath the eyes.'))
 if(cat||g===5)steps.push(S('#48342dbb',mirror(50,z=>N(4,k=>curve(50+z*8,muzzle+k,50+z*(42-k*2),muzzle-6+k*5,-7+k*2,.32))),'Flick four fine whiskers from each pad. Vary their length and keep the tips light.'))
 return steps
}
function bird(s,g,j){
 const f=g-10,water=f===1,raptor=f===3&&j<4,parrot=f===2&&![3,4,5,9].includes(j)
 const cx=water?35:31,y=water?33:26+j%4*3,r=water?11:parrot?14:10+j%4
 const tail=[79,84,76,90,96,83,82,99,78,80][j]-[0,6,3,9][f],tip=[67,75,34,62,68,74,71,82,66,65][j]-f*3
 const beak=[8,6,8,11,12,9,9,11,8,13,19,11,15,24,17,23,17,24,19,25,12,9,11,22,20,18,10,11,20,9,8,10,12,11,14,12,8,16,18,9][f*10+j]
 const plumage=['#85603a','#457dae','#946343','#365355','#313439','#a36c51','#9a794f','#213344','#d49b41','#607f92','#747256','#39383b','#29384a','#2285a0','#b7c6cc','#a6886a','#273842','#383336','#c5cbd2','#e5d6bc','#b34232','#86a342','#ece2cd','#34343c','#348868','#47724e','#8fba61','#397cad','#303638','#288068','#ab7658','#566a79','#795432','#815740','#252330','#b78e7e','#687386','#4e5140','#be7547','#805638'][f*10+j]
 const bottom=water?69:72+j%4,wing=water?83:79+j%6
 let bill='M'+[cx-r+2,y-3]+'L'+[Math.max(1,cx-r-beak),y+(j%4)]+'L'+[cx-r+4,y+4]+'Z'
 if(raptor||parrot)bill='M'+[cx-r+4,y-4]+'q-16 -1 -11 14q2 -6 12 -5Z'
 if(water&&[0,9].includes(j)||f===2&&j===3)bill='M'+[cx-r+3,y-4]+'Q0 '+(y-8)+' 2 '+(y+6)+'Q11 '+(y+10)+' '+(cx-r+3)+' '+(y+4)+'Z'
 const offset=j%3*3,leg=water&&j===5?96:[86,78,89,82][f]+j%4
 return [
 S('#72533b',N(2,k=>L(43+k*11,63,39+k*13+offset,leg,1.5)+fan(39+k*13+offset,leg,3,12,3)),'Set the two feet slightly apart. Bend the toes outwards below each ankle.'),
 S('n','M53 45L'+[tail,tip-6,tail-3,tip+5,49,60]+'Z','Extend the tail '+(tip<51?'above':'behind')+' the back. End it with a slightly slanted edge.'),
 S(plumage,'M'+[cx-r,y]+'C'+[cx-r+2,y-2*r,cx+r,y-r,cx+r,y+4]+'Q'+[cx+r,39,62,40]+'Q'+[74,44,wing,57]+'Q'+[49,bottom+21,26,bottom-8]+'Q'+[20,56,cx-r,y]+'Z','Run a single contour over the round crown, down the nape and out to the tail. Carry the breast forward over the legs.'),
 S(j===0&&water?'#235e4a':'#f3e5c7','M'+[cx-r+1,y+3]+'Q'+[cx, y+12,39,42]+'Q34 63 63 66Q29 82 24 54Z','Turn the throat patch around the breast and let it narrow under the wing.'),
 S(f===2?'#265b70':'#4b4946','M36 46Q'+[51,30+j,wing,57]+'L'+[wing+3,62]+'Q39 65 36 46Z','Sweep the folded wing from the shoulder into a taper. Let its tip overlap the tail.'),
 S('h',N(7,k=>curve(43+k,46+k*1.8,wing-6+k,55+k,0,.65)),'Overlap the flight feathers. Angle the longest strokes towards the wingtip.'),
 S(raptor||parrot||j===3?'o':'#6e5432',bill,raptor||parrot?'Hook the upper bill down past the shorter lower edge.':'Project the bill about '+(beak/(2*r)).toFixed(1)+' head widths forward.'),
 S(dark,O(cx-3,y,2.6)+curve(cx-r,y+1,cx-6,y,1,.55),'Align the dark eye with the slit in the bill.'),
 S('#231f2680',N(10+j,k=>curve(40+k%8*3,46+Math.floor(k/8)*4,46+k%8*3,48+Math.floor(k/8)*4,4,.45)),'Overlap small feather tips along the near wing, like roof tiles. Keep the back edge smooth.'),
 S(light,O(cx-4,y-.8,.8)+N(9,k=>L(27+k%3*3,44+Math.floor(k/3)*4,29+k%3*3,47+Math.floor(k/3)*4,.5)),'Lift a catchlight and break the chest into small feather groups.')]
}
function fish(s,g,j){
 const h=[18,20,25,23,16,10,24,19,22,20,8,15,12,10,7,20,17,14,13,10,14,10,6,9,7,12,9,15,13,11,11,12,10,13,15,12,10,15,14,9][(g-14)*10+j]
 const shark=g===17,y=49,x=shark?13:16+j%3,r=shark?1.5:2.6
 const a=30+j*2+(g-14)*3,b=shark?12+j%5:42-h-(j%5)*2,tail=shark&&j===9?4:14+j*1.6+(g-14)*5
 return [
 S(s[0][1],'M70 47L96 '+tail+'Q'+[84+j%3,47,96,88-tail*.6]+'L70 54Z','Open the tail fan around the spine. Make the upper lobe '+(shark?'longer than':'roughly balance')+' the lower one.'),
 S('n','M24 46Q'+[a-4,36-h/2,a,b]+'Q'+[a+1,39,65,45]+'Z','Raise a dorsal fin above the back. Let its trailing edge curve inwards.'),
 S(shark?'#667f8a':s[2][1],'M4 50C'+[12,49-h,32,46-h*1.45,53,50-h*.81]+'Q68 47 78 45L78 55Q66 52 56 '+(50+h*.54)+'Q'+[21,50+h*1.65,4,50]+'Z','Draw a continuous arch from the nose to the narrow tail joint. The body is about '+(74/(h*2)).toFixed(1)+' times as long as it is deep.'),
 S('#fff3dca0','M7 52Q'+[36,50+h,72,54]+'Q'+[30,53+h*1.3,7,52]+'Z','Leave a pale underside. Soften its edge before touching the fins.'),
 S('#233e53ac',N(shark?5:1,k=>curve(21+k*2,46,21+k*2,53,2,.75))+(shark?N(5,k=>'M'+[21+k*2,45]+'q3 5 0 10q1 -5 0 -10Z'):'M23 42Q31 50 23 57Q29 50 23 42Z'),'Curve '+(shark?'five narrow gill slits':'the gill cover')+' just behind the eye.'),
 S('n','M29 51L'+[39+j*2,54+h+(shark?8:0),34,54+h*.3]+'Z','Foreshorten the near fin into an angled blade. Start it behind the gills.'),
 S(dark,O(x,y-2,r)+curve(6,51,16,52,2,.55),'Place a small eye above the mouth and taper the lip.'),
 S(g===14?'#fff0c3bb':'#192f415e',shark&&j===7?N(30,k=>O(27+k%10*4,42+Math.floor(k/10)*3,.75)):N(3+j%5,k=>'M'+[30+4*k,49-h*.56]+'q'+[1+k%3,h*.33,0,h*.7]+'l-1 -2Z'),'Group short surface marks along the flank. Shorten them where the back turns away.'),
 S('#162f4455',N(3,k=>N(10,q=>curve(25+q*3.2+k%2,47+k*2.5,28+q*3.2+k%2,47+k*2.5,2,.23))),'Stagger tiny curved strokes along the centre of the body. Use less pressure near the tail.'),
 S(light,O(x-.6,y-2.5,.55)+curve(19,50-h*.6,53,50-h*.55,-h*.6,.6),'Pull a narrow reflected line along the back and touch light into the eye.')]
}
function botany(s,g,j){
 const n=[5,5,8,4,6,8,5,12,5,12,6,12,9,18,5,6,8,16,5,9,5,5,5,12,5,6,5,5,4,5][(g-20)*10+j]
 const z=[8,5,9,11,7,9,6,4,7,6,10,5,7,5,8,10,9,4,9,5,9,11,6,4,11,10,8,7,8,9][(g-20)*10+j]
 const angle=(i,N)=>i*6.283185/N+j*.22
 const ray=(x,y,a,d,w=0)=>[x+Math.sin(a)*d+Math.cos(a)*w,y-Math.cos(a)*d+Math.sin(a)*w]
 if(g<=22||g===27){
 const succulent=g===27,m=succulent?8+j:n,X=50,Y=succulent?50:35,W=succulent?6+j*.44:z,R=succulent?42:21+(j*3)%8+(g-20)*2
 function petals(size,count,off){
 return N(count,k=>{
 const a=angle(k,count)+off,D=size*(1-.09*Math.sin(k*2.7+j)),w=W*size/R
 const P=(d,t)=>ray(X,Y,a,d,t)
 return 'M'+[X,Y]+'C'+[...P(D*.37,-w),...P(D*.9,-w*1.6),...P(D,0)]+'C'+[...P(D*(succulent?.76:1.2),w),...P(D*.34,w),X,Y]+'Z'
 })
 }
 const color=succulent?['#458065','#9cb3a4','#677f4d','#729449','#76a258','#a69670','#5f813e','#889f9d','#4d7156','#768d60'][j]:s[3][1]
 return [...(succulent?[]:s.slice(0,3)),
 S(color,petals(R,m,0),'Mark '+m+' evenly spaced tips. Sweep out from the centre and back, making each '+(succulent?'leaf triangular':'petal fuller near the tip')+'.'),
 S('#48302456',N(m,k=>{let a=angle(k,m);return 'M'+[X,Y]+'Q'+[...ray(X,Y,a,R*.45,-W*.9),...ray(X,Y,a,R*.82)]+'Z'}),'Give the left half of each fold a narrow shadow. Start firmly near the base and release towards the edge.'),
 ...(succulent||m>7?[S(succulent?'#87a575':color,petals(R*.66,m-2,.4),'Turn the next ring slightly. Nest '+(m-2)+' shorter forms across the first set of joins.')]:[]),
 S(glow,N(m,k=>L(X,Y,...ray(X,Y,angle(k,m),R*.8),.48)),'Draw one pale ridge towards each tip. Let it disappear before reaching the edge.'),
 S(succulent?'#496f46':g===20&&j===3?'#433129':'#b87624',O(X,Y,succulent?7:4+j%6),'Set a softly rounded centre over the joins.'),
 S(succulent?'l':'y',ring(X,Y,succulent?5:3+j%6,m+5,(x,y)=>O(x,y,.85,1.25)),'Stipple the sunlit edge. Keep the tiny strokes separate so the centre still reads as a disc.')]
 }
 if(g<=25){
 const n=[3,4,9,5,7,6,4,3,2,8,10,9,8,6,8,7,3,5,4,9,4,5,7,9,8,6,5,10,3,8][(g-23)*10+j],lean=(j-4.5)*2.4+(g-24)*4,w=(g===24?3.3:5)+j%4
 const leaves=fn=>N(n,k=>mirror(50,z=>{
 const y=86-k*60/n-(z>0?j%3:0),x=50+lean*(90-y)/80,X=x+z*(19+2*j%12+(g-24)*3)*(1-.39*k/n),Y=y-11-j
 return fn(x,y,X,Y,z,k)
 }))
 return [S('d',L(50,96,50+lean,11,1.7),'Lean the stem '+(lean<0?'left':'right')+' by about '+Math.round(Math.abs(lean))+' percent of the page width.'),
 S(s[1][1],leaves((x,y,X,Y,z)=>'M'+[x,y]+'C'+[x+z*5,y-2*w,X-z*7,Y-w,X,Y]+'Q'+[X,y+w,x,y]+'Z'),'Place '+n+' pairs along the stem. Taper the upper leaves to about two thirds of the basal length.'),
 S('g','M'+[50+lean,28]+'q-12 -11 1 -25q10 16 -1 25Z','Point the terminal leaflet along the main axis.'),
 S(shadow,leaves((x,y,X,Y)=>'M'+[x,y]+'Q'+[X,y+w,X,Y]+'Z'),'Darken just the lower plane of each leaflet. Keep the far tip sharp.'),
 S('#f5e790ba',leaves((x,y,X,Y)=>L(x,y,X,Y,.65)),'Pull pale midribs out from the stem. Stop if one becomes wider than the stalk.'),
 S('#253d3580',leaves((x,y,X,Y,z)=>N(3,k=>{const a=.26+k*.18;return L(x+(X-x)*a,y+(Y-y)*a,x+(X-x)*a+z*2,y+(Y-y)*a-w*.5,.35)})),'Branch three finer veins off each midrib. Follow the slant of the nearest leaf edge.')]
 }
 if(g===26){
 const height=[32,38,27,21,18,32,45,35,29,22][j],w=[30,21,39,35,38,33,13,30,39,38][j]
 const leaves=N(25,k=>O(50+Math.sin(k*2.4)*w*(.55+.45*(k%3)/2),8+height+Math.cos(k*2.4)*height*.83,5+k%4,6+j%4))
 return [s[0],s[1],S(s[3][1],leaves,'Group foliage in a '+(height>w?'tall narrow':'broad spreading')+' crown. Break the outer silhouette into unequal tufts.'),
 S('#173e394f',N(11,k=>O(50+w*.87*Math.cos(k*2.4),13+height+Math.abs(Math.sin(k*2.4))*height*.74,6,5)),'Join the deepest shade beneath the lower branches. Leave a few gaps for daylight.'),
 S('#f6e49680',N(84,k=>O(48+w*.8*Math.cos(k*2.4),9+height-(k%8)*height/12+Math.sin(k)*5,1.8,.95)),'Group lit leaves into broken horizontal dabs. Avoid a regular grid.'),
 s[5],S('#4229189c',N(8,k=>L(46+k,90,48+k*.6,68+k%4,.36)),'Break up the trunk with narrow vertical bark grooves.')]
 }
 if(g===28)return [...s,S('h',ring(50,36,16+j*.55,14+j,(x,y)=>L(50,36,x,y,.34)),'Catch the brittle fibres with fine radiating strokes, leaving some shorter than their neighbours.')]
 const nn=4+j
 return [S('d','M50 5C-14 34 114 65 50 96L53 96C117 65 -11 34 53 5Z','Draw a single flowing S. Ease into each change of direction without making a corner.'),
 ...[-1,1].map(z=>S(z<0?'g':'l',N(nn,k=>{const y=10+k*80/nn,x=51-17*Math.sin((y-5)/90*6.28);return 'M'+[x,y]+'q'+[z*6,-11,z*22,-6]+'q'+[-z*6,12,-z*22,6]+'Z'}),'Place '+nn+' tapering leaves on the '+(z<0?'left':'right')+'. Turn each point up towards the light.')),
 S(s[3][1],N(nn,k=>{const y=10+k*80/nn;return ring(51-17*Math.sin((y-5)/90*6.28),y,3,5,(x,Y)=>O(x,Y,2.8))}),'Cluster five small petals at each turn. Let a few overlap the leaves.'),
 S(light,N(nn,k=>{const y=10+k*80/nn;return O(51-17*Math.sin((y-5)/90*6.28),y,1.5)}),'Lift one point of light at each flower centre.')]
}
function food(s,g,j){
 const n=j+3,w=[37,26,34,30,35,32,39,33,28,36][j]
 if(g===30||g===31){
 if(g===30&&j===1)s[1]=[s[1][0],'#89a240',...s[1].slice(2)]
 const lines=[
 O(28,66,16,17)+O(72,67,16,17),'M52 30Q45 35 39 30M54 79Q46 84 35 74','M62 33Q83 73 48 83Q89 72 62 33Z',curve(47,23,46,86,-8,.85),ring(50,52,22,8,(x,y)=>O(x,y,1.3,2.2)),curve(19,56,76,43,47,2),N(9,k=>L(42+k*2,44+k%4,44+k*2,63-k%5,.45)),N(3,k=>dots(7,50,40+k*11,12-k*3,.9)),N(5,k=>L(30,48+k*8,69,38+k*8,.6)),N(7,k=>O(24+k*8,38+k%3*5,1.3,2.4))]
 const ridges=N(6,k=>curve(36+k*5,35,36+k*4,76,15,.6))
 return [...s,S('#64371d6e',g===30?lines[j]:ridges,g===30?['Glaze a softer red inside each cherry. Leave the skin brightest on the left.','Deepen the two dimples where the outline turns inward.','Feather a narrow shadow around the lower right.','Follow the seam down the side of the stone.','Vary the seeds around the segments.','Separate the bananas with a curving seam.','Scratch uneven grooves into the stone.','Tuck small seeds inside the flesh.','Cross the existing rows to build diamond scales.','Vary the tilt of the teardrop seeds.'][j]:'Pull slender tonal ridges from the shoulder towards the base. Fade them near the lit side.')]
 }
 if(g>=32&&g<=36){
 const crust=['#d6a45d','#9c633d','#e4b778','#ba8544','#bb7439','#e5bd7c','#885126','#edc590','#c2986a','#bc7949'][j]
 const top=['#a7bb57','#c84526','#d6ae54','#ad8a3a','#a16829','#bd844b','#c8903e','#de8b36','#b79972','#e2b53e'][j]
 const r=[24,21,19,26,16,14,23,28,18,29][j],angle=(j-4)*1.5,x=50+angle
 const edge=[12,21,18,11,15,23,20,13,16,25][j],topY=[15,7,19,12,9,22,16,24,28,17][j]
 const bread='M'+[edge,83,edge-1,43]+'C'+[edge-12,topY,30,topY-4,x,topY]+'C'+[75,topY-8,113-edge,32,101-edge,43]+'L'+[100-edge,83]+'Z'
 const bowlRadius=[38,32,41,29,43,34,37,40,31,42][j],bowlY=[39,30,47,43,36,49,26,41,37,50][j]
 const bowl='M'+[50-bowlRadius,bowlY]+'Q'+[50-bowlRadius*.73,85,50,81]+'Q'+[50+bowlRadius*.73,85,50+bowlRadius,bowlY]+'Z'
 const triangle='M'+[11,31+j,85,19+j,32+j*4,81]+'Z'
 const center=g===34?bowlY:g===33?42:g===35?37:50
 const toppings=(f)=>N(n,k=>{const a=k*2.4,R=Math.sqrt((k+.4)/n);return f(50+Math.cos(a)*R*(g===33?17:24),center+Math.sin(a)*R*(g===34||g===35?8:14),k)})
 const crumbs=toppings((X,Y,k)=>[O(X,Y,3.7,2),B(X-3,Y-2,6,4),L(X-4,Y+1,X+4,Y-1,1.6),star(X,Y,3.7)][j%4])
 const shade=S('#59463150',O(54,84,37,5),'Start with the contact shadow. Mark its ends before joining them with a low arc.')
 const base=[O(50,54,w,r+5),triangle+'M'+[11,31+j]+'v10L'+[32+j*4,91,85,29+j,85,19+j,32+j*4,81]+'Z',bowl,N(3+j%4,k=>O(50,70-k*30/(2+j%4),w-k,12)),bread][g-32]
 const surface=[O(50,47,w-1,r),triangle,O(50,bowlY,bowlRadius,11+j%5),O(50,37,w-2,12),'M'+[edge+4,78,edge+3,43]+'Q'+[edge-9,topY+4,50,topY+5]+'Q'+[110-edge,topY+4,97-edge,43]+'L'+[96-edge,78]+'Z'][g-32]
 const spread=[crust,['#bd492e','#f3d298','#c58938','#d47232','#863452','#c56636','#acbc74','#e9a796','#80374b','#d4a152'][j],top,crust,['#e9c066','#e9d3aa','#94a045','#922639','#ad4d26','#edbd56','#f5e6c4','#da972d','#a46877','#b74934'][j]][g-32]
 return [shade,S(g===34?s[1][1]:'#93552c',base,s[1][0]),
 S(g===34?'w':spread,surface,s[2][0]),
 ...(g===34?[S(spread,O(50,bowlY+1,bowlRadius-3,8+j%5),'Inset the broth slightly below the lip. Leave a pale ceramic rim all the way round.')]:[]),
 S('#50382369',g===33?L(12,34+j,85,22+j,3):g===36?curve(26,74,74,73,6,1.5):curve(50-(g===34?bowlRadius*.82:w*.85),center+6,50+(g===34?bowlRadius*.82:w*.85),center+4,15,2),'Follow the turn of the near edge with a warmer, darker band.'),
 S(['#973829','#e2b76a','#f5d784','#734623','#9c5237','#f7d6a8','#813c24','#a73834','#733b36','#d9952c'][j],crumbs,s[3][0]),
 S(glow,toppings((X,Y)=>L(X-1,Y-1,X+1,Y-1,.55)),'Lift a short accent on the upper edge of each topping. Vary the pressure so they read as texture.')]
 }
 if(g===37){
 const high=15+j%4*5
 return [s[0],s[1],S('h',O(50,35,high,4),'Curve the surface of the liquid into a shallow ellipse.'),...s.slice(2),S('w',curve(28,22,72,22,-5,.75)+curve(34,87,66,87,4,.8),'Catch light on the far rim and the thick base. Keep the two arcs facing away from each other.')]
 }
 if(g===38)return [...s,S('#58271666',N(4,k=>L(38+k*8,32,38+k*8,40,.48)),'Suggest fine grooves beneath the topping. Stop them at the edge of the glaze.')]
 return [S('#87412c',O(50,85,41,8),'Lightly place a low elliptical base beneath the candles.'),...s.slice(1,3),S('#e1ad7d','M11 48Q50 57 89 48V85Q50 97 11 85Z','Turn the cake into a cylinder. Curve both edges down towards the viewer.'),
 S(shadow,N(2+j%3,k=>curve(11,55+k*7,89,55+k*7,10,2)),'Follow the base curve when separating the filling layers.'),...s.slice(3)]
}
function objectStudy(s,g,j){
 const left=[13,21,8,25,18,14,11,24,16,9][j],right=100-left
 const height=[36,24,40,20,32,26,41,23,30,35][j],w=50-left,t=height
  const sign=s.find(a=>a[3].includes(') scale(')&&a[3]!==s[0][3])||s[s.length-1]
 const body=s[g===41||g===43||g===47?0:g===44?2:1][1]
 const col=(d,txt)=>S(body,d,txt)
 const seam=(path,text)=>S('#4b372ca3',path,text)
 if(g===40){
 const R=[9,14,4,18,6,2,12,5,11,8][j],b=87-j%3*3
 return [
 S('#75412e','M'+[left+6,t+5]+'C'+[left+7,3,right-7,3,right-6,t+5]+'l-5 1C'+[right-12,10,left+12,10,left+11,t+6]+'Z','Bring a strap up from the two shoulder points. Leave a clear opening under the grip.'),
 col('M'+[left,t,right,t,right,b-R]+'q'+[0,R,-R,R]+'H'+(left+R)+'q'+[-R,0,-R,-R]+'Z','Set the width at about '+(2*w/(b-t)).toFixed(1)+' times the height. Round the two bottom corners before joining them.'),
 seam('M'+[left,t,right,t,right,54]+'Q'+[50,71+j, left,54]+'Z','Let the leather flap bow down in the centre. Carry a shadow just below it.'),
 ...[0,1].map(k=>S('#75442f',B((k?right-10:left+5),t,5,b-t-6),'Run the '+(k?'right':'left')+' strap down the front. Align it with the handle root above.')),
 S('#d0a05a',B(left+4,56,7,6)+B(right-11,56,7,6),'Catch the light on two buckle frames. Check their heights together.'),
 sign,seam(N(15,k=>L(left+4+k*(w*2-9)/15,b-4,left+5+k*(w*2-9)/15,b-4,.42)),'Use short evenly spaced stitches across the lower seam.')]
 }
 if(g===41){
 const R=[25,34,29,23,29,30,34,26,33,24][j],x=43-R,z=43+R,T=t-4,bottom=[23,19,32,26,18,20,28,26,27,21][j]
 return [S('#83634a','M'+[z-3,T+6]+'C'+[103,T-8,101,73,40+bottom,70]+'v-6C'+[92,61,92,T+3,z-4,T+13]+'Z','Form the handle as two nested curves. Check the negative space inside the loop.'),
 col('M'+[x,T,z,T]+'Q'+[z,63,43+bottom,80]+'Q'+[43,91,43-bottom,80]+'Q'+[x,59,x,T]+'Z','Join the rim to a '+(R>bottom?'narrower':'wider')+' foot. Bow the lower edge to suggest volume.'),
 S('#f6ebd9',O(43,T,R,4+j%4),'Keep the widest points of the opening level.'),
 S('#673921',O(43,T+1,R-3,2.5+j%4),'Inset the dark liquid. Leave an unbroken ring of ceramic at the back.'),
 sign,S(glow,curve(x+6,T+10,x+9,70,27,1.3)+L(x+6,T+10,x+8,69,1.6),'Drag a long reflection from the rim down the near side, breaking it at the decoration.'),
 seam(curve(43-bottom,80,43+bottom,80,10,1.4),'Put the deepest contact tone immediately below the foot.')]
 }
 if(g===42){
 const dx=9+j*1.4,dy=5+j%5*3,A=13+j%3*3,F=70-j%3*2,H=t+2
 return [col('M'+[A,H,F,H,F,86,A,86]+'Z','Draw the front plane. Compare its width with the height before adding depth.'),
 S('#6c4732','M'+[F,H,F+dx,H-dy,F+dx,86-dy,F,86]+'Z','Carry both right corners up by '+dy+' units for every '+Math.round(dx)+' units to the right.'),
 S('#e8b775','M'+[A,H,A+dx,H-dy,F+dx,H-dy,F,H]+'Z','Close the top face. Keep the two receding edges parallel.'),
 sign,S('#7a523687',N(6,k=>curve(A+1,76+k,F-2,75+k,-3+k,.3)),'Pull fine wood grain along the lower edge. Vary its curvature.')]
 }
 if(g===43){
 const shoulder=27-j%3*3,hem=75+j*2,q=10+j*2
 return [col('M'+[36,14,shoulder,20,3,20+q,11,30+q,shoulder+1,39,shoulder-1,hem,101-shoulder,hem,99-shoulder,39,89,30+q,97,20+q,100-shoulder,20,64,14]+'Q50 24 36 14Z','Set the shoulder points below the collar. Angle both sleeves out and let the fabric fall to the hem.'),
 S('#392d32ab','M35 14Q50 22 65 14Q50 '+(28+j)+' 35 14Z','Drop the neckline below the shoulder seam.'),
 S(shadow,'M'+[shoulder+1,39,shoulder+8,50,shoulder,hem]+'ZM'+[99-shoulder,39,92-shoulder,60,100-shoulder,hem]+'Z','Stretch a narrow fold down from each armpit. Soften the inside edges.'),
 sign,seam(curve(shoulder,hem-3,100-shoulder,hem-3,2,.7)+L(6,19+q,14,28+q,.9)+L(94,19+q,86,28+q,.9),'Use a lighter line for the two sleeve seams and the rolled hem.')]
 }
 if(g===44){
 const y=8+j%4*4,b=93-j%3*5
 return [S('#714f32',B(left,y+3,2*w+4,b-y),'Set the back cover at a width of '+Math.round(2*w)+' units out of 100.'),
 S('w',B(left+2,y+1,2*w+1,b-y),'Leave the back board just visible around the pages.'),
 col(B(left,y,2*w,b-y-3),'Bring the front cover forward by a small, even offset.'),
 S('n',N(j+5,k=>B(left-5,y+6+k*(b-y-15)/(4+j),10,1.4)),'Space '+(j+5)+' metal rings along the spine. Mark the ends first and divide the gap.'),
 sign,seam(N(4,k=>L(left+3,b-2+k,right+2,b-2+k,.28)),'Suggest page edges with four hairlines under the cover.')]
 }
 if(g===45){
 const r=22+j%5*2.5,band=10+j*.95
 return [col(B(50-band,3,band*2,94),'Run a straight leather strap down the centre.'),
 S('#605c56',j%2?B(50-r,48-r,r*2,r*2+4):O(50,50,r+3),'Fit a '+(j%2?'square':'round')+' case midway down the strap.'),
 S('w',O(50,50,r-2),'Inset a circular dial. Leave space around the edge for a metal bezel.'),
 S(dark,ring(50,50,r-5,12,(x,y)=>L(x,y,50+(x-50)*.88,50+(y-50)*.88,.8)),'Divide the perimeter into quarters, then thirds within each quarter.'),
 sign,s[4],S(glow,curve(50-r+4,53,49,53-r,-17,2),'Suggest the curved glass with a short reflection above the hands.')]
 }
 if(g===46){
 const T=t+2,R=w-5,H=12+j%4*3
 return [S('k',O(50,T-7,H,T-11),'Draw the wire handle as a tall arch above the cap.'),S('w',O(50,T-7,H-2,T-13),'Hollow the arch. Keep both sides thin.'),
 col('M'+[50-R,T,50+R,T,50+R+3,88,47-R,88]+'Z','Widen the metal frame towards the base.'),
 S('#f6ce6d',B(54-R,T+4,2*R-8,79-T),'Inset warm glass between the uprights.'),
 S('n','M'+[44-R,T,50,T-16,56+R,T]+'Z','Project the rain cap beyond both edges.'),sign,S('n',B(44-R,85,R*2+12,6),'Ground the lantern with a broad foot.')]
 }
 if(g===47){
 const r=38+j*.75,Y=24+j*2
 return [col(O(50,51,r,Y),'Set a low ellipse for the plate. Its width is '+(r/Y).toFixed(1)+' times its height.'),
 S('#efe5cc',O(50,50,r-7,Y-6),'Draw a second ellipse inside it. Leave a thicker lip in front.'),
 S('#80522b',N(10+j,k=>O(50+(r-3.5)*Math.sin(k*6.283/(10+j)),50+(Y-3)*Math.cos(k*6.283/(10+j)),1.1,.85)),'Lay '+(10+j)+' small marks around the sloping rim.'),
 [sign[0],sign[1],sign[2],'translate(139.7 '+(150-Y*1.34)+') scale(1.206 '+Y*.0268+')'],
 S(light,curve(17,52,82,52,1.63*Y,1.2),'Lift the near rim with a single fine arc.')]
 }
 if(g===48){
 const R=14+j*1.3,a=50-R,b=50+R
 return [S('k',B(a-3,17,2*R+6,6)+B(a-3,76,2*R+6,6),'Set the trucks the same distance from either end.'),
 col('M'+[a,23]+'C'+[a,-3,b,-3,b,23]+'Q'+[b-2-j,50,b,77]+'C'+[b,103,a,103,a,77]+'Q'+[a+2+j,50,a,23]+'Z','Round off the nose and tail, then pull the waist in slightly.'),
 s[2],sign,seam(L(a+4,17,a+4,82,.6)+L(b-4,17,b-4,82,.6),'Place two fine pinstripes just inside the deck edge.')]
 }
 return [s[0],S('#c48b36',j%3===1?star(50,61,32,5+j,.86):O(50,61,23+j,31),'Suspend a '+(j%3===1?'faceted':'rounded')+' bezel from the chain.'),
 col(O(50,61,18+j,24),'Nest a polished stone inside the setting.'),
 sign,S('#fff9e6',ring(50,61,19+j*.6,9+j,(x,y)=>O(x,y,.9)),'Touch white into each setting around the centre.'),
 seam(N(16,k=>O(12+2.3*k,5+2.1*k,1.3)+O(88-2.3*k,5+2.1*k,1.3)),'Break the two chain strokes into small linked beads.')]
}
function figure(s,g,j){
 const G=g-50,[a,b,x,y]=poses[G][2][j],cx=50+(j%5-2)*(G+1)
 const skin=['#cd855e','#945536','#79412e','#c09370','#f0b789'][j%5]
 const dx=[0,1,2,-1,-2][j%5],hip=50-dx
 const H=G===2?16:17
 const limb=(x,y,X,Y,r,R)=>{
 const t=Math.atan2(Y-y,X-x),u=Math.sin(t),v=-Math.cos(t)
 return 'M'+[x+u*r,y+v*r]+'Q'+[x+v*r*2,y-u*r*2,x-u*r,y-v*r]+'L'+[X-u*R,Y-v*R]+'Q'+[X-v*R*2,Y+u*R*2,X+u*R,Y+v*R]+'Z'
 }
 const arm=(X,Y,k)=>{
 const A=cx+k*10,E=(A+X)/2+k*(Y<32?6:4),F=(Y+32)/2+4
 return limb(A,32,E,F,3.3,2.25)+limb(E,F,X,Y,2.2,1.45)+O(X,Y,2.2,3)
 }
 // Use the same foot targets as the original gesture study.
 const feet=s.slice(2,4).map(row=>{
 const path=row[2].split('M').pop().match(/-?\d+(?:\.\d+)?/g).map(Number)
 return [(path[2]+path[4])/2,(path[3]+path[5])/2]
 })
 const legs=feet.map(([X,Y],k)=>{
 const K=hip+(k?1:-1)*5,F=56,u=(K+X)/2+(G===2?7:dx*1.4),v=(F+Y)/2-1
 return limb(K,F,u,v,5,3)+limb(u,v,X,Y,3.4,1.9)
 })
 return [S(skin,O(cx,H,6.1,8)+B(cx-2.9,22,5.8,7),'Set the chin just above the shoulder line. Allow about six head lengths for the rest of the gesture.'),
 S(s[1][1],'M'+[cx-4,26,cx-11,29]+'Q'+[cx-15,33,cx-8,43]+'L'+[hip-10,58,hip+10,58,cx+9,40]+'Q'+[cx+15,29,cx+4,26]+'Z','Join shoulders and hips. '+(cx<hip?'Lean the rib cage to the left.':cx>hip?'Lean the rib cage to the right.':'Keep the weight centred.')),
 S('n',legs[0],s[2][0]),S('#42617a',legs[1],s[3][0]),
 S(skin,arm(a,b,-1),s[4][0]),S(skin,arm(x,y,1),s[5][0]),
 S('#362d30','M'+[cx-6,H+1]+'q-3 -12 7 -10q8 2 4 10l-2 -4l-8 1Z'+feet.map(([X,Y],k)=>O(X+(k?1:-1),Y,4.6,2)).join(''),'Wrap the hair over the crown. Turn the two shoes to follow the feet.'),
 ...s.slice(7),S(shadow,N(4,k=>L(hip-7,47+k*2,hip+6,49+k,.6))+L(cx-3,20,cx+3,20,.65),'Let folds gather over the waist. Indicate the face with a small shadow below the nose.')]
}
function portrait(s,g,j){
 const skin=s[2][1],w=20+(j*3+g)%7,h=74+j%4*2,shift=(j%5-2)*2,mid=50+shift
 const eyes=(fn)=>fn(mid-10)+fn(mid+10)
 const hair=['M24 45Q7 6 52 9Q84 4 77 64L65 86H23Z','M19 53Q9 15 42 9Q82 -5 83 52L72 85H22Z',ring(50,39,24,15,(x,y)=>O(x,y,10)),'M27 58Q8 14 47 12Q89 8 74 57Z'+O(53,12,14,10),O(26,25,15)+O(74,25,15)+O(50,39,29,27),O(50,39,29,30),star(50,34,32,14,.8),O(50,37,28,29)+O(78,50,13,31),O(50,35,28,27)+N(7,k=>O(25,41+k*7,6)+O(75,41+k*7,6)),O(50,41,41,38)]
 const style=g===56?j:(j*3+g)%10,y=46+j%3
 const face='M'+[50-w,40]+'C'+[50-w,11,50+w,10,50+w,40]+'Q'+[50+w,h-10,mid+5,h]+'Q'+[mid,h+3,mid-6,h]+'Q'+[50-w,h-10,50-w,40]+'Z'
 const bend=g===55?[6,0,-4,0,3,-3,9,-1,2,5][j]:2
 const brow=g===55?[1,-3,-4,1,0,4,2,3,-2,-1][j]:1
 const steps=[
 S(s[0][1],'M'+[4+j*1.45,97]+'Q'+[6+2*j,76+g%4,46+shift,72+g%5]+'Q'+[82-j,72+j%5,96-j*1.6,97]+'Z','Draw a sloping shoulder line. Keep a neck-width gap below the chin.'),
 S(skin,B(40,61,20,20)+O(50,79,10,5),'Bring the neck behind the jaw. Taper it into the opening of the shirt.'),
 S(['#302825','#775336','#533729','#2b2729'][j%4],hair[style],'Sketch the outer hair shape first. Mark the highest point and the widest pair of edges.'),
 S(skin,face,'Place the cheekbones about halfway down the face. Taper the jaw towards a chin '+(shift<0?'left of centre.':shift>0?'right of centre.':'on the centre line.')),
 S('#64351e50','M'+[50+w-2,39]+'Q'+[50+w-6,67,mid,h]+'Q'+[50+w+1,67,50+w-2,39]+'Z','Turn the cheekbone towards the jaw with a thin shadow. Blend its inner edge.'),
 S('#fff1d8',eyes(x=>almond(x,y,5,g===55&&j===3?.4:1.9)),'Space the inner eye corners about one eye width apart. Let the upper lid curve more strongly.'),
 S(dark,eyes(x=>O(x,y,1.8,g===55&&j===3?.4:1.9)+curve(x-5,y,x+5,y,g===55&&j===3?-1:-4,.55))+L(mid-16,y-6-brow,mid-5,y-6,1.55)+L(mid+5,y-6,mid+16,y-6-brow,1.55),'Set the irises against the upper lids. Angle the brows '+(brow>0?'down towards the nose.':'up towards the bridge.')),
 S('#703d3290','M'+[mid+1,46]+'l4 11 -4 2 -4 -2 4 -1Z'+O(mid-2,58,.95,.6)+O(mid+3,58,.95,.6),'Shade one side of the bridge. Leave the other edge to merge into the cheek.'),
 S('#913e3b',curve(mid-9,65,mid+9,65,bend,2.2)+(g===55&&[4,6,9].includes(j)?O(mid,66,5,4):''),'Place the mouth one third of the way from nose to chin. '+(bend>1?'Lift the corners above the centre.':bend<0?'Lower the corners.':'Keep the seam nearly straight.'))]
 if(g===57){
 const rx=[8,7,9,10,8,9,9,9,6,10][j],ry=[8,4,6,6,4,7,8,5,5,10][j]
 steps.push(S('#493738',eyes(x=>j===2?B(x-rx,y-ry,2*rx,2*ry):O(x,y,rx,ry))+L(mid-3,y,mid+3,y,1.5),'Bridge two frames over the nose. Align the rim centres with the pupils.'))
 steps.push(S(j===3?'#342f39':'#8ac5d4',eyes(x=>j===2?B(x-rx+1,y-ry+1,2*rx-2,2*ry-2):O(x,y,rx-1,ry-1)),'Leave a narrow border around the two lenses. Sweep a diagonal reflection across the glass.'))
 steps.at(-1)[1]+='63'

 const [outside,glass]=steps.splice(-2)
 // Reverse inner contours for open frames.
 outside[2]=eyes(x=>g===57&&j===2?'M'+[x-rx,y-ry]+'h'+2*rx+'v'+2*ry+'h-'+2*rx+'ZM'+[x-rx+1,y-ry+1]+'v'+(2*ry-2)+'h'+(2*rx-2)+'v-'+(2*ry-2)+'Z':O(x,y,rx,ry)+O(x,y,rx-1,ry-1).replaceAll('0 1 0','0 1 1'))+L(mid-2,y,mid+2,y,1)
 steps.push(outside,glass)
 }else if(g===58||g===59)steps.push(s[5])
 if(g!==58){
 const side=(j%2?1:-1)
 steps.push(S('#241c19ba',N(17,k=>{const x=50+side*(k-9);return 'M'+[x,17+k%4]+'q'+[side*7,1,side*(13+k*.25),8+k%4]+'q'+[-side*7,-6,-side*(13+k*.25),-7.5-k%4]+'Z'}),'Layer short swept strands over the hairline. Vary the gaps so the edge looks soft.'))
 }
 steps.push(S('#fff5dfab',eyes(x=>O(x-.6,y-.6,.58))+L(mid-1,52,mid-1,56,.7)+curve(mid-3,69,mid+3,69,1,.65),'Lift tiny matching reflections in the eyes. Catch the nose ridge and the lower lip with lighter strokes.'))
 return steps
}
function building(s,g,j){
 const G=g-60,T=[29,32,43,18,39,31,43,14,36,39][G]
 const height=[2,7,-4,9,-1,4,12,-3,6,1][j],top=T+height+(G===5?[-4,9,5,2,13,3,-10,7,-8,-8][j]:0)
 const width=[60,61,68,29,56,62,56,48,54,38][G]+[-5,6,-8,9,-4,0,5,-10,7,2][j]
 const X=43-width/2,R=X+width,t=83,side=[13,11,20,7,16,12,9,22,10,15][j],columns=1+j%3
 const edge=R+side,Y=top-6
 const cap=G===3?N(4,k=>B(X+k*width/4,top-6,width*.14,6)):G===0||G===7?B(X-2,top-4,width+4,6):G===8||G===5?'M'+[X-2,top]+'Q'+[43,top-27,R+2,top]+'Z':'M'+[X-4,top,43,top-16-j%5,R+4,top]+'Z'
 const bay=(x,y,w,h)=>j%3===1?'M'+[x,y+h]+'v-'+h+'q'+[w/2,-w,w,0]+'v'+h+'Z':B(x,y,w,h)
 const flank=G===8?5:Math.max(5,X-3)
 const post=L(flank,84,flank,51+j*2,1.3)
 const street=[
 [post+O(flank,49,4,6),'Place a globe lamp just outside the left wall. Align its foot with the threshold.'],
 [B(X-2,77,width+4,3)+B(X-4,82,width+8,3)+B(X-6,87,width+12,3),'Extend three shallow steps towards the viewer. Make the lowest the widest.'],
 [L(X,33,3,89,1)+L(R,33,98,89,1)+B(2,86,4,5)+B(96,86,4,5),'Stretch guy ropes to the two outer pegs. Check that both lines are taut.'],
 [B(X-7,60,7,23)+B(R,60,7,23),'Brace the tower with two low buttresses. Keep their outer faces vertical.'],
 [L(flank,87,flank,60,2)+O(flank,46,6,14),'Set a tall narrow tree beside the cottage, slightly higher than the door.'],
 [post+B(flank-4,51+j*2,9,6)+B(R-9,85,25,3),'Pair the entrance with a platform sign. Recede the far end of the platform.'],
 [N(5,k=>curve(6+k*15,92,25+k*15,93,2,.8))+L(3,91,3,68,2),'Break the reflections below the pilings with five horizontal ripples.'],
 [L(43,top,50,1,.9)+L(50,1,57,top,.9)+B(47,4,6,1),'Set two antenna supports on the roof. Meet at one point over the middle.'],
 [B(3,76,X,5)+B(R-1,76,99-R,5)+N(4,k=>B(4+k*3,64,1,17)+B(86+k*3,64,1,17)),'Extend the iron fence from both gateposts. Keep the spacing regular across the opening.'],
 [L(9,85,21,62,1.6)+L(21,62,30,85,1.6)+N(4,k=>B(5+7*k,73,2,14)),'Set a leaning timber brace and short fence below the sails.']
 ][G]
 const info=['projecting shop fascia','pediment','folded tent edge','parapet','roof ridge','curved canopy','gable','cornice','arch','mill cap'][G]
 const rows=G===7?3:1
 const lights=fn=>N(rows,k=>N(columns,v=>{const w=(width*.29)/columns;return fn(X+width*.08+v*w,top+8+k*14,w*.7,9)+fn(R-width*.08-v*w-w*.7,top+8+k*14,w*.7,9)}))
 const ledge=G===0?N(6,k=>'M'+[X+k*width/6,top+1]+'h'+width/12+'l-3 7h-'+width/12+'Z'):G===9?L(X-9,top-14,R+9,top+40,3)+L(R+9,top-14,X-9,top+40,3):G===6?N(4,k=>B(X+width*k/3,82,2,11)):G===1?N(4,k=>B(X+1+(width-5)*k/3,top,3,t-top)):G===4?B(X+width*.17,top-15,5,12):G===3?L(43,top,43,3,1)+'M43 3L57 6L43 9Z':B(X-2,81,width+4,4)
 return [S('t','M'+[X-5,t+1,edge,73,Math.min(99,edge+6),79,R+3,90]+'Z','Place the front baseline below centre. Project a shallow ground shadow towards the right.'),
 S(s[1][1],B(X,top,width,t-top),'Build a rectangle about '+(width/(t-top)).toFixed(1)+' times as wide as it is high. Mark the door axis before adding the side wall.'),
 S('#755743','M'+[R,top,edge,Y,edge,74,R,t]+'Z','Pull the two near right corners back by '+side+' units. Keep the distant vertical a little shorter.'),
 S('#694b3d','M'+[X,top,X+side,Y,edge,Y,R,top]+'Z','Join the back roof edge to the front. Check that all receding edges rise in the same direction.'),
 S('#9c5939',cap,'Construct the '+info+' over the front wall. Keep its centre above the doorway.'),
 S('n',G===8?'M'+[X+6,t]+'V56Q43 28 '+[R-6,56]+'V83Z':B(43-width*.1,t-22,width*.2,22),'Set a darker opening on the centre line. Leave wall visible on both sides.'),
 S('#345366',lights(bay),'Set '+columns+' window'+(columns>1?'s':'')+' on either side. Carry a level line across the lintels.'),
 S('#f9d999',lights((x,y,w,h)=>B(x+.45,y+1,Math.max(.6,w*.44),h-2)),'Inset a sliver of warm glass along the lit edge of each pane.'),
 S('#453932',ledge,['Drop short stripes over the front edge.','Align four columns under the roof.','Mark the tent base.','Fit a flag over the battlements.','Lift a chimney through the near roof slope.','Ground the entrance with a shallow stair.','Extend piles below the floor.','Broaden the footing.','Anchor the arch to its plinth.','Cross the arms on the front wall.'][G]),
 [s[5][0],light,s[5][2],'translate(168 '+(16+2.68*(top+5))+') scale(.268)'],
 S('#5437289c',N(3,k=>L(X+3,79-k*1.5,43-width*.11,79-k*1.5,.47)+L(43+width*.11,79-k*1.5,R-3,79-k*1.5,.47)),'Add shallow joints along the foundation. Stop the lines at the door jambs.'),
 S('#364c44',...street),
 S('#392b2188',N(6,k=>L(R+1,top+4+k*(t-top-5)/6,edge-1,Y+4+k*(74-Y-5)/6,.46)),'Run six fine courses along the shaded side. Compress the far end of each gap.')]
}
function vehicle(s,g,j){
 const G=g-70,h=[26,31,20,29,23,33,24,28,36,38][j],color=s[0][1]
 const job=['warning beacon','parcel rack','timber rack','raised cabin','weather housing','speaker pair','solar panel','signal mast','ventilated crate','rear spoiler'][j]
 const equipment=(x,y)=>[B(x-7,y-3,14,3)+O(x,y-4,4,3),B(x-11,y-6,20,6)+B(x-7,y-11,9,5),N(3,k=>B(x-12,y-3-k*2.4,23,2)),B(x-12,y-5,24,5)+O(x,y-5,6,4),O(x,y,10,7),O(x-4,y-4,4)+O(x+5,y-4,4),L(x-12,y-3,x+13,y-9,3)+B(x,y-6,2,7),L(x,y,x+3,y-15,1)+O(x+3,y-15,1.7),B(x-10,y-8,20,8),L(x-6,y,x-10,y-9,2)+B(x-15,y-10,18,2)][j]
 if([0,1,2,7,8].includes(G)){
 const top=G===8?27+h*.48:G===1?h-4:G===2?h-6:G===7?19+(j*7)%14:h,X=7+j%3*2,end=[59,64,51,56,61,68,53,65,58,49][j],r=[9,8,11,8,12,9,7,9,8,10][j]
 const wheels=fn=>fn(22+j%3)+fn(76-j%3)+(G===1?fn(45):'')
 const bus=G===2||G===7,roof=G===8?'M5 70L7 55L20 53L'+[31+j,top,end+4,top,80,54,94,58,96,70]+'Z':bus?'M5 70V'+(top+6)+'Q5 '+[top,13,top]+'H83Q95 '+[top,95,top+13]+'V70Z':G===1?B(X,top,end-X,69-top)+'M'+[end+2,67,end+2,37,80,37,94,53,94,67]+'Z':'M'+[X,70,X,top,end,top,84,52,95,55,95,70]+'Z'
 const window=bus?N(5+j%3,k=>B(12+k*74/(5+j%3),top+6,68/(5+j%3)-1,43-top)):G===8?'M'+[25,54,33+j,top+2,end+3,top+2,74,54]+'Z':'M'+[end+4,G===1?40:top+9,G===1?78:end+5,G===1?40:top+9,G===1?89:80,52,end+4,52]+'Z'
 return [
 S('t',O(52,81,43,3),'Plan the wheelbase along a horizontal ground line. Mark the front and rear contact points.'),
 S(color,roof,'Join the body to its roof at '+Math.round(top)+' percent of the study height. '+(bus?'Round the two highest corners.':'Check the forward slope above the bonnet.')),
 S('#393738',B(4,66,92,5),'Place the chassis just above the wheel centres. Keep the strip parallel to the ground.'),
 S('#365267',window,'Cut the glazing inside the roof contour. Leave a narrow frame where glass meets metal.'),
 S('#29282b',wheels(x=>O(x,72,r)),'Draw '+(G===1?'three':'two')+' wheels of radius '+r+' on the same axis. Keep their bottoms level.'),
 S('#b4aa93',wheels(x=>O(x,72,r*.65)),'Keep a tyre thickness of roughly one third of the radius around each hub.'),
 S('#4e5355',wheels(x=>dots(6,x,72,r*.4,1)+O(x,72,r*.16)),'Space six bolts around the smaller disc. Darken the axle.'),
 S('#39404b',G===2?B(2,80,96,2)+B(3,86,94,2)+N(9,k=>B(5+k*11,81,4,5)):G===7?B(58,46,12,20)+B(8,16+top,4,34-top):L(57,56,57,66,.75)+B(60,57,6,1.6),G===2?'Mark two level rails beneath the wheels and join them with short sleepers.':G===7?'Recess a passenger door between the rear axle and the front wheel.':'Place a door seam and a small horizontal handle below the glass.'),
 S('#51483f',equipment(G===8?37:26,top),'Fit the '+job+' to the roof. Align its support with the body below.'),
 ...s.filter(a=>a[0].includes('sign for')),
 S('#fff2cf',B(91,60,4,3)+L(X+4,top+2,end-3,top+2,.7),'Light the headlamp and skim a thin reflection across the roof edge.')]
 }
 const steps=s.map(a=>a.slice())
 if(G===4||G===9){
 const sign=steps[5]
 sign[3]='translate(189 146) scale(.24)'
 }
 if(G===3){
 steps[1][2]='M'+[3,45+j,96,48-j]+'Q'+[91,74,69+j,79]+'H'+(13+j)+'Z'
 steps[2][2]=B(13+j,h-6,42+j,56-h)
 steps[3][2]=N(3+j%3,k=>B(16+j+k*8,h-3,6,8))
 steps.push(S('#ebebd6',N(4,k=>curve(10+k*13,80+k%2*4,39+k*13,80+k%2*4,2,1)),'Cut a wake into four low arcs. Shorten their reflections beneath the hull.'))
 }else if(G===5){
 const R=15+j*1.35
 steps[3][2]='M6 41C'+[15,41-1.48*R,92,41-1.23*R,96,41]+'C'+[82,41+1.32*R,19,41+1.32*R,6,41]+'Z'
 steps.push(S('#54362777',N(5,k=>curve(8,41,94,41,(k-2)*R*.78,.4)),'Carry five long seams from nose to tail. Spread them widest over the full middle.'))
 }else if(G===6){
 const r=11+j*1.3
 steps[1][2]='M'+[50-r,43,25-j,77,50,67,75+j,77,50+r,43]+'Z'
 steps[2][2]='M'+[50-r,75]+'Q'+[38-j*2,22,50,3]+'Q'+[62+j*2,22,50+r,75]+'Z'
 steps.push(S('#45362e',B(50-r,73,r*2,4)+N(3,k=>B(43+k*6,77,4,4)),'Space three nozzles along the horizontal engine band.'))
 }else{
 const T=G===4?27+j*1.3:22+j
 steps[0][2]='M'+[48,57,5,T+6,5,T-15,10+j,T-15,20,T,55,39]+'Z'
 steps[1][2]='M25 42Q'+[65,15+j,82,37]+'Q103 54 79 60H51Q30 57 25 42Z'
 steps[2][2]='M61 34Q'+[80,29+j,89,50]+'H69Z'
 steps[3][2]=G===4?'M'+[40,51,12+j*3,76+j,36+j*2,76+j,64,51]+'Z':B(55,13+j,4,23-j)+L(10,12+j,96,16+j,2)
 steps.push(S('#473b38',N(3,k=>O(42+k*7,38,1.9,2.1)),'Follow the cabin axis with three small window openings. Match the curve of the nose.'))
 }
 return steps
}
function vista(s,g,j){
 const G=g-80,x=G===6?68-j*5:20+j*6,y=G===6?11+(j*3)%13:18+(j*7)%17
 const hill=(a,b)=>'M0 '+a+N(50,k=>'L'+[k*2+2,a+Math.sin(k*(.17+j*.02)+b)*8+Math.sin(k*1.8+j)*1.3+(j-4.5)*(k/24-1)])+'V100H0Z'
 const ridge='M0 65L'+[x*.4,38+j,x*.65,43,x,y,x+7,y+9,x+11,y+6,97-x*.2,52,100,42]+'V87H0Z'
 const sky=['#b7d3d7','#c3d3c4','#a6cbd7','#86c7d8','#e2ab7d','#b3d2ca','#a3bacb','#8eb8d6','#243252','#92cfd0'][G]
 const front=hill(74+j*.8,1+j)
 const pines=(height,offset)=>N(12,k=>{const a=4+8*k,h=height+7*Math.sin(k*2+j);return 'M'+[a,offset-h]+'l-5 14 3 -1 -6 13 4 -1 -6 16h20l-6 -16 4 1 -6 -13 3 1Z'})
 const sea=G===9||G===3||G===2||G===5
 const far=[ridge,pines(38,65),hill(53,j),hill(50,j),hill(57,j),hill(37,j),ridge,hill(49,j),ridge,hill(56,j)][G]
 const mid=[hill(65,j),hill(50,1+j),s[3][2],hill(61,j),hill(62,3+j),s[3][2],hill(58,j+1),hill(55,j),hill(59,j),O(50,74,42,11+j*.7)][G]
 const skyId=S(sky,B(0,0,100,100),'Set the skyline lightly first. Grade the sky from a deeper upper edge to a pale horizon.')
 const steps=[skyId,s[1],S(['#687f92','#43665a','#4c776a','#4d94ab','#b77445','#687567','#8096a9','#cedeeb','#353a57','#42899f'][G],far,'Break the distant '+['ridge','treetops','bank','waterline','dune','cliff','snow ridge','cloud edge','mountains','waterline'][G]+' into large unequal intervals. Keep the contrast low.')]
 if(G===0||G===6)steps.push(S('#eff5f5','M'+[x,y,x+7,y+9,x+11,y+6,x+18,y+14,x+9,y+11,x+5,y+16,x-2,y+8,x*.65,43]+'Z','Run snow down the steep faces. Follow the angles of the skyline instead of drawing a horizontal stripe.'))
 if(G===8)steps.push(s[3])
 steps.push(S(['#78875d','#304f3b','#87bcc8','#e9cca4','#d79354','#c1e5ed','#f1f6f7','#f0eeee','#293347','#7e9b61'][G],mid,['Raise a grassy shoulder in front of the peaks.','Unify the bases of the trees with a deep green slope.',s[3][0],'Curve the high tide mark across the shore.','Let a warmer dune overlap the first.','Widen the cascade at the foot of the cliff.','Sweep a snowbank across the valley.','Lift the nearest cloud bank above the horizon.','Darken the hillside below the stars.','Float a low grassy oval on the water.'][G]))
 if(!sea)steps.push(S(['#546548','#263f35','','','#aa6437','','#d8e6ef','#bccedb','#1d2435'][G],front,'Use a firmer contour for the nearest slope. Let it interrupt the lower edge of the distant one.'))
 const near=s.slice(4,7).map(r=>r.slice())
 near[0][1]='#38423954'
 steps.push(...near)
 const local=[
 [N(5,k=>'M'+[8+k*4,87]+'l2 -'+(5+k%3*3)+' 2 '+(5+k%3*3)+'Z'),'Add five conifers, with their roots set against the nearer slope.'],
 [N(8,k=>L(5+k*3,63,3+k*3,94,1.1)),'Pull a stand of dark slender trunks up the left bank. Let them lean towards the light.'],
 [N(5,k=>curve(18+k*9,88+k%3,35+k*9,89+k%3,1,.7)),'Break up the river with horizontal streaks downstream.'],
 [N(5,k=>O(68+k*5,89+(k%3)*2,2+k%2,1.3)),'Group five small pebbles by the water. Flatten each one towards the horizon.'],
 ['M8 91V68Q11 63 13 68V77H17V72H19V80H13V91Z','Break the dune with an upright cactus. Use the main building as a scale reference.'],
 [N(7,k=>L(39+k*3,27,36+k*4,48+k%3,1)),'Pull narrow streams down from the lip. Allow the middle ones to fall almost straight.'],
 [N(4,k=>'M'+[77+k*4,85]+'l3 -'+(12+k*2)+' 3 '+(12+k*2)+'Z'),'Place a stand of pointed firs on the snowbank. Overlap their lowest branches.'],
 [N(3,k=>'M'+[8+k*8,37-k*4]+'q2 -3 4 0q2 -3 4 0l-4 1Z'),'Add three distant birds with two short arcs per wing pair.'],
 [N(10,k=>L(38+k*3,80,41+k*3,85,.5)),'Hatch a short band beneath the landmark, facing away from the moon.'],
 [L(81,76,85,54,2)+fan(85,54,9,24,7),'Draw a leaning palm at the edge of the island. Pull the fronds down from its crown.']
 ][G]
 if(G===5)steps.splice(4,0,S('#f7faff',...local))
 else steps.push(S('#283d3b',...local))
 steps.push(S(G===8?'#e6b762':'#422e24a0',N(3,k=>B(28+k*17,85+(k*7+j)%9,2+j%4,.8)),'Repeat three small accents near the foreground. Vary the intervals rather than making a border.'))
 steps.push(S('#fff3d880',N(25,k=>{const X=3+(k*13+j)%89,Y=83+(k*7+j)%15;return sea?curve(X,Y,X+3+k%6,Y,1,.55):L(X,Y,X+1,Y-k%4,.6)}),sea?'Break the water reflections into short horizontal marks. Group the brightest under the light.':'Place short light strokes near the lower edge. Reduce their length as they recede.'))
 return steps
}
function fantasyStudy(s,g,j){
 const G=g-90,w=18+j*1.3,h=24+j,offset=5+j*2
 const steps=s.map(a=>a.slice())
 if([0,1,2,5].includes(G)){
 const r=G===0?30+j:23+j
 steps[1][2]=G===2?'M'+[50-w,27+j,50-w+7,19,50+w-5,19,50+w,27+j,50+w,79,50+w-6,87,50-w+6,87,50-w,79]+'Z':
 'M50 '+(57-h)+'C'+[50+r*1.5,57-h,50+w,57+h,50,57+h]+'C'+[50-w,57+h,50-r*1.5,57-h,50,57-h]+'Z'
 if(G===0){
 steps[0][2]=mirror(50,z=>'M50 56Q'+[50+z*35,10+j,50+z*46,22-j]+'l'+[-z*6,23+j,z*3,11,-z*15,-4,-z*4,10]+'Z')
 steps.splice(2,0,S('#895634',mirror(50,z=>'M'+[50+z*8,35]+'l'+[z*(8+j),-offset-5,-z*2,21]+'Z'),'Taper two swept horns over the brow. Match the angle of the wing spars.'))
 }
 if(G===1)steps[0][2]=N(4+j,k=>O(24+52*k/(3+j),40,8,16+(k*7+j)%19))
 if(G===5)steps[0][2]=L(39,40,30-offset,12+j,3)+L(61,40,70+offset,12+j,3)+O(30-offset,12+j,6)+O(70+offset,12+j,6)
 if(G===2)steps[0][2]=B(15-j,35,70+j*2,12+j)+L(50,8,50,26,3)+O(50,7,4+j*.24)
 steps.push(S('#342f3b9c',curve(43,53,57,53,4-j,.85)+N(6,k=>L(42+k*3,83,43+k*3,86,.55)),'Turn the mouth with a single curve. Shade short grooves beneath the emblem.'))
 }else if(G===3){
 steps[0][2]=B(41-j,9,18+2*j,35)+B(38-j,6,24+2*j,8)
 steps[1][2]='M'+[41-j,30]+'Q'+[13-j,34,50-w,76]+'Q50 97 '+[50+w,76]+'Q'+[87+j,34,59+j,30]+'Z'
 steps.push(S(glow,curve(33,42,36,71,8,1.8)+O(50,32,9+j,2),'Follow the left wall with a narrow glint and catch the meniscus above the label.'))
 }else if(G===4){
 steps[0][2]='M'+[17-j,44,30,18+j,54+j*3,5,53+j,21,83+j,44]+'Z'
 steps[1][2]='M'+[50-w,42,50+w,42,54+w,88,46-w,88]+'Z'
 steps.push(S(dark,B(43,72,14,17)+O(50-w+6,57,4)+O(50+w-6,57,4),'Align a low entrance beneath the sign. Balance two attic windows on either side.'))
 }else if(G===6){
 steps[0][2]=N(3+j%4,k=>B(11+k*68/(2+j%4),9+(k*13+j*2)%29,10,44))
 steps[1][2]='M'+[14-j,47,86+j,47,82,72,58,77+j,41,77+j,16,72]+'Z'
 steps.push(S('#efd290',N(3+j%4,k=>B(14+k*68/(2+j%4),15+(k*13+j*2)%29,4,6)),'Add staggered window lights just below the tower tops.'))
 }else if(G===7){
 steps[0][2]=O(50,44,29+j,19+j)
 steps[1][2]=B(21-j,40,58+2*j,36+j)
 steps.push(S('#754924',B(26-j,40,4,36+j)+B(70+j,40,4,36+j)+B(46,71,8,6),'Fasten two metal bands around the front. Set a keyhole plate between them.'))
 }else if(G===8)steps[1][2]=star(62,29,27,5+j,.48+j*.03)
 else{
 steps[0][2]='M'+[16-j,93]+'V44Q'+[16-j,6+j,50,3]+'Q'+[84+j,6+j,84+j,44]+'V93Z'
 steps[1][2]='M'+[24-j,89]+'V45Q50 '+(j-14)+' '+[76+j,45]+'V89Z'
 steps.push(S('#503b36',N(3,k=>B(12-j/2-k*2,87+k*3,76+j+4*k,2.5)),'Build three shallow steps. Widen each one towards the viewer.'))
 }
 return steps
}
function smallLife(s,g,j){
 if(g===8){
 const d=[18,9,16,20,15,10,17,20,8,23][j]
 const upper=(z)=>'M50 42Q'+[50+z*48,3+j,50+z*46,29+j]+'Q'+[50+z*41,53,50,50]+'Z'
 return [s[0],S(s[1][1],O(50,57,d,28+j%5),'Set an abdomen about '+(d/30).toFixed(1)+' times as wide as it is long.'),
 s[2],S(s[3][1],mirror(50,upper),'Arc the leading edges up from the shoulder joints. Keep the outer tips level.'),
 s[4],s[5],s[6],S('#45382d88',mirror(50,z=>N(5,k=>curve(50,43,50+z*(31+k*2.4),30+j+k*2,-7,.3))),'Fan delicate veins out from each hinge. Leave the gaps translucent.')]
 }
 if(g===9)return [...s,S('#27482caf',N(10,k=>curve(43+3*k,56,45+3*k,60,-2,.47)),'Build a broken row of small scales along the flank. Fade the last three into the shadow.'),S(light,O(21,41,1.5),'Catch a point of light above the pupil.')]
 if(g===18)return [...s,S('#f9f6ebbb',N(5+j,k=>curve(49,13,20+55*k/(4+j),44,-4,.6)),'Follow the bell with translucent ribs. Pull each one from the crown towards the rim.')]
 return [...s,S('#823f2888',ring(50,50,14,[5,5,5,5,5,16,12,6,14,10][j],(x,y)=>O(x,y,1.7)),'Shade beside the raised dots to turn them into small bumps.')]
}
const finish=[
 ['Follow the fur out from the eyes. Darken the underside of the muzzle and lift a few hairs along the top edge.','Check the width between the eyes against the nose. A flat face usually needs a softer cheek shadow.'],
 ['Blend the underside into the middle tone. Keep the surface facing the light paler and separate overlapping edges with short strokes.','Do the surface markings turn with the form? Shorten any that run flat across it.'],
 ['Deepen the overlaps at the base. Use lighter pressure towards each outer tip and leave narrow gaps for reflected light.','Follow one contour back to its join. Can you tell which part is in front?'],
 ['Keep the top light and soften the transition down the right side. Reserve the darkest tone for contact with the surface.','Is the base seated? A shadow detached from the object can make it float.'],
 ['Strengthen the underside of each projecting edge. Pull one narrow highlight along the surface facing the light.','Check the attachment points. Do the trim and decoration follow the form?'],
 ['Lay a light middle tone across the largest planes. Deepen the shadow beneath the chin and soften it towards the cheek.','Check the head angle against the shoulder line. Keep the shadow below the chin connected to the neck.'],
 ['Separate the lit front from the side wall by one clear value. Shade beneath the roofline with a finer, darker stroke.','Extend the receding lines in your mind. Do they agree on the direction of depth?'],
 ['Keep the upper edges bright. Use a short dark stroke where panels meet and lift a thin reflection from the smooth surfaces.','Compare the two ends of the vehicle. Are the attachments aligned with its main axis?'],
 ['Keep distant forms soft. Add contrast and shorter broken strokes to the nearest ground, leaving the sky quiet.','Which edge is sharpest? If the background dominates, soften its outline.'],
 ['Pick one light direction. Build shadow under the projecting parts and save a small bright edge around the focal detail.','Cover the brightest accent. Does the larger shape still read clearly?']
]
for(const meta of library){
 const i=meta.i,g=Math.floor((i-100)/10),j=i%10,s=lessons[i][3],shelf=Math.floor(g/10)
 originalGuides.set(i,s)
 const make=g<8?mammal:g<10?smallLife:g<14?bird:g<18?fish:g<20?smallLife:g<30?botany:g<40?food:g<50?objectStudy:g<55?figure:g<60?portrait:g<70?building:g<80?vehicle:g<90?vista:fantasyStudy
 const rows=make(s,g,j).map(r=>r.slice())
 // Colour studies of similar species also change stance or viewing angle.
 if(g<=7||g>=55&&g<=59){
 const pitch=g<=7?[0,-7,5,2,9,-4,6,-3,4,-9][(g+j)%10]:[-5,9,0,-3,6][g-55]
 if(pitch){
 const start=g<=7?0:2
 for(const a of rows.slice(start))a[3]='rotate('+pitch+' 200 150) '+a[3]
 rows[start][0]+=' Tilt the head '+Math.abs(pitch)+'° '+(pitch>0?'clockwise.':'anticlockwise.')
 }
 }
 if(g===45)rows[4][0]='Set the hands from the hub towards twelve and the indicated hour. Leave the minute marks uncovered.'
 const name=lessons[i][0]
 const lightSide=g>=60&&g<=69?'left':(g+j)%3===1&&g!==30&&g!==31?'right':'left'
 meta.light=lightSide
 meta.check=finish[shelf][1]
 const tonal=(g===8||g===9?'Use short tapered hatching behind the head and below each overlapping form. Leave a thin highlight along the top.':g===18||g===19?'Build a darker tone in the hollows. Use Lift on the raised tips to suggest light through water.':finish[shelf][0]).replace('right side',lightSide==='right'?'left side':'right side')
 const plan=S('none',B(5,5,90,90),'Place the '+name.toLowerCase()+'.')
 plan[4]='construction'
 const value=S('none',B(5,5,90,90),'Block in the middle tones of the '+name.toLowerCase()+'. Compare the two darkest shapes before filling them. Leave the top '+lightSide+' edges pale for the light.')
 value[4]='values'
 const tone=S('none',B(5,5,90,90),'Light from the upper '+lightSide+'. '+tonal)
 tone[4]='tone'
 if(g===30&&j===0)rows[4][1]='#a7232780'
 if(g===30&&j===1)rows[3][1]='#eff8a399'
 if(g===30&&j===2)rows[3][1]='#ffffce8c'
 if(g===70||g===71||g===77||g===78){
 const badgeRow=rows.find(a=>a[0].includes('sign for'))
 if(badgeRow&&g===78)badgeRow[3]='translate(187 162) scale(.29)'
 }
 const main=rows.findIndex(a=>a[1]!=='#17304855')
 if(main>=0)rows[main][0]=name+' · '+rows[main][0]
 meta.minutes=rows.length+(j<4?3:j<8?6:9)
 lessons[i][3]=[plan,...rows,value,tone]
}
}
