// Conceptual diagrams and source-backed inspectors. No simulation or external I/O.
const universityNetwork=['Endpoint','Server','Cloud','Monitor','Operator'];
function networkGraphic(){
 const points=[[42,130],[159,45],[175,204],[318,112],[458,112]];
 return '<svg viewBox="0 0 510 240" class="network" role="img" aria-label="Conceptual enterprise network. Monitoring gathers evidence for operator review."><g fill="none" stroke="#52776b" stroke-width="2">'+[[0,1],[0,2],[1,3],[2,3],[3,4]].map(([a,b])=>'<path d="M'+points[a].join(' ')+' L'+points[b].join(' ')+'"/>').join('')+'</g>'+points.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="18" fill="#193d34" stroke="'+(i===choice+2?'#efc484':'#82d4bb')+'"/><circle r="5" fill="'+(i===choice+2?'#efc484':'#82d4bb')+'"/><text y="34" text-anchor="middle" fill="#e2eade" font-size="14">'+universityNetwork[i]+'</text></g>').join('')+'</svg>'
}
const groups=[['Workstation1','Workstation2','Workstation3','Workstation4','Workstation5'],['WebServer','DBServer','APIServer','Defender'],['DMZHost1','DMZHost2']];
function hostInspector(){
 if(choice>2)return '';
 let members=groups[choice],selected=members.includes(detail)?detail:members[0];
 return '<div class="tools">'+select('host',named(members),selected,'Inspect host')+'</div><p>'+esc(selected)+' · '+(selected==='Defender'?'management host, excluded from the defended-host count.':'defended host in the '+['user','server','DMZ'][choice]+' subnet.')+'</p>';
}
function actionWheel(){
 return '<div class="wheel" aria-label="Defensive action wheel">'+actionNames.map((n,i)=>'<button title="'+esc(n)+'" aria-label="A'+i+' '+esc(n)+'" data-act="wheel-'+i+'" class="'+(choice===i?'chosen':'')+'" style="--x:'+(50+36*Math.sin(i*Math.PI/4))+'%;--y:'+(50-36*Math.cos(i*Math.PI/4))+'%">A'+i+'</button>').join('')+'<b>Policy</b></div>'
}
function addExhibit(){
 let v=document.querySelector('.visual');if(!v)return;
 if(act===1)v.insertAdjacentHTML('afterbegin',networkGraphic());
 if(act===5){let stack=v.querySelector('.rack');stack.style.setProperty('--angle',rotation+'deg');stack.insertAdjacentHTML('afterend','<label>Inspection angle <input type="range" data-input="rotation" min="-25" max="25" value="'+rotation+'"></label>')}
 if(act===5){
 const entries=[
 [['Environment','CybORG exposes process and session state to the research environment.'],['Scenario','A scenario selects the experimental conditions for the run.'],['Evaluation','Paired evaluation writes scenario and policy metrics to structured records.']],
 [['Observation','The state processor combines seven scalars with the one-hot last action.'],['Policy','DQN or PPO maps the 15 inputs to an action type.'],['Target selector','Recent host-level IDS scores identify the simulated target.']],
 [['Telemetry','Scoped sensor observations enter the ingestion API.'],['Detection','Rules and a calibrated detector produce findings.'],['Correlation','Related alerts are grouped into an incident for investigation.']],
 [['Frontend','Next.js routes users into three separate role workspaces.'],['Backend','FastAPI verifies role and environment scope on protected requests.'],['Database','PostgreSQL stores persistent operations and management records.']],
 [['Emergency stop','Global and incident-scoped stops constrain ongoing operations.'],['Audit','SHA-256 links each audit entry to the previous record.'],['Enforcement boundary','A recorded approval needs an authorized connector before an external action can execute.']]
 ][choice];let i=Math.max(0,entries.findIndex(e=>e[0]===detail));
 v.insertAdjacentHTML('beforeend','<div class="tools">'+select('component',entries.map(e=>[e[0],e[0]]),entries[i][0],'Component')+'</div><p>'+esc(entries[i][1])+'</p>');
 }
 if(act===6)v.insertAdjacentHTML('beforeend',hostInspector());
 if(act===7&&detail==='actions')v.insertAdjacentHTML('beforeend',actionWheel());
 if(act===8&&choice===0){let cfg=CONFIGS[algo.toLowerCase()+'_tc01_R1_s0'].hyper;v.insertAdjacentHTML('beforeend',diagram(['15 inputs',...cfg.hidden.map(n=>n+' units'),algo==='DQN'?'8 Q-values':'Actor / critic'],3))}
 if(act===9){let tr=record().training[algo.toLowerCase()],vals=tr.ckpt_means,low=Math.min(0,...vals),high=Math.max(0,...vals),y=x=>100-85*(x-low)/(high-low||1);
 v.insertAdjacentHTML('beforeend','<h3>Checkpoint mean return</h3><svg class="network" role="img" aria-label="Checkpoint returns in recorded order: '+vals.map(x=>x.toFixed(2)).join(', ')+'" viewBox="0 0 420 125"><path stroke="#5a756b" d="M30 8V103H406" fill="none"/><polyline fill="none" stroke="#dfc18a" stroke-width="3" points="'+vals.map((n,i)=>(32+i*41)+','+y(n)).join(' ')+'"/><g fill="#cadad0" font-size="10"><text x="0" y="18">'+high.toFixed(0)+'</text><text x="0" y="101">'+low.toFixed(0)+'</text><text x="30" y="122">50k steps</text><text x="335" y="122">500k steps</text></g></svg>')}
 if(act===24)v.insertAdjacentHTML('beforeend','<div class="diagram"><span>2 algorithms</span><span>7 scenarios</span><span>14 main runs</span><span>7M aggregate steps</span><span>15 inputs</span><span>8 actions</span><span>99.7% mean single-vector M1</span><span>1.64 / 1.94 ms mean scenario P99 · PPO / DQN</span><span>3 workspaces</span></div>');
 if(act===13)v.insertAdjacentHTML('beforeend','<p class="caption">Mean scenario P99 · 1.64 ms PPO / 1.94 ms DQN · 10 ms simulation target</p>');
 if(act===10&&choice===1)v.insertAdjacentHTML('beforeend',table(['Variant','Detection','Benign-step FPR','Uptime'],[['R1 · Full','97.7%','15.7%','81.1%'],['R2 · Omit FP penalty','96.3%','100%','85.6%'],['R3 · Omit disruption penalty','99.4%','11.5%','75.3%'],['R4 · Detection and attack success','89.1%','100%','46.6%'],['R5 · Equal weights','72.3%','21.9%','87.1%'],['R6 · Rule baseline','18.9%','0.1%','73.4%']]));
 if(act===19){
 const permissions=['response.request_high','response.approve','models.evaluate','users.manage'],roles=['SOC','CYBER','ADMIN'],permitted=grants[roles[role]].includes(permissions[operation]);
 v.insertAdjacentHTML('beforeend','<h3>Inspect authorization</h3><div class="tools">'+select('role',opts(roleNames),role,'Role')+select('operation',opts(['Request high-risk response','Approve high-risk response','Evaluate a model','Manage users']),operation,'Capability')+'</div>'+focus(permitted?'Permission granted':'Permission denied',permissions[operation]+' · '+(permitted?'This role holds the capability. Scope and step-up checks still apply where required.':'This capability is absent from the role grant set.'))+'<small>Source · backend/app/rbac.py · bb7bbd1</small>');
 }
 if(act===24)v.insertAdjacentHTML('afterbegin','<img class="final-mark" src="'+brand.art+'" alt="DHAWD falcon artwork">');
}

