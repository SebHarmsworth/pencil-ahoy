// Existing sketchbooks keep the guide used when they were started.
const beforeRedraw=new Map()
;(()=>{
const ids=[0, 4, 5, 6, 9, 10, 11, 12, 15, 16, 23, 31, 34, 35, 36, 39, 40, 41, 58, 59, 68, 71, 72, 86, 87, 89, 90, 91, 92, 93, 94, 95, 96, 100, 101, 105, 106, 108, 109, 111, 113, 115, 116, 118, 120, 124, 125, 128, 129, 130, 131, 134, 135, 136, 138, 139, 144, 145, 147, 149, 151, 153, 155, 158, 159, 160, 161, 165, 166, 167, 173, 174, 320, 326, 332, 333, 337, 338, 340, 342, 347, 349, 350, 352, 354, 355, 357, 359, 381, 382, 383, 384, 385, 386, 387, 388, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 463, 467, 477, 478, 481, 482, 483, 484, 485, 486, 487, 488, 489, 491, 492, 493, 494, 495, 496, 497, 498, 499, 540, 545, 551, 552, 553, 554, 555, 556, 557, 558, 559, 570, 571, 572, 573, 574, 576, 577, 578, 579, 582, 583, 585, 586, 588, 590, 591, 592, 593, 594, 595, 596, 597, 598, 600, 602, 605, 607, 611, 612, 617, 618, 620, 621, 622, 627, 628, 631, 638, 641, 642, 647, 648, 654, 661, 662, 667, 668, 671, 672, 673, 676, 677, 678, 681, 682, 683, 687, 688, 691, 692, 697, 698, 700, 701, 702, 703, 704, 705, 707, 711, 715, 717, 720, 721, 722, 723, 724, 725, 726, 727, 728, 730, 731, 736, 737, 738, 739, 741, 742, 743, 745, 746, 748, 749, 750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 764, 765, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779, 780, 781, 783, 785, 788, 804, 805, 820, 821, 822, 823, 824, 825, 826, 827, 828, 829, 830, 831, 832, 833, 834, 835, 836, 837, 838, 839, 840, 842, 843, 844, 845, 846, 847, 848, 849, 860, 861, 862, 864, 865, 866, 867, 868, 870, 871, 872, 873, 874, 875, 876, 877, 878, 879, 880, 881, 882, 883, 884, 885, 886, 887, 890, 891, 892, 893, 894, 895, 896, 897, 898, 899, 900, 901, 902, 903, 904, 905, 906, 907, 908, 909, 920, 921, 922, 923, 925, 926, 927, 928, 929, 932, 933, 934, 935, 936, 937, 938, 939, 942, 943, 944, 945, 971, 972, 973, 974, 975, 976, 977, 978, 979, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999]
const O=(x,y,w,h=w)=>'M'+[x-w,y]+'a'+[w,h,0,1,0,2*w,0]+'a'+[w,h,0,1,0,-2*w,0]+'Z'
const R=(x,y,w,h)=>'M'+[x,y]+'h'+w+'v'+h+'h-'+w+'Z'
const N=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
const pair=fn=>fn(-1)+fn(1)
const navy='#284355',gold='#ecab46',green='#45857b',red='#bf5943',cream='#fff1cc',blue='#82bacb'
const tr='translate(66 16) scale(2.68)'
for(const id of ids){
 const i=id+100,g=Math.floor(id/10),j=id%10,name=lessons[i][0],old=lessons[i][3]
 beforeRedraw.set(i,old)
 const a=old.slice(1,-2).map(r=>r.slice())
 const set=(k,d,text,c)=>{a[k][2]=d;a[k][0]=text;if(c)a[k][1]=c}
 const add=(c,d,text,at=a.length)=>a.splice(at,0,[text,c,d,tr])
 let focus=''
 if(g<8){
 const designs={
 0:['M13 62Q-1 81 17 93Q39 99 43 81Q14 91 13 62Z', 'Curl a striped ginger tail under the left cheek. Turn its tip back towards the chin.'],
 4:['M27 32Q12 14 5 22L12 36L3 46Q17 52 30 37Z'+O(25,34,5),'Tie a bow by the left ear. Pinch two flared loops into one round knot.'],
 5:[pair(z=>'M'+[50+z*13,30]+'q'+[z*41,-33,z*29,23]+'Z'),'Fold both ear tips forward into broad triangles.'],
 6:['M31 43Q12 23 19 4Q40 10 42 29ZM60 30Q73 2 91 9L79 45Z','Angle the spotted cat’s ears outwards, with one ear turned to the side.'],
 9:[pair(z=>'M'+[50+z*11,35]+'q'+[z*43,-43,z*35,11]+'Z'),'Set wide low ears almost level with the brow.'],
 10:[pair(z=>'M'+[50+z*17,29]+'q'+[z*31,-13,z*28,34]+'q'+[-z*8,38,-z*23,8]+'Z'),'Let both velvet ears hang as low as the chin, rounding their tips.'],
 11:[pair(z=>'M'+[50+z*8,34]+'Q'+[50+z*39,-14,50+z*42,20]+'L'+[50+z*31,49]+'Z'),'Build two tall rounded triangles rising above the brow.'],
 12:[pair(z=>N(5,k=>O(50+z*(34+k%2*3),36+k*11,11,13))),'Scallop the drooping ears with five overlapping curls on each side.'],
 15:['M17 45L8 9L35 24L50 14L66 27L95 12L83 49Z','Lift the hair into a central tuft between two short upright ears.'],
 16:['M18 23Q-2 26 9 68L23 50ZM74 22Q103 14 94 53L80 42Z','Lift one spotted ear as if the dog has turned towards a sound.'],
 23:[pair(z=>'M'+[50+z*6,34]+'Q'+[50+z*22,-21,50+z*32,13]+'L'+[50+z*20,44]+'Z'),'Sweep two long spoon-shaped ears up from the forehead.'],
 31:['M12 55L2 72L17 69L10 79L39 81L50 92L65 78L95 70L83 63L99 57L74 48Z','Fan out the white cheek ruff in sharp tapered locks.'],
 34:['M25 71Q3 70 3 98L97 98Q91 73 74 70Z','Slant the heavy shoulders out to support the striped head.'],
 35:[pair(z=>'M'+[50+z*14,33]+'L'+[50+z*41,1,50+z*35,24,50+z*42,20,50+z*31,48]+'Z'),'Flick narrow black tufts up from each ear.'],
 36:['M68 82C99 85 106 8 72 8Q53 8 56 29Q90 19 58 69Z','Curl the plume of the tail up behind the right cheek and in towards the crown.'],
 39:[pair(z=>'M'+[50+z*20,66]+'Q'+[50+z*41,74,50+z*46,49]+'Q'+[50+z*49,91,50+z*19,79]+'Z'),'Swing two ivory tusks up beside the jaw. Let each taper to a point.'],
 40:[N(13,k=>O(50+33*Math.cos(k*.483),50+34*Math.sin(k*.483),15,15)),'Build the mane behind the face with overlapping locks all the way around.'],
 41:['M34 32L24 12L36 17L36 3L49 12L61 2L60 16L77 11L66 32Z','Break the short upright mane into alternating dark points.'],
 58:[pair(z=>O(50+z*21,36,10,11)),'Tuck two small rounded ears low into the thick fur.'],
 59:[pair(z=>O(50+z*30,20,17,17)),'Balance two large circular ears above the cheeks.'],
 68:['M13 40L1 32L6 55L1 62L14 65L8 75L40 82L78 77L97 58L89 55L96 41L82 48Z','Draw a jagged collar of fur wider than the temples.'],
 71:[pair(z=>'M'+[50+z*5,32]+'Q'+[50+z*18,-19,50+z*24,17]+'L'+[50+z*16,39]+'Z'),'Stand two tall narrow ears close together on top of the skull.'],
 72:[pair(z=>'M'+[50+z*8,36]+'Q'+[50+z*54,-14,50+z*42,24]+'L'+[50+z*16,43]+'Z'),'Turn both ears out sideways like wide spoons.']
 }
 const [path,tip]=designs[id]
 if([0,4,31,34,36,39,40,41,68].includes(id))add([31,39,68].includes(id)?cream:id===4?red:id===0||id===36||id===40?'#b86030':navy,path,tip,id===4?a.length:0)
 else{
 set(0,path,tip)
 if(a[1][0].startsWith('Nest a smaller'))a.splice(1,1)
 }
 focus=tip
 }else if(g===8){
 const outer={6:[94,17,92,51],7:[98,1,90,49],9:[97,6,99,66]}[j]
 const [x,y,u,v]=outer
 set(3,pair(z=>'M50 43Q'+[50+z*23,y,50+z*(x-50),y+6]+'L'+[50+z*(u-50),v,50,52]+'Z'),'Mirror the forewings across the body. Carry both tips '+(y<10?'high above the head.':'just below the antennae.'))
 set(4,j===6?pair(z=>'M50 51q'+[z*51,-14,z*21,43]+'l'+[-z*3,-22]+'Z'):pair(z=>O(50+z*25,62,j===7?19:23,j===7?18:24)),j===6?'Pull each hindwing into a long tapering tail.':'Round the hindwings into a matching pair of broad lobes.')
 focus=j===6?'Check the long hindwing tails.':'Compare the span of the forewings with the lower pair.'
 }else if(g===9){
 const parts=['M34 66Q10 61 4 86L12 78L8 96L18 81L25 91L29 75Z','M48 61Q89 19 96 71Q85 87 59 76Z','M58 51Q92 34 93 4Q105 51 69 68Z','M53 60C93 99 2 102 9 70Q12 88 61 73Z','M60 49Q86 28 98 70Q78 53 71 65Z','M27 43L30 15L41 31L49 4L55 26L70 10L74 33L90 23L78 50Z','M56 59Q100 99 87 46Q83 34 76 48Q80 52 83 45Q91 64 74 58C46 32 106 12 99 66Q96 99 52 77Z']
 focus=['Spread three long toes on the front foot.','Arch the folded hind leg high behind the back.','Lift a curved tail behind the shoulder.','Loop the tail under the belly.','Let the thick tail droop at the tip.','Build the spine from uneven triangular scales.','Roll the tail into a tight spiral.'][j]
 add(a[1][1],parts[j],focus,0)
 }else if(g<14){
 const wing={100:[75,79],101:[92,48],105:[88,87],106:[78,93],108:[95,60],109:[91,28],111:[72,58],113:[77,77],115:[88,43],116:[98,89],118:[95,26],120:[79,97],124:[95,10],125:[97,70],128:[81,86],129:[58,99],130:[96,78],131:[87,29],134:[98,62],135:[94,91],136:[80,71],138:[91,76],139:[99,95]}[id]
 const [x,y]=wing
 focus=y<43?'Sweep the wing up above the back. Leave the tip pointed.':y>80?'Extend the longest feathers well below the folded wing.':'Set the feather tips behind the body in a narrow fan.'
 set(1,'M42 44Q'+[x-14,y-18,x,y]+'L'+[x-12,y-1,x-5,Math.min(99,y+6),40,58]+'Z',focus)
 if([101,105,108,115,118,125,131,135,138].includes(id)){
 const crest=id===138?N(6,k=>O(18+k*6,12-Math.sin(k*.6)*6,4,6)):'M19 25Q17 4 47 8L40 12L52 12L35 26Z'
 add(a[2][1],crest,id===138?'Fan six rounded crest feathers above the crown.':'Sweep the crown feathers back from the brow.',0)
 }
 if([100,106,109,111,113,116,120,128,130,134,136,139].includes(id)){
 add('#896246','M7 79Q51 74 94 84L93 90L4 83Z','Run a sloping perch under the toes. Keep the branch thicker near the left edge.',0)
 }
 }else if(g<18){
 const [x,y,w]=({144:[20,18,40],145:[30,24,48],147:[17,12,56],149:[35,7,28],151:[21,8,35],153:[45,17,17],155:[30,4,39],158:[18,2,46],159:[46,6,19],160:[29,8,17],161:[29,20,15],165:[38,9,20],166:[18,10,61],167:[12,12,58],173:[31,4,23],174:[40,1,30]})[id]
 const fork=[144,147,155,159,167].includes(id)?89:77
 set(0,'M65 46L97 '+(j%2?15:24)+'L'+fork+' 49L97 '+(j%3?81:71)+'L66 55Z',fork===89?'Flare the tail into a wide fan with a shallow notch.':'Cut a deep V between two pointed tail lobes.')
 focus='Raise the dorsal fin '+(x<30?'behind the head':x>38?'towards the tail':'over the midline')+'. '+(w>34?'Carry it back in a long low sweep.':'Taper it sharply into the back.')
 set(1,'M'+[x,45]+'L'+[x+3,y]+'Q'+[x+w*.6,y+13,x+w,45]+'Z',focus)
 if(id===166)set(5,'M29 48Q51 53 87 93Q37 91 29 48Z','Open the near fin into a broad gliding wing.')
 }else if(g<36){
 const garnish={
 320:[12,44,13,'sesame roll'],326:[83,32,15,'poppy bun'],332:[18,17,13,'apple'],333:[76,67,17,'pumpkin'],337:[56,15,10,'cherry'],338:[18,65,14,'plum'],
 340:[19,26,13,'pea pod'],342:[76,19,20,'spoon'],347:[12,72,12,'pumpkin'],349:[87,65,13,'corn cob'],
 350:[19,20,18,'pikelet'],352:[82,68,15,'bagel'],354:[80,22,17,'crumpet'],355:[15,70,14,'macaron'],357:[46,17,14,'cherry'],359:[12,45,12,'tomato']
 }[id]
 const [x,y,r,food]=garnish
 const high=y<40
 focus='Place '+(/^[aeiou]/.test(food)?'an ':'a ')+food+' '+(high?'behind':'beside')+' the '+name.toLowerCase()+'. Keep a clear overlap.'
 const colour=/cherry|tomato|apple/.test(food)?red:food==='plum'?'#835385':food==='pea pod'?green:gold
 const cut=food==='bagel'?O(x,y,6):''
 const form=food==='spoon'?'M70 30L88 3L94 5L77 34Z'+O(71,32,8,6):O(x,y,r,Math.min(r,high?13:15))
 const at=high?0:a.length
 add(food==='spoon'?blue:colour,form,focus,at)
 const fruit=/cherry|plum|apple|pumpkin|tomato/.test(food)
 add(fruit?green:cream,fruit?'M'+[x,y-r*.57]+'q-4 -13 12 -9q0 8 -12 9Z':cut||N(3,k=>O(x+(k-1)*r*.46,y,2,3)),fruit?'Curve a small leaf from the top of the '+food+'.':cut?'Cut a light oval out of the centre of the bagel.':'Pick out three flecks of light across the '+food+'.',at+1)
 }else if(g===38){
 const w=[0,13,20,18,23,15,26,19,24][j],y=[0,11,23,5,16,20,9,17,6][j]
 const cap=['','Q50 0 63 16','H70','L50 3L68 19','Q50 3 73 16','H65','Q50 0 76 11','L50 4L69 17','H74'][j]
 const upper='M'+[50-w,Math.max(y,12)]+cap
 focus='Build a '+([2,5,8].includes(j)?'flat-topped':[3,7].includes(j)?'pointed':'rounded')+' ice around the stick. Keep both sides parallel.'
 set(1,upper+'V73H'+(50-w)+'Z',focus)
 set(2,upper+'V39Q52 28 50 44T'+(50-w)+' 36Z','Follow the top edge, then let a wavy layer of icing dip into the middle.')
 if(j===4||j===7)add(red,O(70,70,9,12),'Let a ripe berry overlap the lower right corner.')
 }else if(g===39){
 const w=[23,34,26,42,30,39,29,45,36,44][j],top=[40,53,36,48,42,56,33,43,39,32][j]
 const n=j+1,x=k=>50+(k-j/2)*(w*1.65/n)
 focus='Keep the sides of the '+name.toLowerCase()+' vertical. Curve the lower edge to follow the plate.'
 set(1,R(50-w,top,w*2,84-top),focus)
 set(2,O(50,top,w+1,6)+N(7,k=>O(50-w+(k+.5)*w*2/7,top+3,w/7,6+k%3*2)),'Join seven rounded drips beneath the oval icing cap.')
 set(3,'M'+[50-w,top+9]+'Q50 '+(top+17)+' '+[50+w,top+9]+'V84Q50 93 '+[50-w,84]+'Z','Bow the sponge edge down gently under the icing.')
 set(4,N(1+j%3,k=>R(50-w,top+15+k*6,2*w,2)),'Draw '+(1+j%3)+' narrow filling band'+(j%3?'s':'')+' across the sponge.')
 set(5,N(n,k=>R(x(k)-1.6,top-16-(k%2)*5,3.2,16+(k%2)*5)),'Stand '+n+' candle'+(n>1?'s':'')+' upright on the icing. Leave space at each edge.')
 set(6,N(n,k=>O(x(k),top-20-k%2*5,2,4)),'Centre one small teardrop of flame over each wick.')
 }else if(g===46){
 focus=j===3?'Curl three rounded cloud lobes along the rim.':'Set two pointed ears above the lantern cap.'
 set(4,j===3?O(25,22,13,9)+O(50,16,22,13)+O(75,22,13,9):'M18 28L13 3L40 16H60L87 3L82 28Z',focus)
 }else if(g===47){
 focus=j===7?'Scallop the plate edge with a ring of small lobes.':'Shape a square platter with clipped corners.'
 set(0,j===7?O(50,50,43,39)+N(16,k=>O(50+41*Math.cos(k*Math.PI/8),50+37*Math.sin(k*Math.PI/8),8)):'M6 18L18 6H82L94 18V82L82 94H18L6 82Z',focus)
 }else if(g===48){
 const w=[0,17,22,15,24,19,23,18,21,14][j],m=[0,12,15,10,22,14,19,20,11,16][j]
 focus='Draw a '+(m<w?'waisted':'wide')+' deck with a '+(j%2?'rounded nose.':'flat nose.')
 set(1,'M'+[50-w,22]+(j%2?'Q50 -10 ':'V6H'+(50+w)+'V')+(j%2?[50+w,22]:22)+'Q'+[50+m,50,50+w,79]+(j%3?'Q50 105 ':'L50 90L')+[50-w,79]+'Q'+[50-m,50,50-w,22]+'Z',focus)
 add(navy,pair(z=>O(50+z*(w+3),23,5,7)+O(50+z*(w+3),77,5,7)),'Set four wheels just outside the rails, aligned in pairs.',0)
 }else if(g===49){
 const w=[0,22,28,35,29,34,21,17,31,25][j],h=[0,26,30,31,19,23,21,25,32,28][j]
 const outline=(w,h)=>j===8?'M50 27Q'+[50+w*2,72,50,61+h]+'Q'+[50-w*2,72,50,27]+'Z':j<=3?'M50 29L'+[50+w,45,50+w,61+h,50-w,61+h,50-w,45]+'Z':O(50,61,w,h)
 focus='Suspend a '+(j===8?'teardrop':j<=3?'five-sided':'rounded')+' pendant where the chains meet.'
 set(1,outline(w,h)+R(47,29,6,13),focus)
 set(2,outline(w-5,h-6),'Inset the coloured stone and keep a bright metal edge.')
 if([4,5,7,9].includes(j))add(gold,N(j===5?5:3,k=>O(50+(k-(j===5?2:1))*10,64+h,4,6)),'Suspend a row of little gold beads along the base.')
 }else if(g===54){
 focus=j===0?'Widen the box beyond both elbows.':'Fold a zigzag map across the open arms.'
 set(7,j===0?R(26,28,48,28):'M21 30L40 36L56 26L78 32V49L56 43L40 53L21 47Z',focus)
 add(cream,j===0?R(46,28,6,28):R(39,36,2,16)+R(55,27,2,16),'Follow each fold with a thin vertical strip of light.')
 }else if(g<60){
 const k=(j+({55:0,57:4,58:7,59:2})[g])%10
 const h={55:64,57:82,58:53,59:74}[g],w=29+(g===57?6:g===59?3:0)
 const hair=[R(50-w,28,2*w,h-20)+O(50,30,w,22),O(50,35,w,29)+pair(z=>N(5,l=>O(50+z*32,43+l*h/7,8-l*.6))),O(50,40,32,32)+O(36,13,17,12),N(13,l=>O(50+32*Math.cos(l*.483),42+29*Math.sin(l*.483),11)),O(50,36,34,28)+pair(z=>O(50+z*34,21,15,19)),O(50,33,29,22), 'M17 60Q-3 9 38 13Q100 -12 82 66L49 53Z',O(50,32,31,25)+pair(z=>O(50+z*38,51,10,h*.44)),O(50,38,31,32)+'M65 15Q99 17 92 88L62 69Z',O(50,40,w,32)+N(10,l=>O(50+35*Math.cos(l*.628),42+32*Math.sin(l*.628),13))]
 focus='Build the hair behind the face using '+['a straight bob','two braids','a high bun','rounded curls','two puffs','a short crop','a swept wave','two long tails','a side sweep','soft coils'][k]+'. Keep the eye line clear and compare the width of the hair with the shoulders.'
 set(2,hair[k],focus)
 const shoulder=[36,46,26,42,31,40,27,44,33,39][j]
 set(0,'M'+[50-shoulder,96]+'Q'+[50-shoulder,73,50,75]+'Q'+[50+shoulder,73,50+shoulder,96]+'Z','Curve both shoulders away from the base of the neck.')
 }else if(g<70){
 // Attach an occupied wing or a functional architectural element to the original footprint.
 const side=j===1||j===5||j===7
 const w=[24,21,31,18,28,17,32,27,34][j],x=side?2:98-w
 const y=36+((g-60)*7+j*13)%29
 const arch=g===68,tent=g===62
 const roof=tent||[0,2,6,7].includes(j)
 const style=arch?'gatepost':tent?'side canopy':g===66?'dock shelter':g===69?'mill shed':j===8?'clinic wing':j===1?'bell chamber':'annex'
 focus='Build the '+style+' on the '+(side?'left':'right')+'. '+(roof?'Raise a pointed roof above its centre.':'Keep the top edge horizontal.')
 add([blue,red,green,gold][j%4],R(x,y,w,84-y)+(roof?'M'+[x,y,x+w/2,y-17,x+w,y]+'Z':''),focus)
 add(navy,R(x-1,y,w+2,3)+N(3,k=>R(x+3+k*(w-4)/3,y+6,(w-6)/5,9)), 'Project the eaves slightly over the wall. Set three narrow openings below them.')
 if(j===8)add(cream,R(x+w/2-2,y-9,4,11)+R(x+w/2-6,y-6,12,4),'Centre a pale cross above the entrances.')
 if(id===631){
 set(4,'M18 25L44 2L74 25Z','Slope a tall bell roof down to both eaves.',navy)
 set(8,O(44,36,8,11)+R(34,43,20,3),'Curve a golden bell beneath the roof and flare its lip.',gold)
 }
 if(id===638){
 set(4,R(19,15,58,10),'Cap the tower with a broad flat landing deck.',navy)
 set(8,R(31,5,31,10),'Raise a low rooftop control room above the deck.',blue)
 }
 }else if(g<79){
 const kit=['rescue beacon','parcel rack','timber load','royal canopy','insulated cargo pod','festival pennants','solar panel','radar dish','ventilated carrier','air deflector'][j]
 const x=[8,28,5,14,27,6,20,44,17,52][j],w=[20,31,44,52,33,49,51,25,39,28][j]
 if([70,71,72,77,78].includes(g)){
 const y=g===78?40:g===77?24:g===72?22:g===70?30:25
 const h=Math.min(y-3,[14,15,19,16,15,22,10,20,14,12][j])
 const bases=[O(x+10,y-5,10,h-5)+R(x,y-5,w,8),R(x,y-h,w,h+3),N(3,k=>R(x-k,y-h+k*6,w,6)),'M'+[x,y,x+w/2,y-h,x+w,y]+'Z',O(x+w/2,y-5,w/2,h-5)+R(x,y-5,w,7),N(3,k=>'M'+[x+k*16,y,x+k*16,y-h,x+k*16+16,y-9,x+k*16+2,y-5,x+k*16+2,y]+'Z'),R(x,y-h,w,h),O(x+11,y-11,12,8)+R(x+9,y-8,4,10),R(x,y-h,w,h),'M'+[x,y,x+w,y-h,x+w,y]+'Z']
 focus='Mount the '+kit+' over the '+(x>40?'front':'rear')+' section. Leave the windows clear.'
 set(8,bases[j]+R(x,y,w,6),focus,j===0?red:j===6?navy:gold)
 if(g===72||g===77){
 const top=g===72?[13,28,16,24,11,31,22,26,17,33][j]:[30,12,28,16,32,24,11,15,26,19][j]
 const inset=g===77?5+j*1.6:2+j%3*4
 const left=5+inset,right=95-inset
 set(1,'M5 70V'+(top+13)+'Q5 '+top+' '+[left,top]+'H'+right+'Q95 '+top+' 95 '+(top+13)+'V70Z','Join both ends of the '+name.toLowerCase()+' with a '+(top<20?'high':'low')+' roof. Round the upper corners.')
 const count=3+j%5
 set(3,N(count,k=>R(12+k*76/count,top+5,72/count-2,49-top)),'Space '+count+' window panes evenly between the rounded ends.')
 a[8][3]+=' translate(0 '+(top-y)+')'
 if(top<h+1)a[8][3]+=' translate(0 '+(h+1-top)+')'
 }
 if(g===78)add(navy,'M4 58V'+(22+j*3)+'H'+(17+j*2)+'v5H10V58Z','Build a rear spoiler on a tall support behind the driver.')
 }else if(g===73){
 const top=[8,30,0,0,0,0,13,19,6,34][j],end=[44,71,0,0,0,0,80,36,60,87][j]
 focus='Raise the '+name.toLowerCase()+' cabin '+(top<15?'high above':'just above')+' the deck. Rake its front edge towards the bow.'
 set(2,'M12 49V'+top+'H'+(end-6)+'L'+[end,47]+'Z',focus)
 set(3,N(3,k=>R(16+k*(end-22)/3,top+3,(end-24)/3,6)),'Space three panes directly under the cabin roof.')
 set(4,R(end-8,3,2,top+2)+'M'+[end-6,3,end+10,8,end-6,12]+'Z','Set the narrow pennant on the forward mast.')
 }else if(g===74){
 const x=[0,7,27,41,0,59,11,0,38,60][j],y=[0,90,70,96,0,86,65,0,79,70][j]
 focus='Sweep the wing '+(x<30?'back towards the tail.':'forward under the cockpit.')
 set(3,'M32 47L'+[x,y,x+25,y-3,64,48]+'Z',focus)
 add(a[3][1],'M36 47L'+[73-x,6,93-x,5,54,48]+'Z','Extend the far wing from behind the middle of the fuselage.',0)
 }else if(g===75){
 const h=[18,28,14,33,21,26,16,31,24,19][j],x=[20,34,31,18,26,4,18,28,36,8][j]
 focus='Round the envelope above and below its centre line. Make the '+name.toLowerCase()+' '+(h>24?'deep and buoyant.':'long and slender.')
 set(3,O(52,41,44,h),focus)
 set(4,O(48,41-h*.62,23,2),'Curve a slim highlight below the top of the envelope.')
 set(6,N(3,k=>'M8 41Q52 '+(41+(k-1)*h)+' 96 41Q52 '+(42+(k-1)*h)+' 8 41Z'),'Connect nose to tail with three bowed seams.')
 set(2,'M32 42L'+[x,5,x+3,68]+'Z','Sweep a tall triangular rudder up from the tail.')
 set(1,R(25+j*2,72,18+(j%4)*7,10+j%3*3),'Hang a rectangular passenger gondola below the envelope.')
 }else{
 const w=[0,0,0,0,39,28,0,45,33,24][j]
 focus='Sweep the stabilisers out from the body. Span about '+Math.round(w/11)+' body widths across both fins.'
 set(1,pair(z=>'M50 66L'+[50+z*w,84,50+z*(w-6),35+j,50,43]+'Z'),focus)
 }
 }else if(g<90){
 const family=g-80
 const sun=[18,50,28,73,84,42,19,52,80,40][family]+(j%3-1)*8
 const height=[13,20,16,10,19,13,11,21,14,18][family]+j%4
 if(family!==8)set(1,O(sun,height,[8,8,7,8,12,8,6,11,9,9][family]),'Reserve the disc of light in the '+(sun<35?'left':sun>65?'right':'middle')+' third, above the distant land.')
 if(family===2||family===3||family===4||family===9){
 const top=[30,40,23,32,47,38,18,29,44,33][j]
 const ridge=family===2?'M0 46Q18 '+(top-25)+' 37 46T81 40L100 29':family===3?'M0 61Q50 59 100 61':family===4?'M0 57Q29 '+(top-27)+' 64 46Q80 55 100 23':'M0 62L23 '+top+'L44 54L71 '+(62-top)+'L100 61'
 set(2,ridge+'V100H0Z',['','','Build a wooded bank dipping towards the river.','Keep the open sea nearly level and leave plenty of sky.','Sweep the dune from a steep crest to a long shallow dip.','','','','','Raise two island peaks with a low saddle between them.'][family])
 }
 const x=[7,11,13,4,10,14,8,12,10,16][j]
 const pines=(t,h)=>'M'+[t,80-h]+'l-8 '+(h*.51)+'h4l-9 '+(h*.49)+'h26l-9 -'+(h*.49)+'h4Z'
 const palm='M'+[x,85]+'q14 -25 0 -53h4q16 25 0 53Z'+N(5,k=>'M'+[x,34]+'q'+[k*13-24,-44+k*2,k*11-20,-5+k*3]+'Z')
 const side=j%2?1:0
 const motif={0:[pines(13,69),'a tall fir'],2:[N(5,k=>O(x+6*k,43+k%2*9,7,15)),'a cluster of riverside willows'],3:[palm,'a windblown palm'],4:[R(12,25,6,50)+R(4,32,4,22)+R(5,49,23,5)+R(24,37,4,16),'a branching cactus'],6:[pines(13,61)+pines(28,43),'two snow firs'],7:[O(14,20,11,14)+R(10,34,8,6),'a small hot air balloon'],8:[pines(16,48)+pines(32,38),'two dark firs'],9:[palm,'a shoreline palm']}[family]
 focus='Frame the '+name.split(' ').slice(1).join(' ')+' with '+motif[1]+' on the '+(side?'right':'left')+'.'
 const at=a.findIndex(r=>r[0].includes('Anchor the foreground'))
 add(family===7?red:family===8?navy:green,motif[0],focus,at)
 if(side)a[at][3]+=' translate(100 0) scale(-1 1)'
 }else if(g===90){
 const span=[40,49,32,44,37,47,28,43,34,48][j],y=[29,6,14,21,4,31,24,11,35,15][j]
 focus='Spread both wings to the same height. '+(y<16?'Lift the tips above the horns.':'Keep the tips level with the horns.')
 set(0,pair(z=>'M50 58Q'+[50+z*span,y-9,50+z*span,y]+'L'+[50+z*(span-6),51,50+z*span,64,50+z*24,60,50,70]+'Z'),focus)
 add(gold,pair(z=>'M50 57L'+[50+z*(span-3),y+4,50+z*(span-8),45]+'Z'),'Taper two warm membranes inside the wings.',1)
 }else if(g===92){
 const y=[72,21,82,9,0,36,68,16,58,29][j],w=[40,32,29,41,0,43,32,26,45,38][j]
 focus='Bend the robot arms '+(y<40?'up towards the antenna.':'down beside the body.')
 add(navy,pair(z=>'M'+[50+z*16,49,50+z*(w-5),y,50+z*w,y+4,50+z*17,60]+'Z'+O(50+z*w,y,6)),focus,0)
 add(blue,pair(z=>R(28+(z+1)*13,75,18,9+j%4*3)),'Separate the metal feet with a narrow space.')
 }else if(g===93){
 const w=[0,0,24,37,30,42,33,22,29,40][j],y=[0,0,33,48,28,38,55,42,52,65][j]
 focus='Widen the flask '+(y>45?'near the base':'at the shoulders')+' and tuck its rim under the stopper.'
 set(1,'M41 29L'+[50-w,y]+'Q'+[50-w,88,42,88]+'H58Q'+[50+w,88,50+w,y]+'L59 29Z',focus)
 set(3,R(42,35,16,3),'Lay a short bright reflection directly under the neck.')
 set(6,O(50-w*.6,55,2,9),'Leave a slim vertical glint on the left wall.')
 }else if(g===94){
 const x=[0,0,12,78,39,62][j]
 focus='Bend the crooked roof towards the '+(x<50?'left':'right')+'.'
 set(0,'M8 46L'+[x,3,54,21,91,46]+'Z',focus)
 add(red,R(64,12+j*2,10,21),'Raise a crooked chimney above the back slope.',0)
 }else if(g===97){
 const w=[0,38,32,41,29,45,35,30,42,36][j],y=[0,20,4,32,13,9,29,24,17,11][j]
 focus='Raise a '+(y>18?'shallow':'tall')+' lid. Bow the top edge above the lock.'
 set(0,'M'+[50-w,41]+'V'+(y+6)+'Q50 '+(y-6)+' '+[50+w,y+6]+'V41Z',focus)
 set(1,R(50-w,40,w*2,35+j%3*6),'Set the box sides directly under the corners of the lid.')
 set(6,pair(z=>R(48+z*(w-6),40,5,35+j%3*6)),'Run two brass straps from the hinge line to the base.')
 }else if(g===99){
 const w=[34,45,42,29,38,32,46,35,41,30][j],y=[42,59,31,21,18,47,25,63,42,57][j]
 focus='Build a '+['pointed','rounded','stepped'][j%3]+' doorway. Keep the jambs vertical.'
 const arch=(r,lip)=>'M'+[50-r,91]+'V'+y+(j%3===0?'L50 '+lip+'L'+[50+r,y]:j%3===1?'Q50 '+(2*lip-y)+' '+[50+r,y]:'H'+(60+r/3)+'V'+lip+'H'+(50+r)+'V'+y)+'V91Z'
 set(0,arch(w,5),focus)
 set(1,arch(w-8,14),'Inset the doorway, preserving a thick border on both sides.')
 }
 // Keep accessory silhouettes distinct from the surrounding shape.
 if(id===113)add('#167587','M46 47Q78 40 97 29L87 50L72 55Z','Pull a blue wing back in a pointed sweep above the tail.')
 if(id===135)add('#50749b','M32 52Q64 38 86 68L97 81L57 70Z','Layer a wide blue wing over the darker tail and taper it towards the outer tip.')
 if(id===487)set(1,'M27 7H73L67 48L74 90H26L33 48Z','Cut the flag deck square at both ends. Draw the rails inward at the waist.')
 if(g===55||g===57||g===58||g===59){
 if([559,570,597].includes(id))a[2][3]+=' translate(0 5)'
 if(id===579)set(2,O(50,37,32,27)+R(18,37,64,47),'Block in a straight shoulder-length bob behind the oversized frames.')
 if(id===591)add('#6d443a',O(13,62,10,23)+O(87,62,10,23),'Curl the side locks down beside the moustache.',2)
 if(id===594)set(2,O(50,40,32,32)+O(50,15,24,13),'Balance a top knot on the crown above the rosy cheeks.')
 if(id===597)set(2,O(50,40,33,32)+'M22 27Q3 30 6 93L32 71Z','Draw a long swept lock on the same side as the patch.')
 if(g===58)a[8][1]=j===8?'#36556c':j===2?red:j===6?gold:'#358886'
 if(g===57){
 const r=[10,8,10,13,10,9,11,12,7,12][j]
 const square=j===2||j===3
 const lens=(x,u)=>square?R(x-u,49-u*.72,2*u,u*1.44):j===4?'M'+[x-u,49]+'q'+[u,u*1.6,2*u,0]+'Z':O(x,49,u,j===7?u*.55:u*.85)
 set(8,pair(z=>lens(50+z*(r+1),r))+R(48,47,4,2),'Fit the two '+name.toLowerCase()+' lenses over the eye line and connect them at the bridge.',navy)
 if(j!==3){
 a[8][1]='#27425182'
 }
 }
 }
 if(id===687)add(red,R(2,22,96,9)+R(3,31,4,53)+R(93,31,4,53),'Stretch a finishing banner across two outside posts.')
 if(id===776){
 set(1,'M5 70V47Q5 32 20 32H74L95 50V70Z','Block in a low streamlined cabin. Leave space above the roof for the solar panel.')
 set(3,R(14,37,17,12)+R(35,37,17,12)+'M56 37H73L87 49H56Z','Fit two rectangular panes behind a sloping windshield.')
 set(8,'M8 19L80 3L89 10L15 26Z'+R(24,21,3,12)+R(68,12,3,21),'Tilt the solar array towards the light. Support it on two posts of different lengths.',navy)
 a[8][3]=tr
 }
 if(g===75){
 const left=25+j*2,right=left+18+(j%4)*7
 set(0,'M25 45L'+[left,75,left+3,75,28,45]+'ZM73 45L'+[right,75,right-3,75,70,45]+'Z','Tension two cables from the envelope to the outer corners of the gondola.')
 }
 if(g===84){
 const mesa=[8,0,56,12,35,68,26,54,6,72][j]
 const y=[32,0,9,16,28,29,5,30,6,4][j]
 set(2,'M0 65L'+[mesa,y+13,mesa+3,y,mesa+19,y,mesa+23,y+17,100,61]+'V100H0Z','Place a flat sandstone bluff on the '+(mesa<33?'left':mesa>55?'right':'central')+' skyline. Step down its broken sides.')
 }
 if(g===87){
 const x=[16,74,40,15,81,36,62,48,13,85][j]
 const y=[24,16,8,12,9,19,20,6,31,26][j]
 set(2,N(8,k=>O(5+13*k,60- (51-y)*Math.exp(-(((k*13+5-x)/22)**2)),13,12+j%3))+'M0 64H100V89H0Z','Pile the highest cloud above the '+(x<33?'left':x>55?'right':'middle')+' third. Lower the tops gradually towards the edges.')
 }
 if(g===88){
 const x=[17,69,39,9,50,80,33,63][j],y=[32,4,16,10,6,23,26,34][j]
 set(2,'M0 61L'+[x-10,y+21,x,y,x+17,y+29,100,53]+'V95H0Z','Draw a jagged peak in the '+(x<33?'left':x>55?'right':'middle')+' third. Leave a strip of starlight above it.')
 set(1,O(16+j*9,15+j%3*5,8),'Reserve a small round moon between the stars.')
 }
 if(g===99&&j%3===2){
 const w=j===2?42:j===5?32:41
 set(0,'M'+[50-w,91]+'V32H27V18H37V7H63V18H73V32H'+(50+w)+'V91Z','Build the portal in three symmetric steps above the upright posts.')
 set(1,'M'+[57-w,90]+'V40H34V25H43V15H57V25H66V40H'+(43+w)+'V90Z','Repeat each step inside the portal to keep a thick stone border.')
 }
 if(id===128)add(gold,'M9 26Q-4 8 21 8Q42 8 36 21L16 17Z','Perch the curved golden casque above the bill. Leave the eye clear.')
 if(id===136)add('#657891','M38 49Q68 24 88 56L98 72L61 66Q43 63 38 49Z','Round the shoulder into a broad slate wing and taper the tips below the tail.')
 if(id===654)add(navy,R(6,12,3,67)+'M9 12L31 18L9 26Z','Raise a long signal flag beside the port station. Align the mast with the quay.')
 if(id===673)add(green,O(15,45,13,21)+R(13,60,4,24),'Tuck a tall topiary beside the nursery. Centre the trunk under the crown.')
 if(id===723||id===773){
 set(8,'M7 32V11L20 17L30 3L42 17L53 4L67 19L78 9V32Z','Shape the royal canopy into a broad crown. Alternate three low valleys with high points.',gold)
 a[8][3]=tr
 }
 if(id===773){
 set(1,'M5 69V14Q5 3 19 3H81Q95 3 95 14V69Z','Raise a double-decker body above the wheels. Round both upper corners.')
 set(3,N(5,k=>R(11+k*16,10,13,12)+R(11+k*16,31,13,17)),'Line up two rows of five windows. Make the upper panes shallower than the lower panes.')
 set(8,R(5,24,90,4)+R(5,50,90,3),'Run two gold rails below the window rows, parallel to the ground.',gold)
 focus='Check that the window columns line up across both decks.'
 }
 if(id===777){
 set(1,'M5 69V40L23 24H74L94 42V69Z','Slope the windscreen back like a boat cabin. Keep the roof short and flat.')
 set(3,'M12 42L26 28H38V44H12Z M43 28H58V44H43Z M63 28H73L88 44H63Z','Follow the raked ends with two sloping panes and a rectangular middle window.')
 set(8,R(50,12,3,13)+O(51,11,12,5),'Mount the radar dish over the centre pane on a short mast.',gold)
 }
 if(id===726){
 set(8,'M4 15L70 1H95V10L6 26Z','Slope the solar array towards the front, projecting its near edge over the windows.',navy)
 a[8][3]=tr
 }
 if(id===864||id===865){
 set(2,'M0 69L12 39L25 49L44 31L53 44L79 11L100 49V92H0Z','Lift a snowy summit in the right third. Keep the left ridge much lower.')
 set(3,'M58 37L79 11L98 45L81 31L72 37L76 25Z','Break the snow line into sharp wedges down the high right slope.')
 }
 if(id===992)add(gold,R(3,16,13,76)+R(84,16,13,76),'Flank the crown arch with two narrow gold pillars. Keep their bases level.')
 if(g===97){
 const width=[0,38,32,41,29,45,35,30,42,36][j]
 add(gold,R(50-width,38,2*width,4)+R(47,39,6,9),'Bridge the lid and body with a brass rim and a central clasp.')
 }
 if(g===90){
 add(a[1][1],'M36 67Q18 92 5 76Q16 99 54 77Z','Turn the tail to the left. Keep its underside rounded and the tip sharp.',0)
 }
 if(id===723){
 set(1,'M5 70V42Q7 20 27 20H70Q91 20 95 42V70Z','Build a curved royal coach body over a long undercarriage.')
 set(3,N(3,k=>O(27+23*k,42,8,9)),'Light three oval windows under the canopy. Keep their centres level.')
 }
 if(g===35||g===32){
 const marker=a.find(r=>r[0].includes('three flecks'))
 if(marker){
 const k=a.indexOf(marker)
 const [x,y,r]=a[k-1][2].match(/-?[0-9.]+/g).map(Number)
 set(k,N(5,t=>O(x+r*(.5+.22*t),y-2+Math.cos(t*4)*3,1.7,1)),'Scatter five tiny seed shapes in a shallow arc. Vary the gap between neighbours.')
 }
 }
 const plan=old[0].slice(),values=old.at(-2).slice(),finish=old.at(-1).slice()
 const tones=[g<8?'Keep the muzzle lighter than the shadow under the chin.':'Leave a brighter edge along the upper body.','Separate the outer contour from the smaller pattern marks.','Leave a light edge along the top.','Keep the underside darker than the surface facing the light.','Keep the bright edge of the material clear of the shadow.','Separate the hair and face with two distinct values.','Shade the side wall one step darker than the front.','Keep the upper surface bright and shade the underside.','Keep the distant shapes lighter and less detailed than the foreground.','Use the strongest colour on the central motif.']
 values[0]='Block in the main colours of the '+name.toLowerCase()+'. '+tones[Math.floor(g/10)]
 finish[0]=priorStudies.get(i).at(-1)[0]+' Check the silhouette. '+focus
 libraryInfo.get(i).minutes+=a.length-(old.length-3)
 lessons[i][3]=[plan,...a,values,finish]
}
})()
