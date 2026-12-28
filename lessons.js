// Each step adds painted SVG paths on a 400 × 300 page.
const lessons=[
['Sleepy fox','Curves','Pencil',[
['Draw a long oval for the curled body. Leave room above for ears.','#da642d','M75 201C46 95 180 57 269 102Q340 129 327 211Q271 272 125 236Z'],
['Draw two tall ears, then sweep the cheeks down to a pointed chin.','#f18c39','M87 151L92 56Q126 68 146 94Q164 86 191 94L239 52L243 151L256 175Q230 212 169 224Q109 214 71 175Z'],
['Add dark triangles inside the ears.','#603729','M100 75L104 124L133 101Z M201 101L232 71L229 122Z'],
['Sweep two pale cheeks inwards until they meet.','#fff2d5','M72 175Q113 127 166 195Q224 126 255 175Q228 212 169 224Q109 214 72 175Z'],
['Curve two sleepy eyelids downwards. Add a small triangular nose.','#352a2b','M106 153Q123 168 140 151Q126 179 106 153 M191 151Q209 168 226 151Q209 179 191 151 M155 194Q168 188 180 194Q167 215 155 194'],
['Curl a thick tail up the right side, then back under the chin.','#ed8035','M319 128C400 256 240 282 112 234C179 194 307 242 319 128Z'],
['Finish with a zigzag of cream fur. Can you follow the curve from nose to tail?','#fff2d5','M112 234Q145 214 216 217L194 226L215 234L189 236L199 253Q147 248 112 234Z']
]],
['Golden pear','Light & shade','Charcoal',[
['Start low with a large round belly.','#edbc43','M114 185a85 73 0 1 0 170 0a85 73 0 1 0 -170 0'],
['Add a narrower neck and connect the sides.','#edbc43','M116 172C176 65 142 60 207 58C259 62 228 87 280 162L260 201H131Z'],
['Bend a short stem towards the right.','#62432d','M201 65Q203 37 231 24L235 32Q214 42 210 67Z'],
['Add a leaf with a pointed tip.','#537754','M211 49Q163 55 145 22Q191 12 211 49Z'],
['Shade the right edge more firmly near the base.','#bd782d','M245 107C363 255 187 280 146 240Q293 250 245 107Z'],
['Lift a pale highlight on the left. Squint to check the three tones.','#fff3ad','M144 158Q120 192 142 205L157 161Z']
]],
['Harbour light','Perspective','Paint',[
['Build a tower with sides that widen at the base.','#fff9df','M174 103H226L252 243H148Z'],
['Paint two stripes that follow the sloping edges.','#da5940','M169 130H231L236 157H164Z M158 190H242L247 217H153Z'],
['Place a warm square lantern at the top.','#ffcb53','M174 103V59H226V103Z'],
['Draw the roof and a ledge wider than the tower.','#24435a','M159 59L200 26L241 59Z M155 101H245V109H155Z M188 243V216Q200 202 212 216V243Z'],
['Sweep a wave across the foreground.','#478f99','M53 240Q104 223 180 243T351 236Q276 294 53 240Z']
]],
['Morning mug','Ellipses','Pencil',[
['Make the sides of the cup curve into a rounded base.','#589d97','M100 92V195Q100 256 255 225Q267 217 267 195V92Z'],
['Draw a wide, flat oval across the rim.','#fff6dc','M100 92a84 24 0 1 0 168 0a84 24 0 1 0 -168 0'],
['Nest a smaller oval inside for the tea.','#86432c','M115 96a69 14 0 1 0 138 0a69 14 0 1 0 -138 0'],
['Loop a handle out from the right edge and back.','#589d97','M267 123C353 88 348 197 267 200V182C320 180 326 119 267 143Z']
]],
['Sunset sea','Colour','Paint',[
['Draw a wide rectangle. Fill it with peach using overlapping horizontal strokes.','#f6aa77','M69 51H331V239H69Z'],
['Paint a pale yellow circle in the middle. Keep a strip of sky above it.','#ffe7a0','M152 141a48 48 0 1 0 96 0a48 48 0 1 0 -96 0'],
['Draw a level line across the lower third of the sun. Fill the area below the line with blue.','#497988','M69 158H331V239H69Z'],
['Add three pale strokes below the sun. Make each stroke shorter than the one above.','#ffe7a0','M147 170H246L198 178Z M166 190H230L194 196Z M182 210H216L204 215Z']
]],
['Little sprout','Organic shapes','Pencil',[
['Draw a tapered pot.','#cf6949','M130 161H270L245 254H155Z'],
['Add a bold rim.','#f09a64','M119 141H281V169H119Z'],
['Curve a stem up from the centre.','#365d47','M198 141Q210 86 172 52Q217 80 205 141Z'],
['Draw two pointed leaves of different sizes.','#689460','M197 109Q111 118 99 60Q160 48 197 109Z M205 122Q278 123 294 39Q216 43 205 122Z']
]],
['Paper boat','Triangles','Paint',[
['Draw a horizontal line and taper the hull underneath.','#426d89','M48 178H352L284 235H119Z'],
['Raise a tall triangular sail.','#ea7649','M190 165H82L190 35Z'],
['Draw a smaller sail facing right.','#fcc659','M205 165V67L299 165Z'],
['Add a fine flag above the sail.','#b94238','M190 35L139 48L190 58Z']
]],
['Mountain pass','Depth','Charcoal',[
['Sketch the distant peak with gentle slopes.','#8aa9a8','M55 235L244 42L355 235Z'],
['Cut a jagged snow line below its tip.','#fffdf1','M173 115L244 42L286 115L244 94L225 117L211 99Z'],
['Overlap a darker mountain on the left.','#36596b','M36 235L154 91L262 235Z'],
['Shade one face of the near peak.','#233c51','M154 91L177 235H262Z']
]],
['Ladybird','Symmetry','Pencil',[
['Start with a small round head.','#273b43','M150 91a50 48 0 1 0 100 0a50 48 0 1 0 -100 0'],
['Overlap the head with a larger red oval.','#e85939','M114 169a86 94 0 1 0 172 0a86 94 0 1 0 -172 0'],
['Split the wings down the centre.','#273b43','M198 75H202L208 263H192Z'],
['Mirror two pairs of spots on the wings.','#273b43',[155,245].flatMap(x=>[138,200].map(y=>'M'+(x-12)+' '+y+'a12 12 0 1 0 24 0a12 12 0 1 0 -24 0')).join(' ')]
]],
['Moonlit cabin','Contrast','Charcoal',[
['Draw a square cabin.','#ad6650','M111 126H279V249H111Z'],
['Overhang the walls with a triangular roof.','#344958','M76 137L195 43L315 137Z'],
['Add a dark doorway.','#473539','M127 249V170H178V249Z'],
['Light the window and draw a crescent moon.','#ffda73','M209 165H257V208H209Z M319 26A33 33 0 1 0 355 71Q306 72 319 26Z']
]]]

