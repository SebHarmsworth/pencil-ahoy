const browseState={shelf:'',theme:'',difficulty:'',medium:'',minutes:'',query:'',collection:'',offset:0}
// Interleave shelves and themes without changing saved subject IDs.
const mixedLibrary=Array.from({length:1000},(_,index)=>{
 const shelf=index%10,group=Math.floor(index/10)%10,item=Math.floor(index/100)
 return library[shelf*100+((shelf+group*3)%10)*10+(shelf+group+item)%10]
})
function browse(){
 const state=browseState
 const menu=(id,label,options)=>'<select id="'+id+'" aria-label="'+label+'"><option value="">'+label+'</option>'+options.map(t=>'<option>'+t+'</option>').join('')+'</select>'
 view.innerHTML='<div class="row"><h2>1,000 things to draw</h2><button id="courseBrowse">100 course levels →</button></div>'+
 '<div class="tools filters"><input type="search" id="find" placeholder="Search drawings" aria-label="Search library">'+
 menu('shelf','All shelves',shelves)+menu('theme','All themes',[...new Set(library.filter(l=>!state.shelf||l.shelf===state.shelf).map(l=>l.theme))].sort())+menu('difficulty','All difficulties',['Easy','Intermediate','Advanced'])+
 menu('medium','All tools',['Pencil','Pen','Paint','Charcoal'])+menu('minutes','Any duration',['Up to 12 min','Up to 16 min','Up to 20 min','Up to 24 min'])+
 menu('collection','All drawings',['In progress','Completed','Not started'])+
 '<button id="clearFilters">Reset</button></div><article></article>'
 $('#courseBrowse').onclick=showCourseSearch
 const done=new Set(Object.values(book).filter(d=>d.done&&libraryInfo.has(d.i)).map(d=>d.i))
 const pending=Object.values(book).filter(d=>!d.done&&!d.date).sort((a,b)=>b.time-a.time)
 function list(){
 const normalise=value=>value.normalize('NFKD').replace(/[’']/g,'').toLowerCase()
 const q=normalise(state.query.trim()).split(/\s+/)
 const matches=(state.theme?library:mixedLibrary).filter(({i,shelf,difficulty,minutes,theme,skill})=>{
 const [name,,tool]=lessons[i]
 if(state.collection==='In progress'&&!pending.some(d=>d.i===i))return false
 if(state.collection==='Completed'&&!done.has(i))return false
 if(state.collection==='Not started'&&(done.has(i)||pending.some(d=>d.i===i)))return false
 const keywords=normalise([name,shelf,theme,skill,tool,i-99].join(' '))
 return (!state.theme||theme===state.theme)&&(!state.shelf||state.shelf===shelf)&&(!state.difficulty||state.difficulty===difficulty)&&(!state.medium||state.medium===tool)&&(!state.minutes||minutes<=Number(state.minutes.split(' ')[2]))&&q.every(word=>keywords.includes(word))
 })
 state.offset=Math.min(state.offset,Math.max(0,Math.floor((matches.length-1)/20)*20))
 const startIndex=state.offset,items=matches.slice(startIndex,startIndex+20)
 $('article').innerHTML='<div class="row pager"><b role="status">'+ (items.length?(startIndex+1)+'–'+(startIndex+items.length)+' of '+matches.length:'No matches')+' · '+done.size+' / 1,000 drawn</b><div><button id="prevPage" '+(!startIndex?'disabled':'')+'>Previous</button> <button id="nextPage" '+(startIndex+20>=matches.length?'disabled':'')+'>Next 20 →</button></div></div>'+
 (items.length?'<div class="grid">'+items.map(({i,difficulty,minutes,theme})=>'<button class="card" data-subject="'+i+'">'+art(i)+'<div><small>'+theme+(done.has(i)?' ✓':'')+'</small><h3>'+lessons[i][0]+'</h3><span>'+difficulty+' · ~'+minutes+' min<br>'+lessons[i][2]+' · '+lessons[i][3].length+' steps'+(pending.some(d=>d.i===i)?' · Resume':'')+'</span></div></button>').join('')+'</div>':'<p>Try a shorter search or reset your filters.</p>')
 $('#prevPage').onclick=()=>{state.offset-=20;list()}
 $('#nextPage').onclick=()=>{state.offset+=20;list()}
 if(items.length&&matches.length>20){
 const bottom=document.createElement('div')
 bottom.className='bottomPages'
 bottom.innerHTML='<button>← Previous</button><span>Page '+(startIndex/20+1)+' of '+Math.ceil(matches.length/20)+'</span><button>Next →</button>'
 for(const [k,b] of [...bottom.querySelectorAll('button')].entries()){
 const target=$(k?'#nextPage':'#prevPage')
 b.disabled=target.disabled
 b.onclick=()=>{target.click();$('.pager').scrollIntoView();$('[data-subject]').focus({preventScroll:true})}
 }
 $('article').append(bottom)
 }
 view.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{
 const i=Number(b.dataset.subject),draft=pending.find(d=>d.i===i)
 draft?edit(draft):start(i)
 })
 }
 for(const id of ['shelf','theme','difficulty','medium','minutes','collection','query']){
 const el=$(id==='query'?'#find':'#'+id)
 el.value=state[id]
 el.oninput=()=>{state[id]=el.value;state.offset=0
 if(id==='shelf'){state.theme='';browse();return}
 list()}
 }
 $('#clearFilters').onclick=()=>{for(const key of Object.keys(state))state[key]=key==='offset'?0:'';browse()}
 list()
}
function penToday(){
 const index=Math.floor(Date.parse(day)/86400000)%practiceSets.length
 const {i,labels}=practiceSets[index]
 const sessions=Object.values(book).filter(d=>drillInfo.has(d.i))
 const record=sessions.filter(d=>d.date===day&&d.i===i).sort((a,b)=>b.time-a.time)[0]
 const days=new Set(sessions.filter(d=>d.done).map(d=>d.date))
 const section=document.createElement('div')
 section.className='practice'
 section.innerHTML=art(i)+'<div><small>Four daily pen exercises</small><h3>'+labels.slice(0,2).join(' · ')+'</h3><p>'+labels.slice(2).join(' · ')+'</p><b>'+days.size+' practice day'+(days.size===1?'':'s')+'</b></div><button id="penToday">'+(record?.done?'Practise again ✓':record?'Continue practice':'Start practice')+'</button>'
 section.querySelector('button').onclick=()=>record&&!record.done?edit(record):start(i,day)
 $('.hero').after(section)
}
