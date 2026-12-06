// One film frame is 1/30 of a second. All visual state is sampled from the frame.
const film={
 frame:0,frames:600,opening:false,running:false,study:false,previousAct:-1,
 world:null,lastStamp:0,remainder:0,lastView:'',loaded:false
};
const filmCanvas=document.querySelector('#field'),stage=document.querySelector('.stage');
const filmBeats=[
 ['A signal emerges','Infrastructure comes into view','The intelligence core','Inside intelligence'],
 ['Enterprise traffic','Monitoring receives telemetry','A suspicious event appears','An analyst must decide'],
 ['Detection','Validation and triage','Authorization','Containment'],
 ['GP1 specification','Experiment design','In-process execution','GP2 implementation'],
 ['One architecture','Research and simulation','Operations and governance','Evidence crosses the boundary'],
 ['Infrastructure and safety','Full-stack management','Cybersecurity operations','Intelligence and simulation'],
 ['User subnet','Server subnet','DMZ subnet','Red, Blue and Green'],
 ['Seven scalar channels','Eight last-action inputs','Policy chooses action type','IDS ranking supplies the target'],
 ['15 observations','DQN · action values','PPO · actor and critic','Eight defensive outputs'],
 ['2 algorithms · 7 scenarios','14 main runs','500,000 steps per main run','7,000,000 aggregate main-run steps'],
 ['Reward effective response','Protect benign service','Penalize unnecessary action','Inspect the ablation'],
 ['Six single-vector scenarios','Separate defensive challenges','Concurrent signals','TC-07 · multi-vector'],
 ['Observe the range','Rank candidate hosts','Choose the response type','Inspect recorded outcomes'],
 ['Six single-vector scenarios','Episode-level detection','Per-scenario P99 latency','Compare the recorded policies'],
 ['Correct early response','Benign-step intervention','Service availability','Evaluate the trade-off'],
 ['Hypothesis','Paired episode returns','Confidence intervals','Inspect original records'],
 ['Telemetry ingestion','Detection','Incident correlation','Research evidence'],
 ['SOC workspace','Alert review','Incident investigation','Recorded interface'],
 ['Receive telemetry','Correlate an incident','Request authority','Record the outcome'],
 ['Recommendation','Role and scope checks','Human authorization','SHA-256 audit chain'],
 ['Backend regression','Frontend build','Route verification','Benchmark scope'],
 ['Proposed synchronized state','Proposed counterfactual trial','Compare consequences','Human review'],
 ['Validated finding','Risk register','Control mapping','Governance review'],
 ['Current system','Connector certification','Topology generalization','Additional training seeds'],
 ['Research and simulation','Learning and evidence','Operations and governance','THAWD | ذود']
];
const paperActs=new Set([9,10,13,14,15,20]);
const labLabels={5:'Inspect the architecture',6:'Inspect the topology',7:'Inspect inputs and actions',8:'Compare DQN and PPO',9:'Inspect the training runs',10:'Explore reward ablation',11:'Choose a scenario',12:'Enter the research arena',13:'Compare results',14:'Inspect the trade-off',15:'Open evidence vault',17:'Inspect workspace',19:'Inspect permissions',24:'View project credits'};
function lengthFor(i){return i===0?600:i===24?360:240}
function sampleFilm(){
 const f=film.frame,t=f/film.frames,b=Math.min(3,Math.floor(t*4));
 stage.dataset.act=act;stage.dataset.paper=paperActs.has(act)?'yes':'no';stage.dataset.opening=film.opening?'yes':'no';stage.dataset.study=film.study?'yes':'no';
 stage.dataset.cover=act===0&&!film.opening?'yes':'no';
 const poster='assets/still-'+String(act).padStart(2,'0')+'.webp';
 if(stage.dataset.poster!==poster){stage.style.setProperty('--poster','url("'+poster+'")');stage.dataset.poster=poster}
 stage.style.setProperty('--journey',t.toFixed(4));stage.style.setProperty('--travel',((quality==='Reduced'?0:t)*-2.4)+'%');
 stage.style.setProperty('--opening-light',film.opening?Math.min(1,t*8):1);
 const beat=document.querySelector('#beatText');if(beat)beat.textContent=filmBeats[act][b];
 const slider=document.querySelector('#filmSeek');if(slider){slider.max=film.frames;slider.value=f;slider.setAttribute('aria-valuetext','Act '+act+', frame '+f+' of '+film.frames)}
 const time=document.querySelector('#filmTime');if(time)time.textContent=(f/30).toFixed(1)+' s';
 const play=document.querySelector('#filmPlay');if(play){play.textContent=film.running?'Ⅱ':'▶';play.setAttribute('aria-label',film.running?'Pause film':'Play film')}
 let curtain=document.querySelector('#filmText');curtain.dataset.beat=b;
 const textKey=act+'-'+(film.opening?(t<.59?'dark':t<.8?'logo':'line'):(act===24&&t>.7?'end':'clear'));if(curtain.dataset.textKey!==textKey){curtain.dataset.textKey=textKey;if(film.opening){curtain.innerHTML=t<.55?'':t<.78?'<img src="'+brand.art+'" alt="THAWD falcon artwork"><strong>THAWD | <span lang="ar">ذود</span></strong><span>AI-Powered Autonomous Cyber-Defense System</span>':'<strong>The future of defense cannot depend on reaction speed alone.</strong>'}
 else if(act===24&&t>.68){curtain.innerHTML='<img src="'+brand.art+'" alt="THAWD identity"><strong>THAWD | ذود</strong><span>Al Yamamah University · 2026</span>'}else curtain.innerHTML='';}
 const spatial=document.querySelector('#spatialLabel');spatial.textContent=act===21||act===22?'PROPOSED RESEARCH':act===12?'ILLUSTRATIVE RESEARCH VISUALIZATION':act===0?'THAWD  /  INSIDE INTELLIGENCE':'CONCEPTUAL SPATIAL STUDY';
 if(paperActs.has(act))drawSpread(b);
 const media=document.querySelector('#openerMedia');
 const useMedia=film.opening&&quality!=='Reduced'&&media.readyState>=2&&!media.error;
 stage.classList.toggle('use-opener',!!useMedia);
 if(useMedia){
 const wanted=Math.min(19.9667,f/30);
 if(film.running&&!isAudience&&!paused&&!modal){if(Math.abs(media.currentTime-wanted)>.22)media.currentTime=wanted;if(media.paused)media.play().catch(()=>{})}
 else {if(!media.paused)media.pause();if(Math.abs(media.currentTime-wanted)>.017)media.currentTime=wanted}
 }else if(!media.paused)media.pause();
 const view=[act,f,film.opening,quality,choice,step,innerWidth,innerHeight,film.study].join('/');
 if(view!==film.lastView){
  film.lastView=view;
  try{if(!useMedia&&!paperActs.has(act)&&film.world&&quality!=='Lightweight'&&quality!=='Reduced'){
    film.world.draw(act,t,film.opening,quality,act===5&&film.study?choice:-1,step);stage.classList.add('has-world')
  }else stage.classList.remove('has-world')}catch{film.world=null;stage.classList.remove('has-world')}
 }
 projectAnnotations(t,b);
 if(act===17){const im=document.querySelector('#productSurface img');if(im){const cinematicShots=['soc-dashboard','soc-alerts','analyst-models','admin-users'];const screen=film.study?shots[role][shot]:cinematicShots[b];const src='assets/'+screen+'.jpg';document.querySelector('#screenCredit').textContent='Archived platform interface · '+screen.replace('-',' / ');if(im.getAttribute('src')!==src)im.src=src}}
}
function filmSync(){
 if(audience&&!audience.closed)audience.postMessage({type:'thawd-frame',act,frame:film.frame,opening:film.opening,study:film.study},'*')
}
window.addEventListener('message',e=>{if(!isAudience||!opener||e.source!==opener||e.data?.type!=='thawd-frame'||e.data.act!==act)return;film.opening=e.data.opening;film.study=e.data.study;seek(e.data.frame,false)});
function drawSpread(beat){
 const mean=(key,alg,limit)=>Object.values(RESULTS.scenarios).slice(0,limit).reduce((s,r)=>s+r.policies[alg][key],0)/limit;
 const r=RESULTS.scenarios;
 const spreads={
  9:['7,000,000','Aggregate environment steps across the main runs',[['Algorithms','2'],['Scenarios per algorithm','7'],['Steps per main run','500,000']]],
  10:['100%','Benign-step false positives without the false-positive penalty',[['R1 · full reward','15.7%'],['R2 · omit false-positive penalty','100%'],['PPO ablation','200,000 steps per run']]],
  13:[(100*mean('M1','DQN',6)).toFixed(1)+'%','Mean single-vector episode detection for each policy',[['PPO · mean scenario P99',mean('M3_p99_ms','PPO',7).toFixed(2)+' ms'],['DQN · mean scenario P99',mean('M3_p99_ms','DQN',7).toFixed(2)+' ms'],['Research latency target','10 ms']]],
  14:[formats('M2',r.tc05.policies.PPO.M2),'TC-05 false positives on benign steps with PPO',[['DQN · same scenario',formats('M2',r.tc05.policies.DQN.M2)],['False-positive target','≤ 5%'],['TC-01 uptime · DQN / PPO','44.7% / 43.7%']]],
  15:['100','Matched attack episodes per policy and scenario',[['TC-01 · paired one-tailed p',r.tc01.O9_paired_ttest.p_one_tailed.toFixed(4)],['Significance level','0.05'],['TC-01 conclusion','Not significant']]],
  20:['147','Recorded passing backend tests on SQLite',[['Protected UI labels','1,517'],['Static route smoke checks','54'],['Production HA and load','Unmeasured']]]
 };
 const [value,label,rows]=spreads[act],spread=document.querySelector('#spread'),stamp=act+'-'+beat;
 if(spread.dataset.stamp!==stamp){spread.dataset.stamp=stamp;spread.innerHTML='<div class="spread-num">'+esc(value)+'</div><p class="spread-lead">'+esc(label)+'</p>'+rows.map(([a,b],i)=>'<div class="spread-row" style="opacity:'+(i<=beat?1:.65)+'"><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>').join('')}
}
function seek(frame,notify=true){film.frame=Math.min(film.frames,Math.max(0,Math.round(frame)));sampleFilm();if(notify)filmSync()}
function beginOpening(){
 closePanel();film.opening=true;film.study=false;film.running=true;film.remainder=0;paused=false;if(!started)started=Date.now();
 seek(0);openingSound();
}
function openingSound(){
 if(muted||isAudience)return;
 try{ac??=new AudioContext();ac.resume();for(const [hz,secs,volume] of [[49,2.7,.065],[73.4,1.8,.025],[733,.72,.012]]){
 const oscillator=ac.createOscillator(),gain=ac.createGain();oscillator.frequency.value=hz;gain.gain.setValueAtTime(.0001,ac.currentTime);gain.gain.exponentialRampToValueAtTime(volume,ac.currentTime+.08);gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+secs);oscillator.connect(gain).connect(ac.destination);oscillator.start();oscillator.stop(ac.currentTime+secs)
 }}catch{}
}
function changeStudy(value){film.study=value;if(value)film.running=false;sampleFilm();filmSync()}
function filmStep(amount){
 if(!amount)return;film.running=false;
 let dest=film.frame+amount;
 if(dest>film.frames&&act<24){const overflow=dest-film.frames;advance(1);seek(overflow);return}
 if(dest<0&&sequence.indexOf(act)>0){const remain=dest;advance(-1);seek(film.frames+remain);return}
 seek(dest);
}
function toggleFilm(){if(act===0&&!film.opening){beginOpening();return}if(film.frame>=film.frames)seek(0);film.running=!film.running;paused=false;film.remainder=0;sampleFilm();filmSync()}
function sceneFilm(){
 if(film.previousAct!==act){
 film.previousAct=act;film.frames=lengthFor(act);film.frame=0;film.opening=false;film.running=false;film.study=false;film.remainder=0;
 }
 const close=document.querySelector('.visual');if(close){close.insertAdjacentHTML('afterbegin','<button class="leave-study" data-act="leave-study" aria-label="Return to film">Return to film ×</button>')}
 const button=document.querySelector('#studyOpen');if(button)button.textContent=labLabels[act]||'Inspect this sequence';
 sampleFilm();
}
function drive(now){
 requestAnimationFrame(drive);
 const elapsed=film.lastStamp?Math.min(120,now-film.lastStamp):0;film.lastStamp=now;
 if(isAudience||document.hidden||paused||['console','menu','exam','source','table','config','stats','counts'].includes(modal))return;
 if(!film.running&&!exhibition)return;
 // The existing exhibition timer owns act changes. It also drives the camera.
 if(exhibition&&!film.running){if(act===0)film.opening=true;seek(Math.min(film.frames,clock/duration*film.frames),false);return}
 film.remainder+=elapsed*30/1000;
 const n=Math.floor(film.remainder);if(!n)return;film.remainder-=n;
 seek(film.frame+n);
 if(film.frame===film.frames){film.running=false;if(film.opening)advance(1);else if(act!==24&&!exhibition){advance(1)}sampleFilm();filmSync()}
}
function installFilm(){
 if(film.loaded)return;film.loaded=true;film.lastView='';
 try{film.world=window.makeThawdWorld(filmCanvas)}catch{film.world=null}
 filmCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();film.world=null;stage.classList.remove('has-world')});
 document.querySelector('#openerMedia').addEventListener('loadeddata',()=>sampleFilm());
 document.querySelector('#filmSeek').addEventListener('input',e=>{film.running=false;if(act===0){film.opening=true;if(!started)started=Date.now()}seek(Number(e.target.value))});
 document.addEventListener('wheel',e=>{
 if(isAudience||modal||film.study||e.ctrlKey||Math.abs(e.deltaY)<1||e.target.closest('select,input,dialog,.visual'))return;
 e.preventDefault();if(act===0&&!film.opening){beginOpening();film.running=false}
 filmStep(Math.sign(e.deltaY)*Math.max(1,Math.round(Math.min(120,Math.abs(e.deltaY))*.16)))
 },{passive:false});
 document.addEventListener('keydown',e=>{if(isAudience||modal||e.target.closest('input,select,textarea'))return;if(e.key===']'||e.key==='['){e.preventDefault();filmStep(e.key===']'?1:-1)}});
 window.addEventListener('resize',()=>sampleFilm());requestAnimationFrame(drive);sampleFilm();
}

