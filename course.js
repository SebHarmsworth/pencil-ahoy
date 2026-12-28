// Motifs use a 100-unit square. Each row pairs an instruction with the exact marks it adds.
const colours={n:'#223e53',b:'#4888a0',s:'#99c8cd',w:'#fff4d9',y:'#f4bd48',o:'#e67e3d',r:'#bd4938',g:'#568260',l:'#9fbb65',d:'#284f45',a:'#915136',p:'#db938a',v:'#756183',k:'#362f37',h:'#fff5cc88',t:'#17304855'}
const parts={}
function motif(key,rows){
 parts[key]=rows.trim().split('\n').map(row=>{
 const [code,path,...words]=row.split(' ')
 return [words.join(' '),colours[code],path.replace(/@([\d.]+),([\d.]+),([\d.]+),?([\d.]*)/g,(_,x,y,r,h)=>
 'M'+(x-r)+' '+y+'a'+r+' '+(h||r)+' 0 1 0 '+2*r+' 0a'+r+' '+(h||r)+' 0 1 0 '+(-2*r)+' 0')]
 })
}
motif('kite',`
y M50,6L83,38L50,73L17,38Z Join four points. Make the lower half longer.
r M50,6V73L17,38Z Divide the diamond down its spine.
o M17,38H83L50,73Z Join the side corners and shade the bottom.
n M49,72Q68,80,53,95Q64,81,49,75Z Let the tail bend back on itself.
b M50,78L63,87V78L50,87Z Cross two tiny triangles for a bow.`)
motif('gift',`
b M18,37H82V88H18Z Keep the opposite sides of the box parallel.
s M13,28H87V43H13Z Extend the lid equally beyond both sides.
r M44,28H56V88H44Z Centre a ribbon from lid to base.
o M50,28Q9,26,28,9Q42,4,50,28Q61,1,76,12Q88,28,50,28Z Make two loops meeting above the ribbon.
t M18,43H82V49H18Z Add a narrow shadow beneath the lid.`)
motif('cone',`
o M24,40H76L50,96Z Point a long triangle straight down.
a M29,50L58,76L56,79ZM41,45L65,65L66,61ZM69,50L42,76L44,79Z Cross the wafer with diagonal marks.
p @50,33,28 Round the scoop over the wide end.
w M26,30Q34,9,55,12Q77,15,74,33Q58,23,53,34Q43,42,40,30Z Let icing drip over the curve.
r @52,11,7 Balance a small cherry on top.`)
motif('balloon',`
r @50,36,28,32 Make a tall oval, broadest above the middle.
a M50,66L44,74H56Z Pinch the neck into a knot.
n M49,74C32,81,62,89,45,98C68,90,37,81,52,74Z Draw a loose S for the string.
t M72,18Q84,55,44,67Q65,70,76,48Q82,32,72,18Z Deepen the lower edge a little at a time.
w @36,23,5,9 Reserve an oval of reflected light.`)
motif('lemon',`
y M7,55Q6,48,15,46Q37,9,81,34Q96,30,94,44Q82,85,25,70Z Join a broad oval to two small pointed ends.
g M76,31Q44,31,43,7Q68,6,76,31Z Curl a leaf back above the fruit.
d M47,12L76,31L62,25Z Taper the vein towards the tip.
o M15,60Q64,79,91,42Q71,92,15,60Z Shade a crescent underneath.
w M23,45Q41,26,60,33L37,40Z Lift a broken highlight near the top.`)
motif('apple',`
r M50,28C7,5,7,75,32,87Q44,93,50,86C83,106,108,11,50,28Z Join two rounded lobes at shallow notches.
a M48,32Q47,15,58,6L61,10L52,33Z Lean a short stem out of the notch.
g M51,20Q20,25,21,5Q40,4,51,20Z Sweep the leaf opposite the stem.
t M26,75Q72,92,81,35Q89,93,50,86Q33,94,26,75Z Follow the underside with a dark curved band.
h @31,42,6,10 Soften one edge of a tall highlight.`)
motif('bottle',`
g M41,12H59V36Q76,43,76,56V89Q51,96,24,89V56Q24,43,41,36Z Keep both shoulders at the same height.
a M43,6H57V17H43Z Fit a cork inside the opening.
d M38,12H62V19H38Z Broaden the lip around the neck.
w M24,55Q50,60,76,55V76Q50,82,24,76Z Bend both label edges around the bottle.
r @50,67,7 Place a seal on the label.
h M33,46L39,43V86H33Z Carry a reflected strip across the label.`)
motif('book',`
a M10,40L61,16L91,41V66L37,87L10,63Z Block in a sloping stack with vertical corners.
w M37,65L88,42V62L37,83Z Inset the pale page block.
b M10,40L62,15L92,40L37,66Z Copy the base angle onto the cover.
n M10,40L37,66V87L10,63Z Shade the spine as a separate plane.
y M29,38L59,24L71,34L41,48Z Align a title panel with the cover.
r M62,61L70,58V82L66,77L62,84Z Drop a ribbon between the pages.`)
motif('candle',`
b @50,84,41,10 Start with a low elliptical dish.
w M29,34H71V83Q50,91,29,83Z Raise the wax cylinder from the dish.
y @50,34,21,6 Curve the pool of melted wax around the wick.
t M56,40L71,34V82L56,86Z Blend a shadow down one side.
k M49,35V23H51V35Z Keep the wick fine and vertical.
o M50,28Q32,24,53,2Q68,26,50,28Z Sweep a flame to a leaning tip.
w @50,21,4,7 Leave the hot centre nearly white.`)
motif('clock',`
n M26,68L16,90H26L36,72ZM64,72L74,90H84L74,68Z Splay two short feet at equal angles.
r @50,51,36 Set a circle over both feet.
w @50,51,30 Preserve an even rim around the face.
n M48,52V29H52V50L66,58L64,62Z Meet the hands at the centre.
a @50,51,4@50,25,2@50,77,2@24,51,2@76,51,2 Mark the pivot and four quarter hours.
r M9,28Q10,1,36,10ZM64,10Q90,1,91,28Z Angle the bells away from each other.`)
motif('pot',`
o M21,42H79L69,89H31Z Taper the sides evenly towards a flat foot.
r M16,34H84V48H16Z Wrap a thick rim across the top.
a @50,34,34,7 Open the mouth with a shallow dark ellipse.
t M60,48H78L69,89H50Z Turn the form with a broad shadow.
w M28,63L39,53L50,63L61,53L73,63L72,68L61,58L50,68L39,58L29,68Z Space a zigzag band between the sides.`)
motif('cup',`
b M11,38Q21,90,50,86Q79,90,89,38Z Curve a bowl into a narrow foot.
s @50,38,39,11 Make the rim wider than the foot.
a @50,39,34,7 Add a smaller ellipse for the soup.
g @34,39,4,2@57,36,5,2@66,41,3,2 Float three broken herb shapes on the surface.
n M18,59Q50,75,82,59L78,66Q50,81,22,66Z Wrap a stripe around the curved wall.
h M21,50L30,52L39,78Q24,69,21,50Z Soften a diagonal reflection.`)
motif('lamp',`
n @50,88,30,6 Anchor the lamp on a flattened oval.
a M46,35H54V88H46Z Balance the narrow vertical stem.
o M30,10H70L89,54H11Z Flare the shade out from the top.
w @50,54,39,5 Leave a thin ellipse of light below.
r M60,10H70L89,54L70,50Z Shade one fabric panel.
n M74,58H76V72H74Z@75,73,3 Hang the pull chain vertically.`)
motif('camera',`
n M8,29H92V83H8Z Start with a wide rectangle and compare diagonals.
b M8,29H92V43H8ZM32,29L38,17H62L68,29Z Step up the housing over the centre.
w @50,57,23 Leave equal space above and below the lens.
k @50,57,20 Inset the dark barrel.
b @50,57,13 Add a smaller glass disc.
s @45,52,5@80,36,4 Echo the lens glint in the flash.
r @18,36,3 Place a single accent opposite the flash.`)
motif('violin',`
a M49,28C9,20,46,52,29,56C4,78,43,99,50,87C68,101,93,75,71,56C54,50,92,22,49,28Z Balance two unequal pairs of rounded bouts.
o @50,69,21,17 Warm the larger lower curve.
k M46,8H54L56,66H44Z Taper the fingerboard towards the scroll.
a @50,8,7M38,10H62V14H38Z Group the scroll and tuning pegs.
k M42,74H58L53,89H47ZM32,54Q24,66,33,70L31,63ZM68,54Q76,66,67,70L69,63Z Shape the tailpiece and opposing sound holes.
w M48,16H49V79H48ZM51,16H52V79H51ZM39,70H61V73H39Z Keep fine strings parallel across the bridge.`)
motif('tulip',`
g M48,36H52V94H48Z Mark a tall stem lightly in HB.
l M50,88Q20,85,13,46Q45,56,50,88Z Fold one pointed leaf up the left side.
d M50,92Q54,58,84,52Q77,84,50,92Z Curve a darker leaf to the right.
r M26,11L40,23L50,6L61,23L74,11Q76,58,50,54Q24,58,26,11Z Link three tips with deep notches.
o M26,11Q57,26,58,52Q25,63,26,11Z Overlap the petals with a warm fold.
h M32,24Q32,40,47,49Q35,35,32,24Z Lift a sliver along the fold.`)
motif('cactus',`
g M39,91V65Q10,65,12,33Q20,21,27,34V48H39V16Q50,2,61,16V39H75V23Q84,12,90,23Q97,59,61,57V91Z Build unequal arms from rounded tubes.
d M51,12Q61,11,61,21V91H51Z Shade the far side of the trunk.
l M42,20H46V86H42ZM16,36H20V48H16ZM78,24H82V41H78Z Pull pale ribs down each arm.
p @49,11,7@57,9,5@42,8,5 Cluster a flower above the crown.
y @50,10,3 Add a tiny warm centre.
w M44,33L33,26L44,29ZM55,48L66,39L55,44ZM46,75L34,66L46,71ZM77,46L69,38L77,42Z Flick spines away from the curves.`)
motif('mushroom',`
w M39,39L27,89Q56,98,70,88L58,39Z Widen the stalk towards uneven ground.
t M51,45L58,39L70,88L55,91Z Bend a strip of shadow down the stalk.
a @50,46,43,11 Stretch a dark ellipse across the stalk.
y M15,46L49,52L26,45ZM84,46L53,52L75,45Z Fan gills from the centre.
r M7,46Q12,8,50,8Q86,9,93,46Q49,56,7,46Z Shape a dome above the gills.
w @32,27,8,6@57,16,6,4@68,35,9,6@21,41,4,2 Shrink the spots as they turn around the cap.`)
motif('pine',`
a M45,64H55L57,96H43Z Widen a short trunk at the roots.
d M50,28L92,84H8Z Set the longest branches low.
g M50,14L85,63L53,70L15,63Z Overlap with a shorter uneven tier.
l M50,3L74,43L50,39L26,43Z Narrow the crown to a sharp point.
t M50,3L74,43L64,41L85,63L75,65L92,84H50Z Connect the shaded halves of the tiers.
w M26,43L47,8L40,30ZM15,63L30,42L27,54ZM8,84L23,64L20,77Z Catch snow on the outer branches.`)
motif('daisy',`
g M49,43Q44,64,51,95H55Q48,68,53,43Z Bow a stem slightly off centre.
d M49,86Q21,83,19,63Q40,63,49,86ZM49,73Q63,48,82,57Q73,74,49,73Z Stagger two leaf joints.
w @50,19,9,17@50,54,9,17 Draw opposing upright petals.
w @31,36,17,9@69,36,17,9 Cross them with horizontal petals.
w @36,22,10@64,22,10@36,50,10@64,50,10 Fill the diagonal gaps with shorter petals.
y @50,36,13 Cover the joins with a golden disc.
a @46,33,2@53,39,2@55,31,1@44,41,1 Stipple the disc without outlining every seed.`)
motif('oak',`
a M32,95L43,68L34,35L50,57L68,31L56,69L67,95Z Fork the trunk and flare its roots.
d @30,45,24@69,47,22 Block in the shadow beneath two boughs.
g @27,33,20@52,26,24@74,35,18 Overlap unequal masses around the crown.
l @22,25,12@44,17,13@64,22,10 Break the sunlit edge into smaller groups.
t M51,59L67,38L55,70L65,92H52Z Connect bark shadows to the fork.
y M40,86L47,63L44,85ZM15,24L28,16L20,26Z Add sparse warm accents to trunk and leaves.`)
motif('agave',`
d M50,88L7,24Q39,34,50,68Q57,30,92,16Z Fan out two long outer leaves.
g M50,90Q21,40,49,4Q70,41,50,90Z Set an upright spear between them.
l M50,90Q10,79,3,55Q35,56,50,90Z Fold a leaf towards the viewer.
b M50,90Q66,52,97,50Q88,86,50,90Z Angle a cool leaf across the right edge.
s M50,89L47,28L54,68L78,58Z Divide the central planes with sharp ridges.
w M12,60L48,86L32,78ZM56,85L91,56L75,73Z Trace only the light-facing margins.`)
motif('lily',`
g M51,77L91,60C99,90,22,104,6,74C3,44,60,41,91,55Z Cut a wedge from a flattened pad.
d M52,77L16,63L44,77L27,86Z Fan veins towards the rim.
p M50,74Q19,62,20,24Q48,34,50,74Q48,28,81,24Q77,63,50,74Z Open a pair of outer petals.
w M50,71Q23,44,50,6Q78,46,50,71Z Balance the tall back petal.
y @50,53,14,8 Nest the pollen inside the cup.
p M50,76Q16,76,9,46Q41,48,50,66Q62,46,92,46Q79,75,50,76Z Fold two low petals across the pollen.
h M18,53L47,69L33,65ZM57,69L83,51L70,64Z Taper a highlight along each rim.`)
motif('grapes',`
a M49,39L46,13L68,4L70,9L52,17L54,39Z Bend the stalk at a sharp joint.
g M49,22L22,5L26,16L7,20L18,28L14,40Z Cut three jagged lobes in the leaf.
k @50,77,15@37,61,15@64,60,15 Place the darkest fruit low and behind.
v @25,42,15@51,42,15@75,40,15 Overlap three circles in a loose row.
v @38,26,14@63,25,14@49,60,15 Cover the gaps with nearer fruit.
t M14,49Q35,55,39,38Q40,61,14,49ZM37,65Q58,73,63,55Q61,84,37,65Z Turn the berries with curved shadow edges.
h @34,21,4@59,20,4@45,55,4@20,39,3@78,36,3@50,78,3 Keep each glint facing the same light.`)
motif('fish',`
o M63,49L95,19L89,48L95,79Z Notch the outside of a triangular tail.
r M31,32L56,9L71,42Z Set a high fin above the spine.
y M4,50Q32,3,79,49Q41,99,4,50Z Join two long arcs at the nose and tail.
o M35,48L63,54L53,68Z Fold the side fin backwards.
a M27,31Q44,50,25,68Q36,51,27,31Z Curve a fine gill around the cheek.
k @18,46,4 Place the eye above the centre line.
w @17,45,1M44,35Q53,43,43,49Q49,43,44,35ZM55,37Q64,45,54,50Q60,45,55,37Z Repeat crescent scales behind the eye.`)
motif('bird',`
a M43,66L40,86H31V89H45L47,66ZM57,67V90H70V87H61V67Z Bend two thin feet towards the perch.
n M61,46L96,83L58,68Z Taper a tail behind the belly.
b @48,51,32,26@31,32,19 Merge a head and larger tilted body.
o M14,40Q44,36,57,73Q23,86,14,40Z Round out a bright breast.
n M36,39Q66,26,80,64Q48,66,36,39Z Sweep a wing over the breast.
y M14,27L2,36L15,38Z Project a short beak from the eye line.
k @27,29,4 Set a small eye clear of the beak.
s M48,43L71,58L55,52ZM57,42L73,54L65,45Z Layer narrow feather highlights.`)
motif('snail',`
g M6,79Q14,69,66,66Q73,26,91,47Q98,78,75,82Z Stretch the foot into an upturned head.
d M78,46L72,20L81,44ZM86,46L94,20L90,49Z Angle two feelers apart.
k @72,20,3@94,20,3 Place tiny eyes on the tips.
o @41,50,30 Nest a round shell on the back.
a M41,79C3,69,12,17,49,25C87,34,60,85,33,63C18,49,38,31,50,44Q56,53,44,55Q53,47,44,46C30,47,37,65,51,58C74,39,38,14,24,45Q18,63,41,79Z Wind a spiral with a widening gap.
h @28,36,5,3 Lift a soft glint across the ridges.`)
motif('owl',`
a M15,9L36,22H64L85,9Q97,91,50,92Q3,91,15,9Z Sweep a round body up to two tufts.
o @50,63,25,26 Lay a warm oval down the chest.
w @33,39,19@67,39,19 Balance two overlapping facial discs.
n @33,39,11@67,39,11 Match the gaze in both eyes.
y M42,50H58L50,63Z Fit a wedge between the eyes.
a M33,67L40,72L48,67L40,76ZM51,67L59,72L67,67L59,76ZM43,77L50,81L57,77L50,85Z Stagger chevrons like breast feathers.
w @30,35,4@64,35,4 Keep the two reflected lights parallel.`)
motif('rabbit',`
w M30,51Q1,5,25,3Q42,5,44,48ZM52,48Q51,2,76,4Q93,15,65,54Z Let the ears lean at different angles.
p M33,40Q12,7,25,10Q36,19,37,40ZM58,41Q66,8,76,11Q81,18,61,42Z Leave a pale border around each inner ear.
w @49,64,37,30 Join the ears behind broad cheeks.
t M20,80Q63,100,84,53Q92,80,62,92Q36,99,20,80Z Round the jaw with a soft underside.
k @32,60,4@66,60,4M48,73L39,80L49,76L59,80L50,73Z Position eyes and fork the mouth below.
p M42,68H56L49,75Z Soften the nose into a small triangle.
a M34,73L2,66L34,71ZM34,76L4,81L34,78ZM65,71L96,65L66,73ZM65,76L97,81L65,78Z Flick the whiskers from the cheeks.`)
motif('whale',`
b M6,50Q5,19,40,29Q63,35,76,58L86,45Q89,94,30,80Q6,76,6,50Z Extend the rounded forehead into a rising tail stock.
n M85,54Q64,46,70,28L85,38L97,22Q100,43,85,54Z Split the tail into two swept flukes.
s M7,57Q37,84,85,57Q70,88,29,80Q10,74,7,57Z Follow the underside with a pale band.
n M38,57Q52,61,63,88Q39,85,38,57Z Turn one flipper towards the viewer.
k @23,50,3M8,54L21,59L10,58Z Align eye and mouth with the head curve.
b M32,24Q9,1,8,19Q19,11,32,24ZM34,24Q51,0,59,16Q48,10,34,24Z Split the spray into two arcs.
w @16,38,4,2@55,51,3@64,55,2 Add glints that shrink towards the tail.`)
motif('butterfly',`
v M50,50C3,-25,-11,60,39,56C5,65,24,110,50,65C76,110,95,65,61,56C111,60,97,-25,50,50Z Mirror broad upper wings and smaller lower lobes.
p M43,48Q5,2,12,34Q18,50,43,48ZM57,48Q95,2,88,34Q82,50,57,48Z Inset two curved colour fields.
o @34,70,9@66,70,9 Match the spots across the body.
k @50,54,5,23@50,32,6 Draw a narrow segmented centre.
k M47,32Q46,14,33,9Q44,16,49,32ZM51,32Q59,12,67,9Q55,13,54,32Z Curl antennae away from the head.
w @18,33,4@82,33,4@31,43,3@69,43,3@34,70,3@66,70,3 Repeat pale dots in mirrored pairs.`)
motif('cat',`
a M62,78C104,80,74,39,90,35C107,33,100,100,57,87Z Curl a thick tail behind the body.
o @48,66,28,27 Seat the body low on its haunches.
o M15,8L34,22H57L75,8Q92,64,45,62Q2,61,15,8Z Join pointed ears to a wide jaw.
w @45,49,17,10M34,60Q46,85,36,91H54Q44,79,57,60Z Link the pale muzzle to the bib.
g @29,37,7,5@61,37,7,5 Tilt two almond eyes towards the nose.
k @29,37,2,5@61,37,2,5M40,45H50L45,51Z Narrow the pupils and place the nose.
a M34,22L39,32L40,22ZM43,22L46,35L49,22ZM52,22L52,32L58,22ZM24,66L38,71L20,73ZM70,69L57,74L74,76Z Turn tabby stripes around forehead and flank.
w @31,89,10,5@61,89,10,5 Flatten two paws against the ground.`)
motif('heron',`
a M44,60L41,94H54V92H45L48,60ZM55,61L69,76L54,93L74,76L59,60Z Balance one straight leg against one folded leg.
s M23,45Q42,30,85,57L57,65Q22,68,23,45Z Taper a horizontal body towards the tail.
w M32,53C3,25,52,27,33,14L42,10C69,35,21,31,43,50Z Follow the S bend of the neck.
b M29,44Q62,37,88,60Q48,65,29,44Z Lay a long folded wing across the back.
w @34,12,13,7 Fit the head over the top bend.
o M22,10L1,17L25,16Z Point a slender bill slightly down.
n @31,11,2M40,8L65,13L43,12ZM45,47L73,57L62,56ZM53,45L80,56L68,53Z Pull fine plumes back from the eye and shoulder.`)
motif('house',`
w M12,42L40,14L68,42V90H12Z Block the gable over a square.
o M68,42L90,32V80L68,90Z Recede the side wall towards a distant point.
r M5,44L40,9L93,28L70,47L40,18L11,48Z Overhang both walls with a pitched roof.
a M31,90V60H48V90Z Keep the door vertical beneath the apex.
b M16,53H27V69H16ZM52,53H63V69H52ZM74,53L84,49V64L74,68Z Shorten the far window in perspective.
y @40,37,6@44,75,1 Place a round attic light and door handle.
t M12,42L40,18L68,44V51L40,25L12,50Z Carry the eave shadow around the gable.`)
motif('bridge',`
a M3,41H97V81H79C78,38,22,38,21,81H3Z Cut an arch from a broad horizontal span.
o M13,81C14,26,86,26,87,81H79C78,38,22,38,21,81Z Echo the arch above the opening.
n M3,38H97V44H3Z Align a dark deck with the horizon.
a M8,21H11V38H8ZM28,21H31V38H28ZM48,21H51V38H48ZM68,21H71V38H68ZM88,21H91V38H88Z Mark the centre post before dividing the gaps.
n M3,20H97V24H3Z Run the rail across the post tops.
w M45,43H55L53,51H47Z Wedge a pale keystone into the crown.
b M1,82H34L18,85ZM65,85H99L84,88ZM22,91H75L54,94Z Break the reflected arch with ripples.`)
motif('mill',`
w M34,37H66L79,94H21Z Taper stone walls towards the cap.
r M26,39L50,13L74,39Z Fit a cone over the tower.
a M42,94V79Q50,72,58,79V94Z Curve the lintel above the door.
b M28,66H36V75H28ZM64,66H72V75H64Z Match two recessed windows.
n M48,41L9,18L14,11L52,38L91,61L86,68ZM48,38L70,1L77,6L52,42L28,80L21,75Z Cross two diagonal axes through the hub.
y M12,17L20,6L43,25L38,32ZM88,62L80,73L57,54L62,47ZM70,4L82,12L64,34L56,29ZM29,77L17,69L35,47L43,52Z Keep the cloth on the same rotating side of each arm.
a @50,40,6 Lock all four blades to one centre.`)
motif('tower',`
a M21,30H79V94H21Z Check the height against the base width.
o M14,12H27V21H43V12H57V21H73V12H86V38H14Z Alternate battlements and gaps evenly.
t M21,38H79V45H21ZM61,45H79V94H61Z Link the parapet shadow to the shaded side.
k M37,94V74Q50,57,63,74V94Z Recess a doorway with a high arch.
n M31,49H36V60H31ZM64,49H69V60H64Z Split the upper wall with two slits.
y M47,13L52,13L51,1L70,5L52,9L51,14Z Fit a small pennant above the centre.
w M21,69H32V72H21ZM61,79H75V82H61ZM35,25H47V28H35ZM48,53H60V56H48Z Pick out isolated stone edges instead of every joint.`)
motif('shop',`
o M12,14H88V91H12Z Lay out a broad shop front.
n M19,49H56V79H19ZM63,46H81V91H63Z Separate display glass and doorway.
s M22,52H53V75H22ZM66,49H78V71H66Z Leave a narrow frame around each pane.
w M13,27H87L97,45H3Z Push a canopy towards the viewer.
r M13,27H25L20,45H3ZM38,27H50V45H34ZM62,27H75L80,45H65ZM87,27L97,45H90L80,27Z Widen the fabric stripes towards the front.
a M9,10H91V26H9ZM14,78H60V82H14Z Balance the signboard with a projecting sill.
y M26,17H74V20H26Z@77,78,2 Pick out a sign line and handle.
h M22,72L39,52H47L29,73ZM38,73L52,57V64L44,73Z Break the window with angled reflections.`)
motif('tram',`
k @26,83,9@74,83,9 Set wheels level on the track.
r M10,29Q50,13,90,29V84H10Z Curve the shoulders of the carriage.
w M13,32H87V61H13Z Stretch a pale frame across the front.
n M17,35H47V58H17ZM53,35H83V58H53Z Split the glass with a centred pillar.
s M18,55L36,35H44L24,56ZM55,55L73,35H81L61,56Z Match the angles of reflected sky.
y @23,72,6@77,72,6M38,67H62V74H38Z Space the headlights around a destination plate.
k M6,81H94V87H6ZM48,25L33,12L50,2L67,12L52,25L62,12L50,6L38,12L52,25Z Draw a jointed power collector above the bumper line.
a M16,91H84L98,97H2Z Widen the rails towards the viewer.`)
motif('pagoda',`
a M24,44H76V91H24Z Build the lower hall around a central axis.
o M32,19H68V53H32Z Narrow the upper storey.
y M37,26H44V40H37ZM56,26H63V40H56ZM30,64H39V82H30ZM61,64H70V82H61Z Line up glowing windows in pairs.
n M50,3Q27,26,12,15Q18,30,50,26Q83,30,88,15Q72,26,50,3Z Sweep the roof tips above the lower edge.
d M50,33Q23,59,3,45Q9,64,50,58Q91,64,97,45Q77,59,50,33Z Widen the lower eaves while keeping the same rhythm.
k M44,91V66H56V91ZM17,90H83V96H17Z Ground the entrance on a raised plinth.
r M21,59H25V91H21ZM75,59H79V91H75ZM31,26H34V47H31ZM66,26H69V47H66Z Align the outer posts beneath each eave.
y @50,5,3@8,53,2@92,53,2 Pick out the finial and corner bells.`)