// Keep original indices stable for saved drawings.
const course=[4,6,5,8,3,7,2,1,9,0]
const level=i=>course.indexOf(i)+1
const studies=[
 ['Big shapes','Build a sunset with a rectangle, a circle and a straight horizon.','Sharpen the horizon with a thin blue line. Check that it stays level on both sides of the sun.','M69 158H331'],
 ['Angles','Build the hull and sails from straight edges. Compare the two sail heights.','Add parallel HB strokes to the hull. Keep the two sails lighter.','M108 192H294M120 203H282M133 214H264'],
 ['Curved forms','Combine straight edges with tapered leaf curves. Let one leaf overlap the stem.','Use 2B along the right side of the pot. Curve each stroke around the base.','M224 173L263 173L240 249H217Q232 217 224 173'],
 ['Symmetry','Balance the wings around a centre line. Compare the paired spots without tracing.','Shade both outer edges with 2B. Leave a slim band of light beside the centre seam.','M116 168Q133 240 192 256Q120 249 116 168 M284 168Q267 240 208 256Q280 249 284 168'],
 ['Round volume','Align three ellipses, then wrap a band of shadow around the cup.','Sweep a broad HB band down the right side. Deepen it in 4B and blend the inner edge.','M208 115Q247 113 264 102V194Q258 223 211 228Q234 177 208 115'],
 ['Distance','Separate three planes with value. Keep distant edges softer than near ones.','Use 4H for the far slope, HB for the middle and crossing 4B lines for the foreground.','M44 231Q143 208 212 227T357 219V246H44Z'],
 ['Perspective & light','Follow the taper of the tower. Carry one light direction across both stripes and walls.','Hatch diagonally along the right wall. Cross those lines at the base, keeping the lantern bright.','M211 109H225L249 240H216Z'],
 ['Soft transitions','Build five tones on a curved fruit with a highlight, soft core shadow and reflected light.','Blend from the dark side towards the middle. Lift a slim rim on the right and cast a soft shadow below.','M118 241Q225 223 341 253Q267 280 118 241'],
 ['Night lighting','Balance moonlight against a glowing window. Save the brightest paper for both light sources.','Layer 6B across the sky, working around the moon. Lift a halo at the window and hatch a slanted shadow on the ground.','M109 249H278L189 276H37Z'],
 ['Fur & form','Combine overlapping forms, curved shading and directional fur. Try the first outline from memory.','Shade beneath the muzzle, blend the body, then flick short 2B hairs along the tail. Lift highlights where the fur changes direction.','M223 229Q316 215 329 165Q333 232 223 246L247 236Z']
]
course.forEach((id,j)=>{
 const [name,brief,study,path]=studies[j]
 lessons[id][1]=name
 lessons[id][3].push([study,'#24374a55',path])
})

