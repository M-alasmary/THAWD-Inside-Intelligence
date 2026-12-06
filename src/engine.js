const num=i=>String(i).padStart(2,'0');
function render(){
 document.body.dataset.quality=quality;document.body.classList.toggle('paused',paused);
 let [title,body,page,,ch]=scenes[act];
 let hero=act===0;
 main.innerHTML='<section class="enter"><div class="eyebrow">'+(hero?'Al Yamamah University　/　Graduation defense 2026':chapters[ch]+'　/　Act '+num(act))+'</div>'+(hero?'<h1 class="hero">Inside<br><em>intelligence.</em></h1><p class="intro">THAWD | ذود<br>AI-Powered Autonomous Cyber-Defense System</p>':'<h1>'+esc(title)+'</h1><p class="intro">'+esc(body)+'</p>')+'<div class="actions">'+(hero?btn('Enter the experience','intro','primary')+btn('Select path','menu'):'<button class="primary" id="studyOpen" data-act="study">Inspect</button>'+btn('Evidence','source')+(act===24?btn('Enter examiner mode','exam'):''))+'</div></section>'+(hero?'':'<section class="visual">'+visual()+'</section>');
 $('#chapter').textContent=num(act)+' / 24　'+chapters[ch];$('#progress').innerHTML=scenes.map((_,i)=>'<i class="'+(i<=act?'lit':'')+'"></i>').join('');
 addExhibit();sceneFilm();if(modal==='console')show('console');sendState();
}
function resetScene(){choice=step=0;detail='';playing=false;clock=0;if(act===14){tc=4;metric='M2'}if(act===13)metric='M1'}
function jump(i){if(!Number.isInteger(i)||!scenes[i])return;
 if(i!==act&&!film.opening&&!isAudience&&quality!=='Reduced'&&quality!=='Lightweight'&&film.frame<film.frames*.74){
 const transit=document.createElement('div');transit.className='match-cut';transit.style.backgroundImage=paperActs.has(act)?'linear-gradient(#ece8dc,#ece8dc)':'url("assets/still-'+num(act)+'.webp")';stage.appendChild(transit);transit.addEventListener('animationend',()=>transit.remove(),{once:true});setTimeout(()=>transit.remove(),650)
 }
 act=i;resetScene();if(!started&&act)started=Date.now();if(modal!=='console')closePanel();sound();render()}
