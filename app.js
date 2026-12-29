const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),pad=x=>String(x).padStart(2,'0')
const nav={home:'Dashboard',tests:'Grand tests',papers:'Previous papers',topics:'Topic practice',notes:'Revision notes',syllabus:'2027 syllabus',labs:'Virtual labs',saved:'Bookmarks',stats:'Performance'}
const glyph=['bulb','math','network','wave','chip','analog','digital','target','radio','atom'],colors=['#ffb76d','#a994ff','#67b7ff','#46d8c1','#fb90ae','#ffbd70','#77acef','#bca2ff','#53deaa','#72c9ec']
function readProfile(){try{return JSON.parse(localStorage.getItem('GatePrep.pulse1')||'null')}catch{return null}}
let db=readProfile()||{name:'',history:[],saved:[],session:0,light:false},page='home',arg=null,tab='practice',yr=0,sub=-1,topic=-1,review=null,offset=0
function save(){try{localStorage.setItem('GatePrep.pulse1',JSON.stringify(db))}catch{toast('Storage is full. Your latest changes are only in this tab.')}}
function toast(s){$('#toast').textContent=s;$('#toast').className='on';clearTimeout(window.to);window.to=setTimeout(()=>$('#toast').className='',3000)}
function pop(title,content,wide=''){modal.className=wide;modal.innerHTML=`<div class="row between"><h2>${title}</h2><button class="icon" aria-label="Close" onclick="modal.close()">${ic('close')}</button></div>${content}`;if(!modal.open)modal.showModal()}
function go(p,a=null){if(p==='syllabus'){unitFilter='all';syllabusFilter=-1}modal.close();page=p;arg=a;yr=0;sub=-1;topic=-1;tab='practice';render();window.scrollTo(0,0)}
function jump(t,mode){go(mode==='notes'?'notes':'topics',Math.floor(t/3));topic=t;tab=mode;render()}
function iconbtn(icon,title,fn){return `<button class="icon" aria-label="${title}" title="${title}" onclick="${fn}">${ic(icon)}</button>`}
function brand(){return `<div class="brand"><span>${ic('pulse',31)}</span>Pulse</div>`}
function topbar(){return `<header><button class="icon mobile" onclick="document.body.classList.toggle('open')" aria-label="Menu">${ic('menu',24)}</button><button class="search" onclick="searchBox()">${ic('search',19)} <span>Search topics, tests, notes...</span><kbd>/</kbd></button><div class="spacer"></div>${iconbtn('calc','Calculator','calculator()')}${iconbtn(db.light?'moon':'sun','Change theme','theme()')}<i class="sep"></i><button class="avatar" aria-label="Profile" onclick="profile()">${esc((db.name[0]||'P').toUpperCase())}</button></header>`}
function sidebar(){return `<div class="shade" onclick="document.body.classList.remove('open')"></div><aside>${brand()}<button class="course" onclick="profile()">${ic('chip')} GATE ECE <small>2027</small></button><nav>${Object.entries(nav).map(([k,v],i)=>(i==1?'<label>Practice</label>':i==4?'<label>Resources</label>':i==7?'<label>My space</label>':'')+`<button onclick="go('${k}')" class="${page===k?'active':''}">${ic(k,19)}${v}${k==='tests'?'<small>24</small>':''}</button>`).join('')}</nav><div class="countdown"><div class="row">${ic('calendar',16)}<b>GATE 2027</b><div class="spacer"></div>${iconbtn('edit','Edit exam session','profile()')}</div><div id="count"></div><small>13 Feb 2027 · EC${db.session+1} · IST</small></div></aside>`}
function updateTime(){
if($('#count')){
let secs=Math.max(0,Math.floor((Date.parse('2027-02-13T'+(db.session?'14:30':'09:30')+':00+05:30')-Date.now())/1000))
$('#count').innerHTML=[Math.floor(secs/86400),Math.floor(secs/3600)%24,Math.floor(secs/60)%60].map((n,i)=>`<div>${pad(n)}<small>${['Days','Hrs','Min'][i]}</small></div>`).join('<span>:</span>')
}
if(db.active&&left()<=0)finish(true);else if($('#clock')&&db.active)$('#clock').textContent=clock(left())
}
setInterval(updateTime,1000)
function theme(){db.light=!db.light;save();render()}
function profile(){pop('Your study profile',`<label>Display name<input id="name" maxlength="28" value="${esc(db.name)}"></label><label>Exam countdown<select id="session"><option value="0">EC1 · 13 Feb 2027, 9:30 am IST</option><option value="1" ${db.session?'selected':''}>EC2 · 13 Feb 2027, 2:30 pm IST</option></select></label><p class="muted">The <a href="https://gate2027.iitm.ac.in/examination_schedule" target="_blank" rel="noopener">IIT Madras schedule</a> is tentative. Check your admit card for your session.</p><p>Progress, bookmarks and preferences are saved in this browser.</p><button class="primary" onclick="db.name=$('#name').value.trim();db.session=+$('#session').value;save();modal.close();render()">Save changes</button>`)}
function title(h,p=''){return `<div class="heading"><h1>${h}</h1>${p?'<p>'+p+'</p>':''}</div>`}
function section(h,extra=''){return `<div class="section row between"><h2>${h}</h2>${extra}</div>`}
const qsFor=t=>pyqs.filter(q=>q.t===t),sid=t=>Math.floor(t/3)
function subjectGrid(mode='topics'){return `<div class="subgrid">${subjects.map((s,i)=>`<button class="sub card" onclick="go('${mode}',${i})"><span class="tile" style="--h:${colors[i]}">${ic(glyph[i],23)}</span><div><b>${s}</b><small>${mode==='notes'?'3 revision guides':pyqs.filter(q=>sid(q.t)===i).length+' PYQs · 30 tests'}</small></div>${ic('angle',17)}</button>`).join('')}</div>`}
function home(){
let a=db.active,v=range(24).find(i=>!done('m:'+i))??0
return `<div class="row between welcome"><h1>${db.name?'Welcome back, '+esc(db.name):'GATE ECE dashboard'}<em>.</em></h1><span class="date">${ic('calendar',17)} ${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'})}</span></div>
<div class="hero">${art()}<div class="herotext"><span class="badge">${ic(a?'history':'pulse',17)}${a?'IN PROGRESS':'FULL-LENGTH MOCK'}</span><h2>${a?esc(a.name):'Grand Test '+pad(v+1)}</h2><div class="meta">${ic('papers',17)} ${a?a.qs.length:65} questions <i></i>${ic('target',17)} ${a?total(a.qs):100} marks <i></i>${ic('clock',17)} ${a?a.minutes:180} min</div><div class="row"><button class="primary" onclick="${a?"go('exam')":"start('m:"+v+"')"}">${ic('play',16,true)} ${a?'Resume test':'Start test'}</button><button class="ghost" onclick="go('tests')">All grand tests</button></div></div></div>
${section('Quick access',`<button class="text" onclick="go('syllabus')">2027 syllabus</button>`)}<div class="quick">${['papers','topics','notes','labs'].map((k,i)=>`<button class="card quickcard" style="--h:${['#78a9ff','#b596ff','#ffc06c','#4ddcc4'][i]}" onclick="go('${k}')">${sketch(i)}<b>${nav[k]}</b><small>${['455 PYQs · 2020–2026','300 practice tests','30 topic guides','17 simulations'][i]}</small></button>`).join('')}</div>
${section('Practice by subject',`<button class="text" onclick="go('topics')">View all topics</button>`)}${subjectGrid()}`}
function render(){
document.body.className=db.light?'light':'';document.title=(nav[page]||(page==='unit'?'Syllabus':'Test room'))+' · Pulse'
if(page==='exam'&&!db.active)page='home'
if(page==='exam'||page==='review'){app.innerHTML=exam();updateTime();return}
let view=({home,tests,papers,topics:practiceView,notes:notesView,labs:labsView,stats,saved,syllabus,unit:()=>unitDetail(arg)})[page]
app.innerHTML=sidebar()+`<main>${topbar()}<div class="content">${db.active&&page!=='home'?`<button class="banner" onclick="go('exam')">Resume ${esc(db.active.name)} · Timer running</button>`:''}${view()}<footer>Pulse · Independent study tool for GATE ECE 2027 &nbsp; / &nbsp; Progress saved in this browser</footer></div></main>`;updateTime()}
function searchBox(){pop('Search Pulse','<input id="find" placeholder="Try Fourier, 2024, amplifier..." oninput="results(this.value)"><div id="results"></div>');results('');$('#find').focus()}
function results(value){let q=value.toLowerCase().trim(),list=[]
function push(name,type,fn,tags=''){if((name+' '+type+' '+tags).toLowerCase().includes(q))list.push(`<button class="result" onclick="${fn}"><div>${name}<small>${type}</small></div>${ic('angle',16)}</button>`)}
if(q)for(let u of units)push(u.name,'Syllabus · '+subjects[sid(u.t)],"go('unit',"+u.i+")")
for(let k in nav)push(nav[k],'Section',"go('"+k+"')")
topics.forEach((t,i)=>{push(t,subjects[sid(i)]+' · Practice',"jump("+i+",'practice')",guides[i].join(' '));push(t,'Revision notes',"jump("+i+",'notes')",guides[i].join(' '))})
years.forEach(y=>push('GATE EC '+y,'Previous paper',"start('y:"+y+"')"));range(24).forEach(i=>push('Grand Test '+pad(i+1),'Mock',"start('m:"+i+"')"));labs.forEach((l,i)=>push(l[0],'Lab',"go('labs',"+i+")"))
$('#results').innerHTML=list.join('')||'<p>No matches. Try a subject or year.</p>'}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open');if(!modal.open&&e.key==='/'&&!['INPUT','SELECT'].includes(e.target.tagName)&&nav[page]){e.preventDefault();searchBox()}})
function done(id){return db.history.find(r=>r.id===id)}
const years=[2026,2025,2024,2023,2022,2021,2020]
function cardTest(id,name,detail,icon='tests'){
let r=done(id)
return `<div class="card aTest"><div class="row">${ic(icon)}<b>${name}</b></div><p>${detail}</p><div class="row between"><button class="smallbtn" onclick="start('${id}')">${db.active?.id===id?'Resume':r?'Retake':'Start test'}</button>${r?`<button class="text" onclick="showResult(${db.history.indexOf(r)})">${fmt(r.score)}/${r.max} · Review</button>`:''}</div></div>`}
function tests(){return title('Grand tests','24 original full-length mocks. Each combines aptitude, mathematics and core ECE. Questions use recurring concepts with varied values.')+`<div class="grid">${range(24).map(i=>cardTest('m:'+i,'Grand Test '+pad(i+1),'65 questions · 100 marks · 180 min')).join('')}</div>`}
function buttons(items,val,fn){return '<div class="tabs">'+items.map(([k,v])=>`<button class="${k===val?'chosen':''}" onclick="${fn(k)}">${v}</button>`).join('')+'</div>'}
function select(opts,x,fn){return `<select onchange="${fn}">${opts.map(([k,v])=>`<option value="${k}" ${k===x?'selected':''}>${v}</option>`).join('')}</select>`}
function papers(){return title('Previous papers','455 questions from the seven official EC master papers for 2020–2026. Each year has one published EC paper. Session numbers identify exam slots.')+buttons([['practice','Full papers'],['pyq','Topic-wise PYQs']],tab,k=>"tab='"+k+"';render()")+(tab==='practice'?`<div class="grid">${years.map(y=>`<div>${cardTest('y:'+y,'GATE EC '+y,'Session '+({2020:4,2021:4,2022:3,2023:4,2024:7,2025:6,2026:7})[y]+' · 65 questions · 180 min','papers')}<a class="source" href="${sources[y]}" target="_blank" rel="noopener">Official paper PDF</a></div>`).join('')}</div><p class="muted">Source · <a href="https://gate2027.iitm.ac.in/download" target="_blank" rel="noopener">IIT Madras</a>, <a href="https://gate2026.iitg.ac.in/download.html" target="_blank" rel="noopener">GATE archives</a> and <a href="https://gate2026.iitg.ac.in/QPs-answer-keys.html" target="_blank" rel="noopener">GATE 2026</a>. Question papers belong to their respective organizing institutes. Some older PDFs include answer keys at the end. Pulse explanations are independently written.</p>`:filterBank())}
function filterBank(){
let tp=topics.map((t,i)=>[i,t]).filter(([i])=>sub<0||sid(i)===sub)
let qs=filterPY(yr,sub,topic)
return `<div class="filters">${select([[0,'All years'],...years.map(y=>[y,y])],yr,'yr=+this.value;render()')}${select([[-1,'All subjects'],...subjects.map((s,i)=>[i,s])],sub,'sub=+this.value;topic=-1;render()')}${select([[-1,'All topics'],...tp],topic,'topic=+this.value;render()')}</div>${qs.length?`<button class="primary" onclick="start('f:'+yr+':'+sub+':'+topic)">Attempt all ${qs.length} questions</button>`:'<p>No questions match this selection. Try all years.</p>'}${questionRows(qs)}`}
function filterPY(y,s,t){return pyqs.filter(q=>(!y||q.y===y)&&(s<0||sid(q.t)===s)&&(t<0||q.t===t))}
function labelQ(q){return q.y?'GATE '+q.y+' · '+(q.y<2022?(q.n<=10?'GA ':'EC '):'')+'Q'+(q.y<2022&&q.n>10?q.n-10:q.n):(unitOf(q)?.name||'Practice')+' · '+q.type}
function questionRows(qs){return '<div class="list">'+qs.map(q=>`<button class="result" onclick="start('q:${q.id}')"><div><b>${labelQ(q)}</b><small>${unitOf(q)?.name||topics[q.t]} · ${q.type} · ${q.m} mark${q.m===2?'s':''}</small></div>${ic('angle',17)}</button>`).join('')+'</div>'}
function saved(){return title('Bookmarks','Revisit a question by attempting it again. Submit to reveal the worked solution.')+(db.saved.length?questionRows(db.saved.map(byId)):'<div class="empty card">Use the bookmark icon in a test or review to save questions here.</div>')}
function practiceView(){
if(arg===null)return title('Topic practice','Select a subject for practice sets, subject tests and previous questions.')+`<button class="text" style="margin-bottom:18px" onclick="go('syllabus')">Explore the detailed 2027 syllabus</button>`+subjectGrid()+section('All topics')+topics.map((t,i)=>`<button class="result" onclick="jump(${i},'practice')">${t}<small>${qsFor(i).length} PYQs · 10 tests</small></button>`).join('')
let i=arg
if(topic<0)topic=i*3
return `<button class="text" onclick="go('topics')">All subjects</button>${title(subjects[i])}<div class="row wrap">${select(range(3).map(n=>[3*i+n,topics[3*i+n]]),topic,'topic=+this.value;render()')}<button class="ghost" onclick="start('s:${i}')">Subject test · 30 questions</button><button class="text" onclick="jump(topic,'notes')">Read notes</button></div>`+buttons([['practice','Practice tests'],['pyq','Previous questions ('+qsFor(topic).length+')'],['check','Syllabus check']],tab,k=>"tab='"+k+"';render()")+(tab==='practice'?`<div class="grid">${range(10).map(n=>cardTest('t:'+topic+':'+n,'Practice '+pad(n+1),'10 questions · 15 marks · 25 min','topics')).join('')}</div>`:tab==='check'?topicBox(topic):`<div class="row wrap">${select([[0,'All years'],...years.map(y=>[y,y])],yr,'yr=+this.value;render()')}${filterPY(yr,-1,topic).length?`<button class="primary" onclick="start('f:'+yr+':-1:'+topic)">Start topic test</button>`:'No questions for this year.'}</div>${questionRows(filterPY(yr,-1,topic))}`)
}