// Finish later studies with smaller, more precise marks.
function detail(rank,instruction,fill,path){
 lessons[course[rank-1]][3].push([instruction,fill,path])
}
detail(4,'Match two tiny highlights on the upper spots. Check their distance from the centre line.','#fff7de','M149 133l7 -4 -3 6Z M239 133l7 -4 -3 6Z')
detail(5,'Use Lift to pull a narrow curved highlight out of the glaze. Keep the rim intact.','#fffbea99','M120 116Q129 121 138 121L137 195Q124 189 120 116Z')
detail(6,'Compare the two slopes. Add broken diagonal marks where the rock meets the snow.','#152e40aa','M174 128l27 43 -13 -12Z M196 177l24 27 -10 -4Z M152 119l-19 26 18 -18Z')
detail(6,'Vary the height and spacing of dark foreground pines. Keep them below the snowy summit.','#183940','M61 238l10 -28 10 28Z M75 238l17 -43 16 43Z M99 238l10 -24 10 24Z')
detail(7,'Turn two narrow windows with the wall. Make the top one slightly smaller.','#273b43','M191 114h9v12h-9Z M189 162h12v18h-12Z')
detail(7,'Break the reflection into short strokes. Decrease their width as they approach you.','#fff3cc','M145 250h84l-52 4Z M182 258h49l-31 3Z M171 264h30l-22 2Z')
detail(8,'Add small freckles across the middle tone. Let their contrast fade near the highlight.','#88502699','M191 126h3v3h-3Z M202 146h4v4h-4Z M208 121h2v2h-2Z M174 180h3v3h-3Z M220 164h3v3h-3Z')
detail(8,'Press a short dark contact shadow beneath the fruit. Blend only the far edge.','#5e402e88','M152 249Q195 260 244 248Q212 271 152 249Z')
detail(9,'Follow the roof pitch with parallel strokes. Keep their spacing consistent.','#81929a','M100 128L193 53L187 61Z M124 128L203 64L196 73Z M148 128L216 73L208 82Z M174 128L226 82L218 92Z')
detail(9,'Divide the window with thin bars. Use the same vertical alignment as the door.','#512e35','M231 164h4v45h-4Z M207 185h52v4h-52Z')
detail(9,'Let light spill over the sill and down the boards. Fade the wash as it reaches the ground.','#ffdb6f66','M209 209H257L277 246H192Z')
detail(10,'Draw tapered fur in groups of three. Turn the marks where the chest meets the cheek.','#974023','M94 137l-4 -15 9 13Z M103 134l-5 -17 11 16Z M114 132l-4 -12 9 12Z M228 133l6 -16 -1 18Z M214 131l8 -14 -3 16Z')
detail(10,'Add a few fine whiskers with light pressure. Start at the muzzle and flick outwards.','#61372d','M142 188L64 174L140 185Z M142 194L61 199L140 192Z M191 187L264 171L193 184Z M192 194L262 203L193 192Z')
detail(10,'Use Lift along the outside arc of the tail. Compare the soft highlight with the sharp tips of the whiskers.','#ffca86','M266 242Q328 226 338 172Q340 226 266 242Z')