function advance(d){let j=sequence.indexOf(act);if(j<0){jump(d>0?(sequence.find(x=>x>act)??sequence[0]):(sequence.filter(x=>x<act).pop()??0));return}if(j+d>=sequence.length&&!exhibition){if(act!==24)jump(24);else show('exam');return}jump(sequence[(j+d+sequence.length)%sequence.length])}
const listScenes=()=>'<div class="items">'+scenes.map((s,i)=>btn(num(i)+'　'+s[0],'jump-'+i)).join('')+'</div>';
function openPanel(title,html){$('#dialogTitle').textContent=title;panel.innerHTML=html;if(!dialog.open)dialog.showModal()}
function closePanel(){modal='';if(dialog.open)dialog.close()}
function search(q=''){let words=q.trim().toLowerCase().split(/\s+/).filter(Boolean);let rows=PAGES.map((t,i)=>[i+1,t]).filter(([n,t])=>words.every(w=>t.toLowerCase().includes(w)||String(n)===w));$('#hits').innerHTML='<p>'+rows.length+' matching pages</p><div class="items">'+rows.map(([i,t])=>link('Page '+i+'　'+t.trim().split(/\n/)[0].trim().slice(0,100),'assets/GP2.pdf#page='+i)).join('')+'</div>'}
function show(which){
 modal=which;const s=scenes[act],navs=btn('Methodology','jump-9')+btn('Results','jump-13')+btn('Product demo','jump-17')+btn('Examiner','exam');
 if(which==='menu')openPanel('Presentation settings','<div class="tools">'+select('path',named([...Object.keys(paths),'Custom']),path,'Presentation path')+select('quality',named(['High','Balanced','Reduced','Lightweight']),quality,'Visual quality')+select('duration',named([5,10,20,30,45,60]),duration,'Exhibition seconds per act')+'</div><p>Executive 8–10 min · Academic 15–20 min · Extended 25–35 min. Speaking-time targets.</p><label>Custom act order <input id="order" value="'+sequence.join(',')+'"></label> '+btn('Apply sequence','custom')+'<div class="tools">'+btn(exhibition?'Stop exhibition':'Start exhibition','exhibit')+btn('Fullscreen','full')+btn(muted?'Enable sound':'Mute sound','mute')+'</div><h3>Jump to an act</h3>'+listScenes());
 if(which==='source')openPanel('Act '+num(act)+' · Evidence','<h3>'+esc(s[0])+'</h3>'+pdf(s[2])+'<pre>'+esc(PAGES[s[2]-1].trim())+'</pre>'+btn('Search complete report','exam'));
 if(which==='exam'){openPanel('Examiner workspace','<div class="tools">'+btn('Full results','table')+btn('Run configuration','config')+btn('Product demo','jump-17')+link('Examiner guide','Examiner-guide.html')+link('Evidence index','Evidence-index.html')+'</div><h3>Search the complete report</h3><input type="search" id="query" aria-label="Search report pages" placeholder="Try false positives, traceability or a page number"><div id="hits"></div>');search()}
 if(which==='table'){openPanel('Recorded evaluation · Table 12',table(['Scenario','Policy','M1','M2','P99','M4 [95% CI]','M5','AUC','Actions'],Object.values(RESULTS.scenarios).flatMap(r=>['DQN','PPO'].map(a=>{let p=r.policies[a];return [r.tc,a,formats('M1',p.M1),formats('M2',p.M2),formats('M3_p99_ms',p.M3_p99_ms),p.M4.toFixed(2)+' ['+p.M4_ci95.map(x=>x.toFixed(2)).join(', ')+']',formats('M5',p.M5),formats('M7',p.M7),p.unique_actions]})))+pdf(75)+link('Full evaluation record','assets/gp1_results.json'))}
 if(which==='stats')openPanel('Statistical comparison',scenarioSelect()+stats()+pdf(51,'Research questions and hypotheses')+link('Per-scenario statistical records','assets/gp1_results.md'));
 if(which==='config')openPanel('Recorded run configuration','<div class="tools">'+scenarioSelect()+algorithmSelect()+'</div><pre>'+esc(JSON.stringify(CONFIGS[algo.toLowerCase()+'_'+key()+'_R1_s0'],null,2))+'</pre>');
 if(which==='counts')openPanel('Aggregate action frequencies',focus(record().tc+' · '+algo,'Counts across evaluation steps. Individual decisions cannot be reconstructed from this histogram.')+table(['Action','Count'],policy().action_hist.map((v,i)=>[actionNames[i],v]))+link('Original record','assets/gp1_results.json'));
 if(which==='console'){let next=sequence[sequence.indexOf(act)+1];openPanel('Presenter console','<div class="caption">Act '+num(act)+'　/　'+path+' path　/　 <span id="timer"></span></div><h2>'+esc(s[0])+'</h2><p>'+esc(s[3])+'</p><p>Next · '+esc(scenes[next]?.[0]||'Examiner discussion')+'<br>Suggested pace · '+(path==='Executive'?'50–65':path==='Academic'?'45–60':'60–80')+' seconds per act</p><div class="tools">'+btn('Previous','prev')+btn('Next act','next','primary')+btn('Restart act','restart')+btn(paused?'Resume motion':'Pause motion','pause')+btn(muted?'Enable sound':'Mute','mute')+'</div><div class="tools">'+navs+'</div><div class="tools">'+btn('Open audience window','audience')+btn('Chapter navigation','menu')+btn('Return to scene','close')+'</div><p>Move the audience window to the projector. For a single display, close this panel before projecting.</p>');updateTime()}
}
function updateTime(){let el=$('#timer');if(el){let t=started?Math.floor((Date.now()-started)/1000):0;el.textContent=Math.floor(t/60)+'m '+t%60+'s elapsed'}}
function sendState(){if(audience&&!audience.closed){audience.postMessage({type:'thawd-frame',act,frame:film.frame,opening:film.opening,study:film.study},'*');audience.postMessage({type:'thawd-state',act,choice,step,tc,algo,role,shot,metric,detail,quality,paused,operation,rotation,priority,filmFrame:film.frame,filmOpening:film.opening,filmStudy:film.study},'*')}}
if(isAudience)document.body.classList.add('audience');
window.addEventListener('message',e=>{
 if(e.source===audience&&e.data?.type==='thawd-ready'){sendState();return}
 if(!isAudience||!opener||e.source!==opener||e.data?.type!=='thawd-state')return;
 ({act,choice,step,tc,algo,role,shot,metric,detail,quality,paused,operation,rotation,priority}=e.data);render();film.opening=e.data.filmOpening;film.study=e.data.filmStudy;seek(e.data.filmFrame,false)
});
function command(cmd){
 if(cmd.startsWith('jump-')){jump(Number(cmd.slice(5)));return}
 if(cmd.startsWith('choice-')){choice=Number(cmd.slice(7));render();return}
 if(cmd.startsWith('wheel-')){choice=Number(cmd.slice(6));render();return}
 if(cmd.startsWith('mdp-')){detail=['observations','actions','mdp'][Number(cmd.slice(4))];choice=0;render();return}
 switch(cmd){
 case 'intro':beginOpening();break;case 'film-toggle':if(act===0&&!film.opening)beginOpening();else toggleFilm();break;case 'study':changeStudy(true);break;case 'pin':inspectPin();break;case 'leave-study':changeStudy(false);break;
 case 'next':advance(1);break;case 'prev':advance(-1);break;case 'home':jump(0);break;
 case 'exam':case 'table':case 'config':case 'stats':case 'menu':case 'source':case 'counts':case 'console':show(cmd);break;
 case 'close':closePanel();break;
 case 'play':playing=!playing;paused=false;clock=0;render();break;
 case 'step':playing=false;step=(step+1)%replayStages.length;render();break;
 case 'restart':resetScene();film.running=false;film.frame=0;film.remainder=0;render();break;
 case 'pause':paused=!paused;film.running=false;render();break;
 case 'mute':muted=!muted;sound();if(modal)show(modal);break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{});break;
 case 'audience':audience=window.open('index.html?audience','thawd_audience','popup,width=1280,height=800');if(!audience)panel.insertAdjacentHTML('beforeend','<p>Allow this local popup or use single-window presentation.</p>');break;
 case 'custom':{let raw=$('#order').value.trim().split(',').map(x=>x.trim()),ids=raw.map(Number);if(raw.some(x=>!/^\d+$/.test(x))||ids.some(x=>!scenes[x])||new Set(ids).size!==ids.length){$('#order').setCustomValidity('Enter unique act numbers from 0 to 24, separated by commas.');$('#order').reportValidity();return}path='Custom';sequence=ids;closePanel();jump(ids[0]);break}
 case 'exhibit':exhibition=!exhibition;paused=false;clock=0;if(exhibition){muted=true;jump(sequence[0])}else closePanel();break;
 }}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b)command(b.dataset.act)});