const chapters=['Shapes & edges','Objects & volume','Botanical studies','Animal forms','Built spaces','Pairs & proportion','Still life','Landscape depth','Visual stories','Final compositions']
const pilot=[...course],pilotStudies=[...studies]
course.length=studies.length=0
function add(title,skill,brief,steps,tool='Pencil'){
 course.push(lessons.length)
 studies.push([skill,brief])
 lessons.push([title,skill,tool,steps])
}
function piece(key,x,y,size){
 return parts[key].map(([text,fill,path])=>[text,fill,path,'translate('+x+' '+y+') scale('+size/100+')'])
}
function subject(key,title,skill,brief,tool){
 const steps=piece(key,77,22,246)
 add(title,skill,brief,steps,tool)
}
function existing(rank){
 course.push(pilot[rank-1])
 studies.push(pilotStudies[rank-1])
}
existing(1)
subject('kite','Festival kite','Diagonals','Use the spine to check left and right widths.')
existing(2)
subject('gift','Wrapped present','Parallel lines','Compare the width of the ribbon above and below the lid.','Paint')
subject('cone','Cherry scoop','Tangents','Where does the scoop cross the cone?')
subject('balloon','Floating balloon','Tonal edges','Keep the outline lighter on the illuminated side.','Charcoal')
subject('lemon','Zesty lemon','Asymmetry','Find the axis between the tips before adding colour.','Paint')
existing(3)
subject('apple','Orchard apple','Core shadow','Join two unequal curves without a hard seam.','Charcoal')
existing(4)
subject('pot','Terracotta planter','Taper','Make the patterned band turn with the pot.')
existing(5)
subject('cup','Herb soup','Nested ellipses','Check that all three curves have a common centre line.')
subject('bottle','Olive oil','Transparency','Keep a consistent vertical reflection through different materials.','Paint')
subject('book','Clothbound journal','Oblique planes','Carry three sets of parallel edges around the corners.')
subject('candle','Candle flame','Glow','Build the surrounding darks before lifting the flame.','Charcoal')
subject('lamp','Reading lamp','Cast light','Compare the angles of the two faces of the shade.')
subject('clock','Alarm clock','Radial spacing','Sight opposite points through the hub.')
subject('camera','Film camera','Concentric forms','Keep the lens rings centred as their thickness changes.')
subject('violin','Concert violin','Negative space','Compare the two waist shapes before drawing the strings.','Charcoal')
subject('tulip','Spring tulip','Petal folds','Follow each curved edge behind the next petal.','Paint')
subject('cactus','Desert bloom','Branch joints','Carry the ribs around each change in direction.')
subject('mushroom','Woodland cap','Undersides','Separate cap, gill and stalk with three distinct values.')
subject('pine','Snow pine','Tiered masses','Group the needles by light and shade.','Charcoal')
subject('daisy','Oxeye daisy','Radial layers','Check the intervals between eight petal tips.')
subject('agave','Silver agave','Foreshortening','Shorten the leaves pointing towards you.')
subject('oak','Summer oak','Mass and texture','Design the gaps between branches before shading.','Charcoal')
subject('lily','Water lily','Overlapping petals','Keep the pad flat and the flower upright.','Paint')
subject('grapes','Black grapes','Repeated volumes','Carry the same light across every berry.','Paint')
existing(8)
subject('fish','Goldfish','Fluid contour','Build the fins around one sweeping line of movement.')
subject('snail','Garden snail','Spiral spacing','Keep the shell round while its interior gaps expand.')
subject('bird','Robin','Weight','Place the centre of the breast between the feet.')
subject('whale','Surfacing whale','Motion','Carry a rising curve from the mouth into the flukes.','Paint')
subject('owl','Tawny owl','Facial alignment','Compare the space from each eye to the outer cheek.')
subject('rabbit','Meadow rabbit','Soft edges','Alternate pale fur edges with crisp whiskers.','Charcoal')
subject('butterfly','Painted butterfly','Bilateral pattern','Reflect irregular curves across the body line.','Paint')
subject('cat','Tabby kitten','Stripe direction','Bend each stripe around the underlying volume.')
subject('heron','Wading heron','Gesture','Balance the long neck over one supporting foot.')
existing(10)
existing(6)
subject('house','Gabled cottage','Receding edges','Extend the side edges mentally to find their meeting point.')
subject('bridge','Stone arch','Structural rhythm','Match the arch curvature to the spacing of the rails.')
subject('tower','Castle keep','Masonry','Separate stone texture from structural shadow.','Charcoal')
existing(7)
subject('mill','Windmill','Rotational balance','Check that opposite blades form straight lines.')
subject('shop','Corner bakery','Window reflections','Keep fabric stripes in perspective above reflective glass.','Paint')
subject('tram','City tram','Street perspective','Check the wheel and window positions against the centre line.')
existing(9)
subject('pagoda','Temple pavilion','Stacked perspective','Align several curved rooflines on one vertical axis.','Paint')

