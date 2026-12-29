// Paint by colours: the shelf of pictures, and keeping the paint.
const detailBook=(()=>{
 const KEY='pencilAhoyDetails'
 // Three pictures were tried out under other names first.
 const TRIED={'bluebell-wood':'bluebell-wood-detail','common-poppy':'poppies-detail','durdle-door':'durdle-door-detail'},key=id=>TRIED[id]||id
 let list={},db
 try{list=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 const store=mode=>(db??=new Promise((ok,no)=>{const r=indexedDB.open('pencilAhoyPaint',1);r.onupgradeneeded=()=>r.result.createObjectStore('paint');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})).then(d=>d.transaction('paint',mode).objectStore('paint'))
 const ask=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})
 const note=()=>localStorage.setItem(KEY,JSON.stringify(list))
 const begun=()=>wild.pictures.filter(p=>list[key(p.id)])
 // Paint is squeezed for the backup file where the browser can do it.
 const through=async(bytes,how)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(how)).arrayBuffer())
 const text=b=>{let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)}
 const bytes=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0))
 return {
 get:id=>list[key(id)],
 load:id=>store('readonly').then(s=>ask(s.get(key(id)))),
 async save(id,bits,part,done){await store('readwrite').then(s=>ask(s.put(bits,key(id))));list[key(id)]={part,done,t:Date.now()};note()},
 async clear(id){await store('readwrite').then(s=>ask(s.delete(key(id))));delete list[key(id)];note()},
 begun,
 finished:()=>begun().filter(p=>list[key(p.id)].done).length,
 async pack(){
 const out={}
 for(const p of begun()){const b=await this.load(p.id);if(b){const zip=typeof CompressionStream==='function';out[p.id]={done:!!list[key(p.id)].done,t:list[key(p.id)].t,zip,paint:text(zip?await through(b,new CompressionStream('deflate')):b)}}}
 return out
 },
 // Open every painted picture in a backup, and refuse the lot if one is damaged.
 async unpack(more){
 const out=[]
 for(const [id,r] of Object.entries(more&&typeof more==='object'?more:{})){
 const p=wild.pictures.find(p=>p.id===id);if(!p)continue
 if(typeof r?.paint!=='string'||!Number.isFinite(r.t))throw Error('backup')
 const raw=bytes(r.paint),b=r.zip?await through(raw,new DecompressionStream('deflate')):raw
 if(b.length!==(p.w*p.h+7>>3))throw Error('backup')
 let on=0;for(let v of b)for(;v;v&=v-1)on++
 out.push({id,bits:b,part:on/(p.w*p.h),done:!!r.done&&on/(p.w*p.h)>.9})
 }
 return out
 },
 // A backup only ever adds work: the fuller copy of each picture stays.
 async merge(sheets){let n=0;for(const r of sheets)if(r.part>(this.get(r.id)?.part||0)){await this.save(r.id,r.bits,r.part,r.done);n++}return n}
 }
})()
// Each picture's map is its own file, fetched when the picture is opened.
wild.fetch=p=>wild.sheets[p.id]?Promise.resolve(wild.sheets[p.id]):new Promise((ok,no)=>{
 const s=document.createElement('script');s.src='colours/'+p.id+'.js'
 s.onload=()=>{s.remove();const v=wild.sheets[p.id];delete wild.sheets[p.id];v?ok(v):no(Error('picture'))}
 s.onerror=()=>{s.remove();no(Error('picture'))}
 document.head.append(s)
})
wild.next=after=>wild.pictures.find(p=>p.number>after&&!detailBook.get(p.id)?.done)||wild.pictures.find(p=>!detailBook.get(p.id)?.done)
let colourShelf
{
let chapter=null
wild.turnTo=p=>chapter=Math.floor((p.number-1)/10)
colourShelf=()=>{
 const open=detailBook.begun().filter(p=>!detailBook.get(p.id).done).sort((a,b)=>detailBook.get(b.id).t-detailBook.get(a.id).t)[0],next=open||wild.next(0)
 if(chapter===null)next?wild.turnTo(next):chapter=0
 const g=wild.groups[chapter]
 view.innerHTML='<h2>Paint by colours</h2><p>'+detailBook.finished()+' of 100 finished · 50 wild flowers and 50 landscapes from around the UK. Pick a number, then brush the colour on with your Pencil, a finger or a mouse.</p><div class="paintNav"><select aria-label="Places">'+wild.groups.map((x,k)=>'<option value="'+k+'" '+(k===chapter?'selected':'')+'>'+(k*10+1)+'–'+(k*10+10)+' · '+x.name+'</option>').join('')+'</select>'+(next?'<button class="primary" id="resumeColour">'+(open?'Continue ':'Start ')+next.name+' →</button>':'')+'</div><p class="cbnIntro">'+g.intro+'</p><div class="grid cbnGrid">'+g.ids.map(id=>{
 const p=wild.pictures.find(p=>p.id===id),r=detailBook.get(id)
 return '<button class="card" data-colour="'+id+'"><img src="colours/'+id+'.webp" alt="" loading="lazy" width="'+p.w+'" height="'+p.h+'"><div><small>'+(p.kind==='flower'?'Wild flower':'Landscape')+' · '+p.areas.toLocaleString('en-GB')+' areas · '+p.colours.length+' colours</small><h3>'+p.name+'</h3>'+(r?.done?'✓ Finished':r?Math.max(1,Math.floor(r.part*100))+'% painted':'Start painting')+' →</div></button>'
 }).join('')+'</div><div class="paintNav">'+(chapter?'<button id="prevColour">← '+wild.groups[chapter-1].name+'</button>':'')+(chapter<9?'<button id="nextColour">'+wild.groups[chapter+1].name+' →</button>':'')+'</div>'
 const jump=k=>{chapter=k;go('Colour')}
 view.querySelector('.paintNav select').onchange=e=>jump(+e.target.value)
 if(next)$('#resumeColour').onclick=()=>wild.brush(next)
 if(chapter)$('#prevColour').onclick=()=>jump(chapter-1)
 if(chapter<9)$('#nextColour').onclick=()=>jump(chapter+1)
 view.querySelectorAll('[data-colour]').forEach(b=>b.onclick=()=>wild.brush(wild.pictures.find(p=>p.id===b.dataset.colour)))
}
}
