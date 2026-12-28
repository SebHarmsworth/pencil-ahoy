// Chapter checks are optional. Never grade a drawing by how closely it was traced.
const drawingChecks=[
 'Compare the widest point with the height. Redraw one long edge in a single sweep.',
 'Choose the side facing the light. Keep the opposite edge darker and soften the transition.',
 'Follow the main stem with your eye. Turn each leaf away from it at a slightly different angle.',
 'Locate the weight of the body. Check where the feet would meet the ground before adding fur.',
 'Extend two receding edges in your imagination. They should meet at the same height.',
 'Use the smaller shape as a ruler. How many of it would fit across the larger one?',
 'Follow the edge where objects overlap. Stop the rear outline at the nearer object.',
 'Soften the farthest edge. Reserve your darkest dark for the foreground.',
 'Cover one detail at a time. Keep details that help the viewer follow the action.',
 'Squint at the whole page. Make the strongest contrast lead to your chosen focal point.'
]
const paintingChecks=[
 'Blend across the join with a clean brush. Stop while the top and bottom still differ.',
 'Block in the largest dark shape. Leave small gaps for the light to show through.',
 'Compare three distances. Keep the farthest shapes lighter and less detailed.',
 'Choose one sharp edge facing the light. Soften the edge facing away.',
 'Narrow distant marks and widen nearby ones. Check the change against the horizon.',
 'Vary pressure across three strokes. Leave some of the base colour between them.',
 'Break the main subject into a large shadow and a smaller light plane. Add texture last.',
 'Rest your hand and lift the liner at the end of each stroke to taper the tip.',
 'Keep a cool shadow near the warmest light. Check whether the glow survives when you squint.',
 'Step back and find the brightest accent. Soften any competing highlights.'
]
function coachStep(i,n,steps){
 const painting=landscapePlans.has(i),rank=painting?paintings.get(i).level:level(i)
 if(!rank)return
 const chapter=Math.floor((rank-1)/10)
 const check=(painting?paintingChecks:drawingChecks)[chapter]
 const hint=document.createElement('details')
 hint.className='coachCheck'
 hint.innerHTML='<summary>Check your work</summary><p></p><small></small>'
 hint.querySelector('p').textContent=check
 const rehearsal=rank<21?'Follow the orange outline. Then hide tracing and compare the shape.':
 rank<51?'Try this step without tracing. Switch it on afterwards to check placement.':
 rank<81?'Study the next two shapes, then try them from memory before checking.':
 'Try a second version with a different light direction. Keep the main shapes recognisable.'
 hint.querySelector('small').textContent=rehearsal
 $('aside p').after(hint)
 if(doc.simple){
 const prompt=document.createElement('div')
 prompt.className='quietCue'
 prompt.setAttribute('role','status')
 prompt.textContent='Step '+(n+1)+' of '+steps.length+' · '+steps[n][0]
 const nav=document.createElement('div')
 nav.className='cueNav'
 for(const id of ['back','trace','next']){
 const b=document.createElement('button'),source=$('#'+id)
 b.textContent=source.textContent
 b.disabled=source.disabled
 if(id==='next')b.className='primary'
 b.onclick=()=>{
 source.click()
 if(page==='Drawing'&&!(id==='next'&&n===steps.length-1))$('.studioBar').scrollIntoView({block:'start'})
 }
 nav.append(b)
 }
 prompt.append(nav)
 $('.quietCue')?.remove()
 $('.studioViewport').after(prompt)
 }
}
function simpleControls(d){
 const work=$('.work')
 work.classList.toggle('simpleLesson',!!d.quiet)
 const button=document.createElement('button')
 button.id='changeMode'
 button.textContent=d.quiet?'Show all tools':'Simple mode'
 $('#done').before(button)
 button.onclick=()=>{
 // Tracing keeps every tool in view. Only Simple mode tucks them away.
 d.quiet=d.simple=!d.quiet
 work.classList.toggle('simpleLesson',d.quiet)
 button.textContent=d.quiet?'Show all tools':'Simple mode'
 if(d.simple){
 if(!$('.studioPanel').hidden)$('#studioDone').click()
 if(!trace)$('#trace').click()
 else guide(true)
 }else $('.quietCue')?.remove()
 $('.studioBar').scrollIntoView({block:'start'})
 }
}
function penLab(state,refresh){
 const dlg=document.createElement('dialog')
 dlg.className='penLab'
 dlg.setAttribute('aria-label','Pen check')
 dlg.innerHTML='<h2>Try your pen</h2><p>Draw a line from light to firm. Rest your palm alongside it. This pad never marks your artwork.</p><canvas width="800" height="300" aria-label="Pressure practice pad"></canvas><p class="reading" role="status">Waiting for a stroke</p><label><input type="checkbox"> Stylus only on pad and artwork</label><p>Use this if your palm leaves marks. Turn it off to draw with fingers or a mouse. Applies until you leave this page.</p><button>Clear pad</button> <button class="primary">Done</button>'
 document.body.append(dlg)
 const pad=dlg.querySelector('canvas'),ctx=pad.getContext('2d'),reading=dlg.querySelector('.reading'),lock=dlg.querySelector('input')
 lock.checked=state.stylus
 lock.onchange=()=>{state.stylus=lock.checked;refresh()}
 let active=null,previous,min=1,max=0,ignored=0
 function mark(e){
 const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)*800/r.width,y=(e.clientY-r.top)*300/r.height
 const pen=e.pointerType==='pen'
 if(pen){min=Math.min(min,e.pressure);max=Math.max(max,e.pressure)}
 ctx.lineWidth=pen?2+e.pressure*20:6
 ctx.lineCap='round';ctx.strokeStyle='#143951';ctx.beginPath()
 ctx.moveTo(...(previous||[x,y]));ctx.lineTo(x,y);ctx.stroke()
 previous=[x,y]
 reading.textContent=(pen?'Pen pressure '+Math.round(min*100)+'–'+Math.round(max*100)+'%':e.pointerType+' input')+' · Ignored contacts '+ignored
 }
 pad.onpointerdown=e=>{
 if(active!==null||state.stylus&&e.pointerType!=='pen'){
 ignored++;reading.textContent='Ignored contacts '+ignored;return
 }
 active=e.pointerId;previous=null;pad.setPointerCapture(active);mark(e)
 }
 pad.onpointermove=e=>{if(active===e.pointerId)mark(e)}
 pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{if(active===e.pointerId)active=null}
 dlg.querySelector('button').onclick=()=>{ctx.clearRect(0,0,800,300);min=1;max=ignored=0;reading.textContent='Waiting for a stroke'}
 dlg.querySelector('.primary').onclick=()=>dlg.close()
 dlg.onclose=()=>dlg.remove()
 dlg.showModal()
}