// Back-to-front placement lets a learner practise overlap with familiar forms.
motif('table',`
w M4,10H96V65H4Z Set a light wall behind the arrangement.
o M4,65H96V91H4Z Mark the back of the table below the midpoint.
t @50,81,38,4 Merge the contact shadows into a low band.`)
motif('garden',`
s M4,5H96V84H4Z Lay a cool wash inside a wide rectangle.
g M4,61Q36,36,96,58V90H4Z Rise gently from the left with a distant hedge.
l M4,78Q70,53,96,70V91H4Z Bring a warmer bank across the foreground.`)
motif('bay',`
s M4,5H96V57H4Z Leave a pale band above a level horizon.
w @72,24,9,12 Reserve a disc of pale light in the sky.
b M4,54H96V92H4Z Draw an unbroken waterline across the page.
s M5,65H60L23,67ZM48,74H94L63,76ZM14,85H57L28,87Z Break the reflected light into horizontal strokes.`)
motif('dusk',`
n M4,5H96V92H4Z Shade a night sky around the brightest shapes.
y @73,22,9,12 Lift a round moon above the horizon.
w @14,18,0.6@24,12,0.6@44,23,0.7@88,14,0.6@54,13,0.6@34,31,0.6 Scatter stars with irregular spacing.
v M4,60L32,29L48,55L59,43L96,65V92H4Z Stack ridgelines below the light.
k M4,79Q45,59,96,72V92H4Z Deepen the foreground without losing the ridge.`)
motif('valley',`
s M4,5H96V88H4Z Wash the sky more lightly near the horizon.
b M4,56L32,14L49,46L68,21L96,56V75H4Z Vary the peaks and keep distant contrast soft.
w M20,32L32,14L43,35L31,27ZM57,35L68,21L81,38L68,30Z Break the snow line into angled planes.
g M4,58Q64,37,96,60V90H4Z Curve a hillside across the mountain bases.
l M4,80Q41,53,96,71V92H4Z Overlap it with a nearer sunlit meadow.
w M56,55Q31,67,69,74L46,92H24L60,75Q24,66,56,55Z Widen a winding trail as it approaches.`)
motif('street',`
s M4,5H96V60H4Z Mark a vanishing point just below centre.
w M4,59H96V92H4Z Set the pavement beneath the skyline.
v M46,59H54L86,92H14Z Pull two kerbs out from the vanishing point.
y M49,64H51L52,70H48ZM48,76H52L55,90H45Z Increase the width and length of near road markings.`)
function scene(title,skill,brief,layout,finish,tool='Pencil'){
 const steps=[]
 for(const placement of layout.split(' ')){
  const [key,x,y,size]=placement.split(',')
  if(!size){
   for(const [text,fill,path] of parts[key])steps.push([text,fill,path,'scale(4 3)'])
  }else steps.push(...piece(key,+x,+y,+size))
 }
 motif('finish',finish)
 steps.push([...parts.finish[0],'scale(4 3)'])
 add(title,skill,brief,steps,tool)
}
scene('Citrus and clay','Relative size','Compare the lemon length to the pot rim.','pot,62,22,230 lemon,204,141,152','t @70,83,14,2 Seat the fruit with a short dark accent.')
scene('Prize day','Vertical balance','Keep the balloon clear of the parcel until the final knot.','balloon,137,5,157 gift,114,121,172','n M48,46L51,57L50,58Z Tie the string to the near loop.')
scene('Between pages','Contact','Let the fruit rest on the sloping cover.','book,43,62,255 apple,150,41,151','t M38,55Q51,62,64,53Q55,65,38,55Z Fit a crescent under the apple.')
scene('Kitchen shelf','Shared baseline','Compare the shoulders of the bottle with the bowl rim.','bottle,43,12,248 cup,157,79,208','a M12,82H90V85H12Z Rule a single shelf beneath both objects.')
scene('First bloom','Nesting','Line up the stem with the open pot before covering its lower end.','tulip,92,4,190 pot,100,111,185','w M41,84H55L49,86Z Reflect the pale flower light on the clay.')
scene('Story time','Scale contrast','Make the book look heavy beside a small candle.','candle,197,12,206 book,35,73,223','y M57,50L69,45L64,50Z Catch the flame on the upper corner.','Charcoal')
scene('Up the stem','Moving silhouette','Turn the snail towards the mushroom and keep both contours readable.','mushroom,39,13,236 snail,186,114,176','g M46,80L41,69L48,78L52,68L50,82Z Join the two masses with a tuft of grass.')
scene('Fruit seller','Overlapping spheres','Separate similarly sized arcs using value.','apple,31,29,208 grapes,152,42,227','a M19,77Q54,91,87,76Q60,97,19,77Z Sweep a platter below the fruit.','Paint')
scene('Morning visitor','Negative shapes','Fit the wing silhouette into the space above the petals.','daisy,36,49,232 butterfly,195,3,171','y @51,41,1@54,38,0.7@57,41,0.6 Vary scattered pollen between the forms.')
scene('Patient hunter','Sight lines','Aim the pupils towards a second creature at ground level.','cat,33,3,261 fish,231,137,140','b M55,74Q73,81,95,73Q84,85,55,74Z Place the fish inside a shallow pool.')
scene('Study break','Table planes','Align the foot of each object with the table plane.','table book,30,65,204 cup,189,69,194','h M55,77L85,81L47,81Z Cut reflected light across the table.')
scene('Studio tools','Material contrast','Separate dark metal from a translucent bottle.','table bottle,174,6,241 camera,39,79,196','w M49,75L54,78L45,77Z Place one hard glint on the metal edge.')
scene('Afternoon tea','Nested curves','Carry the cup rim behind the foreground fruit.','table cup,85,23,257 lemon,205,132,157 apple,24,110,145','t M28,80Q48,83,68,79L57,84Z Connect all three shadows.')
scene('Birthday morning','Height rhythm','Alternate tall and low shapes without equal gaps.','table balloon,53,8,159 gift,31,99,169 cone,145,49,206 candle,265,114,134','r M17,80Q34,88,42,77Q35,91,17,80Z Uncurl a ribbon onto the tabletop.')
scene('Window garden','Repeated containers','Match the pots in perspective while varying leaf width.','table cactus,43,31,170 tulip,185,13,188 pot,40,111,151 pot,196,111,159','h M6,68L34,87H24Z Angle sunlight across the left edge.')
scene('Before school','Tangent control','Keep the clock visible behind the book and separate the fruit from its spine.','table clock,143,17,194 book,24,88,190 apple,234,123,135','a M18,84L59,82L64,84L19,86Z Lay a pencil along the near edge.')
scene('Evening practice','Mixed light','Match the curve of the instrument to the space beneath the shade.','table lamp,16,4,237 violin,144,14,240 book,73,139,136','y M22,54L33,55L49,67L14,67Z Feather a triangular pool of light.','Charcoal')
scene('Market morning','Surface colour','Group four objects by warm and cool local colour.','table bottle,27,3,239 grapes,109,60,201 lemon,24,146,130 cup,212,106,163','w M43,82L84,85L73,88H47Z Slip a folded napkin under the bowl.','Paint')
scene('Midnight deadline','Value grouping','Reserve the flame and dial before building dark values around them.','table clock,147,14,205 book,25,95,175 candle,243,51,164 apple,140,136,117','n M4,10H96V65H87V15H4Z Frame the still life with a dark window edge.','Charcoal')
scene('Artist’s desk','Selective detail','Choose one focal point and soften two distant objects.','table lamp,16,0,232 bottle,197,9,197 book,57,105,167 camera,193,99,178 lemon,124,164,98','r M21,85L58,81L61,83L23,87Z Lead the eye back with a coloured pencil.','Paint')
scene('Quiet inlet','Water distance','Place the horizon behind a low crossing.','bay bridge,86,48,204','t M26,73Q48,91,70,73Q50,95,26,73Z Break the reflected arch near the bank.')
scene('Pine trail','Diminishing scale','Repeat related trees at different distances.','valley pine,207,91,71 pine,60,47,203','d M14,81L40,83L19,86Z Cast a shadow across the path.')
scene('Far pasture','Aerial perspective','Compare distant roof contrast with a foreground tree.','valley house,172,75,112 oak,7,28,244','o M52,68L65,63L63,66Z Warm a short section of the path.')
scene('Moon crossing','Silhouette','Keep the tower angular against a soft night sky.','dusk tower,83,31,195 pine,212,108,155','y M38,63H43V68H38Z Light a slit over the gate.','Charcoal')
scene('Reed bed','Reflections','Distinguish the leg from its reflection.','bay lily,16,97,167 heron,136,12,210','d M76,84L72,57L78,79L86,48L81,86Z Break the shore with dark reeds.')
scene('Hillside sails','Rotating planes','Keep the blade tips separate from the roof behind them.','valley house,251,101,94 mill,25,29,216 pine,205,140,123','a M20,83L43,88L30,88Z Align the mill shadow with the slope.')
scene('Island watch','Atmospheric edges','Frame an open stretch of sea between the trees.','bay tower,213,55,137 pine,12,45,202 bird,90,155,115','g M4,83L26,77L52,85L4,91Z Anchor the foreground perch on a grassy spit.')
scene('Old road','Depth intervals','Use tree height to show the approach to the bridge.','valley pine,216,97,67 bridge,88,79,201 oak,0,66,203','a M53,87L68,79L60,86Z Scatter a rock on the path.')
scene('Snow village','Roof rhythm','Stagger roof peaks along a diagonal climb.','valley house,237,73,105 house,130,89,132 pine,16,14,255 pine,240,138,129','w M32,82Q59,75,91,88L90,91H32Z Soften the foundations under a snowdrift.','Paint')
scene('Temple lake','Reflected architecture','Invert the dominant roof shape below the far bank.','bay pagoda,30,15,166 pine,169,41,142 lily,190,150,132 heron,237,60,167','t M14,65L29,75L44,65L28,69Z Interrupt the inverted roof with horizontal water marks.','Paint')
scene('Garden race','Action line','Connect three creatures and plants with a descending diagonal.','garden butterfly,26,13,127 tulip,173,22,192 snail,182,129,158','w M26,48Q44,52,45,63Q41,53,26,48Z Suggest the flight path with a broken stroke.')
scene('Under the oak','Shelter','Fit a character beneath the canopy without merging outlines.','garden oak,22,0,256 mushroom,31,146,114 rabbit,180,76,188','d M49,85L44,76L53,83L56,77L59,86Z Overlap the paws with grass.')
scene('Night sentry','Dark adaptation','Read the owl by the pale discs around its eyes.','dusk pine,212,42,201 oak,9,4,252 owl,75,61,128','a M10,63L54,60L48,65H16Z Support the feet on a slanting branch.','Charcoal')
scene('Waiting at the stop','Street scale','Use window heights to place the tram between two facades.','street shop,12,52,139 house,245,60,128 tram,102,82,184','n M4,16L50,30L96,16L50,31Z Connect the collector to a sagging cable.')
scene('Unexpected catch','Visual tension','Use the gap between beak and fish as the focal point.','bay lily,23,107,145 fish,86,156,119 heron,174,17,222 bird,286,160,97','w @44,63,1@41,58,0.7@45,54,0.5 Raise a trail of bubbles towards the bill.')
scene('Whale watch','Scale reversal','Make the whale feel enormous beside a distant coastline.','bay house,32,100,76 tower,101,67,102 whale,101,37,285 fish,46,182,94','w M24,78Q55,86,84,74Q62,90,24,78Z Pull a foamy wake around the tail.','Paint')
scene('Lost kite','Narrative spacing','Link the airborne diamond to the snagged branch.','valley house,193,94,100 oak,15,37,217 kite,179,5,99 rabbit,219,141,128','a M57,32Q47,28,37,35Q47,27,57,31Z Sag the trapped string between the two tips.')
scene('Shop cat','Reflected colour','Let the shop colours echo in the animal markings.','street house,250,51,129 shop,11,22,218 cat,153,109,155 apple,264,179,84','y M48,85H80L72,88H52Z Lay a narrow pool of window light.')
scene('Hidden nest','Camouflage','Group leaves around the bird and draw attention with one bright accent.','garden oak,14,1,242 pine,211,34,205 bird,87,52,119 butterfly,240,6,105 mushroom,161,150,127','a M22,52Q37,68,53,52Q40,57,22,52Z Cup a woven nest around the feet.')
scene('Last tram home','Mixed perspective','Match three building scales to a moving vehicle and foreground animal.','street tower,195,52,115 shop,13,46,175 house,251,65,131 tram,113,95,160 cat,21,155,117','y M43,70L28,88H44ZM55,70L54,88H72Z Project two diverging beams onto the road.','Charcoal')
scene('Orchard picnic','Layered still life','Separate a distant orchard from a detailed spread.','garden oak,19,12,203 bottle,182,29,192 book,20,125,163 apple,134,150,104 grapes,219,108,157','w M6,85L89,86L73,91H13Z Fold the blanket edge around the fruit.')
scene('Mountain sanctuary','Scale hierarchy','Establish the temple first in value, even though the hills come first on paper.','valley pine,241,79,100 house,196,111,87 pagoda,20,17,203 bridge,108,128,165 bird,268,161,100','r M33,85H69L64,87H36Z Echo the gate colour in a near railing.')
scene('Summer parade','Crowd rhythm','Balance the two floating forms against a busy street.','street shop,18,64,161 house,244,59,132 kite,43,6,91 balloon,235,8,95 tram,116,95,167 gift,267,160,108','y M5,32L91,28L69,31L63,37L58,31Z Hang bunting across the street.','Paint')
scene('Pond at first light','Edge variety','Reserve sharp edges for the eye and soften the floating leaves.','bay oak,7,19,163 lily,16,150,117 fish,107,171,104 lily,222,140,149 heron,110,10,215 butterfly,299,52,72','w M12,87H89L56,89ZM53,71H74L62,73Z Pull two thin glints over the reflections.','Paint')
scene('Moonlit lookout','Rim lighting','Separate adjacent silhouettes with lifted light.','dusk tower,30,28,161 bridge,128,54,169 pine,236,60,196 owl,77,128,126 mushroom,23,190,82 cat,186,145,120','s M15,86L39,82L66,89L37,85Z Lift a broken trail through the dark.','Charcoal')
scene('The music room','Competing textures','Distinguish polished wood, paper, glass and fur in a single light.','table lamp,9,0,215 clock,164,22,145 bottle,273,30,128 book,78,117,145 violin,120,9,244 cat,19,123,129 candle,277,118,129','w M40,84L70,78L74,83L44,88Z Set a sheet of music on the near plane.')
scene('Wildflower census','Botanical depth','Vary leaf detail from fine veins in front to soft patches behind.','garden oak,27,0,211 pine,226,21,205 tulip,154,40,179 daisy,8,119,146 mushroom,96,150,119 snail,208,164,123 butterfly,222,9,109','y @26,68,1@37,75,1@53,81,1@81,65,1@87,78,1 Repeat a few tiny accents to lead the eye across the meadow.')
scene('Fishing village','Multiple focal planes','Organise architecture, animal silhouettes and broken water reflections.','bay mill,20,10,167 house,142,73,105 house,241,53,125 bridge,98,91,157 fish,77,172,115 heron,197,61,180 lily,258,173,107 bird,4,174,93','t M13,66L28,76L45,66L30,71ZM60,60L79,70L89,62L77,73Z Offset the two main reflections with ripples.')
scene('Winter crossing','Atmospheric storytelling','Make the distant buildings recede behind layered trees and a near animal.','valley tower,32,53,122 house,127,87,106 mill,214,42,165 pine,267,95,147 bridge,82,85,170 pine,5,50,221 rabbit,163,139,127 bird,277,166,103','w M4,86Q28,78,54,87Q76,81,96,85V92H4Z Unite the bank with a soft drift and lift snow on shaded edges.','Charcoal')
scene('The long way home','Independent composition','Plan five values from memory. Keep the near traveller sharp and simplify the village beyond the bridge.','valley pagoda,26,19,143 house,156,86,83 mill,245,36,144 pine,195,79,115 bridge,97,89,170 oak,5,61,201 bird,45,79,88 mushroom,69,180,95 cat,187,120,155 butterfly,288,90,80','y M36,90L47,82L54,83L46,90Z Reopen the sunlit path with Lift. Check the whole scene at thumbnail size and soften any detail competing with the cat.','Paint')
