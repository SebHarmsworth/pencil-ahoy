// Original landscape studies. A step stores an editable contour, colour,
// suggested brush and optional tonal wash. Guides never paint into the artwork.
const paintings=new Map()
;(()=>{
let seed=702
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const P=(x,y)=>Math.round(x*10)/10+' '+Math.round(y*10)/10+' '
const oval=(x,y,r,h=r)=>'M'+P(x-r,y)+'a'+P(r,h)+'0 1 0 '+P(2*r,0)+'a'+P(r,h)+'0 1 0 '+P(-2*r,0)+'Z'
function pine(x,y,h){
 let d='M'+P(x,y-h)+'l'+P(-h*.015,h)+'h'+(h*.03)+'Z'
 for(let k=1;k<=26;k++){
 const t=k/30
 for(const side of [-1,1]){
 const w=(.06+t)*h*(.095+.15*random())*side,Y=y-h+t*h
 d+='M'+P(x,Y-h*.07)+'l'+P(w*.55,h*.054)+P(-w*.07,-h*.028)+P(w*.52,h*.068)+P(-w*.28,-h*.009)+P(w*.18,h*.02)+P(-w*.9,-h*.017)+'Z'
 }
 }
 return d
}
function woods(x,y,n,w,h){
 return many(n,k=>pine(x+w*k/n,y+random()*3,h*(.3+random()*.8)))
}
function ridge(coords,bottom,rough){
 let d='M'+P(...coords[0])
 for(let k=1;k<coords.length;k++){
 const [x,y]=coords[k-1],[X,Y]=coords[k],n=Math.max(3,Math.floor((X-x)/3))
 d+=many(n,j=>'L'+P(x+(X-x)*(j+1)/n,y+(Y-y)*(j+1)/n+(random()-.5)*rough))
 }
 return d+'V'+bottom+'H'+coords[0][0]+'Z'
}
function dabs(x,y,w,h,n,scale){
 return many(n,()=>{const X=x+random()*w,Y=y+random()*h,r=scale*(.12+.88*random());return 'M'+P(X,Y)+'l'+P(r,-random()*1.4)+P(-r*.68,1.9)+'Z'})
}
function clouds(x,y,w){
 return many(32,()=>{const u=random();return oval(x+u*w,y+5*random(),w*(.06+.17*random()),1+8*Math.sin(u*3.14)*random())})
}
function foliage(x,y,r,n){
 return many(n,()=>{const a=random()*6.28,s=Math.sqrt(random())*r;return oval(x+s*Math.cos(a),y+s*Math.sin(a)*.68,.6+random()*3,.5+random()*2.6)})
}
const full='M0 0H400V300H0Z'
for(let g=0;g<3;g++){
 const steps=[],i=lessons.length
 const add=(name,ink,width,d,tip,end='',tool='Paint')=>steps.push([tip,ink,d,'',name,width,end,tool])
 const title=['Alpenglow lake','Fern hollow falls','Evening at the cape'][g]
 const horizon=[163,199,143][g],water='M0 '+horizon+'H400V300H0Z'
 const sky=['#5788ad','#698e91','#654979'][g],sun=['#ffdfa9','#f7ebc6','#ffb568'][g]
 add('Sky wash',sky,100,full,'Cover the page with broad horizontal strokes. Leave no gaps between passes. The lower half will become water.',sun)
 add('Horizon glow',sun,95,'M0 80H400V'+horizon+'H0Z','Sweep pale light across the lower sky. With Wash, go over the horizon twice and feather the upper edge.','','Wash')
 add('Soft clouds',g===2?'#f49783':'#fff3dc',36,clouds(8,49,108)+clouds(236,32,149)+clouds(291,76,87),'Load a little colour on the fan brush. Tap uneven cloud tops, then pull the bases sideways. Keep some clear sky.','','Fan')
 if(g!==1)add('Low sun','#fff3bd',g===0?75:100,oval(g===0?276:249,g===0?79:109,g===0?13:17),'Touch the canvas once with the round brush for a glowing sun. Leave the lower edge for the distant hills to cover.')
 if(g===0){
 add('Violet foothills','#95859a',48,ridge([[0,97],[70,75],[175,126],[253,96],[277,115],[324,86],[400,115]],174,7),'Zigzag a muted ridge from left to right. Fill below the skyline, keeping the far hills soft.','#f6c9ae')
 add('Mountain mass','#45516b',38,ridge([[0,144],[61,103],[78,108],[121,74],[132,81],[165,42],[181,61],[193,58],[213,84],[226,86],[284,139],[348,111],[400,153]],171,6),'Set the tallest peak just left of centre. Drop an uneven shoulder on each side. Pull the paint down in slanting strokes.','#a39aaa')
 add('Snow in sunlight','#ffedcf',24,'M165 41L181 61L193 58L211 84L226 87L257 116L215 99L187 72L195 95L172 71L163 88L170 57L151 68ZM121 73L140 88L119 84L101 100ZM345 110L376 135L340 120L328 122Z','Use short angled strokes on the right faces. Break the snow into wedges. Let dark rock show through.')
 add('Rock seams','#696784',9,'M165 45L126 108L154 79L146 104L170 62ZM193 63L215 101L193 87L201 105L181 72Z'+dabs(90,103,135,25,60,8),'Drag a few fine, cool seams down the shaded faces. Vary their length and avoid outlining the whole mountain.','','Fan')
 }else if(g===1){
 add('Mist in the gorge','#84a092',50,ridge([[0,61],[90,92],[160,74],[232,106],[317,46],[400,65]],202,6),'Brush in distant treetops. Keep the valley lowest just right of centre.','#d9dac1')
 add('Back forest','#476d63',30,woods(0,150,48,400,53)+'M0 141H400V201H0Z','Tap a line of small trees behind the drop. Vary their tops and soften the bottoms into mist.','#b3c4a0','Fan')
 add('Rock ledges','#344d4d',65,'M0 83L57 98L83 126L163 128L178 153L152 191L123 216H0ZM400 69L321 83L298 109L243 124L238 155L267 215H400Z','Frame a gap between two dark rock faces. Make the right cliff taller. Cut flat shelves into the sides.','#1e3538')
 add('Moss shelves','#809550',25,'M0 84L58 95L87 127L161 128L111 139L71 131L38 116L4 118ZM400 64L315 82L295 111L243 124L280 131L324 104L400 91Z'+dabs(39,135,93,30,100,9),'Skim warm green over the upper edges of the ledges. Dot small patches down the stone.','','Fan')
 add('Falling water','#99c5c0',53,'M156 126Q219 132 250 119C219 153 244 177 270 214H123Q173 164 156 126Z','Pull vertical strokes through the opening. Split the flow at the bottom and let it spread over the rocks.','#eef2e6')
 add('Ribbons of spray','#f5f9e9',9,many(22,()=>{const x=159+random()*84;return 'M'+P(x,126)+'q'+P(-5,41)+P((x-200)*.5,75+random()*10)+'l-4 -6Z'}),'Flick narrow white ribbons downwards. Leave strips of blue visible between them.','','Fan')
 }else{
 add('Headlands','#80607b',45,ridge([[0,135],[73,105],[147,130],[172,119],[220,148],[311,117],[400,86]],160,4),'Lay in distant headlands on either side of the sun. Lower the contrast as the hills approach the opening.','#d98880')
 add('Violet sea cliffs','#463c60',52,'M0 74L50 86L68 110L119 120L149 149H0ZM400 113L358 106L318 128L289 149H400Z','Paint two strong silhouettes closer to the viewer. Make the left cliff taller and leave the centre open.')
 add('Pines on the cape','#282f46',20,woods(0,93,14,61,37)+woods(349,120,10,54,22),'Raise thin trunks on both cliffs. Tap out little triangular crowns with the edge of the fan brush.','','Fan')
 add('Gulls','#383146',5,'M174 67Q186 61 193 71Q201 63 213 65Q201 66 193 74Q184 66 174 67ZM218 52Q226 49 230 54Q235 49 242 50Q236 51 230 57Q226 52 218 52Z','Join two shallow arcs into a flying gull. Add a smaller one above and to the right.')
 }
 add('Water', ['#7898a6','#508d87','#c5797e'][g],95,water,'Hold a level horizon. Paint side to side, keeping a clean edge against the far bank.', ['#274e69','#16484d','#35365b'][g])
 if(g===1)add('Foam at the pool','#e3f0da',19,clouds(134,202,122)+dabs(99,202,177,28,110,15),'Tap a bank of foam at the base of the falls. Scatter small flat flecks out into the pool.','','Fan')
 if(g===0)add('Forest shoreline','#254858',19,woods(0,165,39,152,33)+woods(268,165,30,142,40)+'M0 156L158 164L95 169H0ZM400 152L258 165L400 169Z','Paint evergreens on each shore. Pull a thin trunk down and tap branches left and right, widening towards the base.','','Fan')
 add('Reflections',g===1?'#9dcbc0':'#ffe1a4',13,many(85,()=>{const y=random(),w=7+y*39;return dabs([277,188,249][g]-w,horizon+y*74,w*1.7,1,1,6+14*y)}),'Stack short, broken lines of light below the opening in the sky. Broaden the group as it comes towards you.')
 add('Moving water',g===2?'#f8b69c':'#cde3d4',7,dabs(10,horizon+12,367,255-horizon,110,22),'Make a handful of thin horizontal strokes away from the brightest reflection. Leave plenty of water untouched.')
 if(g===2){
 add('Sea stacks','#302944',36,'M35 211L57 188L74 183L87 145L98 146L104 169L128 188L151 214ZM157 201L173 180L182 181L190 198Z','Build two irregular rock stacks from the water upward. Leave a narrow gap between them.')
 add('Wave crests','#ffe8ce',11,'M6 234Q55 212 126 222Q210 236 251 210Q220 241 134 228Q67 220 6 234Z'+dabs(25,207,180,23,110,16),'Sweep a pale curve around the rocks. Tap out spray above the curve and break the edge into flecks.','','Fan')
 }
 add('Foreground',g===2?'#252539':'#18383a',70,'M0 199Q46 216 98 253L180 277L299 258L351 215L400 206V300H0Z','Anchor both lower corners with deep colour. Leave an uneven wedge of water between them.')
 if(g!==2)add('Near pines','#102e31',32,pine(26,248,180)+pine(67,250,114)+pine(364,244,156)+pine(318,255,78),'Frame the scene with dark pines. Begin with a narrow tip. Work down in loose, widening zigzags and leave gaps for sky.','','Fan')
 else add('Coastal grasses','#171b2c',7,many(95,()=>{const x=random()<.5?random()*78:335+random()*65;return 'M'+P(x,267)+'q'+P(-5,-35)+P(19,random()*52-83)+'l-17 82Z'}),'Flick long grass blades upwards from the cliff. Curve them with the wind.','','Fan')
 add('Leaf clusters',g===2?'#934d55':'#437052',24,foliage(52,256,56,230)+foliage(350,262,65,230),'Stipple leaf clusters on top of the dark foreground. Leave a shadow underneath each clump.','','Fan')
 add('Last light',g===2?'#ffb067':'#e8b657',9,foliage(77,242,23,45)+foliage(338,242,28,50)+dabs(42,255,340,36,85,6),'Touch just a few flower tips with warm light. Step back and check that the eye travels through the opening towards the distance.','','Fan')
 paintings.set(i,{i,title,steps})
 lessons.push([title,'Landscape painting','Paint',steps])
}
buildPaintCourse({many,P,oval,pine,ridge,dabs,clouds,foliage,full,random})
})()
let paintingSerial=0
function paintingArt(i,n,replay,ghost){
 if(landscapePlans.has(i)&&!ghost)return '<painted-study role="img" aria-label="'+lessons[i][0]+'" data-id="'+i+'" data-step="'+n+'" '+(replay?'replay':'')+'></painted-study>'
 const rows=lessons[i][3],id='scene'+(++paintingSerial)+'-'
 let defs=''
 const shapes=rows.slice(0,n+1).map(([,color,d,,label,,end],k)=>{
 if(k===1)defs+='<linearGradient id="'+id+k+'" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity="0"/><stop offset="1" stop-color="'+color+'"/></linearGradient>'
 else if(end)defs+='<linearGradient id="'+id+k+'" x2="0" y2="1"><stop stop-color="'+color+'"/><stop offset="1" stop-color="'+end+'"/></linearGradient>'
 return '<path class="'+(replay&&k===n?'draw':'')+'" d="'+d+'" fill="'+(ghost?'none':(end||k===1)?'url(#'+id+k+')':color)+'" />'
 }).join('')
 return '<svg viewBox="0 0 400 300" aria-label="'+lessons[i][0]+'"><defs>'+defs+'</defs>'+shapes+'</svg>'
}
let paintChapter
function paintDraft(i){
 return Object.values(book).filter(d=>d.i===i&&!d.done).sort((a,b)=>b.time-a.time)[0]
}
function startPaint(i){
 paintChapter=Math.floor((paintings.get(i).level-1)/10)
 const draft=paintDraft(i)
 draft?edit(draft):start(i)
}
function paintShelf(){
 const done=paintOrder.filter(p=>completed(p.i)).length
 const latest=Object.values(book).filter(d=>!d.done&&landscapePlans.has(d.i)).sort((a,b)=>b.time-a.time)[0]
 const next=latest?paintings.get(latest.i):paintOrder.find(p=>!completed(p.i))
 paintChapter??=next?Math.floor((next.level-1)/10):0
 const startAt=paintChapter*10
 view.innerHTML='<h2>Paint a landscape</h2><p>'+done+' of 100 complete · Each step sets a brush and colour. Adjust either as you paint.</p><div class="paintNav"><select aria-label="Painting chapter">'+paintChapters.map((label,k)=>'<option value="'+k+'" '+(paintChapter===k?'selected':'')+'>'+(k*10+1)+'–'+(k*10+10)+' · '+label+'</option>').join('')+'</select>'+(next?'<button class="primary" id="resumePaint">Continue at '+next.level+' →</button>':'')+'</div><div class="grid">'+paintOrder.slice(startAt,startAt+10).map(({i,title,steps,level})=>{
 const draft=paintDraft(i)
 return '<button class="card" data-paint="'+i+'">'+art(i)+'<div><small>Painting '+level+' · '+steps.length+' steps</small><h3>'+title+'</h3>'+(draft?'Continue painting':completed(i)?'✓ Paint again':'Start painting')+' →</div></button>'
 }).join('')+'</div><div class="paintNav">'+(paintChapter?'<button id="prevPaint">← Previous chapter</button>':'')+(paintChapter<9?'<button id="nextPaint">Next chapter →</button>':'')+'</div>'
 const jump=k=>{paintChapter=k;go('Paint')}
 $('.paintNav select').onchange=e=>jump(+e.target.value)
 if(next)$('#resumePaint').onclick=()=>startPaint(next.i)
 if(paintChapter)$('#prevPaint').onclick=()=>jump(paintChapter-1)
 if(paintChapter<9)$('#nextPaint').onclick=()=>jump(paintChapter+1)
 const prior=Object.values(book).filter(d=>!d.done&&paintings.get(d.i)?.archive).sort((a,b)=>b.time-a.time)
 if(prior.length){
 const old=document.createElement('details')
 old.innerHTML='<summary>Earlier painting drafts ('+prior.length+')</summary>'
 for(const d of prior){
 const button=document.createElement('button')
 button.textContent=lessons[d.i][0]+' · Step '+(d.n+1)
 button.onclick=()=>edit(d)
 old.append(button)
 }
 $('.paintNav').after(old)
 }
 view.querySelectorAll('[data-paint]').forEach(b=>b.onclick=()=>startPaint(+b.dataset.paint))
}
