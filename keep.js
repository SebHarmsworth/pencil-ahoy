// Keeping work safe: quick undo snapshots, the end of lesson card, and sketchbook backups.
// Each snapshot remembers the painted layers after an exact run of strokes.
// Undo restores the nearest one and replays only what is left.
let snapshots=[]
function matchingSnapshot(lines){
 return snapshots.findLast(s=>s.lines.length<=lines.length&&s.lines.every((line,i)=>line===lines[i]))
}
function restoreSnapshot(lines){
 const s=matchingSnapshot(lines)
 layers.forEach((ctx,i)=>{
 const kept=s?.layers[i]
 if(kept){ctx.putImageData(kept.pixels,0,0);wetLayers[i].set(kept.wet)}
 else{ctx.clearRect(0,0,1200,900);wetLayers[i].fill(0)}
 })
 return s?s.lines.length:0
}
function takeSnapshot(d,count=d.lines.length){
 const lines=d.lines.slice(0,count)
 snapshots=snapshots.filter(s=>s.id===d.id&&s.lines.length!==lines.length)
 if(!lines.length)return
 const all=lines.some(line=>line.operation)
 snapshots.push({id:d.id,lines,layers:layers.map((ctx,i)=>all||lines.some(line=>line.layer===i)?
 {pixels:ctx.getImageData(0,0,1200,900),wet:wetLayers[i].slice()}:null)})
 snapshots.sort((a,b)=>a.lines.length-b.lines.length)
 // Keep the latest five, and up to three older ones spread along the drawing.
 if(snapshots.length>8){
 let drop=0,best=Infinity
 for(let k=0;k<snapshots.length-5;k++){
 const gap=snapshots[k+1].lines.length-(snapshots[k-1]?.lines.length||0)
 if(gap<best){best=gap;drop=k}
 }
 snapshots.splice(drop,1)
 }
}

function finishedCard(d){
 const card=document.createElement('div')
 card.className='finished'
 const guided=d.i>=0&&!drillInfo.has(d.i)
 const rank=level(d.i),name=rank>0&&!d.date?'Level '+rank+' complete':paintings.has(d.i)?'Painting finished':'Finished'
 card.innerHTML=(drillInfo.has(d.i)?'':'<div class="pair"><figure><img alt="Your drawing" src="'+d.thumb+'"><figcaption>Yours</figcaption></figure>'+
 (guided?'<figure>'+art(d.i)+'<figcaption>The guide</figcaption></figure>':'')+'</div>')+
 '<div class="endText"><small>'+name+'</small><h2></h2><p>'+(drillInfo.has(d.i)?'Your practice page is saved in your sketchbook.':guided?'Pick one thing you like about yours, and one to try differently next time. It does not have to match.':'Saved in your sketchbook.')+'</p><div class="endButtons"></div></div>'
 card.querySelector('h2').textContent=d.studioTitle||title(d)
 view.prepend(card)
 return card.querySelector('.endButtons')
}

// Ask the browser not to clear drawings when space runs low. It may say no.
let asked=false
function askToKeep(){
 if(asked)return
 asked=true
 try{navigator.storage?.persist?.().catch(()=>{})}catch{}
}
function backupBar(){
 return '<div class="backup"><p><b>Keep a backup.</b> Safari can clear drawings if you have not used the app for a week. A backup file brings every page and paint by colours picture back, still editable, on this device or another.</p><div><button id="saveBackup">Back up sketchbook</button> <button id="openBackup">Restore a backup</button><input id="backupFile" type="file" accept=".json,application/json" aria-label="Choose a backup file" hidden></div><p id="backupStatus" role="status"></p></div>'
}
function wireBackup(){
 const say=text=>{const el=$('#backupStatus');if(el)el.textContent=text}
 const paints=detailBook.begun().length
 $('#saveBackup').disabled=!Object.keys(book).length&&!paints
 $('#saveBackup').onclick=async()=>{
 const pages=Object.values(book)
 try{
 const paint=await detailBook.pack(),n=Object.keys(paint).length
 const blob=new Blob([JSON.stringify({app:'learn-to-draw',version:1,saved:new Date().toISOString(),pages,paint})],{type:'application/json'})
 await saveFile(blob,'Sketchbook backup '+dateKey()+'.json')
 say(pages.length+(pages.length===1?' page':' pages')+(n?' and '+n+' paint by colours '+(n===1?'picture':'pictures'):'')+' in the backup. Keep the file somewhere safe.')
 }catch{say('The backup was not saved. Please try again.')}
 }
 $('#openBackup').onclick=()=>$('#backupFile').click()
 $('#backupFile').onchange=async e=>{
 const file=e.target.files[0]
 e.target.value=''
 if(!file)return
 try{
 const {added,kept,stored,colours}=await restoreBackup(await file.text())
 go('Sketchbook')
 say((added?added+(added===1?' page':' pages')+' restored. ':colours?'':'Nothing new to restore. ')+(colours?colours+' paint by colours '+(colours===1?'picture':'pictures')+' restored. ':'')+(kept?kept+' already here and up to date. ':'')+(stored?'':'This browser could not save them, so keep the backup file.'))
 }catch{say('That file is not a sketchbook backup, or it is damaged. Nothing was changed.')}
 }
}
async function saveFile(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob)
 a.download=name;a.href=url;a.click()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
// A backup may have been edited or damaged, so check every page before using any of it.
function checkPage(d){
 const number=Number.isFinite,point=q=>Array.isArray(q)&&q.length===3&&q.every(number)
 const line=l=>l&&typeof l.brush==='string'&&[0,1,2].includes(l.layer)&&Array.isArray(l.points)&&l.points.every(point)&&
 (l.colour===undefined||/^#[0-9a-f]{6}$/i.test(l.colour))&&(l.paths===undefined||Array.isArray(l.paths)&&l.paths.every(path=>Array.isArray(path)&&path.every(point)))
 return !!d&&/^[0-9a-f-]{36}$/i.test(d.id)&&number(d.time)&&Number.isInteger(d.i)&&(d.i===-1||!!lessons[d.i])&&
 Number.isInteger(d.n)&&d.n>=0&&(d.i===-1||d.n<stepList(d.i,d).length)&&
 (d.date==null||/^\d{4}-\d\d-\d\d$/.test(d.date))&&/^data:image\/jpeg;base64,[a-z0-9+/=]*$/i.test(d.thumb)&&
 Array.isArray(d.lines)&&d.lines.every(line)&&
 (d.frames===undefined||Array.isArray(d.frames)&&d.frames.every(f=>/^data:image\/(webp|png);base64,/.test(f?.image)&&number(f.duration)))
}
async function restoreBackup(text){
 const data=JSON.parse(text)
 if(data?.app!=='learn-to-draw'||data.version!==1||!Array.isArray(data.pages)||!data.pages.every(checkPage))throw Error('backup')
 // Never replace a page that has been worked on since the backup.
 const sheets=await detailBook.unpack(data.paint)
 const fresh=data.pages.filter(d=>!book[d.id]||book[d.id].time<d.time)
 let stored=!!db
 if(db&&fresh.length)stored=await new Promise(resolve=>{
 try{
 const tx=db.transaction('pages','readwrite')
 for(const d of fresh)tx.objectStore('pages').put(d)
 tx.oncomplete=()=>resolve(true);tx.onabort=()=>resolve(false)
 }catch{resolve(false)}
 })
 for(const d of fresh)book[d.id]=d
 return {colours:await detailBook.merge(sheets),added:fresh.length,kept:data.pages.length-fresh.length,stored}
}
