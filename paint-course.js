const paintChapters=['First washes','Shape and colour','Layered views','Edges and light','Depth and distance','Texture studies','Complex forms','Fine brushwork','Light and atmosphere','Grand panoramas']
const paintOrder=[]
function buildPaintCourse({many,P,oval,pine,ridge,dabs,clouds,foliage,full,random}){
 const originals=[...paintings.values()]
 const palettes=[
 '76b7d2 fde9b7 92a77a e5c467 648054 233f38 fff3ce',
 'c16758 ffd596 c57554 f2ac60 9d483b 4d2940 ffe2a0',
 '659bb7 ffe3bf 788ba1 6cb9bb 205571 132f48 fff5da',
 '87aeae ffe2a7 b8ab69 d7ad4a 668342 283d32 fff0be',
 '879dc6 ffe4db b2b9d2 fffafa 99b2ce 283957 ffffff',
 'a27089 ffc895 937994 8fadc4 365572 20364b ffe1ac',
 '307eb1 ffdb9f 60928e 60e1ca 157c91 103e47 fff8ca',
 'c57776 ffd791 986577 d49188 493f6b 25233e ffe7a1',
 '101444 6594aa 424770 507a97 1a2355 0e1536 c4fff3',
 '343c76 ffac70 966281 779eb2 283956 121f36 ffdb94'
 ].map(s=>s.split(' ').map(x=>'#'+x))
 const names=['Lone pine','Wind grass','Wildflowers','Twin spires','Flight path','Old fence','Trail marker','Stone cairn','Timber hut','Watchtower']
 const places=['Amber Downs','Copper Mesa','Salt Bay','Clover Vale','Frost Glen','Eagle Pass','Coral Strand','Lantern Quay','Aurora Sound','Summit Reach']
 for(let level=1;level<=100;level++){
 const c=Math.floor((level-1)/10),j=(level-1)%10
 let item
 if(level>=58&&level<=60)item=originals[level-58]
 else{
 const blend=(a,b,t)=>'#'+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-t)+parseInt(b.slice(k,k+2),16)*t).toString(16).padStart(2,'0')).join('')
 const [base,haze,far,ground,deep,dark,lit]=palettes[c]
 const weather=['#ec7f53','#598da5','#da789a','#676298','#f2b348','#587477','#817aa0','#25325d','#ff9251','#453366'][j]
 const sky=blend(base,weather,c===8?.23:.62),glow=blend(haze,weather,.26),light=blend(ground,weather,.22)
 const i=lessons.length,steps=[],title=names[j]+' at '+places[c]
 const add=(label,color,size,d,tip,end='',tool='Paint')=>steps.push([tip,color,d,'',label,size,end,tool])
 const h=140+(level*17)%44,x=level%2?80+j*8:324-j*9,y=36+(level*13)%47
 const side=x<200?'left':'right',water=[2,5,6,7,8,9].includes(c)
 const peak=112+j*16,count=level+3
 add('Sky wash',sky,100,full,'Sweep across the page from the top. Blend into '+(c===8?'cool blue':'a warmer tint')+' as you move down. Keep the strokes horizontal.',glow)
 add('Horizon glow',glow,95,'M0 40H400V'+h+'H0Z','Glaze the lower sky. Start at the horizon and ease off the pressure as you work upwards.','','Wash')
 add('Cloud edges',c===8?'#64709f':lit,32,clouds(7,19+j*6,55+j*10)+clouds(219+j*7,65-j*5,148-j*9),'Tap two banks of cloud. Build rounded tops with the corner of the fan and flatten the undersides. Leave clear sky in between.','','Fan')
 if(c>=8){
 add('Star field','#fff9df',4,many(level,k=>oval(random()*400,random()*88,.35+random())),'Dot faint stars into the upper sky. Cluster a few pinpoints and leave irregular spaces between groups.')
 if(c===8)add('Aurora','#71d5bd',27,'M0 15Q130 114 231 40T400 52Q338 9 223 65T0 15Z','Pull a ribbon of green across the stars. Feather short vertical strokes up from the lower edge. Keep the bend luminous.','#38588a','Wash')
 }
 add(c===8?'Moon':'Sun',lit,65,oval(x,y,23-j), 'Set a clear disc on the '+side+' above the horizon. Rotate your wrist to close the curve. Check that its width matches its height.')
 if(c>=2)add('Hazy distance',far,52,ridge([[0,h-48],[80,h-28],[peak,h-38-j*4],[256,h-32],[342,h-62],[400,h-38]],h,3+c),'Join five distant slopes in one muted colour. Lose their lower edges in haze and keep the highest point near the middle.',glow)
 if(j===2||j===8){
 const u=x<200?298:84
 add('Balloon silk','#be4841',19,'M'+P(u,81)+'c-5 -9 -21 -17 -21 -33a21 21 0 0 1 42 0q0 14 -21 33Z','On the side opposite the sun, round the crown of a hot air balloon. Pinch its lower edges together just above the hills.')
 add('Silk stripes',lit,7,'M'+P(u,81)+'q-19 -41 0 -54q-7 10 0 54ZM'+P(u,81)+'q19 -41 0 -54q7 10 0 54Z','Bow two narrow stripes away from the centre. Bring their ends together at the top and bottom.')
 add('Basket',dark,6,'M'+P(u-4,82)+'h8l-1 6h-6Z','Suspend a tiny basket below the envelope. Make the base a touch narrower than the rim.')
 }
 if(j===5||j===7){
 add('Rain veil','#b9cbd6',5,many(35+c*4,()=>{const X=random()*390,Y=random()*70;return 'M'+P(X,Y)+'l-13 35 11 -34Z'}),'Let fine diagonal rain strokes fall across the upper sky. Keep the slant parallel but vary the starting heights.','','Wash')
 }
 if(j===3||j===9){
 add('High cirrus',glow,10,many(6,k=>'M'+P(24+k*22,18+k*6)+'q75 -12 158 -7q-58 -1 -158 7Z'),'Pull wisps of high cloud into the wind with the edge of the brush. Thin each arc until the end disappears.','','Wash')
 }
 if([4,5,8,9].includes(c)){
 add('Broken skyline',deep,40,ridge([[0,h-17],[44+j*4,94],[99,115+j*3],[peak,47],[peak+21,76],[peak+36,71],[314,121],[365,96],[400,h-14]],h,9),'Build a triangular summit slightly '+(peak<200?'left':'right')+' of centre. Break one slope with a smaller saddle. Pull colour down to the valley floor.',dark)
 add('Snow planes',lit,16,'M'+P(peak,46)+'l21 29 15 -5 31 38 -36 -20 3 12 -27 -30 -16 26 3 -24 -25 13Z M'+P(44+j*4,93)+'l22 18 -22 -7 -16 6Z','Cut light into the peak in angular wedges. Leave a dark fork near the summit and echo the same light on the smaller peak.')
 if(c>=5)add('Rock fractures',far,6,dabs(peak-25,94,66,21,count,6),'Drag a broken edge across the rock below the snow. Keep each mark short and let shadow show between groups.','','Fan')
 }else if(c===1){
 add('Sandstone walls',far,37,'M0 '+h+'V116L69 99L80 72H'+peak+'l12 42 38 10 18 -29 51 -2 21 27 60 7V'+h+'Z','Block in two mesas. Alternate flat tops, steep drops and shallow rubble slopes. Keep the base level.')
 add('Canyon shade',deep,21,'M80 72L62 128L18 140L69 99ZM'+P(peak,72)+'l12 42 38 10 -54 3Z','Darken the steep cuts with tapered vertical strokes. Leave the broad sandstone face warm.')
 }else{
 add('Rolling ridge',c===0?far:deep,55,'M0 '+(h-28)+'Q'+(48+j*17)+' '+(h-61-j*7)+' '+(146+j*16)+' '+(h-33)+'T400 '+(h-62+j*5)+'V'+h+'H0Z','Sweep a long curve over the '+(peak<200?'left':'central')+' hill. Dip into the valley and lift again at the right edge. Fill to the horizon.')
 }
 if(c>=4){
 const evergreen=(X,Y,H)=>'M'+P(X,Y-H)+'l'+P(-H*.24,H)+P(H*.48,0)+'Z'
 add('Tree line',dark,14,many(30+c*3,k=>evergreen(400*k/(29+c*3),h,9+random()*32)),'Tap a distant fringe of trees along the bank. Vary the heights in groups and leave narrow gaps for mist.','','Fan')
 }
 add(water?'Open water':'Ground wash',light,96,'M0 '+h+'H400V300H0Z',water?'Run a steady horizontal edge along the far bank. Blend into deeper water at the bottom.':'Cover the ground below the hills. Pull the deeper colour upwards from the bottom corners, keeping the far field pale.',deep)
 if(water){
 add('Light track',lit,13,many(24+j*3,()=>{const t=random();return oval(x+(random()-.5)*(22+t*62),h+3+t*72,2+random()*11,.8)}),'Stack broken horizontal glints directly below the disc on the '+side+'. Widen the reflection towards you.')
 add('Current',glow,8,dabs(4,h+7,372,224-h,count,18),'Skim thin horizontal ripples over the water. Keep more space between the strokes closest to you.')
 }else if(c>0){
 add('Winding trail',glow,32,'M'+P(peak,h)+'C25 218 360 199 123 300H230C377 204 53 210 '+P(peak+5,h)+'Z','Begin with a narrow gap at the foot of the hills. Swing the trail left then right and widen it sharply as it reaches the bottom.')
 }
 if(c===3||c===4||c>=7){
 const town=c>=7,n=town?8+c:3
 const houses=Array.from({length:n},(_,k)=>[20+k*(town?360/n:38),h+1,11+random()*23])
 add('Distant roofs',dark,14,houses.map(([a,b,r])=>'M'+P(a,b)+'v-'+r+'l10 -9 11 9V'+b+'Z').join(''),'Start at the far left. Join narrow rectangles to pitched roofs along the bank. Vary the heights while keeping the bases aligned.')
 add('Lit windows','#ffd38a',5,houses.map(([a,b])=>'M'+P(a+5,b-9)+'h3v5h-3ZM'+P(a+13,b-9)+'h3v5h-3Z').join(''),'Use the tip of the brush for pairs of small windows. Align their lower edges and leave the roofs dark.')
 if(town)add('Window reflections','#ffc174',5,houses.map(([a,b])=>dabs(a+3,b+4,11,24,7,5)).join(''),'Drag broken gold marks down from each pair of windows. Interrupt the columns with bands of water.')
 }
 if(c>=6){
 const a=x<200?272:109,b=h+38
 add('Hull and mast',dark,8,'M'+P(a-31,b)+'h62l-11 9h-39ZM'+P(a,b)+'v-62h2v62Z','Float a shallow hull opposite the light track. Raise a fine straight mast twice the length of half the hull.')
 add('Wind in the sails',lit,15,'M'+P(a-3,b-4)+'v-54q-9 32 -27 54ZM'+P(a+5,b-4)+'v-45l23 45Z','Paint a curved sail left of the mast and a straight triangular sail to its right. Leave a slim gap above the hull.')
 add('Wake',light,5,'M'+P(a-55,b+10)+'q51 4 94 -2q-35 10 -94 2Z','Slide a pale crescent just beneath the keel. Taper both ends to settle the boat into the water.')
 }
 if(c===9){
 add('Near headland',dark,42,'M400 113L342 135L326 167L305 175L292 213H400Z','Cut a rocky spur into the right bank. Drop two steep faces separated by a short ledge.')
 add('Ledge light',glow,9,'M400 113L342 135L326 167L351 141ZM305 175L292 213L314 181Z','Catch the two upper edges with narrow warm wedges. Keep the cliff face in shadow.')
 add('White water',lit,7,dabs(276,212,115,10,58,12),'Scatter foam where the cliff meets the lake. Let a few flecks drift past the foot of the rock.','','Fan')
 }
 const a=x<200?312:84,b=267
 add('Near bank',dark,68,'M0 '+(208+j*3)+'Q'+P(a,276)+'400 '+(239-j*3)+'V300H0Z','Pull a dark bank from corner to corner. Keep its centre low to frame the view. Fill solidly down to the bottom edge.')
 if(c===6){
 add('Curved palm',dark,20,'M0 282Q26 95 71 79Q28 132 18 282Z','Lean a tapering trunk over the left edge. Bend the upper third towards the sky.')
 add('Palm fronds',dark,11,many(9,k=>'M71 79q'+P((k-4)*12,-60+random()*50)+P((k-4)*19,k%3*28-24)+'Q'+P(64+(k-4)*10,51)+'71 79Z'),'Fan arching leaves out from one point at the top. Let the outer fronds hang lower than the inner pair.')
 }
 const obj=(d)=>'M'+P(a,b)+d
 const subject=[
 [pine(a,b,119),'Pull a trunk up from the bank. Tap branches outwards in tiers, widening towards the base.'],
 [many(17,k=>obj('q'+P(k*2-26,-51)+P(k*4-24,-48-random()*64)+'l-3 37Z')),'Flick a fan of grass up from one root. Vary the blade lengths and bend the tips with the wind.'],
 [many(7,k=>obj('l'+P(k*12-36,-53-k%3*15)+'h3Z')),'Draw seven fine stems from a common base. Stagger their tops in three heights.'],
 [pine(a-20,b,122)+pine(a+23,b,84),'Raise two trunks, making the left one taller. Stipple tapered crowns. Keep a sliver of sky between their tips.'],
 [many(5,k=>'M'+P(95+44*k,60+Math.sin(k)*19)+'q10 -7 17 3q9 -10 19 -5q-12 -1 -19 10q-8 -11 -17 -8Z'),'Join two shallow wing curves in a low V. Arrange five birds on a rising and falling path.'],
 [many(5,k=>'M'+P(a-64+k*31,b)+'v-'+(32+k*7)+'h7V267Z')+obj('m-68 -22l140 -30v7l-140 30Z'),'Stand five fence posts in a row. Increase their height towards the right. Join them with a sloping rail.'],
 [obj('h10v-107h-10Z')+obj('m-32 -98h73l16 11 -16 11h-73Z')+obj('m37 -68h-67l-13 10 13 10h67Z'),'Pull a straight post upwards. Fit two arrow boards pointing opposite ways. Leave room for lettering.'],
 [many(6,k=>oval(a+Math.sin(k)*5,b-6-k*15,41-k*5,10)),'Balance six flattened stones. Reduce the widths as you climb. Overlap each lower edge and shift the centres slightly.'],
 [obj('m-53 0v-61l34 -30 68 22 11 17v52Z'),'Block in the hut. Raise a gable above the left wall. Slope the roof away to the right and keep the walls upright.'],
 [obj('m-25 0l10 -121h30l10 121Z')+obj('m-21 -118v-29l21 -18 21 18v29Z'),'Taper two tower walls towards the top. Balance a wider lookout room on them and cap it with a peaked roof.']
 ][j]
 add(names[j],dark,Math.max(5,27-j*2),...subject,'',[0,1,3].includes(j)?'Fan':'Paint')
 if(j>=2){
 const highlights=[
 null,null,many(7,k=>oval(a+k*12-36,b-53-k%3*15,6,5)),dabs(a-35,183,23,54,28,8)+dabs(a+13,202,15,39,19,6),
 many(5,k=>'M'+P(99+44*k,60+Math.sin(k)*19)+'l12 4 -5 -4Z'),
 many(5,k=>'M'+P(a-64+k*31,b-32-k*7)+'h3v24Z'),
 obj('m-27 -93h64l9 6h-73Zm55 29h-54l-8 6h62Z'),
 many(6,k=>oval(a+Math.sin(k)*5-5,b-11-k*15,32-k*5,3)),
 obj('m-49 -60l30 -25 23 32v49h-53Z'),obj('m-20 -5l10 -109h11l-4 109Z')]
 add('Sunlit edges',j===2?'#ff9473':lit,9,highlights[j],['','','Dab a flower head at each stem tip. Overlap the petals loosely.','Touch the left edges of the tree crowns with broken flecks of light.','Catch the underside of one wing on every bird. Keep each glint smaller than the wing.','Catch the left edge of each post with a short downward stroke.','Skim the upper half of each board. Follow its arrow point.','Curve a thin highlight across each stone. Narrow the highlights towards the top.','Fill the gable end with warm light. Keep the side wall in shadow.','Paint a thin strip of light down the tower. Widen the stripe as you approach the ground.'][j])
 }
 if(j>=5){
 const marks=[many(5,k=>oval(a-61+k*31,b-20-k*6.6,1.6)),obj('m-17 -88h33v2h-33Zm9 29h27v2h-27Z'),many(5,k=>oval(a,b-16-k*15,19-k*3,2)),obj('m-37 -4v-33h16v33Zm22 -36h13v13h-13Z'),obj('m-16 -141h32v16h-32Z')]
 add('Fine details',j===9?'#ffb64e':deep,6,marks[j-5],['Dot a nail at each joint where the rail meets a post.','Drag a narrow mark along each board, stopping before the arrow tip.','Set a short shadow in each gap where the stones meet.','Cut a door into the lit wall and a smaller square window beside it.','Paint a warm rectangle inside the lookout room. Keep a dark rim on all four sides.'][j-5])
 }
 if(j>=8)add('Joinery',glow,4,j===8?obj('m-10 -40h2v13h-2Zm-5 6h13v2h-13Zm24 -11h40v2h-40Z'):obj('m-7 -142h2v18h-2Zm12 0h2v18h-2Zm-30 25h50v3h-50Z'),'Use a steady fine line to divide the window panes. Add a thin horizontal trim across the shaded side.')
 if(c>=5)add('Bank texture',deep,17,foliage(48,278,38,80)+foliage(349,276,44,90),'Bounce the fan brush over the lower corners. Leave dark openings between small overlapping leaf clusters.','','Fan')
 add('Finishing accents',lit,Math.max(3,13-c),dabs(14,266,363,29,count,10-c*.6),'Group small touches along the near bank. Vary the gaps and group the brightest marks near the '+(a<200?'left':'right')+' side. Check that the sky still reads clearly.')
 item={i,title,steps}
 lessons.push([title,'Landscape painting','Paint',steps])
 paintings.set(i,item)
 }
 item.level=level
 paintOrder.push(item)
 }

 // Keep storage IDs independent of the teaching order. At equal guide
 // lengths, prioritise precision strokes and separately painted shapes.
 const detail=p=>p.steps.reduce((score,[,,d,,,size])=>score+100/size+Math.sqrt(d.split('M').length),0)
 for(const p of paintOrder)p.detail=detail(p)
 paintOrder.sort((a,b)=>a.steps.length-b.steps.length||a.detail-b.detail)
 paintOrder.forEach((p,k)=>p.level=k+1)
}
