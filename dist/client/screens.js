'use strict';
(()=>{
 const pageNames={home:'声于此处',explore:'探索地图',trips:'我的行程',ranking:'每日路线排行',collection:'我的收藏',daily:'每日推荐'};
 const screens=[...document.querySelectorAll('.screen')];
 const tabLinks=[...document.querySelectorAll('#appBar a')];
 const hash=()=>window.location?.hash?.slice(1)||'home';
 const brandColor=document.querySelector('meta[name="theme-color"]');
 let current='',firstExplore=true;
 function screen(id,reset=true){
  const tower=id==='baita';
  if(tower)id='explore';
  if(!Object.hasOwn(pageNames,id))id='home';
  const old=current;current=id;
  document.body.dataset.page=id;
  document.title=(id==='home'?'声于此处 · HEAR HERE':pageNames[id]+' · 声于此处');
  brandColor.content=id==='home'?'#dc2622':'#efefed';
  el('appBar').hidden=id==='home';
  for(const page of screens)page.hidden=page.id!==id;
  for(const a of tabLinks){
   if(a.getAttribute('href')==='#'+(id==='ranking'?'trips':id))a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current')
  }
  window.restoreMapConnection?.();
  if(id==='ranking')renderTrip();
  if(id==='trips')window.roadUI?.syncDraft();
  if(id==='explore'){
   if(old!==id)window.refreshContributions?.();
   if(tower||(firstExplore&&reset&&filter===3)){
    filter=1;focus=BAITA;zoomLevel=1
   }
   firstExplore=false;renderMap();
   requestAnimationFrame(()=>{if(current==='explore')mapSession.resize()})
  }
  if(id==='daily')window.drawEdition();
  window.syncPlayerUI();
  if(old!==id||reset){
   window.scrollTo?.({top:0,behavior:'instant'});
   const page=el(id);
   page.tabIndex=-1;page.focus?.({preventScroll:true});
   if(old&&!motionQuery?.matches)page.animate?.([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:190,easing:'ease-out'})
  }
 }
 function navigate(id,reset=true){
  if(!Object.hasOwn(pageNames,id)&&id!=='baita')return;
  if(hash()!==id)window.history?.pushState?.(null,'','#'+id);
  screen(id,reset)
 }
 window.atlasNav=id=>navigate(id,false);
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button>0)return;
  const id=a.getAttribute('href').slice(1);
  if(!Object.hasOwn(pageNames,id)&&id!=='baita')return;
  e.preventDefault();navigate(id)
 });
 window.addEventListener('hashchange',()=>{if(panel.open)close();screen(hash())});
 if(window.history&&'scrollRestoration' in window.history)window.history.scrollRestoration='manual';
 // Keep the three hit areas still while only the sleeves move. A stationary
 // pointer cannot retrigger an advance when the next image slides underneath.
 const stack=el('dailyArt');
 const slots=Array.from({length:3},()=>{
  const button=document.createElement('button');
  button.className='recordSlot';button.type='button';stack.append(button);
  return button
 });
 let sequence=[],cursor=0,hoverTimer,gesture,blockClickUntil=0;
 const at=offset=>sequence[(cursor+offset+sequence.length)%sequence.length];
 function drawStack(step=0){
  const animate=step&&!motionQuery?.matches&&typeof slots[0].animate==='function';
  const old=slots.map(b=>b.querySelector('img:not(.leaving)'));
  // Offsets are relative to each button's width, so the slide also scales
  // correctly when the daily spread is stacked on a narrow screen.
  const left=[0,31,58],width=[53,49,42];
  slots.forEach((button,i)=>{
   const id=at(i),t=tracks[id];
   button.setAttribute('aria-label',(i?'移到最前，':'在地图上查看，')+t[0]+' · '+t[2]);
   button.innerHTML=cover(id);
   const img=button.firstElementChild;img.loading='eager';img.draggable=false;
   if(!animate)return;
   const from=i+step,inside=from>=0&&from<3;
   const start=inside?(left[from]-left[i])*100/width[i]:step>0?34:-42;
   const scale=inside?width[from]/width[i]:step>0 ? .84 : 1.04;
   img.animate([{transform:'translateX('+start+'%) scale('+scale+')',opacity:inside?1:0},{transform:'none',opacity:1}],{duration:335,easing:'cubic-bezier(.2,.72,.23,1)'});
  });
  if(animate)old.forEach((img,i)=>{
   if(!img||(i-step>=0&&i-step<3))return;
   img.getAnimations?.().forEach(a=>a.cancel());
   img.classList.add('leaving');img.setAttribute('aria-hidden','true');
   slots[i].append(img);
   const anim=img.animate([{transform:'none',opacity:1},{transform:'translateX('+(step>0?-40:32)+'%) scale(.96)',opacity:0}],{duration:230,easing:'ease-out',fill:'forwards'});
   anim.onfinish=()=>img.remove()
  })
 }
 function slide(step){
  clearTimeout(hoverTimer);
  if(!sequence.length)return;
  cursor=(cursor+step+sequence.length)%sequence.length;
  drawStack(step)
 }
 slots.forEach((button,i)=>{
  button.addEventListener('pointerenter',e=>{
   clearTimeout(hoverTimer);
   if(!i||e.pointerType!=='mouse'||e.buttons)return;
   hoverTimer=setTimeout(()=>{if(current==='daily')slide(i)},105)
  });
  button.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
  button.onclick=e=>{
   if(e.detail&&performance.now()<blockClickUntil)return;
   if(i)slide(i);else showDaily(at(0))
  }
 });
 stack.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();slide(e.key==='ArrowLeft'?-1:1);slots[0].focus({preventScroll:true})
 });
 stack.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.isPrimary===false)return;
  clearTimeout(hoverTimer);blockClickUntil=0;
  gesture={x:e.clientX,y:e.clientY,id:e.pointerId};
  e.target.setPointerCapture?.(e.pointerId)
 });
 stack.addEventListener('pointerup',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
  if(Math.abs(dx)<26||Math.abs(dx)<Math.abs(dy)*1.2)return;
  blockClickUntil=performance.now()+400;slide(dx<0?1:-1)
 });
 stack.addEventListener('pointercancel',()=>{gesture=null});
 function syncStack(order){
  const next=[...new Set([...order,...rackOrder])];
  if(sequence.join()===next.join())return;
  clearTimeout(hoverTimer);gesture=null;cursor=0;sequence=next;drawStack()
 }
 window.drawEdition=()=>{
  const order=daily.path.length?daily.path:rackOrder;
  const picks=[...new Set([...order,...rackOrder])].slice(0,3);
  el('pile').innerHTML=picks.map(cover).join('');
  syncStack(order);
  el('dailyMeta').textContent=(daily.mode?'骑行':'步行')+'　/　'+daily.path.length+' 站';
  el('dailyName').textContent=daily.name||'我的音乐路线';
  el('dailyStops').textContent=daily.path.length?daily.path.map(id=>tracks[id][2]).join(' → '):'点专辑角标，挑选今天想去的地点。';
  el('listenEdition').disabled=!rackOrder.length;el('listenEdition').textContent='播放全部 · '+rackOrder.length+' 首'
 };
 function coverListen(){
  if(trackAt()?.song===BAITA)toggleSound();
  else clipQueue([station(BAITA)],0,'sleeve',true)
 }
 el('vinylPlay').onclick=coverListen;el('coverPlay').onclick=coverListen;
 window.syncPlayerUI=()=>{
  const playing=trackAt()?.song===BAITA&&['正在播放','加载中'].includes(deck.state);
  const failed=trackAt()?.song===BAITA&&deck.failed;
  el('vinylPlay').classList.toggle('spinning',playing);
  el('vinylPlay').setAttribute('aria-label',playing?'暂停闹海':'播放闹海');
  el('recordIcon').innerHTML=icon(playing?'pause':'play');
  el('coverPlay').innerHTML=failed?'试听受限 · 去网易云 ↗':'闹海 <span>／ 哪吒乐队</span>';
  el('coverPlay').onclick=failed?()=>window.open('https://music.163.com/song?id=368913','_blank','noopener,noreferrer'):coverListen;
  el('feature').hidden=current==='home'||current==='explore'||(current!=='daily'&&!deck.audio);
  document.body.classList.toggle('miniVisible',!el('feature').hidden)
 };
 window.drawEdition();
 const legacy=new URLSearchParams(window.location?.search||'').get('view')==='pilgrimage';
 const init=hash();
 screen(legacy&&init==='home'?'explore':init,!legacy);
})();
