// Local illustrated library. Stable IDs follow the 100 course drawings.
// Each step has its own geometry, action and ink. All coordinates use a 100-unit square.
const library=[],shelves=['Animals','Birds & sea life','Plants','Food','Everyday objects','People','Places','Transport','Landscapes','Imagination']
const drills=[]
;(()=>{
const oval=(x,y,r,h=r)=>'M'+(x-r)+' '+y+'a'+r+' '+h+' 0 1 0 '+(2*r)+' 0a'+r+' '+h+' 0 1 0 '+(-2*r)+' 0Z'
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'
const line=(x,y,X,Y,w=2)=>{let a=Math.atan2(Y-y,X-x),dx=Math.sin(a)*w/2,dy=-Math.cos(a)*w/2;return 'M'+[x+dx,y+dy,X+dx,Y+dy,X-dx,Y-dy,x-dx,y-dy]+'Z'}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const ring=(x,y,r,n,fn)=>seq(n,i=>{let a=2*Math.PI*i/n;return fn(+(x+r*Math.sin(a)).toFixed(2),+(y-r*Math.cos(a)).toFixed(2),i)})
const star=(x,y,r,n=5,inner=.46)=>'M'+seq(2*n,i=>{let a=Math.PI*i/n,R=r*(i%2?inner:1);return [(x+R*Math.sin(a)).toFixed(2),(y-R*Math.cos(a)).toFixed(2)]+' '})+'Z'
const S=(ink,path,text)=>[text,colours[ink]||ink,path,'translate(66 16) scale(2.68)']
const warm=['o','y','a','r','p','v','g','b','l','s']
const names=s=>s.split('|')
function series(theme,skill,check,list,make){
 const items=names(list)
 if(items.length!==10)throw Error(theme+' '+items.length)
 items.forEach((name,j)=>{
 const shelf=shelves[Math.floor(library.length/100)]
 const i=lessons.length,steps=make(j,name,warm[j])
 const difficulty=j<4?'Easy':j<8?'Intermediate':'Advanced'
 const tool=['Pencil','Paint','Charcoal','Pen'][(j+Math.floor(library.length/10))%4]
 const variation=[
 'Turn the subject to face the other way.',
 'Redraw the outline in one continuous line.',
 'Use only three tones on a second attempt.',
 'Sketch the silhouette without looking back.',
 'Move the light to the other side.',
 'Replace each solid shadow with parallel hatching.',
 'Draw the same design at half size.',
 'Redraw the focal detail at twice the scale.',
 'Make a second version using only negative space.',
 'Draw the whole subject from memory, then compare the proportions.'
 ][j]
 const info={i,shelf,theme,difficulty,skill,variation,minutes:steps.length+(j<4?0:j<8?4:8),check}
 library.push(info)
 lessons.push([name,skill,tool,steps])
 })
}
const fur=['#c78349','#ad7957','#d3aa78','#778897','#c68056','#934c36','#ecb863','#aa7546','#d3b19a','#9c9993']
const ear=[
'M17 48L12 9L41 28M59 28L88 9L83 48',
oval(22,31,16)+oval(78,31,16),
'M34 33Q2 19 6 68Q24 72 34 33M66 33Q98 19 94 68Q76 72 66 33',
'M29 36Q2 2 27 6L43 32M57 32L73 6Q98 2 71 36',
'M28 38L15 12Q40 8 42 31M58 31Q60 8 85 12L72 38',
oval(17,44,14,22)+oval(83,44,14,22),
'M24 39Q4 43 4 15Q31 16 38 33M62 33Q69 16 96 15Q96 43 76 39',
oval(29,27,9)+oval(71,27,9),
'M28 31L23 2L45 26M55 26L77 2L72 31',
'M23 36Q5 4 43 18L40 35M60 35L57 18Q95 4 77 36']
const marks=[
['M30 25L40 42L42 23L50 39L58 23L60 42L70 25','Taper three stripes down the forehead.'],
[oval(31,47,12,14),'Shade a patch around one eye.'],
['M49 21L58 46L63 69H37L44 42Z','Leave a pale blaze down the bridge of the nose.'],
['M17 49Q31 26 50 45Q69 26 83 49Q65 68 50 53Q35 68 17 49','Join two eye patches into a mask.'],
[oval(29,63,7,4)+oval(71,63,7,4),'Round out matching cheek spots.'],
['M17 44L29 55L16 54ZM83 44L71 55L84 54ZM20 62L34 67L22 69ZM80 62L66 67L78 69Z','Follow the cheeks with paired tapered bars.'],
[oval(32,34,5)+oval(63,36,6)+oval(47,27,4)+oval(74,62,4),'Scatter irregular spots across the brow.'],
['M35 39L39 21L43 26L48 10L52 24L65 14L60 37Z','Break the top contour with a tuft.'],
['M24 56Q48 71 76 56L62 78H38Z','Lighten the lower half of the face.'],
['M26 37Q33 29 43 40L35 37ZM57 40Q66 29 74 37L65 37Z','Arch two short brows.']]
const horns='M21 33Q1 15 18 4Q13 18 37 26ZM63 26Q87 18 82 4Q99 15 79 33Z'
const antlers='M32 32L18 15L19 2L23 12L34 6L26 16L38 28ZM68 32L82 15L81 2L77 12L66 6L74 16L62 28Z'
const whiskers='M35 69L4 63L35 67ZM35 72L5 78L35 74ZM65 69L96 63L65 67ZM65 72L95 78L65 74Z'
const tusks='M37 72L30 94L30 71ZM63 72L70 94L70 71Z'
const mane=star(50,53,46,18,.85)
function beasts(theme,list,ears,patterns,extras={}){
 series(theme,'Animal portraits','Cover one half. Does the other side give you enough information to rebuild the face?',list,(j,name)=>{
 const group=Math.floor(library.length/10),e=+ears[j],m=+patterns[j],w=28+(e+j)%8,h=27+(group+j)%8
 const base=([['o','k','w','a','w','a','y','a','p','y'],['a','o','a','s','y','w','w','a','s','k'],['w','p','w','s','a','w','y','o','k','s'],['a','o','s','y','s','a','o','a','a','a'],['y','w','y','s','y','a','y','y','a','a']][group]||[])[j]||fur[(group+j)%10],snout=10+(m+group)%9
 const detail=extras[j]
 return [
 S(base,ear[e],'Start the '+name.toLowerCase()+' with two '+['triangular ears','round ears','drooping ears','long ears','folded ears','broad side ears','outward ears','small rounded ears','upright points','curled ears'][e]+'. Leave room for the head between them.'),
 ...(detail?.[2]?[S('a',detail[0],detail[1])]:[]),
 S(base,oval(50,54,w,h),'Join the ear bases with a '+(w>h?'wide':'tall')+' oval. Keep the chin on the centre line.'),
 S([2,8].includes(m)?'w':m===4?'p':base==='a'||base==='w'?'k':'a',...marks[m]),
 S(base==='w'?'#ead6bf':'w',oval(50,69,snout,9+e%6),'Lay a pale muzzle over the lower third. Centre it beneath the forehead.'),
 S('k',oval(34,49,3+j%2,4)+oval(66,49,3+j%2,4)+'M43 64Q50 61 57 64L50 71Z','Compare the eye heights. Point a small nose down between them.'),
 S('w',oval(33,48,1.3)+oval(65,48,1.3),'Leave two pinpoints of light on the same side of the eyes.'),
 ...(detail&&!detail[2]?[S(detail[2]===false?'w':'n',detail[0],detail[1])]:[])]
 })
}
const whisk=[whiskers,'Flick three pairs of fine whiskers away from the muzzle.']
const horn=[horns,'Curve the horns back above the ears.',true],antler=[antlers,'Fork the antlers before joining them to the crown.',true]
beasts('Cats','Ginger tabby|Tuxedo cat|Persian cat|Siamese cat|Calico kitten|Scottish fold|Bengal cat|Maine coon|Sphynx cat|Sand cat','0000490806','0213656729',{0:whisk,1:whisk,2:whisk,3:whisk,4:whisk,5:whisk,6:whisk,7:whisk,8:whisk,9:whisk})
beasts('Dogs','Beagle|Corgi|Spaniel|Husky|Pug|Terrier|Dalmatian|Sheepdog|Greyhound|Doberman','2020422928','1213456789')
beasts('Farm','Calf|Piglet|Lamb|Donkey|Pony|Billy goat|Alpaca|Highland cow|Water buffalo|Zebu','6463343866','1632278769',{0:horn,1:[oval(46,69,2,4)+oval(54,69,2,4),'Open two oval nostrils.'],2:[ring(50,30,15,8,(x,y)=>oval(x,y,7)),'Cluster curls across the forehead.',false],5:horn,7:horn,8:horn,9:horn})
beasts('Forest','Brown bear|Red fox|Raccoon|Fawn|Badger|Lynx|Red squirrel|Moose|Pine marten|Wild boar','1006768064','9836205712',{1:whisk,3:antler,5:whisk,7:antler,9:[tusks,'Curve tusks below the jaw.',false]})
beasts('Safari','Lion|Zebra|Cheetah|Elephant|Giraffe|Hyena|Leopard|Gazelle|Warthog|Baboon','7365671765','7062696123',{0:[mane,'Frame the face with a jagged mane.',true],2:whisk,3:['M43 61L57 61Q54 91 72 83Q46 113 43 61Z','Lengthen the nose into a curling trunk.'],4:[box(33,10,5,20)+box(62,10,5,20)+oval(35,10,5)+oval(65,10,5),'Top two short stalks with knobs.',true],7:horn,8:[tusks,'Leave curved tusks pale.',false]})
beasts('Small mammals','Hamster|Mouse|Guinea pig|Gerbil|Chinchilla|Ferret|Beaver|Pika|Vole|Dormouse','7171197911','4128492356',{1:whisk,3:whisk,4:whisk,6:[box(45,73,4,12)+box(51,73,4,12),'Keep two chisel teeth side by side.',false],8:whisk,9:whisk})
beasts('Mountain','Snow leopard|Yak|Mountain goat|Puma|Wolf|Ibex|Red panda|Elk|Bobcat|Bighorn sheep','7670061739','6789531054',{0:whisk,1:horn,2:horn,3:whisk,5:horn,7:antler,8:whisk,9:horn})
beasts('Australasia','Koala|Kangaroo|Wallaby|Wombat|Dingo|Possum|Quokka|Sugar glider|Tasmanian devil|Tree kangaroo','5337087164','8291014376',{0:[oval(50,61,8,13),'Darken a long oval nose.'],5:whisk,7:whisk})
// Wing and leg counts follow the silhouettes in each study.
series('Insects','Wing symmetry','Compare the angles where the wings meet the body.','Bumblebee|Dragonfly|Firefly|Stag beetle|Cicada|Lacewing|Luna moth|Monarch butterfly|Damselfly|Atlas moth',(j,name,c)=>{
 const w=[18,8,13,21,16,8,11,9,5,14][j],r=[16,23,12,14,16,18,23,22,20,21][j],y=35+j%4*4
 return [S('n',seq(3,k=>line(50,40+k*11,18,25+k*24)+line(50,40+k*11,82,25+k*24)),'Angle three pairs of legs out from the middle.'),
 S(c,oval(50,57,w,28+j%5),'For the '+name.toLowerCase()+', block out a '+(w<12?'slender':'plump')+' abdomen.'),
 S('a',seq(3,k=>box(50-w+3,44+10*k,2*w-6,3)),'Space short bands across the body.'),
 S([6,7,9].includes(j)?'o':'s',oval(50-r,y,r-1,10+j)+oval(50+r,y,r-1,10+j),'Attach the upper wings at matching heights.'),
 S(c,oval(53-r,62,r-5,8+j)+oval(47+r,62,r-5,8+j),'Overlap a shorter pair below.'),
 S('n',oval(50,26,10)+line(48,21,34,6)+line(52,21,66,6),'Add a round head and splay the antennae.'),
 S('w',seq(2+j%4,k=>oval(18+k*5,y,2)+oval(82-k*5,y,2)),'Mirror small dots across the wing tips.')]
})
series('Reptiles & amphibians','Low silhouettes','Check the long axis from snout to tail before adding scales.','Tree frog|Toad|Gecko|Newt|Salamander|Iguana|Chameleon|Crocodile|Tortoise|Stegosaurus',(j,name,c)=>{
 const w=19+j*1.6,y=50+j
 return [S('d',oval(32,72,12,7)+oval(67,72,13,7),'Flatten two feet along one ground line.'),
 S('g',j<2?oval(50,55,29,25):'M25 55Q62 '+(5+j*2)+' 96 74L47 65Z','Sketch the '+name.toLowerCase()+(j<2?' as a squat oval.':' with a tapering back and tail.')),
 S(c,oval(53,56,w-7,j===8?26:14+j%5),'Build a curved mass over the feet.'),
 S('l',oval(26,48,j===7?23:16,13+j%4),'Push the round head forward.'),
 S('n',oval(22,42,5)+line(13,52,29,55,1),'Place the eye above a short jaw line.'),
 S(j===9?'o':'d',seq(j+2,k=>j===9?'M'+(35+k*4)+' 41l2 -11 3 10Z':oval(39+k*4,50+(k%2)*6,2)),'Repeat '+(j===9?'pointed plates':'small markings')+' down the back.')]
})
function flock(theme,list,beaks,traits,ink){
 series(theme,'Wing and beak','Does the direction of the bill match the angle of the head?',list,(j,name)=>{
 const r=+beaks[j],b=+traits[j],y=33+b,h=14+(j%4)*2,c=ink[j]
 return [S('a',line(41,60,39,87)+line(54,60,57,87)+line(29,87,40,87)+line(46,87,58,87),'Stand the '+name.toLowerCase()+' on two slim legs.'),
 S('n','M56 48L96 '+(36+b*4)+'L83 67L57 60Z','Pull the tail '+(b<4?'up':'out')+' behind the hips.'),
 S(c,oval(48,55,28,h)+oval(33,y,13+b%4),'Overlap a small head with a wider belly.'),
 S('w',oval(37,60,12,h-7),'Curve a pale bib around the chest.'),
 S(c==='n'?'b':'n','M37 48Q55 '+(23+j*2)+' 78 '+(55+b)+'Q52 '+(80-j)+' 37 48Z','Sweep the wing to a point above the tail.'),
 S('o','M23 '+(y-5)+'L'+(19-r*2)+' '+(y+2+b)+'L24 '+(y+5)+'Z','Shape a '+(r>5?'long pointed':'short triangular')+' bill on the left.'),
 S('k',oval(30,y-2,3),'Darken the eye just behind the bill.'),
 S('h',seq(1+b%4,k=>line(44+4*k,49,56+4*k,56,1.5))+oval(29,y-3,1),'Separate the folded feathers with '+(1+b%4)+' light marks and lift an eye glint.')]
 })
}
flock('Garden birds','Sparrow|Blue tit|Wren|Starling|Blackbird|Chaffinch|Thrush|Magpie|Goldfinch|Nuthatch','2323434525','1823567940','abankranyb')
flock('Water birds','Mallard|Coot|Puffin|Kingfisher|Gull|Sandpiper|Cormorant|Oystercatcher|Tern|Pelican','6369576869','6482130574','gknbnanwsw')
flock('Tropical birds','Macaw|Parakeet|Cockatoo|Toucan|Hummingbird|Sunbird|Lovebird|Lorikeet|Hornbill|Quetzal','6449873573','5308691247','rgwkgvyoro')
flock('Wild birds','Kestrel|Falcon|Eagle|Hawk|Raven|Jay|Pigeon|Woodpecker|Hoopoe|Pheasant','3454644784','5713924086','anabkbgray')
function shoal(theme,list,widths,fins,ink){
 series(theme,'Underwater curves','Compare the tail opening to the width of the forehead.',list,(j,name)=>{
 const h=+widths[j]*2+7,f=+fins[j],c=ink[j],x=27+j%4
 return [S(c,'M63 50L96 '+(35-f*2)+'L88 50L96 '+(65+f*2)+'Z','Notch the outer edge of a '+(f>5?'tall':'shallow')+' tail.'),
 S('n','M29 41L'+(37+j*3)+' '+(41-h-f)+'L69 42Z','Set a dorsal fin above the spine.'),
 S(c,oval(42,50,36,h),'Build the '+name.toLowerCase()+' with a '+(h>18?'deep':'streamlined')+' body overlapping the tail.'),
 S('h','M9 54Q44 '+(45+h)+' 76 52Q45 '+(52+2*h)+' 9 54Z','Lift a sliver of reflected light under the body.'),
 S('n','M37 49L'+(52+f)+' '+(54+h)+'L'+(39+f)+' 58Z','Drop a pointed fin below the middle.'),
 S('k',oval(19,48,3.5)+line(7,51,15,53,1),'Add a dark eye and short mouth.'),
 S('w',oval(18,47,1.4)+seq(1+f%5,k=>line(x+7*k,48-h*.6,x+3+7*k,47+h*.4,1+j%3)),'Follow the flank with '+(1+f%5)+' curved bands. Leave the eye glint white.')]
 })
}
shoal('Reef fish','Clownfish|Blue tang|Angelfish|Butterflyfish|Parrotfish|Wrasse|Lionfish|Grouper|Triggerfish|Surgeonfish','6898729768','3476349582','obypgsraob')
shoal('River fish','Minnow|River perch|Trout|Salmon|Pike|Bream|Carp|Bass|Grayling|Arctic char','2534167543','2625347988','sgborgabvg')
shoal('Open ocean','Tuna|Mackerel|Barracuda|Herring|Sardine|Bonito|Flying fish|Mahi mahi|Amberjack|Tarpon','4213223554','7481519463','bnbsbgygsa')
shoal('Sharks','Reef shark|Nurse shark|Blue shark|Tiger shark|Great white shark|Lemon shark|Mako shark|Whale shark|Bull shark|Thresher shark','3425552742','8365837959','babsnybngn')
series('Jellies','Flowing lines','Do the trailing arms have different rhythms?','Moon jelly|Sea nettle|Cannonball jelly|Compass jelly|Egg yolk jelly|Crystal jelly|Box jelly|Flower hat jelly|Purple jelly|Lion’s mane jelly',(j,name,c)=>{
 const r=19+1.8*j,n=4+j
 return [S('b',seq(n,k=>'M'+(50-r+2*r*k/(n-1))+' 44q-9 13 0 23t0 '+(12+k%4*4)+'q6 -10 2 -22t0 -24Z'),'Hang '+n+' fine tentacles below the '+name.toLowerCase()+'.'),
 S(c,'M10 48Q'+(12+j*3)+' '+(3+j)+' 50 9Q'+(88-j*3)+' 4 90 48Z','Sweep a dome over the tentacle roots.'),
 S('v',oval(50,48,40,6+j*.3),'Curve an ellipse under the bell.'),
 S('s',seq(3+j%4,k=>oval(30+k*40/(2+j%4),33,3,6)),'Repeat pale channels around the dome.'),
 S('h',oval(42,20,9,4),'Brush a translucent reflection across the crown.')]
})
series('Sea stars','Radial balance','Check the valleys between arms, not just the points.','Common sea star|Bat star|Cushion star|Brittle star|Sand star|Sunflower star|Morning sun star|Spiny star|Crown of thorns|Northern sun star',(j,name,c)=>{
 const n=[5,5,5,5,5,16,12,6,14,10][j],f=[.45,.7,.81,.18,.36,.61,.5,.3,.73,.56][j]
 return [S(c,star(50,50,44,n,f),'Join '+n+' tips to form the '+name.toLowerCase()+'.'),
 S('t',ring(50,50,41,n,(x,y)=>line(50,50,x,y,2)),'Bring one ridge down the middle of each arm.'),
 S('y',oval(50,50,5+f*12),'Soften the join with a round centre.'),
 S('w',ring(50,50,24,n,(x,y)=>oval(x,y,1+f*2)),'Space raised spots along a shared circle.'),
 S('a',ring(50,50,6,n,(x,y)=>oval(x,y,1)),'Stipple the centre without filling it in.')]
})
function bloom(theme,list,counts,shape,inks){
 series(theme,'Petal spacing','Count the gaps between petals. Does the stem meet the centre?',list,(j,name)=>{
 const n=+counts[j]||12,r=+shape[j]+6,y=35
 return [S('g','M49 35Q'+(34+j*4)+' 68 49 96H53Q'+(39+j*4)+' 68 51 35Z','Bend a single stem towards the '+name.toLowerCase()+' head.'),
 S('d','M50 86Q14 '+(81-j)+' 10 61Q36 60 50 86Z','Fold a broad leaf towards the left.'),
 S('l','M50 75Q78 '+(38+j)+' 90 53Q78 76 50 75Z','Place a second leaf higher on the right.'),
 S(inks[j],ring(50,35,r,n,(x,y)=>oval(x,y,Math.max(4,17-n),9+j%6)),'Arrange '+n+' petals around a common centre. Mark opposite tips first.'),
 S('h',ring(50,35,r+3,n,(x,y)=>line(50,35,x,y,2)),'Pull a lighter vein into each petal.'),
 S('o',oval(50,y,6+j%6),'Cover the petal joins with a round disc.'),
 S('y',ring(50,35,4,n,(x,y)=>oval(x,y,1)),'Dot a ring of pollen around the disc.')]
 })
}
bloom('Wildflowers','Buttercup|Blue flax|Cornflower|Poppy|Anemone|Cosmos|Wood violet|Clover flower|Primrose|Marigold','5584685050','5466783579','ybbrwppvyo')
bloom('Garden flowers','Daffodil|Dahlia|Zinnia|Sunflower|Geranium|Camellia|Peony|Chrysanthemum|Hellebore|Aster','6090568059','8949746685','ypryprpwvv')
bloom('Tropical blossoms','Frangipani|Hibiscus|Jasmine|Passion flower|Orchid|Gardenia|Oleander|Plumeria rubra|Ixora|Desert rose','5550565545','9384236072','wrwvpwrpop')
function leaves(theme,list,counts,angles,inks){
 series(theme,'Botanical contours','Compare how much stem shows between consecutive pairs.',list,(j,name)=>{
 const n=+counts[j]||10,d=+angles[j],w=18+d*2
 const tips=(sign,vein)=>seq(n,k=>{
 const x=50+sign*(w-k*.8),y=82-k*55/n,B=y-d-7
 return vein?line(50,y,x,B,.7):'M50 '+y+'Q'+x+' '+(y+7)+' '+x+' '+B+'Q50 '+(B-3)+' 50 '+y+'Z'
 })
 return [S('d',box(49,16,2,78),'Mark the central axis of the '+name.toLowerCase()+'.'),
 S(inks[j],tips(-1,false),'Stack '+n+' pointed lobes up the left edge. Shorten them near the tip.'),
 S('g',tips(1,false),'Echo the spacing on the right.'),
 S('l','M50 31Q'+(36-j)+' 12 50 3Q'+(64+j)+' 12 50 31Z','Close the top with one spear-shaped leaf.'),
 S('w',tips(1,true)+tips(-1,true),'Draw fine veins from the stem outwards.')]
 })
}
leaves('Herbs','Basil|Sage|Rosemary|Peppermint|Tarragon|Thyme|Oregano|Lemon balm|Marjoram|Savory','3495764328','5394231657','lgdggllgdd')
leaves('Fronds','Sword fern|Lady fern|Bracken|Maidenhair|Royal fern|Ostrich fern|Bird nest fern|Tree fern|Holly fern|Button fern','0986873549','8491793722','gglddglglg')
leaves('Compound leaves','Ash leaf|Rowan|Walnut leaf|Acacia|Wisteria|Locust leaf|Neem|Tamarind|Elder leaf|Sumac','4579865038','8687475015','gyolglrrdo')
series('Trees','Crown silhouette','Can you read the branching pattern without individual leaves?','Pear tree|Silver birch|Weeping willow|Olive tree|Baobab|Maple tree|Poplar|Beech|Chestnut tree|Cherry tree',(j,name,c)=>{
 const w=[7,3,6,9,16,9,4,8,10,7][j],r=[19,13,20,15,12,21,11,18,20,17][j]
 return [S(j===1?'w':'a','M'+(50-w)+' 94L47 29H53L'+(50+w)+' 94Z','Taper the '+name.toLowerCase()+' trunk from a firm base.'),
 S('a',line(50,66,27,35,4)+line(50,62,72,31,5),'Split two boughs at different heights.'),
 S('d',oval(34,42,r,13+j%4*3)+oval(66,42,r,14+j%3*4),'Block the shaded side boughs into oval masses.'),
 S(j===9?'p':j===5?'o':'g',oval(50,31,r+2,21+j%4*2),'Overlap them with a central crown.'),
 S(j===9?'w':'l',seq(4+j,k=>oval(25+k*48/(3+j),30+Math.sin(k)*9,4,j===2?21:6)),'Break the canopy into light clusters.'),
 S('t',line(50,68,51,91,w*.6),'Shade one side of the trunk.')]
})
series('Succulents','Leaf rosettes','Turn the page mentally to check even radial spacing.','Aloe vera|Echeveria|Haworthia|Houseleek|Jade plant|Stonecrop|Aeonium|Ghost plant|Zebra succulent|Tiger aloe',(j,name,c)=>{
 const n=5+j,petals=(r,w)=>ring(50,35,r,n,(x,y)=>line(50,50,x,y,w))
 return [S('d',petals(42,9+j%4),'Fan '+n+' fleshy leaves out from the centre of the '+name.toLowerCase()+'.'),
 S('g',ring(50,50,35,n,(x,y)=>oval(x,y,6+j%3)),'Soften the outer ends with curved tips.'),
 S('l',petals(29,7),'Shorten the next layer towards the core.'),
 S('s',star(50,50,23,n,.53),'Nest a cooler star in the rosette.'),
 S('w',ring(50,50,18,n,(x,y)=>oval(x,y,1.4)),'Lift a dot on each inner ridge.')]
})
series('Seed heads','Repeating seeds','Compare the size of the outer seeds with those in the centre.','Dandelion clock|Allium|Teasel|Thistle|Globe amaranth|Milkweed pod|Poppy capsule|Lotus pod|Burdock|Scabious seed head',(j,name,c)=>{
 const n=7+j*2,r=18+j
 return [S('g',line(50,94,50,36,3),'Raise a slim stem under the '+name.toLowerCase()+'.'),
 S('a',oval(50,36,r-4,17+j),'Round the top into an oval seed case.'),
 S('d',ring(50,36,r,n,(x,y)=>line(50,36,x,y,1)),'Fan '+n+' spokes out from the centre.'),
 S(j===0?'w':c,ring(50,36,r,n,(x,y)=>oval(x,y,3,4)),'Finish each spoke with a small husk.'),
 S('y',ring(50,36,10,n,(x,y)=>oval(x,y,1.5)),'Stipple a second ring closer to the stem.')]
})
series('Climbing plants','Winding stems','Trace the continuous curve through the leaf joins.','Ivy|Morning glory|Honeysuckle|Clematis|Sweet pea|Jasmine vine|Passion vine|Trumpet vine|Climbing rose|Grape vine',(j,name,c)=>{
 const n=4+j,at=k=>[50+21*Math.sin(k*1.8),10+80*k/(n-1)]
 return [S('d',seq(n-1,k=>line(...at(k),...at(k+1),2)),'Build a winding '+name.toLowerCase()+' stem with '+n+' turning points.'),
 S('g',seq(n,k=>{let [x,y]=at(k);return oval(x-8,y,11,5)}),'Let leaves project from each joint.'),
 S('l',seq(n,k=>{let [x,y]=at(k);return oval(x+6,y,7,4)}),'Draw smaller leaves on the opposite side.'),
 S(c,seq(n,k=>oval(...at(k),5)),'Place small coloured buds over the joints.'),
 S('w',seq(n,k=>oval(...at(k),1.7)),'Lift a spot of light inside each bud.')]
})
const dots=(n,x=50,y=50,r=17,size=2)=>seq(n,k=>oval(x+r*Math.cos(2*Math.PI*k/n),y+r*Math.sin(2*Math.PI*k/n),size))
series('Fruit','Fruit silhouettes','Can you identify the fruit from the outer edge alone?','Cherry pair|Green apple|Pear|Plum|Orange slice|Banana bunch|Peach half|Strawberry|Pineapple|Watermelon slice',(j,name)=>{
 const fruit=[
 [oval(29,66,19)+oval(72,67,19),'two touching circles','M28 50L48 12L52 12L74 50L70 51L50 17L32 51Z',oval(22,60,4)],
 ['M50 29C4 5 7 94 49 86C90 96 99 9 50 29Z','two rounded lobes',line(51,34,56,11,4),oval(30,44,5,8)],
 ['M12 65Q13 51 30 37Q35 16 50 16Q65 16 70 37Q110 88 50 92Q12 92 12 65Z','a narrow neck over a heavy base',line(50,20,58,4,3),oval(27,58,4,10)],
 [oval(50,56,30,35),'a tall egg shape',line(50,23,46,8,3),'M46 23Q28 42 44 83Q21 42 46 23Z'],
 [oval(50,52,41),'a broad circle',oval(50,52,35),ring(50,52,34,8,(x,y)=>line(50,52,x,y,2))],
 ['M11 37Q43 96 80 12L92 17Q68 125 11 57Z','a broad rising crescent',box(78,8,11,10),'M18 49Q52 99 86 22Q49 92 18 49Z'],
 [oval(50,54,36,37),'a gently flattened oval',oval(50,55,16,22),oval(44,50,5,9)],
 ['M15 38C15 14 86 14 86 38Q51 144 15 38Z','a rounded triangle',star(50,23,20,6),dots(8,50,47,15)],
 [oval(50,59,29,36),'a long oval','M47 30L25 6L45 17L51 2L56 17L79 8L59 31Z',seq(5,k=>line(31,41+k*9,68,49+k*9,2))],
 ['M6 28H94Q50 146 6 28Z','a flat rim over a semicircle','M12 31H88Q50 127 12 31Z',dots(6,50,46,13)]][j]
 return [S('t',oval(50,90,28,4),'Place a narrow ground shadow under the '+name.toLowerCase()+'.'),S('rrgvo yoryg'.replace(' ','')[j],fruit[0],'Shape the fruit as '+fruit[1]+'.'),S(['g','g','a','a','y','a','a','g','g','r'][j],fruit[2],['Join two stems at a point.','Lean the stalk right.','Turn the stem away from the neck.','Fit the stalk in the top.','Keep the rind equally thick.','Square off the stem.','Nest an oval stone in the middle.','Cut pointed leaves around the top.','Raise a spiky crown.','Inset a red wedge inside the rind.'][j]),S(j===9?'k':'w',fruit[3],['Lift a highlight on the left cherry.','Curve the glint around one lobe.','Highlight the widest part.','Taper a seam down one side.','Divide the inner circle into segments.','Follow the bend with a pale streak.','Catch the light on the stone.','Dot pale seeds along the face.','Angle five rows across the skin.','Space dark seeds across the flesh.'][j])]
})
series('Vegetables','Tapered forms','Do the leaves grow out of the broad end?','Carrot|Radish|Aubergine|Tomato|Pumpkin|Turnip|Beetroot|Courgette|Red onion|Chilli pepper',(j,name)=>{
 const w=[24,30,27,39,42,34,32,17,30,18][j],b=[2,26,46,40,42,8,14,24,40,1][j]
 return [S('orvrowrgar'[j],'M50 23Q'+(50+w*2)+' 20 '+(50+b/2)+' 85Q50 96 '+(50-b/2)+' 85Q'+(50-w*2)+' 20 50 23Z','Start the '+name.toLowerCase()+' at its shoulders. '+(b<20?'Taper down to a point.':'Round the base.')),
 S('d',line(50,28,43+j,6,4),'Angle the stalk away from the centre.'),
 S('g',star(50,22,12+j%5,4+j%4),'Fan a small crown across the shoulder.'),
 S('t','M'+(54+w/2)+' 34Q'+(50+w*.8)+' 54 50 88Q'+(54+w)+' 51 '+(54+w/2)+' 34Z','Deepen the right contour towards the root.'),
 S('h',oval(50-w*.39,41,3,6+j%5),'Lift a narrow reflection on the opposite side.')]
})
function plate(theme,list,toppings,base,colour){
 series(theme,'Food illustration','Check that the toppings follow the surface instead of floating above it.',list,(j,name,c)=>{
 const n=3+j,round=base==='round',slice=base==='slice',rim=base==='bowl',stack=base==='stack',x=50,y=rim?43:50
 const shape=round?oval(50,50,38,32+j%6):slice?'M8 20H92L'+(25+j*5)+' 90Z':rim?'M8 43Q50 143 92 43Z':stack?seq(2+j%4,k=>oval(50,69-9*k,37-k,12)):box(16,19,68,62)
 const top=rim?oval(50,43,42,17):slice?'M14 25H86L'+(25+j*5)+' 82Z':stack?oval(50,60-9*(j%4),36,13):round?oval(50,50,32,27+j%6):box(20,23,60,53)
 const z=stack?60-9*(j%4):slice?38:y
 return [S('t',oval(50,84,40,5),'Ground the '+name.toLowerCase()+' with a flat shadow.'),
 S(rim?'b':colour,shape,rim?'Sweep a deep bowl below a wide mouth.':slice?'Angle the two cut edges towards a single point.':stack?'Overlap low ellipses, leaving a narrow band visible on each.':round?'Draw a broad oval. Check the width against the height.':'Block in a rectangle with level edges.'),
 S(c,top,rim?'Nest an ellipse of soup inside the rim.':stack?'Lay the top layer along the same tilt.':'Follow the outline inside the edge to leave a rim.'),
 S('a',seq(n,k=>{const X=50+Math.cos(6.283*k/n)*(slice?16:22),Y=z+Math.sin(6.283*k/n)*(rim||slice||stack?7:17);return [oval(X,Y,3),box(X-2,Y-2,5,4),line(X-3,Y-2,X+3,Y+2,2),star(X,Y,4)][j%4]}),'Distribute '+n+' '+names(toppings)[j]+' across the surface. Shorten the ones at the back.'),
 S('w',seq(2+j%4,k=>line(42+k*4,z-3,45+k*4,z+3,1.4)),'Finish with a few thin accents near the centre.')]
 })
}
plate('Bakery','Sesame bun|Fruit scone|Kaiser roll|Star cookie|Chocolate chip cookie|Shortbread round|Poppy seed roll|Flower biscuit|Oat cake|Raisin bun','seed clusters|fruit pieces|score marks|stars|chocolate drops|sugar cubes|seed lines|flower shapes|oat clusters|raisins','round','a')
plate('Sliced treats','Pepperoni pizza|Cheesecake wedge|Apple pie slice|Pumpkin pie slice|Berry tart wedge|Carrot cake slice|Key lime slice|Party cake wedge|Plum pie slice|Focaccia wedge','pepperoni rounds|crumbs|pastry strips|spice stars|berries|walnut pieces|zest marks|sprinkles|plum pieces|olives','slice','o')
plate('Soup bowls','Pea soup|Tomato bisque|Chicken noodle soup|Herb broth|Lentil soup|Miso soup|Onion soup|Pumpkin soup|Mushroom soup|Corn chowder','peas|croutons|noodle strands|parsley sprigs|lentil clusters|tofu cubes|onion strips|herb tips|mushroom caps|corn kernels','bowl','s')
plate('Stacked food','Pikelets|Breakfast pancakes|Smoked salmon bagel|Layered sponge|Crumpets|French macarons|Deli roll|Rainbow layer cake|Buckwheat pancakes|Oat sandwich','berries|butter pieces|salmon strips|icing stars|air pockets|sugar crystals|herb strips|sugar stars|fruit slices|oat flakes','stack','o')
plate('On toast','Banana toast|Feta toast|Avocado toast|Jam toast|Beans on toast|Cheese toast|Egg toast|Honey toast|Fig toast|Tomato bruschetta','banana slices|feta cubes|avocado strips|fruit shapes|beans|cheddar pieces|chive sprigs|honey stars|fig rounds|tomato cubes','bread','a')
series('Drinks','Glass and liquid','Are the ice cubes inside the sides of the glass?','Orange juice|Lemon squash|Iced coffee|Strawberry milk|Pink lemonade|Grape soda|Mint cooler|Blueberry smoothie|Limeade|Milk tea',(j,name,c)=>{
 const w=22+j*1.5,b=14+j
 return [S('s','M'+(50-w)+' 21H'+(50+w)+'L'+(50+b)+' 91H'+(50-b)+'Z','Taper the '+name.toLowerCase()+' glass towards a level base.'),
 S(c,'M'+(55-w)+' 35H'+(45+w)+'L'+(47+b)+' 87H'+(53-b)+'Z','Leave a clear rim and fill the lower section.'),
 S('n',line(46,70,58+j*3,5,3),'Lean a straw through the surface.'),
 S('h',seq(2+j%4,k=>box(37+15*(k%2),40+12*Math.floor(k/2),9,9)),'Stagger bright ice cubes around the straw.'),
 S('w',line(55-w,26,55-b,78,2),'Follow the left edge with a long glint.')]
})
// A small visual vocabulary for badges, signs and themed equipment.
const signs={
 heart:'M50 85Q-6 40 24 19Q40 12 50 32Q65 9 82 22Q103 44 50 85Z',
 star:star(50,50,41),moon:'M62 10A40 40 0 1 0 90 71Q34 81 62 10Z',
 sun:star(50,50,43,12,.72),flower:ring(50,50,23,6,(x,y)=>oval(x,y,16))+oval(50,50,12),
 bolt:'M54 5L17 58H46L34 96L84 37H57L77 5Z',tree:'M50 5L21 47H35L10 77H44V94H56V77H90L65 47H79Z',
 diamond:'M50 6L86 50L50 94L14 50Z',anchor:box(45,17,10,62)+box(25,32,50,8)+'M9 56Q50 96 91 56Q53 124 9 56Z'+oval(50,17,11),
 crown:'M10 24L35 45L50 10L67 45L90 24L79 79H21Z',
 cross:box(38,9,24,82)+box(9,38,82,24),book:'M8 21L50 31L92 21V80L50 91L8 80Z',
 flag:box(20,10,7,83)+'M25 12L95 23L25 49Z',house:'M4 48L50 6L96 48H84V91H16V48Z',
 fish:oval(43,50,35,23)+'M66 50L97 21V79Z',cloud:oval(29,57,24)+oval(52,42,26)+oval(72,57,23),
 note:oval(26,71,16,12)+oval(71,63,16,12)+box(34,18,8,54)+box(79,11,8,52)+'M34 18L87 11V25L34 32Z',
 key:oval(29,50,23)+box(39,45,55,10)+box(80,51,10,17),
 drop:'M50 4Q-10 90 50 94Q110 90 50 4Z',paw:oval(50,64,29,22)+oval(16,44,10,13)+oval(37,24,10,14)+oval(63,24,10,14)+oval(84,44,10,13)
}
const icons=Object.keys(signs)
function badge(key,x,y,w,ink='w',text){
 return [text||'Centre a small '+key+' emblem. Leave a clear border around it.',colours[ink],signs[key],'translate('+(66+2.68*(x-w/2))+' '+(16+2.68*(y-w/2))+') scale('+w*.0268+')']
}
series('Ice lollies','Outline control','Check that the stick sits under the centre of the frozen block.','Apricot ice pop|Lemon ice pop|Fudge bar|Raspberry ice|Strawberry yoghurt bar|Blackcurrant ice|Pistachio bar|Blueberry ice|Melon ice|Coconut ice',(j,name,c)=>{
 const w=16+j*1.6
 return [S('a',box(46,64,8,32),'Centre a wooden handle under the '+name.toLowerCase()+'.'),
 S(c,'M'+(50-w)+' 73V33Q50 '+(-15+j*3)+' '+(50+w)+' 33V73Z','Arch a smooth top above two parallel edges.'),
 S('w','M'+(50-w)+' 36Q50 '+(-9+j*3)+' '+(50+w)+' 36V42L50 '+(48+j)+'L'+(50-w)+' 42Z','Dip a pale cap into a point.'),
 S('a',seq(3+j,k=>oval(38+k*24/(j+2),34+k%2*5,1.4)),'Stipple a row of crunchy pieces across the cap.'),
 S('h',box(55-w,47,4,19),'Lift one strip along the side.'),
 badge(icons[19-j],51,60,22,'w','Reserve a pale '+icons[19-j]+' shape in the frozen centre.')]
})
series('Party cakes','Layer spacing','Keep the icing, base and candles on parallel lines.','First birthday cake|Twin candle sponge|Three candle gateau|Four candle cake|Fifth birthday torte|Six candle sponge|Seven candle cake|Eight candle gateau|Ninth birthday cake|Tenth birthday cake',(j,name,c)=>{
 const n=j+1,at=k=>50+(k-j/2)*7
 return [S('a',box(11,40,78,45),'Build the '+name.toLowerCase()+' from a low block.'),
 S(c,seq(2+j%3,k=>box(11,46+10*k,78,5)),'Separate sponge layers with even bands.'),
 S('w',box(10,38,80,10)+seq(8,k=>oval(15+10*k,48,5,4+k%3)),'Round the icing into alternating drips.'),
 S('b',seq(n,k=>box(at(k)-2,22,4,17)),'Space '+n+' candle'+(n>1?'s':'')+' around the midpoint.'),
 S('o',seq(n,k=>oval(at(k),16,2.5,5)),'Balance a small flame over each wick.'),
 badge(icons[j],50,68,30,'w','Decorate the front of the cake with a '+icons[j]+' icing motif.')]
})
function themed(theme,skill,object,check,make,offset=0){
 const keys=seqNames(offset)
 series(theme,skill,check,keys.map(k=>cap(k)+' '+object).join('|'),(j,name,c)=>make(j,keys[j],c))
}
function cap(s){return s[0].toUpperCase()+s.slice(1)}
function seqNames(offset){return Array.from({length:10},(_,j)=>icons[(j+offset)%icons.length])}
themed('Bags','Fastenings','satchel','Compare the flap and buckle with the centre of the handle.',(j,k,c)=>[
 S('a','M24 44Q50 '+(-21+j*3)+' 76 44L69 44Q50 '+(1+j*3)+' 31 44Z','Draw a curved handle with a gap for the hand.'),
 S(c,box(10,34,80,53),'Hang a broad rectangular bag below the handle.'),
 S('t','M10 36H90V55L50 '+(65+j)+'L10 55Z','Bring the flap to a shallow central point.'),
 S('a',box(43,60+j,14,14),'Fasten the flap with a leather tab.'),badge(k,50,47,23)])
themed('Ceramics','Cylinders','mug','Trace the handle opening without crossing the side.',(j,k,c)=>[
 S('a','M70 34C107 20 103 83 68 72V64C92 70 98 36 70 43Z','Loop a thick handle out to the right.'),
 S(c,'M13 23H74V74Q45 '+(92+j)+' 13 74Z','Shape the bottom with one soft arc.'),
 S('w',oval(43,23,31,8),'Open the top with an ellipse.'),S('a',oval(43,24,26,5),'Nest the tea inside the rim.'),badge(k,43,52,33)],10)
themed('Toys','Solid planes','building block','Do the receding edges converge in the same direction?',(j,k,c)=>[
 S(c,box(12,29,59,59),'Start with a square front face.'),
 S('t','M71 29L89 '+(9+j)+'V68L71 88Z','Recede the right face towards the upper right.'),
 S('h','M12 29L30 '+(9+j)+'H89L71 29Z','Keep the back edge level.'),badge(k,41,59,45)],4)
themed('Clothes','Fabric folds','T-shirt','Keep the sleeves at matching angles.',(j,k,c)=>[
 S(c,'M34 15H66L96 34L83 52L72 44V89H28V44L17 52L4 34Z','Mark both shoulders before joining the sleeves to the body.'),
 S('n','M35 15Q50 '+(41+j)+' 65 15H60Q50 30 40 15Z','Curve the seam under the neckline.'),
 S('t',line(31,58,35,82,3)+line(70,55,66,82,3),'Taper two folds towards the lower hem.'),badge(k,50,52,31)],7)
themed('Stationery','Bookbinding','notebook','Check the gaps between rings.',(j,k,c)=>[
 S('a',box(18,12,65,79),'Draw the back cover just below the page block.'),
 S('w',box(19,10,63,78),'Leave a narrow strip of the cover visible.'),
 S(c,box(18,7,65,77),'Offset the top cover.'),
 S('n',seq(5+j,k=>box(12,15+61*k/(4+j),12,2)),'Space '+(5+j)+' binding rings down the left edge.'),badge(k,51,45,42)],3)
themed('Timepieces','Nested forms','wristwatch','Does the strap run through the dial centre?',(j,k,c)=>[
 S(c,box(36,2,28,96),'Draw a straight strap.'),
 S('n',oval(50,50,30),'Place a round case halfway down the strap.'),
 S('w',oval(50,50,26),'Keep an even rim around the dial.'),badge(k,50,53,26,'p'),
 S('k',line(50,50,50,29)+line(50,50,50+18*Math.sin(j*.6+1),50-18*Math.cos(j*.6+1)),'Join the two hands exactly over the emblem.')],9)
themed('Lighting','Light and dark','lantern','Keep the handle thinner than the frame.',(j,k,c)=>[
 S('n',oval(50,22,17,18),'Start with the outer ring of the handle.'),
 S('w',oval(50,22,13,14),'Open the centre of the loop.'),
 S(c,box(20,30,60,57)+'M10 35L50 17L90 35Z','Fit a sloping cap over a square frame.'),
 S('y',box(26,39,48,41),'Leave narrow rails around the glowing panel.'),badge(k,50,59,34,'n'),
 S('n',box(15,85,70,4+j*.6),'Anchor the lantern on a darker foot.')],12)
themed('Tableware','Radial pattern','plate','Look for even spacing around the rim.',(j,k,c)=>[
 S(c,oval(50,50,45),'Draw the outer circle in two confident sweeps.'),
 S('w',oval(50,50,35),'Repeat the circle inside the rim.'),
 S('n',dots(8+j,50,50,40,2),'Place '+(8+j)+' dots on the border.'),badge(k,50,50,57,c)],2)
themed('Sports gear','Curved panels','skateboard','Compare the wheel spacing at both ends.',(j,k,c)=>[
 S('n',box(25,17,50,9)+box(25,74,50,9),'Put two axles parallel to each other.'),
 S(c,oval(50,50,20+j*.55,48),'Sweep a long symmetrical deck across the axles.'),
 S('w',dots(4,50,20,4,1)+dots(4,50,80,4,1),'Mark four bolt heads above each axle.'),badge(k,50,50,39)],5)
themed('Accessories','Small details','pendant','Check that the chain meets the top of the medallion.',(j,k,c)=>[
 S('n',line(11,4,50,43)+line(89,4,50,43),'Bring two lengths of chain into a V.'),
 S('y',oval(50,61,33),'Hang a gold disc below the join.'),
 S(c,oval(50,61,27),'Inset a round enamel panel.'),badge(k,50,61,46),
 S('w',dots(9+j,50,61,30,1.5),'Highlight the rim with '+(9+j)+' tiny beads.')],10)
// Articulated figures. Each study changes the joint positions, not only the costume.
const poses=[
 ['Standing','At ease|Hands on hips|Arms folded|Salute|Open arms|Waving hello|Pointing left|One hand raised|Arms overhead|Victorious stance',[[23,58,77,58],[41,57,59,57],[60,43,40,43],[26,62,61,19],[9,41,91,41],[28,65,78,13],[6,34,73,64],[30,59,65,5],[37,6,63,6],[18,9,82,9]]],
 ['Dance','First position|Side reach|Ballet turn|Jazz hands|Waltz lead|Disco point|Flamenco arch|High kick|Ballet leap|Curtain bow',[[42,54,58,54],[7,39,67,7],[38,6,82,43],[16,23,84,23],[21,34,74,47],[34,59,83,4],[31,14,58,6],[19,44,77,26],[9,21,91,22],[34,63,66,63]]],
 ['Athletics','Jogger|Sprinter|Hurdler|Shot putter|Goalkeeper|Long jumper|Skater|Boxer|Gymnast|Marathon finish',[[28,40,72,57],[17,60,74,24],[11,28,81,55],[32,23,87,29],[7,24,93,24],[26,11,76,11],[14,52,88,30],[39,28,65,30],[42,4,58,4],[11,15,89,15]]],
 ['Balance','Tree pose|Warrior pose|Tai chi turn|Standing stretch|Side bend|Heel raise|Balance beam|Single leg squat|Dancer pose|Eagle pose',[[48,40,52,40],[8,36,92,36],[17,40,58,33],[43,4,57,4],[19,58,36,6],[33,12,67,12],[6,46,94,46],[21,37,79,37],[21,62,84,20],[52,28,48,28]]],
 ['Work gestures','Carrying a box|Pulling a rope|Lifting a shelf|Directing traffic|Conducting|Reading a map|Sweeping|Hanging a picture|Climbing|Reaching down',[[34,51,66,51],[17,36,24,52],[27,12,73,12],[9,38,69,9],[22,22,83,36],[32,45,68,43],[34,38,69,58],[28,16,72,17],[27,12,71,37],[24,69,72,63]]]
]
poses.forEach(([theme,list,pairs],g)=>series(theme,'Figure gesture','Does the weight fall over a planted foot? Compare wrist and elbow height.',list,(j,name,c)=>{
 const [a,b,x,y]=pairs[j],lean=(j%5-2)*(g+1),cx=50+lean
 const legs=[[35,93,65,93],[24,92,75,92],[14,88,78,83],[51,91,63,67],[35,94,67,89]][g].slice()
 if(g===1&&j>=7&&j<9)legs.splice(0,4,9,60,89,j===8?61:93)
 if(g===3&&j===1)legs.splice(0,4,15,91,85,91)
 if(g===2&&j===2)legs.splice(0,4,6,67,90,79)
 const [u,v,X,Y]=legs,arms=(A,B,sign)=>line(cx+sign*9,35,cx+sign*21,(B+41)/2,5)+line(cx+sign*21,(B+41)/2,A,B,5)
 return [S('a',oval(cx,19,9,11),'For '+name.toLowerCase()+', place an egg-shaped head over the shoulder line.'),
 S(c,'M'+(cx-12)+' 31h24L59 61H41Z','Connect sloping shoulders to the hips. '+(lean<0?'Lean left.':lean>0?'Lean right.':'Keep the spine upright.')),
 S('n',line(46,60,39-j,74,7)+line(39-j,74,u,v,6),'Set the left knee before aiming the shin towards its foot.'),
 S('b',line(54,60,59+j,71,7)+line(59+j,71,X,Y,6),'Compare the second heel with the first. '+(Y<v?'Raise it.':'Keep it grounded.')),
 S('a',arms(a,b,-1),'Bend the left elbow and aim the hand '+(b<31?'above the shoulder.':b>50?'towards the hip.':'across chest height.')),
 S('a',arms(x,y,1),'Bring the other wrist '+(y<b?'higher.':y>b?'lower.':'level with the first.')),
 S('k',oval(cx,12,9,5)+line(u-5,v,u+2,v,3)+line(X-2,Y,X+5,Y,3),'Add hair and short flat shoes. Check the whole gesture.'),
 ...(g===4?[S(j===5?'w':'a',[box(34,36,32,17),line(3,6,40,85,2),box(9,7,82,5),box(6,29,7,10),line(22,22,11,4,1),box(31,36,38,18),line(28,32,91,79,3)+box(77,78,19,6),box(28,16,44,12),line(26,3,26,95)+line(71,3,71,95)+seq(5,k=>box(26,12+k*18,45,2)),oval(24,77,7)][j],'Fit the '+['box','rope','shelf','signal paddle','baton','map','broom','frame','ladder','ball'][j]+' against the hand. Check the contact point.')]:[])]
}))
const faces=[
 ['Expressions','Delighted|Curious|Worried|Sleepy|Surprised|Grumpy|Laughing|Sceptical|Embarrassed|Amazed'],
 ['Hair','Bob haircut|Side part|Curly fringe|High bun|Twin buns|Short crop|Spiky fringe|Side ponytail|Braids|Afro'],
 ['Eyewear','Round glasses|Reading glasses|Square frames|Wide sunglasses|Half moon specs|Swim goggles|Pilot glasses|Oval glasses|Tiny spectacles|Oversized frames'],
 ['Headwear','Beanie|Sun hat|Party hat|Headband|Beret|Baseball cap|Crown portrait|Top hat|Bowler hat|Winter pompom'],
 ['Portraits','Freckled face|Moustache|Goatee|Bushy brows|Rosy cheeks|Sideburns|Full beard|Eyepatch|Face paint|Long lashes']]
faces.forEach(([theme,list],g)=>series(theme,'Facial features','Cover the mouth and see how much expression the brows convey.',list,(j,name,c)=>{
 const w=26+j%5,y=46+j%3,hair=[box(17,22,66,57),oval(41,24,27,15),seq(6,k=>oval(24+k*10,23,10)),oval(50,12,11),oval(23,19,13)+oval(77,19,13),oval(50,22,28,9),star(50,29,29,13,.6),oval(79,46,14,28),seq(6,k=>oval(19,29+k*10,7)+oval(81,29+k*10,7)),oval(50,42,43,40)]
 const hats=[oval(50,25,30,21)+box(17,26,66,7),oval(50,28,46,7)+box(28,9,44,20),'M25 32L50 1L75 32Z',box(21,21,58,10),oval(42,21,34,13),oval(50,25,30,13)+box(20,28,76,6),signs.crown,box(29,3,42,27)+box(13,28,74,6),oval(50,25,25,20)+box(12,27,76,5),oval(50,23,29,16)+oval(50,7,7)]
 const details=[dots(8,50,57,18,1.5),oval(41,63,11,4)+oval(59,63,11,4),star(50,78,10,3),'M27 40L45 36V42H27ZM55 36L73 40V42H55Z',oval(31,58,7,4)+oval(69,58,7,4),box(20,35,6,25)+box(74,35,6,25),'M21 53Q50 86 79 53Q50 117 21 53Z',oval(36,47,12)+line(20,30,77,55),star(66,56,10),seq(4,k=>line(29+k*4,45,26+k*4,40,1)+line(59+k*4,45,56+k*4,40,1))]
 const gl=(x)=>j===2?box(x-11,y-9,22,18):oval(x,y,[11,10,11,14,12,13,14,12,8,15][j],[11,7,9,9,6,12,13,7,8,15][j])
 return [S(c,'M9 97Q13 71 50 74Q87 71 91 97Z','Block in two shoulders beneath the '+name.toLowerCase()+' study.'),
 S('k',g===1?hair[j]:oval(50,43,w+4,35),'Mark the '+(g===1?name.toLowerCase():'hair mass')+' before drawing the face.'),
 S(['#eda979','#ab6746','#f1bc90','#8c523b'][j%4],oval(50,50,w,32),'Fit a tall cheek oval between the sides.'),
 S('k',oval(36,y,3,g===0&&j===3?1:4)+oval(64,y,3,g===0&&j===3?1:4)+line(28,36+j%5,44,39-j%4,2)+line(56,39-j%3,72,36+j%4,2),'Match the eye heights and angle the brows.'),
 S('r',g===0&&[4,6,9].includes(j)?oval(50,66,5+j%4,8):'M39 65Q50 '+[80,68,54,66,60,53,77,62,72,68][j]+' 61 65Q50 '+[86,72,58,69,64,57,81,66,76,72][j]+' 39 65Z','Use the mouth curve to set the mood.'),
 g===3&&j===6?badge('crown',50,18,42,'y'):S(g===3?c:g===4&&j===4?'p':g===0?'w':'k',g===2?gl(35)+gl(65)+box(44,y-1,12,2):g===3?hats[j]:g===4?details[j]:g===1?oval(50,21,24,7):oval(35,y-1,1)+oval(63,y-1,1),g===2?'Bridge the two frames across the nose.':g===3?'Fit the '+name.toLowerCase()+' above the brows.':g===4?'Add the distinctive '+name.toLowerCase()+' detail.':g===1?'Join the fringe across the forehead.':'Lift two dots of light from the pupils.'),
 ...(g===2?[S('s',oval(35,y,6,4)+oval(65,y,6,4),'Leave pale reflections inside the rims.')]:[])]
}))
const venues=[
 ['Shops','Pet shop|Music store|Bookshop|Florist|Fish market|Jeweller|Christmas shop|Locksmith|Pharmacy|Lighting store','paw note book flower fish diamond tree key cross sun'],
 ['Public buildings','Animal shelter|Concert hall|Library|Botanical centre|Aquarium|Museum of gems|Forestry office|Town hall|First aid station|Observatory','paw note book flower fish diamond tree flag cross moon'],
 ['Pavilions','Dog show pavilion|Festival stage|Story tent|Flower show tent|Fishing booth|Craft fair tent|Woodland pavilion|Race tent|Medic tent|Solar pavilion','paw note book flower fish diamond tree flag cross sun'],
 ['Towers','Wildlife lookout|Bell tower|Archive tower|Rose turret|Coast watch|Crystal keep|Forest lookout|Signal tower|Hospital tower|Astronomy tower','paw note book flower anchor diamond tree flag cross moon'],
 ['Cottages','Kennel cottage|Musician’s cottage|Writer’s retreat|Gardener’s cottage|Fisherman’s cottage|Royal lodge|Woodcutter’s hut|Gatehouse|Nurse’s lodge|Beach bungalow','paw note book flower fish crown tree key cross sun'],
 ['Station entrances','Zoo station|Opera station|University station|Garden station|Port station|Palace station|Park station|Stadium station|Hospital station|Weather station','paw note book flower anchor crown tree flag cross cloud'],
 ['Boathouses','Seal sanctuary|Floating theatre|Floating library|Floating flower shop|Fish shack|Yacht club|Lake cabin|Harbour office|Lifeboat shed|Sunset pier','paw note book flower fish anchor tree flag cross sun'],
 ['City blocks','Vet clinic|Music academy|School|Plant nursery|Seafood restaurant|Hotel|Ranger headquarters|Embassy|Hospital|Power station','paw note book flower fish key tree flag cross bolt'],
 ['Arches','Safari gate|Fairground entrance|Campus arch|Rose garden gate|Marine park arch|Citadel gate|Arboretum gate|Finish arch|Memorial arch|Sun gate','paw note book flower fish crown tree flag cross sun'],
 ['Windmills','Meadow mill|Wind harp mill|Paper mill|Orchard mill|Coastal mill|Gemstone mill|Pine mill|Hilltop mill|Relief mill|Solar mill','paw note book flower anchor diamond tree flag cross sun']]
venues.forEach(([theme,list,keys],g)=>series(theme,'Architectural rhythm','Check that windows on each floor share a baseline.',list,(j,name,c)=>{
 const top=[32,29,46,19,43,35,41,13,33,42][g],w=[37,39,34,20,34,42,35,33,39,23][g]
 const roof=[box(9,24,82,12),'M4 31L50 4L96 31Z','M4 47L50 8L96 47Z',seq(4,k=>box(27+k*13,10,8,13)),'M8 45L50 10L92 45Z',oval(50,34,45,15),'M8 43L50 14L92 43Z',box(14,8,72,9),oval(50,34,40,25),'M22 43L50 16L78 43Z'][g]
 const windows=seq(1+j%3,k=>box(53-w+k*5,top+13,3,10)+box(44+w-k*5,top+13,3,10))
 return [S(g===6?'b':'g',box(3,84,94,8),'Level the ground beneath the '+name.toLowerCase()+'.'),
 S(c,g===9?'M33 42H67L76 87H24Z':box(50-w,top,w*2,87-top),'Measure the width of the front against its height. Keep both sides balanced.'),
 S('a',roof,'Set the '+['flat fascia','triangular pediment','tent peak','battlements','gable','canopy','pitched roof','parapet','rounded arch','mill cap'][g]+' above the centre line.'),
 S('n',g===8?'M27 87V58Q50 29 73 58V87Z':box(43,66,14,21),'Recess a central entrance with a darker tone.'),
 S('w',windows,'Place '+(1+j%3)+' narrow lights on each side.'),
 badge(keys.split(' ')[j],50,top+9,19,'w'),
 S('n',[seq(7,k=>box(11+12*k,34,6,7)),seq(4,k=>box(14+k*22,44,5,43)),seq(3,k=>'M'+(16+24*k)+' 44l10 -12 10 12Z'),line(50,16,50,2)+'M50 2L65 6L50 9Z',box(66,15,8,18),box(4,83,92,3)+box(12,89,77,2),seq(4,k=>box(16+k*22,84,4,12)),seq(3,k=>box(19,41+8*k,19,4)+box(62,41+8*k,19,4)),box(6,79,20,9)+box(74,79,20,9),line(19,8,80,61,4)+line(80,8,19,61,4)][g],['Repeat stripes across the awning.','Space four upright columns.','Pick out the fabric folds.','Raise a flag over the tower.','Add a chimney behind the right slope.','Set two rails below the platform.','Drop posts into the water.','Repeat three rows of upper windows.','Seat both piers on heavy feet.','Cross the mill blades at their hub.'][g])]
}))
const transport=[
 ['Vans','delivery van'],['Lorries','freight truck'],['Rail','rail carriage'],['Boats','harbour boat'],['Aircraft','propeller plane'],['Airships','airship'],['Space','rocket'],['Buses','shuttle bus'],['Cars','rally car'],['Rotorcraft','helicopter']]
const jobs=['Rescue','Mail','Forest','Royal','Polar','Festival','Solar','Marine','Pet','Racing']
transport.forEach(([theme,kind],g)=>series(theme,'Vehicle construction','Compare the scale of the cabin with the chassis. Are the wheels or floats aligned?',jobs.map(a=>a+' '+kind).join('|'),(j,name,c)=>{
 const w=9+j%4,r=6+j%3,emblem=['cross','heart','tree','crown','star','note','sun','anchor','paw','flag'][j]
 const sign=(x,y,s)=>badge(emblem,x,y,s,'w','Centre the '+emblem+' sign for this '+name.toLowerCase()+'.')
 if(g===6)return [S('o',star(50,80,14,7),'Fan the exhaust below the centre line.'),S('a','M34 53L17 82L50 70L83 82L66 53Z','Pull two fins outwards.'),S(c,'M34 75Q23 27 50 4Q77 27 66 75Z','Join the pointed nose to a flared base.'),S('n',oval(50,32,r+2),'Set a round port under the nose.'),S('s',oval(50,32,r),'Lift the inner glass.'),sign(50,56,21)]
 if(g===3)return [S('b',box(3,78,94,8),'Place the boat on a level waterline.'),S(c,'M5 53H96L77 79H23Z','Slope the bow and stern towards the keel.'),S('a',box(20,30,48,23),'Raise the cabin slightly aft.'),S('s',seq(2+j%3,k=>box(23+11*k,35,8,11)),'Fit '+(2+j%3)+' windows above the gunwale.'),S('n',box(54,11,4,20)+'M58 11L79 17L58 23Z','Add a mast and pennant.'),sign(50,66,23)]
 if(g===5)return [S('n',line(28,52,40,78)+line(72,52,60,78),'Angle the suspension wires towards a low cabin.'),S('a',box(36,72,28,12),'Hang a short gondola off the wires.'),S('n','M34 40L6 14V65Z','Flare a rudder at the tail.'),S(c,oval(51,40,44,21+j%5),'Inflate the long oval envelope.'),S('h',oval(50,29,26,3),'Sweep a soft highlight along the upper curve.'),sign(53,46,26)]
 if(g===4||g===9)return [S('n','M49 58L6 33L4 16L17 18L25 35L57 38Z','Taper the rear fuselage into an upright tail.'),S(c,oval(59,47,33,14+j%4),'Join the cabin to the tail.'),
 S('s',oval(77,43,w,8),'Curve the windscreen around the nose.'),S('n',g===4?'M46 51L26 82H45L64 51Z':box(55,16,4,19)+box(16,13,81,4),'Add the '+(g===4?'near wing pointing towards you.':'rotor mast and long blades.')),
 S('a',g===4?oval(94,47,3,25):line(45,60,45,74)+line(75,60,75,74)+box(31,73,61,3),g===4?'Balance the propeller on the nose.':'Join the two supports to a long landing skid.'),sign(47,45,20)]
 const body={0:'M8 32H64L87 55H95V73H8Z',1:box(4,20,54,52)+'M62 36H80L96 54V72H62Z',2:box(6,23,88,49),7:'M5 72V24Q48 13 94 24V72Z',8:'M4 71V54L22 50L38 31H66L82 50L97 56V71Z'}[g]
 return [S(c,body,'Sketch the '+kind+' silhouette above the wheel line.'),
 S('n',box(5,67,91,7),'Place the chassis on a straight baseline.'),
 S('s',g===8?'M29 49L41 35H63L75 49Z':g===0||g===1?'M66 41H78L88 54H66Z':seq(6,k=>box(10+k*14,29,10,15)),'Keep the lower edges of the glass parallel to the road.'),
 S('k',oval(23,74,w)+oval(78,74,w)+(g===1?oval(45,74,w):''),'Set equal wheels along the base.'),
 S('s',oval(23,74,r-2)+oval(78,74,r-2)+(g===1?oval(45,74,r-2):''),'Inset the hubs inside the tyres.'),
 sign(g===0||g===1?33:50,g===0||g===1?49:57,g===8?17:g===2||g===7?22:28),
 S('y',box(88,58,6,4),'Pick out one small headlamp.')]
}))
const vistas=[
 ['Mountains','Alpine','M0 69L25 11L51 52L66 24L100 71Z','M13 39L25 11L40 34L25 27Z','Break the snow line into angular patches.'],
 ['Forests','Woodland',seq(6,k=>'M'+(k*16)+' 64l9 -42 12 42Z'),seq(4,k=>'M'+(k*24)+' 69l14 -32 12 32Z'),'Overlap two ranks of pointed evergreen trees.'],
 ['Rivers','Riverside','M0 62Q36 12 100 47V78H0Z','M47 48Q87 62 39 73L77 99H11L30 74Q82 60 47 48Z','Widen the river as it curves towards you.'],
 ['Beaches','Beach','M0 45H100V93H0Z','M0 56Q37 83 100 64V100H0Z','Sweep a sandy beach across the bay.'],
 ['Deserts','Desert','M0 55Q44 6 100 63V93H0Z','M0 73Q26 66 55 34L100 70V99H0Z','Overlap a dune with a sharper crest.'],
 ['Waterfalls','Waterfall','M0 26H100V87H0Z','M36 26H60Q51 62 73 90H25Q44 61 36 26Z','Flare the waterfall where it meets the rocks.'],
 ['Winter','Snowy','M0 74L41 18L60 46L82 22L100 65V88H0Z','M0 67Q18 47 52 64T100 56V100H0Z','Soften the valley with a drift of snow.'],
 ['Clouds','Cloudtop',oval(20,50,20)+oval(43,43,25)+oval(69,44,23)+oval(83,57,17),oval(32,63,28)+oval(69,62,26),'Overlap clouds with unequal rounded tops.'],
 ['Night skies','Moonlit','M0 69L21 31L44 62L69 34L100 62V92H0Z',seq(12,k=>star(8+k*7,9+(k*11)%20,2)),'Scatter stars above the ridge.'],
 ['Islands','Island','M0 51H100V98H0Z',oval(50,70,42,12),'Flatten the island into a low oval at sea level.']]
const landmarks=[
 ['camp','M10 85L50 15L90 85Z','M38 85L51 48L62 85Z','Set a dark triangular flap in the tent.'],
 ['trail','M7 91L64 57L36 42L56 12L52 42L87 59L58 91Z','M19 89L69 58L50 50L77 58L37 89Z','Mark the inside of the nearest bend.'],
 ['lodge',box(22,44,56,44),'M9 45L50 9L91 45Z'+box(43,62,14,26),'Align a steep roof and a narrow door.'],
 ['windmill','M36 30H64L80 90H20Z',line(14,4,86,69,6)+line(86,4,14,69,6),'Cross two blade axes above the walls.'],
 ['lookout',box(35,29,30,62)+box(26,21,48,12),'M23 20L50 4L77 20Z'+box(44,39,12,16),'Give the lookout a cap and slot window.'],
 ['stone circle',seq(5,k=>box(7+k*19,40+k%2*16,11,42)),box(8,33,49,11)+box(63,33,31,11),'Bridge the standing stones with heavy lintels.'],
 ['castle',box(10,29,24,60)+box(66,29,24,60)+box(34,49,32,40),'M6 30L22 6L38 30ZM62 30L78 6L94 30Z'+box(44,65,12,24),'Balance twin roofs around a single gate.'],
 ['bridge','M2 41H98V84H79Q50 28 21 84H2Z',box(2,34,96,7)+box(6,14,5,20)+box(89,14,5,20),'Keep the railing above the arch.'],
 ['chapel',box(10,44,80,46)+box(35,25,30,25),'M30 26L50 1L70 26Z'+oval(50,49,9)+box(42,68,16,22),'Centre the spire above an inset rose window.'],
 ['observatory',box(12,52,76,38)+oval(50,52,38),'M46 13H54V53H46Z'+line(50,41,91,13,9)+box(12,53,76,6),'Tip a telescope out of the split dome.']]
vistas.forEach(([theme,prefix,back,detail,instruction],g)=>series(theme,'Distance and scale','Squint at the scene. Can you separate the landmark from the far horizon?',landmarks.map(l=>prefix+' '+l[0]).join('|'),(j,name,c)=>{
 const [,body,mark,tip]=landmarks[j],size=34+j*3,X=10+(j*9)%(82-size),Y=82-size
 const land=(path,ink,text)=>[text,colours[ink],path,'translate('+(66+X*2.68)+' '+(16+Y*2.68)+') scale('+size*.0268+')']
 return [S(g===8?'n':'s',box(0,0,100,100),'Frame the '+name.toLowerCase()+' with a square sky.'),
 S(g===8?'w':'y',oval(76-j*5,16+j%3*4,8),'Reserve a disc of light away from the focal point.'),
 S('bgdbogswvb'[g],back,'Block the distant '+theme.toLowerCase()+' into one connected mass.'),
 S('wgbya swswy'.replace(' ','')[g],detail,instruction),
 S(g===6?'s':g===8?'n':'d',oval(X+size/2,81,size*.54,4),'Anchor the foreground with a narrow patch of shadow.'),
 land(body,g===8?'y':'o','Build the '+landmarks[j][0]+' over the middle of the shadow.'),
 land(mark,'a',tip),
 S('h',seq(3+j%4,k=>line(8+k*13,91+k%2*4,17+k*13,90+k%2*4,1.4)),'Break the near edge with short light marks.')]
}))
const fantasy=[
 ['Dragons','dragon','M34 61L4 26L11 64L28 53ZM66 61L96 26L89 64L72 53Z','Spread two notched wings.'],
 ['Monsters','monster',seq(5,k=>oval(22+k*14,40,12,23)),'Cluster a fringe of rounded bumps.'],
 ['Robots','robot',box(7,35,86,22)+line(50,10,50,34,4)+oval(50,9,6),'Connect two ear pieces to a ball antenna.'],
 ['Potions','elixir',box(38,10,24,35)+box(34,7,32,10),'Give a glass flask a narrow neck and stopper.'],
 ['Magic houses','wizard hut','M7 42L40 14L84 3L65 21L95 42Z','Bend a pointed roof to one side.'],
 ['Aliens','alien',line(39,40,20,10,4)+line(61,40,80,10,4)+oval(20,10,7)+oval(80,10,7),'Tilt two antennae apart.'],
 ['Air castles','sky citadel',box(9,18,20,50)+box(71,18,20,50)+box(34,9,32,48),'Stagger three towers in the sky.'],
 ['Treasure','treasure chest',oval(50,44,38,28),'Arch the lid above a wide chest.'],
 ['Magic wands','wand',line(24,91,62,27,8),'Lay a thick diagonal handle across the page.'],
 ['Portals','portal',oval(50,49,42,47),'Draw a tall doorway ring.']]
fantasy.forEach(([theme,object,path,tip],g)=>themed(theme,'Design from shapes',object,'Which shape gives this invention its special power?',(j,k,c)=>{
 const character=[0,1,2,5].includes(g),X=g===8?62:50,Y=g===8?29:character?69:59
 const body=[oval(50,57,27,32),oval(50,58,34,30),box(20,27,60,60),oval(50,60,34,33),box(20,41,60,48),oval(50,52,37,31),box(7,47,86,25),box(11,40,78,44),star(62,29,28,5+j%6,.69),oval(50,49,33,40)][g]
 return [S('n',path,tip),S(c,body,'Centre the '+object+' shape over the first outline.'),
 S('t',g===8?line(24,91,48,57,3):oval(50,80,28,5),'Deepen the underside with a narrow shadow.'),
 S('w',character?oval(37,44,8)+oval(63,44,8):g===8?dots(5,62,29,18,2):box(28,44,44,3),'Add '+(character?'two equal eye shapes.':'a bright accent along the surface.')),
 ...(character?[S('k',oval(37+j%3,44,3)+oval(63+j%3,44,3),'Shift both pupils in the same direction.')]:[]),
 badge(k,X,Y,character?25:30,'y','Build the '+k+' symbol at the centre of the design.'),
 S('w',star(9,12+j*2,4)+star(90,86-j*2,5),'Add two tiny sparks to balance the silhouette.')]
},g*3))

reviseLibrary({oval,box,line,seq,ring,star,S,dots,badge,poses,ear,whiskers,marks,signs})
// Four rows per session. The guide stays off the exported drawing.
const practice=[
 ['Steady rails','Draw six upright lines with one smooth pull.','Keep the gaps equal from top to bottom.',(x,y)=>line(x,y-8,x,y+8,1)],
 ['Parallel slants','Pull each line from upper right to lower left.','Look for one consistent slope.',(x,y)=>line(x+4,y-8,x-4,y+8,1)],
 ['Round loops','Circle once without scratching back and forth.','Check where the endpoints meet.',(x,y)=>oval(x,y,6)],
 ['Flat ellipses','Sweep around a wide oval without pausing at the ends.','Keep the two ends equally round.',(x,y)=>oval(x,y,7,3)],
 ['S curves','Turn a top curve into a lower curve without lifting.','Look for a smooth reversal at the middle.',(x,y)=>'M'+x+' '+(y-8)+'c-16 7 16 9 0 16'],
 ['Arch rhythm','Lift through the middle of each arch and return to the same baseline.','Compare the heights of the peaks.',(x,y)=>'M'+(x-6)+' '+(y+5)+'q6 -20 12 0'],
 ['Cross-hatching','Lay down three diagonal strokes, then cross them at the opposite angle.','Keep the intersections crisp and the gaps open.',(x,y)=>seq(3,k=>line(x-6+k*3,y-5,x+k*3,y+5,.65)+line(x-6+k*3,y+5,x+k*3,y-5,.65))],
 ['Corner control','Turn four corners slowly. Pause at each turn.','Compare the length of opposite sides.',(x,y)=>box(x-5,y-5,10,10)],
 ['Feather strokes','Flick three strokes out of a common point.','Start together and finish with three separate tips.',(x,y)=>seq(3,k=>line(x,y+6,x-6+k*6,y-6,.8))],
 ['Concentric circles','Start small and add a wider ring around it.','Is the gap even all the way around?',(x,y)=>oval(x,y,6)+oval(x,y,3)],
 ['Value ladder','Build darker blocks by adding a stroke at a time.','Check that each group looks darker than its neighbour.',(x,y,k)=>seq(k+2,i=>line(x-5+i*1.6,y-5,x-5+i*1.6,y+5,.8))],
 ['Pointed leaves','Meet two curved strokes at both tips.','Look for points without crossed ends.',(x,y)=>'M'+x+' '+(y-8)+'q-11 8 0 16q11 -8 0 -16'],
 ['Figure eights','Cross the centre once on the way down and once on the way back.','Compare the upper and lower loops.',(x,y)=>'M'+x+' '+y+'c-15 -11 15 -11 0 0c-15 11 15 11 0 0'],
 ['Zigzag rhythm','Alternate an uphill stroke with a downhill stroke.','Keep the peaks level across the row.',(x,y)=>'M'+(x-6)+' '+(y+5)+'l3 -10 4 10 4 -10']
]
for(const [name,action,check,shape] of practice){
 const i=lessons.length
 const prompts=[action,'Repeat on the next row at a slower pace. Aim for even spacing.','Try a smaller version on row three. Keep your grip relaxed.','Hide the tracing and draw the last row from memory. '+check]
 const steps=prompts.map((text,r)=>[text,'none',seq(6,k=>shape(10+16*k,13,k)),'translate(32 '+(r*72+1)+') scale(3.35 '+(r===2?2:2.7)+')'])
 lessons.push([name,'Pen control','Pen',steps]);drills.push({i,check,action})
}
})()
const libraryInfo=new Map(library.map(x=>[x.i,x]))
const drillInfo=new Map(drills.map(x=>[x.i,x]))
