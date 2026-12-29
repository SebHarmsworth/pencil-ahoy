// One labelled picture per tool, always on screen. The panel only holds the finer settings.
const toolIcons=(()=>{
 const line=d=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
 const icons={
 undo:'M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3',
 redo:'M15 5l5 5-5 5M20 10H10a5 5 0 0 0 0 10h3',
 show:'M7 4.5v15l12-7.5z',
 trace:'M4 20c2-9 6-14 10-14M14 6l5-3 1 5-5 3zM4 20h4M11 20h3M17 20h3',
 colours:'M12 3a9 9 0 1 0 0 18c1.800 0 2-1.200 1.400-2.300-.7-1.300.1-2.700 1.600-2.700h2.500a3.500 3.500 0 0 0 3.500-3.500C21 7 17 3 12 3zM7.500 12h.01M9 7.800h.01M14 7h.01M17.500 10.500h.01',
 select:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M11 4h2M11 20h2M4 11v2M20 11v2',
 move:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
 fill:'M5 12l7-7 7 7-7 7zM9 8 7 4M5 12h14M21 16c1 2 1.500 3 0 4-1.500-1-1-2 0-4z',
 grid:'M4 4h16v16H4zM4 9.300h16M4 14.600h16M9.300 4v16M14.600 4v16',
 mirror:'M12 3v18M9 7 3 17h6zM15 7l6 10h-6z',
 shapes:'M4 13h8v8H4zM16 21a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 3l4.500 7h-9z',
 layers:'M12 4l9 5-9 5-9-5zM3 13.500l9 5 9-5',
 photo:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500h.01',
 zoom:'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500 21 21M10.500 8v5M8 10.500h5',
 text:'M5 7V4h14v3M12 4v16M9 20h6',
 more:'M5 12h.01M12 12h.01M19 12h.01',
 save:'M12 3v11M8 10l4 4 4-4M4 16v4h16v-4',notes:'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5',
 brushes:'M20 3 10 13M9 13c-3 0-4 2-4 4 0 1-1 2-2 2 2 2 8 2 8-3 0-2-1-3-2-3z',
 effects:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v4M17 18h4',flipbook:'M3 6h18v12H3zM7 6v12M17 6v12M3 12h4M17 12h4',
 timer:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2M9 2h6',planner:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 15l2 2 5-4',
 exercises:'M3 17c3-10 6-10 9 0s6 0 9-10',gallery:'M3 7h13v13H3zM7 7V3h14v13h-5M3 16l4-4 5 5',
 settings:'M4 7h9M17 7h3M15 4.800v4.400M4 17h3M11 17h9M9 14.800v4.400'
 }
 // Each brush shows the kind of mark it leaves, in the colour you have chosen.
 const mark='M3 16C7 4 11 4 12 11s5 7 9-3'
 const marks={
 Pencil:[1.6],Pen:[2.6],Charcoal:[6,.75,'.6 2.2'],Paint:[6.500],Fan:[7,.9,'1 1.7'],Wash:[8,.35],Flat:[8,.95,'',true],
 Filbert:[7,.9],Knife:[5,1,'7 1.500',true],Liner:[1.1],Mop:[9,.2],Blend:[7,.3,'5 1'],Lift:[3,.25]
 }
 function brush(name){
 if(name==='Eraser')return line('M8 20 3.500 15.500a1.500 1.500 0 0 1 0-2L13 4l7.500 7.500L12 20zM8 9l7.500 7.500M8 20h12')
 const [width,opacity=1,dash='',square=false]=marks[name]
 return '<svg class="ic mark" viewBox="0 0 24 20" aria-hidden="true"><path d="'+mark+'" style="stroke-width:'+width+';opacity:'+opacity+(dash?';stroke-dasharray:'+dash:'')+';stroke-linecap:'+(dash||square?'butt':'round')+'"/></svg>'
 }
 function dress(button,icon,label){
 button.classList.add('toolIcon')
 button.innerHTML=(marks[icon]||icon==='Eraser'?brush(icon):line(icons[icon]))+'<span>'+label+'</span>'
 return button
 }
 return {dress}
})()
// The order follows the toolbars people already know: change it, guide it, shape it, add to it.
const stripTools=[[4,'colours','Colours'],[0,'shapes','Shapes'],[1,'mirror','Mirror'],[2,'grid','Grid'],[3,'layers','Layers'],[10,'select','Select'],[11,'move','Move'],[12,'fill','Fill'],[14,'text','Text'],[5,'photo','Photo'],[6,'zoom','Zoom']]
// Ten colour families from light to dark, so nobody has to mix one to follow a lesson.
const colourChart='ffffff e8d5c0 fbdcc4 f9c6c0 fcd3a2 fdf0a8 cfe3b4 bfe3dd bcd7f0 e3c9ea c3c7c8 c9a27c f2b48c ea8078 f5a76c f7d94c 94bd6a 73bdb5 73a8dc c08fcf 7d858a 8b5844 d98e63 d0402f e5752c edaa43 5a8c3f 2f8a86 3a6cb0 8a4a96 1c2226 4e3024 9c5536 8a1f22 a9481a a87515 2f5428 17524f 1c3566 4a2356'.split(' ').map(c=>'#'+c)
const colourFamilies=['Grey','Brown','Skin','Red','Orange','Yellow','Green','Teal','Blue','Purple'],colourDepths=['Pale','Light','Strong','Dark']
// The rest open from More: panel number, picture, what it does.
const moreTools=[[9,'save','PNG, JPEG, print, replay'],[8,'notes','Title, tags, favourite'],[15,'effects','Blur, brighten, recolour'],[13,'brushes','Airbrush, rake, splatter'],[16,'flipbook','Make a short animation'],[19,'gallery','Keep versions, slideshow'],[18,'exercises','Practise steady lines'],[7,'timer','Timer, streak, journal'],[17,'planner','Queue and bookmark lessons']]
