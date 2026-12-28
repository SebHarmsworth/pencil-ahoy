// Edition three uses the same flat paper and coloured shapes as Learn.
const earlierShapes=new Map(),priorStudies=new Map(),practiceSets=[]
;(()=>{
const oval=(x,y,r,h=r)=>'M'+[x-r,y]+'a'+[r,h,0,1,0,r*2,0]+'a'+[r,h,0,1,0,-2*r,0]+'Z'
const pair=(f)=>f(-1)+f(1)
const step=(ink,d,text)=>[text,colours[ink]||ink,d,'translate(66 16) scale(2.68)']
const brown='#442d2b',cream='#fff1d1',pink='#eb9078'
const smile=(x,y,r,h)=>'M'+[x-r,y]+'q'+[r,h*2,r*2,0]+'q'+[-r,h*2+4,-2*r,0]+'Z'
const eyes=(x,y,span,rest)=>pair(z=>rest?smile(x+span*z,y,5,2.5):oval(x+span*z,y,2.75,3.5))
// Each coloured paper shape has its own trace and drawing cue.
function redraw(name){
 const shape=(c,d,t)=>step(c,d,t)
 if(name==='Pelican')return [
 shape('#7baab4',oval(52,83,45,4),'Set a flat waterline just above the bottom of the box.'),
 shape('#faf3dd','M8 58 Q32 64 50 46 Q84 41 83 66 Q80 85 42 81 Q18 79 8 58Z','Sweep up from the pointed tail into a rounded floating body.'),
 shape('#fdf8e8','M52 63 C74 47 35 16 64 10 Q85 7 80 25 Q64 23 76 45 Q94 72 64 76Z','Draw a tall folded neck. Leave a narrow bend beneath the head.'),
 shape('#d97745','M73 22 L99 54 Q73 52 66 26Z','Drop the bill diagonally. Let the pouch sag below its straight upper edge.'),
 shape('#f8bc54','M70 20 Q76 15 81 23 L99 54Z','Lay a slim golden triangle over the top of the pouch.'),
 shape('#405567','M10 58 Q48 36 59 61 Q51 76 26 69 L34 65Z','Fold a dark wing back towards the tail. Cut a notch in the trailing feathers.'),
 shape('#a2b5b4','M23 55 Q45 41 58 57 Q46 54 42 61Z','Place a grey shoulder over the wing, keeping its dark lower edge visible.'),
 shape(brown,oval(69,17,2.2),'Place one small eye just above the hinge of the bill.')]
 if(name==='Mallard')return [
 shape('#76afb4',oval(50,76,44,3),'Draw a thin ripple about three quarters down.'),
 shape('#433a37','M25 59 L5 41 L14 62 L7 57 Q15 73 36 68Z','Point the tail feathers up to the left.'),
 shape('#c4b6a0',oval(47,59,33,16),'Overlap the tail with a broad oval twice as wide as it is tall.'),
 shape('#904937','M57 44 Q87 37 82 59 Q80 71 61 73 Q70 56 57 44Z','Wrap a russet crescent around the front of the breast.'),
 shape('#176657','M58 45 Q65 41 58 32 C53 12 84 13 82 31 L74 45Z','Round the green crown above the breast and tuck in the neck.'),
 shape(cream,'M58 44 L75 42 L76 46 L60 49Z','Separate the head and chest with a narrow white collar.'),
 shape('#f3ac35','M78 29 Q87 34 97 33 Q99 41 76 36Z','Extend the flat yellow bill to the right and curl its tip up slightly.'),
 shape('#514940','M15 61 Q41 39 57 56 Q50 70 15 61Z','Taper the wing towards the tail. Keep its lower edge nearly level.'),
 shape('#4267aa','M24 59 L43 57 L46 62 L29 63Z','Add a small blue feather panel near the back.'),
 shape(brown,oval(73,26,2.1),'Set the eye slightly above the bill.')]
 if(name==='Pharmacy')return [
 shape('#dcaa81','M22 29H78V90H22Z','Build a narrow two-storey shop around the vertical centre line.'),
 shape('#385d63','M17 24H82V32H17Z M18 86H83V92H18Z','Project the cornice and doorstep beyond the walls by the same amount.'),
 shape('#fff2cf','M30 36H45V53H30Z M55 36H70V53H55Z','Leave one window width between the upper windows.'),
 shape('#336960','M26 60H50V86H26Z M54 60H74V80H54Z','Set a tall door on the left and a square display on the right.'),
 shape('#95cfc3','M29 63H47V76H29Z M57 63H71V77H57Z','Inset the glass, leaving a dark frame around each opening.'),
 shape('#33836a','M43 6H57V15H66V28H57V37H43V28H34V15H43Z','Centre a green cross above the roof. Give each arm the same thickness.'),
 shape(cream,'M49 12H52V20H60V23H52V31H49V23H40V20H49Z','Repeat the cross in white inside the green sign.')]
 if(name==='Dingo')return [
 shape('#c77336','M15 42 L13 6 Q30 9 38 27 Q51 21 62 27 Q75 9 87 6 L85 42 Q91 63 63 80 L50 94 L37 80 Q9 63 15 42Z','Start with two tall pointed ears. Narrow the cheeks down to a long chin.'),
 shape('#693b2b','M20 33 L18 13 L32 29Z M80 33 L82 13 L68 29Z','Inset a smaller dark triangle in each ear.'),
 shape(cream,'M15 51 Q44 60 50 81 Q56 60 85 51 Q81 77 50 94 Q19 77 15 51Z','Draw two pale cheek patches meeting low on the muzzle.'),
 shape('#e19956','M50 36 L65 73 L50 84 L35 73Z','Taper the bridge of the nose between the eyes.'),
 shape(brown,'M23 42 Q35 39 40 50 Q28 53 23 42Z M77 42 Q65 39 60 50 Q72 53 77 42Z','Angle the almond eyes down towards the nose.'),
 shape(brown,'M39 73 Q50 69 61 73 Q50 91 39 73Z','Round the corners of the triangular nose.'),
 shape(cream,oval(32,45,1.6)+oval(67,45,1.6),'Place a fleck of light on the same side of each eye.')]
}
function pet(id,rows){
 const j=id%10,g=Math.floor(id/10)
 const base=rows[0][1],cat=g===0||[31,35,40,42,46,60,63,68].includes(id)
 const w=29+((id*7+g)%9),h=25+id%6,y=53,span=12+id%5
 const rest=[0,3,7].includes(j),snout=cat?9:g===5?7:11
 const old=originalGuides.get(id+100)
 const ear=old[0].slice()
 const extras=old.filter(r=>/horn|antler|tusk|trunk|stalks|curls|chisel|nostrils/.test(r[0]))
 const point=[0,1,2,3,4,6,7,8,9,11,13,18,19,31,35,36,64,68,74].includes(id)
 if(point){
 const tip=6+j%4*3
 ear[2]=pair(z=>'M'+[50+z*9,33]+'Q'+[50+z*18,tip+3,50+z*34,tip]+'Q'+[50+z*38,29,50+z*30,49]+'Z')
 ear[0]='Draw two softly pointed ears. Keep the tips a little wider apart than the eyes.'
 }
 const face='M'+[50-w,52]+'C'+[50-w,52-h*.36,50-w*.67,52-h,50,52-h]+'C'+[50+w*.67,52-h,50+w,52-h*.36,50+w,52]+'C'+[54+w,79,69,83,50,83]+'C'+[31,83,46-w,79,50-w,52]+'Z'
 const a=[ear]
 if(point)a.push(step('#ce7660',pair(z=>'M'+[50+z*17,33]+'L'+[50+z*31,14+j%4*3,50+z*29,40]+'Z'),'Nest a smaller warm triangle in each ear. Leave a border of fur.'))
 a.push(...extras.filter(r=>/horn|antler|stalks/.test(r[0])),step(base,face,'Round the forehead between the ears, then widen the cheeks before curving under the chin.'))
 const marking=old.find(r=>/stripe|patch|blaze|spots|mask|tuft|lower half|brow|bars/.test(r[0]))
 if(marking&&id!==0){
 const m=marking.slice()
 if(/patch|mask/.test(m[0]))m[1]='#8d594785'
 a.push(m)
 }else a.push(step('#b5542e','M34 28L42 39L40 26L50 38L56 26L59 38L67 29Q52 21 34 28Z','Taper three short ginger stripes towards the eyes.'))
 a.push(step(cream,pair(z=>oval(50+z*(snout*.52),66,snout,8.5)),'Overlap two small cream ovals below the eye line for the muzzle.'),
 step(brown,eyes(50,51,span,rest),rest?'Curve two sleepy eyelids like little smiles.':'Place two dark oval eyes the same distance from the centre.'),
 step('#f2977b99',pair(z=>oval(50+z*(span+5),59,4.6,2.6)),'Dab a soft peach oval under each eye.'),
 step(brown,id===70?oval(50,61,8,12):'M45 61Q50 59 55 61Q53 66 50 66Q47 66 45 61Z'+smile(46,66,4,2)+smile(54,66,4,2),'Place the nose where the muzzle ovals meet. Curl two small smile lines beneath it.'))
 if(!rest)a.push(step('#fffaf2',pair(z=>oval(49+z*span,50,1)),'Leave one tiny glint near the top of each eye.'))
 if(cat)a.push(step('#604235',pair(z=>'M'+[50+z*14,66]+'l'+[z*22,-4,-z*22,5]+'ZM'+[50+z*14,70]+'l'+[z*19,3,-z*19,-2]+'Z'),'Flick two whiskers out from each cheek.'))
 a.push(...extras.filter(r=>!/horn|antler|stalks/.test(r[0])))
 return a
}
function face(id){
 const j=id%10,g=Math.floor(id/10),old=originalGuides.get(id+100)
 const w=23+(id*7+g)%6,x=50+(j%3-1)*1.5
 const crown=7+Math.floor((id-550)/6)*1.55, volume=2+(j%4)*2
 const arch=g===55?[3,1,-1,2,0,-1,4,1,2,0][j]:2.4
 const closed=g===55?[0,3,6,8].includes(j):j%5===2
 const a=[old[0],step(old[2][1],'M42 63H58V79Q50 90 42 79Z','Join the shoulders to the head with a short neck and a rounded collar.'),old[1],
 step(old[2][1],oval(50,49,w,29)+pair(z=>oval(50+w*z,52,4,5)),'Sweep from the round forehead into the chin. Fit the ears halfway down.'),
 step(old[1][1],'M'+[50-w,42]+'Q'+[50-w-volume,crown,50,crown]+'Q'+[50+w+volume,crown,50+w,42]+'Q'+[60+j,39,55+j,26]+'Q'+[47,39,50-w,42]+'Z','Curve the fringe to one side and leave the brow clear.'),
 step(brown,eyes(x,49,10,closed),closed?'Give the eyes a relaxed curve.':'Dot in the two eyes an eye width below the fringe.'),
 step('#f18b7388',pair(z=>oval(x+15*z,56,4.3,2.4)),'Add two small warm cheeks.'),
 step('#873e36',g===55&&[4,6,9].includes(j)?oval(x,64,4,4+j%3):smile(x,63,6,arch),'Centre the mouth below the eyes. Change its curve to show the expression.')]
 if(g===57){
 const r=7+j%4,h=4+j%5
 a.push(step('#443738',pair(z=>oval(x+z*10,49,r,h)+oval(x+z*10,49,r-1.35,h-1.35).replaceAll('0,1,0','0,1,1'))+'M'+[x-3,48]+'h6v1.5h-6Z','Circle the eyes with two matching frames and join them with a bridge.'))
 }else if(g>=58)a.push(old[5])
 if(g===55)a.push(step(brown,'M'+[x-15,42]+'l10 '+(j===2?-3:j===5?3:0)+'v1.3l-10 '+(j===2?3:j===5?-3:0)+'ZM'+[x+5,42]+'l10 '+(j===5?-3:j===2?3:0)+'v1.3l-10 '+(j===5?3:j===2?-3:0)+'Z','Tilt the brows gently to bring out the expression.'))
 const tilt=(j-4.5)*2.4+(g-57)*1.7
 return a.map(([tip,ink,path,tr])=>[tip,ink,path,tr+" rotate("+tilt+" 50 52)"])
}
// Face half-width, cheek half-width, crown, chin, jaw half-width.
// The profile follows the named breeds and species in each ten-subject set.
const headProfiles=[
 [[31,34,23,82,16],[29,30,25,85,11],[32,43,21,85,24],[26,31,26,89,8],[30,35,20,81,19],[34,38,18,87,24],[28,32,20,83,14],[33,41,20,92,18],[23,33,28,81,7],[32,41,29,81,20]],
 [[28,33,22,88,17],[29,39,27,82,12],[29,28,19,88,17],[31,38,23,90,10],[34,39,17,85,28],[26,32,23,89,21],[26,29,19,88,14],[34,41,21,95,27],[21,25,17,94,9],[23,27,22,93,12]],
 [[32,34,18,88,21],[35,40,23,84,26],[30,34,21,88,13],[23,26,24,96,15],[26,27,14,96,13],[25,29,20,94,9],[22,28,18,87,16],[38,40,20,90,23],[37,36,17,91,21],[29,29,23,93,18]],
 [[35,40,17,91,22],[26,41,27,87,6],[29,43,25,82,13],[24,27,19,88,10],[31,36,18,90,15],[30,39,21,86,16],[23,31,22,83,14],[32,33,18,96,23],[25,28,21,84,12],[33,38,21,88,20]],
 [[30,35,19,86,18],[22,26,17,95,14],[27,32,21,85,12],[36,35,15,84,16],[21,24,20,93,14],[27,29,22,90,11],[32,36,16,87,15],[22,26,20,87,8],[32,39,21,91,22],[26,31,19,93,16]],
 [[31,45,23,89,23],[22,27,25,82,8],[36,42,17,87,28],[23,30,22,83,11],[32,42,26,90,22],[24,27,25,88,9],[32,39,19,90,22],[26,31,26,83,17],[27,32,20,85,15],[24,34,23,86,13]],
 [[34,40,18,84,19],[36,41,18,95,24],[26,30,21,93,13],[29,34,20,87,14],[30,37,23,94,10],[26,28,19,91,11],[32,43,27,86,20],[24,26,17,95,14],[31,39,24,87,16],[30,33,22,89,16]],
 [[35,40,19,88,24],[23,25,22,92,11],[21,26,25,89,12],[36,43,19,91,28],[27,32,21,90,13],[25,35,23,86,10],[31,34,25,89,18],[27,38,29,80,9],[32,42,23,87,17],[27,31,23,85,11]]
]
function profile(id,shapes){
 const [b,c,t,y,j]=headProfiles[Math.floor(id/10)][id%10]
 const head=shapes.find(r=>r[0].startsWith('Round the forehead'))
 const side=z=>[50+z*b, t,50+z*b,38,50+z*c,54]
 head[2]='M50 '+t+'C'+side(1)+'C'+[50+c,72,50+j,y,50,y]+'C'+[50-j,y,50-c,72,50-c,54]+'C'+[50-b,38,50-b,t,50,t]+'Z'
 head[0]=(c-b>=8?'Flare the cheeks out beyond the temples. ':'Curve the forehead down into the cheeks. ')+(j<14?'Taper both sides towards a narrow chin.':j>21?'Keep the base broad with a shallow chin curve.':'Round the jaw into a soft U below the muzzle.')
 const eyes=shapes.find(r=>/sleepy eyelids|dark oval eyes/.test(r[0]))
 if(eyes&&[1,3,13,19,30,35,38,40,45,48,58,61,64,78].includes(id)){
 eyes[1]='#25191b'
 const k=shapes.indexOf(eyes),span=12+id%5
 shapes.splice(k,0,step('#e6bf90',pair(z=>oval(50+z*span,51,6,5)),'Leave a small warm patch around each eye so it stands out against the darker fur.'))
 }
 if(y>=90){
 for(const row of shapes)if(/muzzle ovals|two small cream|whiskers|chisel/.test(row[0]))row[3]+=' translate(0 5)'
 }
}
function vistaProfile(id,shapes){
 const j=id%10
 if(id<880){
 const cloud=(x,y,w)=>oval(x,y,w,w*.7)
 shapes[2][2]=cloud(12,55,14)+cloud(28,46,16)+cloud(45,33+j,21)+cloud(68,44,18)+cloud(89,53,13)+'M0 55H100V85H0Z'
 shapes[2][0]='Stack overlapping cloud domes. Lift the largest dome just left of centre and tuck two lower ones against it.'
 }else{
 const h=25+j*2
 shapes[2][2]='M0 35 Q18 65 35 61 T69 '+h+' Q88 12 100 31 V90 H0Z'
 shapes[2][0]='Sweep down from the left into a deep valley. Raise the right side into a high rounded bluff beneath the stars.'
 shapes[1][2]='M22 7 A12 12 0 1 0 33 26 A14 14 0 0 1 22 7Z'
 shapes[1][0]='Nest a crescent moon high on the left. Pull the inner curve towards the outer one at both tips.'
 }
}
for(const {i} of library){
 const id=i-100,rows=lessons[i][3]
 priorStudies.set(i,rows)
 let shapes=rows.slice(1,-2).map(r=>r.slice())
 if(id<80)shapes=pet(id,shapes)
 if(id>=550&&id<600)shapes=face(id)
 if(id>=900&&[90,91,92,95].includes(Math.floor(id/10))){
 const eye=shapes.findIndex(r=>r[0].includes('two equal eye'))
 if(eye>=0)shapes.splice(eye,2,step(brown,eyes(50,42,11,id%3===0),'Add two little eyes above the badge.'),step(brown,smile(50,49,4,2),'Curve a smile between the eyes and the badge.'))
 }
 const fresh=redraw(lessons[i][0])
 if(fresh||id<80||id>=870&&id<890){
 earlierShapes.set(i,[rows[0].slice(),...shapes, ...rows.slice(-2).map(r=>r.slice())])
 shapes=fresh||shapes.map(r=>r.slice())
 if(!fresh&&id<80)profile(id,shapes)
 if(id>=870&&id<890)vistaProfile(id,shapes)
 }
 const paper=tonesFor(id)
 for(const r of shapes){
 if(r[1]==='#342c2b')r[1]=brown
 if(r[1]==='#fff4d9')r[1]=cream
 }
 const plan=rows[0].slice(),values=rows.at(-2).slice(),finish=rows.at(-1).slice()
 values[0]='Fill the large shapes first. Use '+paper+' as the paper colour and leave the lightest details clear.'
 finish[0]='Compare the finished shapes. Sharpen the edge where two colours meet, then soften or erase any leftover construction marks.'
 lessons[i][3]=[plan,...shapes,values,finish]
}
function tonesFor(id){return ['cream','pale green','sky blue','peach','blush pink'][id%5]}
// Keep the original exercise IDs readable in old sketchbooks.
const rotation=[[13,2,8,6],[0,4,11,10],[1,5,9,6],[7,12,3,8],[13,4,9,10],[0,2,11,6],[1,12,5,10],[7,3,8,6],[13,5,2,11],[0,12,9,8],[1,4,3,6],[7,5,11,10],[13,12,8,9],[0,4,2,10]]
rotation.forEach((ids,k)=>{
 const moves=ids.map(n=>drills[n])
 const i=lessons.length,labels=moves.map(m=>lessons[m.i][0])
 const steps=moves.map(({i,action,check},r)=>[labels[r]+' · Row '+(r+1)+'. '+action+' '+check,'none',lessons[i][3][0][2],'translate(32 '+(r*72+1)+') scale(3.35 2.7)'])
 lessons.push(['Daily four · '+(k+1),'Pen warm-up','Pen',steps])
 const mix={i,labels,check:'Compare the spacing in each row. Which stroke feels easier today?'}
 drillInfo.set(i,mix)
 practiceSets.push(mix)
})
})()
