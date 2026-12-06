// Local session flags contain no identity, diagnostic answers or analytics.
const keys={intro:'ot-rz:intro:v1',experience:'ot-rz:experience:v1'};
const seen=key=>{try{return sessionStorage.getItem(key)==='1';}catch{return false;}};
const remember=key=>{try{sessionStorage.setItem(key,'1');}catch{/* One-shot in this document when storage is unavailable. */}};

export function installSignature(){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const intro=document.querySelector('#signature-intro');
 const limited=navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2;
 if(intro&&!motion.matches&&!limited&&!seen(keys.intro)&&!location.hash&&typeof intro.showModal==='function'){
  remember(keys.intro);
  const before=document.activeElement;
  const finish=()=>{clearTimeout(timer);if(intro.open)intro.close();};
  const timer=setTimeout(finish,1600);
  intro.querySelector('button').addEventListener('click',finish,{once:true});
  intro.addEventListener('close',()=>{
   clearTimeout(timer);
   // Skip/Escape leads straight to content; automatic completion preserves the visitor's focus.
   if(document.activeElement===intro.querySelector('button')||document.activeElement===document.body){
    if(before instanceof HTMLElement&&before!==document.body)before.focus({preventScroll:true});
    else document.querySelector('#conteudo').focus({preventScroll:true});
   }
  },{once:true});
  motion.addEventListener('change',event=>{if(event.matches)finish();},{once:true});
  try{intro.showModal();}catch{clearTimeout(timer);}
 }

 const region=document.querySelector('.metrics');
 if(!region)return;
 const numbers=[...region.querySelectorAll('[data-count]')];
 let frame;
 const final=()=>{cancelAnimationFrame(frame);for(const node of numbers)node.textContent=node.dataset.count+node.dataset.suffix;};
 if(motion.matches||seen(keys.experience)||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  observer.disconnect();remember(keys.experience);
  if(motion.matches)return final();
  for(const node of numbers)node.textContent='0'+node.dataset.suffix;
  const start=performance.now();
  const tick=now=>{
   const progress=Math.min(1,(now-start)/1400),eased=1-Math.pow(1-progress,3);
   for(const node of numbers)node.textContent=Math.floor(Number(node.dataset.count)*eased)+node.dataset.suffix;
   if(progress<1)frame=requestAnimationFrame(tick);else final();
  };
  frame=requestAnimationFrame(tick);
 },{threshold:.3});
 if(intro?.open)intro.addEventListener('close',()=>observer.observe(region),{once:true});
 else observer.observe(region);
 motion.addEventListener('change',event=>{if(event.matches){observer.disconnect();final();}},{once:true});
}
