// Pins refer to conceptual model components; they carry no invented episode data.
const pinMap={
 1:[[[-4,2.1,-1],'Endpoint telemetry'],[[.5,2,-2],'Service telemetry'],[[2.7,2.7,1.3],'Suspicious activity'],[[2,2,-1],'Operator review']],
 4:[[[0,1.9,0],'Research plane'],[[0,.55,0],'Operations plane']],
 5:[[[0,4.9,0],'Infrastructure and safety'],[[0,3.8,0],'Full-stack management'],[[0,2.7,0],'Cybersecurity operations'],[[0,1.6,0],'Defensive intelligence'],[[0,.52,0],'Research and simulation']],
 6:[[[-3,2.4,0],'User subnet'],[[1.5,2.2,-2],'Server subnet'],[[3.4,1.6,2],'DMZ subnet']],
 7:[[[-4.2,.48,0],'Seven scalar inputs'],[[-3.4,.48,1.6],'Eight last-action channels'],[[0,1.6,0],'Policy inference'],[[4.2,.59,0],'Action type + selected target']],
 8:[[[-3.6,.58,0],'Observation channels'],[[0,1.8,-1.3],'DQN · Q-values'],[[0,1.8,1.3],'PPO · actor and critic'],[[4.45,.6,1],'Eight action types']],
 12:[[[-3,2.4,0],'Observe telemetry'],[[.5,1.5,-2],'IDS ranking'],[[2.7,2.3,1.3],'Policy response'],[[2,1.7,-1],'Inspect outcomes']],
 18:[[[-4,2.8,0],'Telemetry'],[[-2,2.8,0],'Alert and incident'],[[0,2.8,0],'Authorization'],[[4,2.8,0],'Audit record']],
 19:[[[-4,2.8,0],'Recommendation'],[[-2,2.8,0],'Role and scope'],[[0,2.8,0],'Human authorization'],[[4,2.8,0],'SHA-256 chain']],
 21:[[[-3,2.9,0],'Proposed synchronization'],[[1.5,2.9,-2],'Counterfactual trial'],[[3.4,2.9,2],'Review predicted impact']],
 22:[[[-4,2.8,0],'Validated finding'],[[-2,2.8,0],'Risk register'],[[0,2.8,0],'Control mapping'],[[4,2.8,0],'Governance review']]
};
function activePin(t){let pins=pinMap[act];return pins?Math.min(pins.length-1,Math.floor(t*pins.length)):-1}
function inspectPin(){
 const i=activePin(film.frame/film.frames);
 if(act===5)choice=4-i;else if(act===6)choice=i;else if(act===12){step=i;playing=false}
 else if(act===7){detail=i===3?'actions':'observations';choice=i===1?7:0}
 else if(act===8){algo=i===2?'PPO':'DQN';choice=0}
 else if([18,19,21,22].includes(act))choice=Math.min(i,act===21||act===22?2:3);
 film.running=false;film.study=true;render()
}
function projectAnnotations(t,beat){
 const holder=document.querySelector('#spatialPins'),strip=document.querySelector('#arenaStrip'),i=activePin(t);
 const show=i>=0&&!film.opening&&!film.study&&t<.77&&innerWidth>800;
 holder.hidden=!show;
 if(show){
 const [point,label]=pinMap[act][i];let projected={x:72,y:42};
 if(film.world&&stage.classList.contains('has-world'))projected=film.world.project(act,point);
 holder.style.left=Math.max(45,Math.min(88,projected.x))+'%';holder.style.top=Math.max(28,Math.min(72,projected.y))+'%';
 if(holder.dataset.label!==label){holder.dataset.label=label;holder.innerHTML='<button data-act="pin">'+esc(label)+'</button>'}
 }
 strip.hidden=act!==12||film.study||film.opening;
 if(!strip.hidden){
 const stamp=tc+'-'+algo;
 if(strip.dataset.stamp!==stamp){strip.dataset.stamp=stamp;strip.innerHTML='<small>Illustrative research visualization</small><div class="tools">'+scenarioSelect()+algorithmSelect()+'</div><div class="arena-metrics"><span>Recorded M1 <b>'+formats('M1',policy().M1)+'</b></span><span>Recorded uptime <b>'+formats('M5',policy().M5)+'</b></span></div>'}
 }
}

