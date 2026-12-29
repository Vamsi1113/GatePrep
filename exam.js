function byId(id){if(id.startsWith('u-'))return units[+id.slice(2)].q;if(id.startsWith('p-'))return make(...id.split('-').slice(1).map(Number));return pyqs.find(q=>q.id===id)}
function total(qs){return qs.reduce((s,q)=>s+q.m,0)}
function build(id){
let [k,x,z,w]=id.split(':'),a=+x,b=+z,c=+w,name,qs,minutes
if(k==='c'){name=topics[a]+' · Syllabus check';qs=unitsFor(a).map(u=>u.q)}
if(k==='r'){name=units[a].name+' · PYQs';qs=units[a].list.map(byId)}
if(k==='m'){name='Grand Test '+pad(a+1);qs=mock(a);minutes=180}
if(k==='y'){name='GATE EC '+a;qs=filterPY(a,-1,-1);minutes=180}
if(k==='t'){name=topics[a]+' · '+pad(b+1);qs=practice(a,b);minutes=25}
if(k==='s'){name=subjects[a]+' · Subject test';qs=mix(range(3).flatMap(i=>practice(3*a+i,35)),a);minutes=80}
if(k==='f'){name=(topics[c]||subjects[b]||'Previous questions')+' · '+(a||'2020–26');qs=filterPY(a,b,c)}
if(k==='q'){qs=[byId(x)];name=labelQ(qs[0])}
return {id,name,qs,minutes:minutes||qs.length*3}}
function start(id){
if(db.active){
if(id===db.active.id)return go('exam')
return pop('Test in progress',`<p>${esc(db.active.name)} is running. Submit it to save your score before starting another test.</p><button class="primary" onclick="go('exam')">Resume test</button>`)}
let {qs,name,minutes}=build(id)
pop(esc(name),`<p class="accent">${qs.length} questions · ${total(qs)} marks · ${minutes} min</p><p>${qs[0].y?'Official GATE EC questions with independent explanations.':'Original practice questions. Round numerical answers to three decimal places when needed.'}</p><ul><li>MCQ · One correct option. A wrong answer costs one third of the marks.</li><li>MSQ · Select all correct options. No partial credit.</li><li>NAT · Enter a numerical answer. MSQ and NAT have no penalty.</li></ul><p>Responses save automatically. Marked answers count. The timer keeps running if you leave. Solutions unlock after submission.</p><button class="primary" onclick="begin('${id}')">${ic('play',16,true)} Begin test</button>`)}
function begin(id){let x=build(id);db.active={...x,at:0,ans:{},marks:[],visited:[0],end:Date.now()+x.minutes*60000};save();go('exam')}
function left(){return Math.max(0,Math.ceil((db.active.end-Date.now())/1000))}
function clock(n){return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(pad).join(':')}
function correct(q,a){
if(q.key==='MTA')return true
if(!a)return false
return q.key.split(' OR ').some(k=>{
if(q.type!=='NAT')return k===a
if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(a))return false
let [l,r=l]=k.split(' to ').map(Number)
return q.y?+a>=l&&+a<=r:Math.abs(+a-l)<0.000500001
})}
function grade(q,a){return correct(q,a)?q.m:a&&q.type==='MCQ'?-q.m/3:0}
function status(q,a){return q.key==='MTA'?'bonus':!a?'skipped':correct(q,a)?'correct':'wrong'}
function confirmSubmit(){let a=db.active,n=Object.values(a.ans).filter(Boolean).length;pop('Submit test?',`<p>You answered ${n} of ${a.qs.length} questions. ${a.marks.length} marked for review.</p><p>Submitting ends this attempt and unlocks the solutions.</p><div class="row"><button class="primary" onclick="finish()">Submit test</button><button class="ghost" onclick="modal.close()">Keep working</button></div>`)}
function finish(auto=false){
let a=db.active;if(!a)return
let r={id:a.id,name:a.name,ans:a.ans,marks:a.marks,date:Date.now(),max:total(a.qs),seconds:a.minutes*60-left(),score:a.qs.reduce((s,q,i)=>s+grade(q,a.ans[i]),0)}
db.history.unshift(r);delete db.active;save();showResult(0);if(auto)toast('Time expired. Test submitted automatically.')}
function showResult(i){let r=db.history[i];review={...r,qs:build(r.id).qs,at:0};go('review')}
function see(i){let a=page==='exam'?db.active:review;a.at=i;if(page==='exam'){if(!a.visited.includes(i))a.visited.push(i);save()}render();scrollTo(0,0)}
function pick(i,x){
let a=db.active,q=a.qs[i]
if(q.type==='MSQ'){let s=a.ans[i]||'';a.ans[i]=s.includes(x)?s.split(',').filter(u=>u!==x).join(','):[...s.replaceAll(',',''),x].sort().join(',')}
else a.ans[i]=x.trim()
save();if(q.type==='NAT'&&document.activeElement?.id==='numeric'){$('#palette').innerHTML=palette(a,false);return}render()}
function clearAns(){delete db.active.ans[db.active.at];save();render()}
function toggleMark(){let a=db.active,i=a.at;a.marks=a.marks.includes(i)?a.marks.filter(j=>j!==i):a.marks.concat(i);save();render()}
function bookmark(id){db.saved=db.saved.includes(id)?db.saved.filter(k=>k!==id):[id,...db.saved];save();render()}
function palette(a,post){return a.qs.map((q,i)=>`<button class="cell ${post?status(q,a.ans[i]):a.marks.includes(i)?'marked':a.ans[i]?'correct':a.visited.includes(i)?'wrong':''} ${a.at===i?'current':''}" onclick="see(${i})">${i+1}</button>`).join('')}
function promptHtml(q){
if(!q.y)return '<p class="question">'+esc(q.stem)+'</p>'
return `<button class="paper" title="Enlarge original question" onclick="enlarge('${q.id}')"><img src="q/${q.id}.webp" onerror="this.closest('button').hidden=true;document.getElementById('paperLink').hidden=false" alt="${labelQ(q)} · ${topics[q.t]}" >${ic('zoom',18)}</button><p id="paperLink" hidden>Question image unavailable. <a href="${sources[q.y]}#page=${q.p}" target="_blank" rel="noopener">Open the original PDF on page ${q.p}</a></p>${q.id==='2022-25'?'<p>Print clarification · The trial function is exp(ξx + ηy).</p>':''}<small>${labelQ(q)} · Master paper, page ${q.p} · Select image to zoom</small>`}
function enlarge(id){pop('Original question',`<div class="scroll"><img src="q/${id}.webp" style="width:max(900px,100%)"></div>`,'wide')}
function exam(){
let post=page==='review',a=post?review:db.active,i=a.at,q=a.qs[i],ans=a.ans[i]||'',key=q.key
let counts=['correct','wrong','skipped','bonus'].map(k=>a.qs.filter((q,i)=>status(q,a.ans[i])===k).length)
let controls=q.type==='NAT'?post?'':`<label>Your numerical answer<input autocomplete="off" inputmode="text" maxlength="60" id="numeric" placeholder="Enter a number" value="${esc(ans)}" oninput="pick(${i},this.value)"></label>`:`<div class="choices ${q.y?'compact':''}">${range(4).map(j=>`<button ${post?'disabled':''} class="option ${ans.includes(letters[j])?'chosen':''}" onclick="pick(${i},'${letters[j]}')"><span>${letters[j]}</span> ${q.opts?esc(q.opts[j]):''}${ans.includes(letters[j])?ic('check',17):''}</button>`).join('')}</div>`
let solution=post?`<div class="solution"><div class="row wrap"><b class="${status(q,ans)}">${status(q,ans).toUpperCase()}</b> ${fmt(grade(q,ans))} / ${q.m} marks</div><p>Your answer &nbsp; <b>${esc(ans||'Skipped')}</b><br>Answer key &nbsp; <b class="accent">${key==='MTA'?'Marks to all':esc(key)}</b></p><h3>${unitOf(q)?.name||topics[q.t]}</h3><small>${subjects[sid(q.t)]} · ${topics[q.t]}</small><p>${esc(q.sol)}</p><div class="row wrap"><button class="text" onclick="jump(${q.t},'notes')">Revision notes</button>${q.y?`<a target="_blank" rel="noopener" href="${sources[q.y+'k']}${q.y===2020?'#page=19':''}">Official answer key</a><a target="_blank" rel="noopener" href="${sources[q.y]}#page=${q.p}">Source paper</a>`:''}</div></div>`:''
return `<div class="exam"><div class="examtop row">${iconbtn('home','Dashboard',"go('home')")}<b>${esc(a.name)}</b><div class="spacer"></div>${post?'':`<strong id="clock">${clock(left())}</strong>`}${iconbtn('calc','Calculator','calculator()')}<button class="primary" onclick="${post?"go('stats')":"confirmSubmit()"}">${post?'Performance':'Submit test'}</button></div>
${post?`<div class="score row wrap"><h2>${fmt(a.score)} / ${a.max}</h2><span class="correct">${counts[0]} correct</span><span class="wrong">${counts[1]} wrong</span>${counts[2]} skipped ${counts[3]?counts[3]+' bonus':''}<span>${clock(a.seconds)}</span></div>`:''}
<div class="room"><div class="card pane"><div class="row wrap"><h2>Question ${i+1} <small>of ${a.qs.length}</small></h2><span class="pill">${q.type}</span><small>+${q.m} ${q.type==='MCQ'?' / −'+q.m+'⁄3':''}</small><div class="spacer"></div><button class="icon" aria-label="Bookmark question" onclick="bookmark('${q.id}')">${ic('saved',21,db.saved.includes(q.id))}</button></div>
${promptHtml(q)}${!post&&q.type==='MSQ'?'<p>Select all that apply.</p>':''}${controls}${solution}
<div class="actions row wrap">${i?`<button class="ghost" onclick="see(${i-1})">Previous</button>`:''}${post?'':`<button class="text" onclick="toggleMark()">${a.marks.includes(i)?'Unmark':'Mark for review'}</button><button class="text" onclick="clearAns()">Clear</button>`}<div class="spacer"></div>${i<a.qs.length-1?`<button class="primary" onclick="see(${i+1})">${post?'Next solution':'Save & next'}</button>`:`<button class="primary" onclick="${post?"go('stats')":'confirmSubmit()'}">${post?'Finish review':'Submit test'}</button>`}</div>
</div><div class="card sidepane"><h3>${post?'Review questions':'Question palette'}</h3><div id="palette">${palette(a,post)}</div><div class="legend">${post?'<span class="correct">Correct</span><span class="wrong">Wrong</span>Skipped · Bonus':'<span class="correct">Answered</span><span class="wrong">Visited</span><span class="marked">Marked</span>Unseen'}</div><p class="muted">${post?'Select a number to review its answer and explanation.':'All responses save automatically. Your timer continues on the dashboard.'}</p></div></div></div>`}
function stats(){
if(!db.history.length)return title('Performance')+'<div class="empty card">Your scores and subject accuracy will appear after your first test.<br><button class="primary" onclick="go(\'tests\')">Browse tests</button></div>'
let data=subjects.map(()=>[0,0])
db.history.forEach(r=>build(r.id).qs.forEach((q,i)=>{if(r.ans[i]&&q.key!=='MTA'){let row=data[sid(q.t)];row[1]++;if(correct(q,r.ans[i]))row[0]++}}))
return title('Performance',db.history.length+' completed attempts · Accuracy excludes skipped and bonus questions.')+'<div class="subgrid">'+data.map(([n,m],i)=>!m?'':`<div class="card accuracy"><div class="row between"><b>${subjects[i]}</b>${n}/${m}</div><progress max="${m}" value="${n}"></progress></div>`).join('')+'</div>'+section('Attempt history')+db.history.map((r,i)=>`<button class="result" onclick="showResult(${i})"><div>${esc(r.name)}<small>${new Date(r.date).toLocaleString('en-IN')} · ${clock(r.seconds)}</small></div><b>${fmt(r.score)}/${r.max} · Review</b></button>`).join('')}
function calculator(){
pop('Scientific calculator',`<input id="expr" placeholder="0" aria-label="Expression"><div class="row between"><span id="output"></span><button class="text" id="deg" onclick="this.textContent=this.textContent==='RAD'?'DEG':'RAD'">RAD</button></div><div class="keys">${['sin','cos','tan','π','CE','ln','log','√','^','⌫','7','8','9','(',')','4','5','6','×','÷','1','2','3','+','−','0','.','e','%','='].map(k=>`<button onclick="calcKey('${k}')">${k}</button>`).join('')}</div>`)
$('#expr').onkeydown=e=>{if(e.key==='Enter')calcKey('=')};$('#expr').focus()}
function calcKey(k){let f=$('#expr')
if(k==='CE'){f.value='';$('#output').textContent='';return}
if(k==='⌫'){f.value=f.value.slice(0,-1);return}
if(k!=='='){f.value+=k+(['sin','cos','tan','ln','log','√'].includes(k)?'(':'');return}
try{
let src=f.value.replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/').replace(/\s/g,''),pos=0
function match(t){if(src.startsWith(t,pos)){pos+=t.length;return true}}
function val(){let x,fn=['sin','cos','tan','ln','log','√'].find(match)
if(fn||match('(')){if(fn&&!match('('))throw 0;x=sum();if(!match(')'))throw 0;if(fn)x=fn==='ln'?Math.log(x):fn==='log'?Math.log10(x):fn==='√'?Math.sqrt(x):Math[fn](x*($('#deg').textContent==='DEG'?Math.PI/180:1))}
else if(match('-'))return -val()
else if(match('π'))x=Math.PI
else if(match('e'))x=Math.E
else{let n=src.slice(pos).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);if(!n)throw 0;x=Number(n[0]);pos+=n[0].length}
if(match('%'))x/=100
if(match('^'))x=x**val()
return x}
function term(){let x=val();while(true){if(match('*'))x*=val();else if(match('/'))x/=val();else return x}}
function sum(){let x=term();while(true){if(match('+'))x+=term();else if(match('-'))x-=term();else return x}}
let ans=sum();if(pos!==src.length||!Number.isFinite(ans))throw 0;$('#output').textContent=f.value+' =';f.value=+ans.toPrecision(12)
}catch{$('#output').textContent='Check the expression'}}

