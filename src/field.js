// Orthographic projection of a conceptual orbital field, independent of navigation.
(() => {
 const canvas=document.querySelector('#field'), ctx=canvas.getContext('2d');
 if(!ctx)return;
 let phase=0,last=0,width=0,height=0;
 function draw(now){
  requestAnimationFrame(draw);
  const mode=document.body.dataset.quality||'Balanced',still=mode==='Reduced'||mode==='Lightweight'||document.body.classList.contains('paused');
  const w=canvas.clientWidth,h=canvas.clientHeight,changed=w!==width||h!==height;
  if(!changed&&(still||now-last<(mode==='High'?25:65)))return;
  width=w;height=h;last=now;
  const dpr=Math.min(devicePixelRatio,1.5);
  if(changed){canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  ctx.clearRect(0,0,w,h); if(!still)phase+=.003;
  let cx=w*(w>850?.738:.67),cy=h*.49,scale=Math.min(w*.235,h*.35);
  ctx.lineWidth=.8;
  for(let ring=0;ring<6;ring++){
   const r=scale*(.79+ring*.105),tilt=ring%3*.28+.3,rot=(ring%2?-.38:.45)+phase*.06;
   ctx.strokeStyle=ring%2?'#9dc9ad41':'#d9b37254';ctx.beginPath();
   for(let j=0;j<=160;j++){let a=j*Math.PI/80,x=r*Math.cos(a),y=r*Math.sin(a)*tilt,X=cx+x*Math.cos(rot)-y*Math.sin(rot),Y=cy+x*Math.sin(rot)+y*Math.cos(rot);j?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}
   ctx.stroke();
   for(let k=0;k<4;k++){let a=phase+ring+k*1.57,x=r*Math.cos(a),y=r*Math.sin(a)*tilt;ctx.beginPath();ctx.fillStyle=ring%2?'#8fe2c9':'#dbbd81';ctx.arc(cx+x*Math.cos(rot)-y*Math.sin(rot),cy+x*Math.sin(rot)+y*Math.cos(rot),2,0,7);ctx.fill()}
  }
  ctx.strokeStyle='#6db49d1c';ctx.beginPath();
  for(let n=-16;n<17;n++){ctx.moveTo(cx+n*w*.018,h*.73);ctx.lineTo(cx+n*w*.17,h)}
  for(let n=0;n<10;n++){let y=h*(.73+.0035*n*n);ctx.moveTo(0,y);ctx.lineTo(w,y)}ctx.stroke();
  for(let n=1;n<100;n++){let x=((Math.sin(n*37.78)*43758)%1+1)%1*w,y=((Math.cos(n*17.19)*17934)%1+1)%1*h;ctx.fillStyle=n%4?'#b0c9b735':'#eacc8688';ctx.fillRect(x,y,1.4,1.4)}
 }requestAnimationFrame(draw);
})();
