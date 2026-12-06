import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Models are illustrative. The scene controller supplies recorded metrics separately.
const V=(x,y,z)=>new T.Vector3(x,y,z);
const mix=T.MathUtils.lerp;
const smooth=t=>t*t*(3-2*t);
const worldKinds=['core','city','queue','assembly','planes','layers','range','channels','neural','training','reward','range','range','paper','paper','paper','console','console','gates','chain','paper','twin','ledger','assembly','core'];
const spacing=25;
function finish(color,metalness=.6,roughness=.32){return new T.MeshStandardMaterial({color,metalness,roughness})}
function createWorld(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.05,130);
 const environment=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
 const env=pmrem.fromScene(environment,.035);scene.environment=env.texture;scene.environmentIntensity=.53;environment.dispose();pmrem.dispose();
 scene.fog=new T.FogExp2(0x101913,.024);
 scene.add(new T.HemisphereLight(0xe0ebde,0x18211e,.96));
 const key=new T.DirectionalLight(0xffecd1,4.1),rim=new T.DirectionalLight(0xbaf5dc,2.6);
 scene.add(key,key.target,rim,rim.target);
 const materials={
  steel:finish(0x647067,.82,.33),black:finish(0x27332e,.75,.3),dark:finish(0x112420,.53,.36),
  edge:finish(0xbcc4b7,.9,.24),gold:finish(0xb58c48,.82,.25),light:finish(0xe1c48c,.7,.24),
  glass:finish(0x226b58,.82,.15),copper:finish(0x83593b,.8,.31),
  signal:new T.MeshBasicMaterial({color:0xffdc96}),mint:new T.MeshBasicMaterial({color:0xa4e6cb})
 };
 const boxGeo=new T.BoxGeometry(1,1,1),roundGeo=new T.CylinderGeometry(1,1,1,48);
 key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:42});key.shadow.normalBias=.018;key.shadow.bias=-.00014;
 const template=new T.Object3D(),groups=[];
 function zone(act){
  const group=new T.Group();group.position.x=act*spacing;scene.add(group);
  const batches=new Map();
  function solid(x,y,z,w,h,d,mat='steel',angle=0,geo=boxGeo){
   const id=mat+geo.uuid;if(!batches.has(id))batches.set(id,{geo,mat,items:[]});
   template.position.set(x,y,z);template.scale.set(w,h,d);template.rotation.set(0,angle,0);template.updateMatrix();
   batches.get(id).items.push(template.matrix.clone());
  }
  const plate=(x,y,z,w,d,mat='black')=>solid(x,y,z,w,.11,d,mat);
  const pin=(x,y,z,r,h,mat)=>solid(x,y,z,r,h,r,mat,0,roundGeo);
  function frame(x,y,z,w,d,mat='gold'){
   for(const sign of [-1,1]){solid(x+sign*w/2,y,z,.034,.035,d,mat);solid(x,y,z+sign*d/2,w,.035,.034,mat)}
  }
  function pedestal(x,z,w,d){
   plate(x,-.15,z,w+.28,d+.28,'dark');plate(x,-.045,z,w,d,'black');frame(x,.02,z,w-.1,d-.1,'steel');
   for(const i of [-1,1])for(const j of [-1,1])pin(x+i*(w/2-.15),.035,z+j*(d/2-.15),.052,.035,'edge')
  }
  function rack(x,z,height,width=.8){
   const depth=width*1.42;solid(x,height/2,z,width,height,depth,'black');plate(x,height+.02,z,width+.04,depth+.04,'edge');
   for(let i=.1;i<height-.08;i+=.16){solid(x,i,z+depth*.51,width*.83,.079,.026,'steel');solid(x+width*.31,i,z+depth*.53,.035,.028,.01,'mint')}
   for(let j=-2;j<=2;j++)solid(x+j*width*.145,height+.081,z,.025,.018,depth*.73,'dark');
  }
  function traces(radius=7){
   for(let i=0;i<32;i++){
    const a=Math.floor(i/8)*Math.PI/2,lane=(i%8-3.5)*.19;
    const x=Math.cos(a),z=Math.sin(a),side=radius*.52+(i%4)*.23;
    const line=(cx,cz,len,wide,rot,mat)=>solid(cx,.06,cz,len,.018,wide,mat,rot);
    line(x*side-z*lane,z*side+x*lane,radius*.72,.026,-a,i%4===0?'light':'copper');
    line(x*(side+radius*.36)-z*(lane+.17),z*(side+radius*.36)+x*(lane+.17),.38,.026,Math.PI/2-a,'copper');
    pin(x*(side+radius*.36)-z*(lane+.35),.066,z*(side+radius*.36)+x*(lane+.35),.046,.02,'gold');
   }
  }
  const kind=worldKinds[act];
  // Engraved bus traces and component packages have a deterministic layout.
  for(const side of [-1,1]){
   for(let i=0;i<23;i++){
    const xx=side*(2.95+(i%6)*.39),zz=-3.7+Math.floor(i/6)*.43;
    solid(xx,.115,zz,.22,.12,.3,'black');solid(xx,.183,zz,.12,.025,.22,'steel');
    for(let k=-1;k<=1;k++)solid(xx+k*.061,.075,zz,.032,.03,.4,'edge')
   }
   for(let j=0;j<12;j++){let x=side*(1.1+j*.37),z=3.73+(j%2)*.14;solid(x,.09,z,.24,.07,.14,'copper');solid(x,.14,z,.15,.025,.12,'black')}
  }
  pedestal(0,0,13.1,9.4);traces(6.3);
  if(['core','layers','planes','assembly','training','reward'].includes(kind)){
   const n=kind==='planes'?2:5,gap=kind==='layers'?1.1:kind==='planes'?1.48:.51;
   for(let j=0;j<n;j++){
    const y=.25+j*gap,w=5.2-j*.38,d=4.5-j*.32;
    plate(0,y,0,w,d,'edge');solid(0,y+.11,0,w-.09,.18,d-.09,j%2?'glass':'black');frame(0,y+.22,0,w-.13,d-.13,j===n-1?'light':'gold');
    for(let i=-8;i<=8;i++){solid(i*w/19,y+.095,d*.51,.09,.09,.22,'gold');solid(i*w/19,y+.095,-d*.51,.09,.09,.22,'gold')}
    for(const x of [-1,1])for(const z of [-1,1])pin(x*(w/2-.18),y+.23,z*(d/2-.18),.062,.06,'steel');
   }
   const y=.5+(n-1)*gap;
   for(let i=-13;i<=13;i++)solid(i*.087,y+.2,0,.045,.42,2.19,'gold');
   for(let i=-10;i<=10;i++){solid(i*.13,y+.009,1.32,.06,.035,.28,'light');solid(i*.13,y+.009,-1.32,.06,.035,.28,'light')}
   for(let j=0;j<4;j++){rack(-4.4+j*.85,-2.85,.55+j*.17,.51);rack(4.35-j*.85,2.85,.64+j*.13,.51)}
  }else if(['city','range','twin','queue'].includes(kind)){
   const positions=[[-4,-1],[-3,0],[-4,1],[-2.5,-1.5],[-3,2],[.5,-2],[2,-1],[2.7,-2.5],[2.7,1.3],[4,2]];
   positions.forEach(([x,z],i)=>{pedestal(x,z,.94,1.36);rack(x,z,.65+(i*7%5)*.43,.69);if(kind==='twin')frame(x,2.9,z,.9,1.2,'mint')});
   for(let i=0;i<3;i++){frame([-3.3,1.6,3.4][i],.09,[-.1,-1.9,1.6][i],[3.3,3.8,2.7][i],[5,3.2,2.5][i],'gold')}
  }else if(kind==='channels'||kind==='neural'){
   for(let i=0;i<15;i++){const z=(i-7)*.39;solid(-3.3,.36,z,4.2,.08,.073,i<7?'gold':'steel');pin(-5.38,.37,z,.085,.12,'light')}
   const stacks=kind==='neural'?[-1.3,1.3]:[0];
   for(const z of stacks){for(let j=0;j<3;j++){solid(j*.3-.5,.85+j*.13,z,.13,1.5,1.9,'gold');solid(j*.3-.42,.86+j*.13,z,.035,1.35,1.75,'glass')}}
   for(let i=0;i<8;i++){const z=(i-3.5)*.52;solid(3.35,.46,z,4.2,.09,.12,'gold');pin(5.46,.46,z,.09,.14,'signal')}
  }else if(kind==='console'){
   for(let i=-2;i<=2;i++){const x=i*1.65;solid(x,.49,-.3,1.45,.82,1.5,'steel');solid(x,1.44,-.88,1.49,1.07,.12,'black');solid(x,1.46,-.8,1.36,.88,.024,'glass');for(let j=0;j<6;j++)solid(x,1.06+j*.12,-.78,1.05-j*.07,.025,.013,'steel')}
  }else if(['chain','gates','ledger'].includes(kind)){
   for(let i=0;i<5;i++){let x=(i-2)*2;pedestal(x,0,1.6,3.2);for(let s of [-1,1])solid(x,1.35,s*1.3,.22,2.6,.16,i%2?'steel':'gold');solid(x,2.68,0,.22,.16,2.76,'light');frame(x,.23,0,1.4,2.4,'gold')}
  }else{for(let i=0;i<7;i++){solid((i-3)*1.23,.17,0,1,.16,3.7,'edge');frame((i-3)*1.23,.28,0,1,3.7,'gold')}}
  batches.forEach(({geo,mat,items})=>{const mesh=new T.InstancedMesh(geo,materials[mat],items.length);items.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh)});
  const pulses=new T.InstancedMesh(boxGeo,materials.signal,15);group.add(pulses);
  return {group,pulses,kind};
 }
 let floor=new T.Mesh(new T.PlaneGeometry(900,150),finish(0x18211d,.44,.55));floor.rotation.x=-Math.PI/2;floor.position.set(300,-.27,0);floor.receiveShadow=true;scene.add(floor);
 let w=0,h=0,ratio=0;
 function draw(act,t,opening,quality,inspectLayer,beat){
  if(quality==='Lightweight')return;
  const ww=canvas.clientWidth,hh=canvas.clientHeight,dpr=quality==='High'?Math.min(1.5,devicePixelRatio):Math.min(1,devicePixelRatio);
  if(ww!==w||hh!==h||dpr!==ratio){w=ww;h=hh;ratio=dpr;renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h}
  for(let i of [act,Math.min(24,act+1)])if(!groups[i])groups[i]=zone(i);
  let blend=act<24?smooth(Math.max(0,(t-.77)/.23)):0,origin=(act+blend)*spacing;
  groups.forEach((o,i)=>{o.group.visible=i===act||i===act+1;if(!o.group.visible)return;
   for(let j=0;j<15;j++){let s=((t*2.4+j*.137)%1),z=(j-7)*.19;template.position.set(-6.3+12.6*s,.16,z);template.rotation.set(0,0,0);template.scale.set(.17,.032,.045);template.updateMatrix();o.pulses.setMatrixAt(j,template.matrix)}o.pulses.instanceMatrix.needsUpdate=true;
  });
  let theta=.57+.43*t+Math.sin(act*.81)*.32,distance=13.4-2.1*Math.sin(t*Math.PI),height=6.6+1.5*Math.cos(act*.71+t*1.55);
  let targetY=act===5?3.3-1.8*t:1.1,offset=ww>750?-2.5:0;
  if(act===5&&inspectLayer>=0)targetY=.6+inspectLayer*1.05;
  if(act===12){height=3.15+1.55*t;distance=9.9+.55*beat}
  if(opening){const keys=[[0,2.8,.38,1.41,-2.4],[.19,5.3,.89,1.38,-1.45],[.47,12,3.4,1.13,.5],[.72,14.4,8.5,.8,1.1],[1,13.4,7.2,.63,1.3]];let j=keys.findIndex(k=>k[0]>=t);if(j<=0)j=1;let a=keys[j-1],b=keys[j],f=smooth((t-a[0])/(b[0]-a[0]));distance=mix(a[1],b[1],f);height=mix(a[2],b[2],f);theta=mix(a[3],b[3],f);targetY=mix(a[4],b[4],f);offset=0;origin=0}
  if(!opening&&blend>0){
   const next=act+1;theta=mix(theta,.57+Math.sin(next*.81)*.32,blend);height=mix(height,next===12?3.15:6.6+1.5*Math.cos(next*.71),blend);distance=mix(distance,next===12?9.9:13.4,blend);targetY=mix(targetY,next===5?3.3:1.1,blend)
  }
  if(ww<750)distance*=1.4;
  camera.position.set(origin+Math.sin(theta)*distance,height,Math.cos(theta)*distance);
  camera.lookAt(origin,targetY,0);camera.setViewOffset(w,h,offset*w*.075,0,w,h);camera.updateProjectionMatrix();
  key.position.set(origin-5,12,5);key.target.position.x=origin;rim.position.set(origin+6,6,-7);rim.target.position.x=origin;
  renderer.render(scene,camera);
 }
 function project(act,point){const v=V(point[0]+act*spacing,point[1],point[2]).project(camera);return {x:(v.x+1)*50,y:(1-v.y)*50,visible:v.z>-1&&v.z<1}}
 return {draw,project};
}
window.makeThawdWorld=createWorld;