document.addEventListener('change',e=>{let k=e.target.dataset.select,v=e.target.value;if(!k)return;
 switch(k){case 'path':if(v==='Custom'){ $('#order').focus();return}path=v;sequence=[...paths[v]];break;case 'operation':operation=+v;break;case 'component':case 'host':detail=v;break;case 'quality':quality=v;break;case 'tc':tc=+v;step=0;break;case 'algo':algo=v;step=0;break;case 'metric':metric=v;break;case 'role':role=+v;shot=0;break;case 'shot':shot=+v;break;case 'choice':choice=+v;break;case 'speed':speed=+v;break;case 'duration':duration=+v;break}render();if(modal)show(modal)});
document.addEventListener('input',e=>{if(e.target.dataset.input==='rotation'){rotation=+e.target.value;$('.rack').style.setProperty('--angle',rotation+'deg');sendState()}if(e.target.id==='query')search(e.target.value);if(e.target.id==='order')e.target.setCustomValidity('');if(e.target.dataset.input==='priority'){priority=+e.target.value;$('#penalty').textContent='−'+priority.toFixed(1);sendState()}});
dialog.addEventListener('cancel',()=>{modal=''});dialog.addEventListener('click',e=>{if(e.target===dialog)closePanel()});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 let map={ArrowRight:'next',PageDown:'next',ArrowLeft:'prev',PageUp:'prev',' ':act===12&&film.study?'play':'film-toggle',f:'full',m:'mute',e:'exam',p:'console',r:'restart',Home:'home',Escape:'close'},k=map[e.key]||map[e.key.toLowerCase()];
 if(isAudience&&k!=='full'&&k!=='close')return;
 if(k&&!(e.key===' '&&e.target.tagName==='BUTTON')){e.preventDefault();if(e.key==='Escape'&&!dialog.open){exhibition=false;film.running=false;changeStudy(false);if(document.fullscreenElement)document.exitFullscreen()}else command(k)}});
setInterval(()=>{updateTime();if(paused||isAudience||document.hidden||modal)return;clock+=.25;if(playing&&act===12&&clock>=2/speed){clock=0;if(step<4)step++;else playing=false;render()}else if(exhibition&&clock>=duration){clock=0;advance(1)}},250);
render();installFilm();if(isAudience&&opener)opener.postMessage({type:'thawd-ready'},'*');

