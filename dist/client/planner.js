'use strict';
const planner=(()=>{
 const start=el('origin'),end=el('destination'),form=el('planner'),note=el('planNote');
 const labelMode=m=>m?'骑行':'步行';
 const km=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)*.234;
 const normalize=s=>s.trim().replace(/^北京市/,'').replace(/\s/g,'').toLowerCase();
 const aliases=new Map(Object.entries({'白塔':BAITA,'北海白塔':BAITA,'北京鼓楼':1,'钟鼓楼':1,'东直门':8,'国贸':69,'鼓楼地铁':22,'鼓楼大街地铁站':22,'地坛公园':42,'雍和宫地铁站':21}));
 const landmarks=mapIds().map(station);
 const places=new Map(landmarks.map(p=>[normalize(p.name),p]));
 for(const [key,id] of aliases)places.set(key,station(id));
 let revision=0,locating=0;
 const pointFor=new Map();
 function message(msg,error=false){
  note.classList.toggle('error',error);note.textContent=msg
 }
 function put(input,p){
  input.value=p?.name||'';if(p)pointFor.set(input,copy(p));else pointFor.delete(input)
 }
 window.syncTripMode=()=>{
  const group=el('planMode');
  if(!group.children.length)group.innerHTML=[0,1].map(i=>'<button type="button" data-go="mode'+i+'">'+labelMode(i)+'</button>').join('');
  [...group.children].forEach((button,i)=>{
   button.classList.toggle('sel',draft.mode===i);
   button.setAttribute('aria-pressed',String(draft.mode===i))
  })
 };
 function updatePlaces(){
  for(const id of mapIds())if(!landmarks.some(p=>p.id===id)){
   const p=station(id);landmarks.push(p);
   if(!places.has(normalize(p.name)))places.set(normalize(p.name),p)
  }
  for(const r of [draft,...data.routes])for(const p of r.points)if(!places.has(normalize(p.name))&&p.name!=='我的位置')places.set(normalize(p.name),p);
  el('localPins').innerHTML=[...new Set([...places.values()].map(p=>p.name).concat(['白塔']))].sort((a,b)=>a.localeCompare(b,'zh-CN')).map(s=>'<option value="'+escapeText(s)+'"></option>').join('')
 }
 function changed(){
  revision++;locating++;el('locateStart').disabled=false;el('suggest').disabled=false;
  message('')
 }
 function pairAt(name,x,y,gcj){
  if(!Number.isFinite(x+y)||x<0||x>100||y<0||y>100)return null;
  const nearest=landmarks.reduce((a,b)=>km(a,{x,y})<km(b,{x,y})?a:b);
  return {id:'pin-'+x.toFixed(6)+'-'+y.toFixed(6),name,x,y,song:nearest.song,offset:0,lead:0,...(gcj?{gcj}:{})}
 }
 function fromGps(name,[lng,lat],gcj){
  const x=((lng+180)/360*8192-6741-230/450)*450/28.1;
  const y=((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*4096-3100-55/450)*450/28.1;
  return pairAt(name,x,y,gcj)
 }
 function known(name,input){
  const pinned=pointFor.get(input);
  if(pinned&&name===pinned.name)return copy(pinned);
  const key=normalize(name),local=places.get(key);
  if(local)return copy(local);
  const hits=[...new Set([...places.values()].filter(p=>key.length>=2&&normalize(p.name).includes(key)))];
  if(hits.length===1)return copy(hits[0]);
  return null
 }
 // Keep the ends fixed. Project music stops onto the start–finish axis and
 // limit the actual extra distance added by each stop at its insertion point.
 function choices(a,b,m){
  const d=km(a,b);
  if(d<.055)throw new Error('起点和目的地太近了，换一个地点试试。');
  const dx=b.x-a.x,dy=b.y-a.y;
  const pool=landmarks.map(p=>({
   p,t:((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy),extra:km(a,p)+km(p,b)-d
  })).filter(o=>o.t>.03&&o.t<.97&&Math.min(km(a,o.p),km(b,o.p))>.13);
  const make=(leisure,avoid=[])=>{
   const selected=[{p:a,t:0},{p:b,t:1}],limit=Math.min(leisure?5:3,Math.max(0,Math.floor(d/(m?2:1)))+(leisure?2:0));
   const allowance=leisure?Math.min(m?4:2,Math.max(.45,d*.55)):Math.min(1,d*.16);
   let spent=0;
   for(let n=0;n<limit;n++){
    const options=[];
    for(const o of pool){
     if(selected.some(s=>s.p.song===o.p.song||km(s.p,o.p)<Math.min(d*.18,m ? .52 : .32)))continue;
     const j=selected.findIndex(s=>s.t>=o.t),l=selected[j-1],r=selected[j];
     const cost=Math.max(0,km(l.p,o.p)+km(o.p,r.p)-km(l.p,r.p));
     if(cost+spent>allowance)continue;
     const gap=Math.min(o.t-l.t,r.t-o.t)*d;
     const score=cost-(leisure ? .46 : .22)*gap+(leisure?(avoid.includes(o.p.id)?1.3:0)-((lyricAt(o.p.id)||isSleeve(o.p.id)) ? .72 : 0):0);
     options.push({o,j,cost,score})
    }
    if(!options.length)break;
    options.sort((a,b)=>a.score-b.score);
    const {o,j,cost}=options[0];selected.splice(j,0,o);spent+=cost
   }
   return selected.map(s=>copy(s.p))
  };
  const fast=make(false),slow=make(true,fast.map(p=>p.id));
  const result=[fast];
  if(slow.length>2&&(slow.length!==fast.length||slow.some((p,i)=>km(p,fast[i])>.1)))result.push(slow);
  result.sort((p,q)=>distance(p)-distance(q));
  return result.map((points,i)=>({points,mode:m,name:a.name+' → '+b.name+' · '+(i?'沿途多听':'顺路听歌')}))
 }
 function compare(routes,imported=false){
  let selected=0;
  modal(imported?'导入我的路线':'选择路线','<div class="routeChoices"><div><div id="previewPath"></div></div><div><div id="alternatives"></div><div id="previewSongs"></div><div class="actions"><button id="backPlan" class="outline">返回修改</button><button id="usePlan" class="solid">选这条路线</button></div></div></div>');
  const buttons=el('alternatives');
  buttons.innerHTML=routes.map((r,i)=>'<button class="routeOption" aria-pressed="'+(!i)+'"><span class="optionMeta"><b>'+(imported?'我的路线':i?'02　沿途多听':'01　顺路听歌')+'</b><small>直线估算 · '+stats(r)+'</small></span><span class="via">'+r.points.map(p=>escapeText(p.name)).join(' → ')+'</span></button>').join('');
  function show(i){
   selected=i;
   [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   const pts=routes[i].points;
   el('previewPath').innerHTML=mapMarkup(pts,'overview');
   el('previewPath').querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.removeAttribute('data-go')});
   el('previewSongs').innerHTML=pts.map((p,j)=>'<div><span>'+digits(j+1)+'</span>'+cover(p.song)+'<b>'+escapeText(p.name)+'<small>'+tracks[p.song][0]+'</small></b></div>').join('');
   el('previewSongs').scrollTop=0;window.roadUI?.showRoad(routes[i],'compare',i)
  }
  [...buttons.children].forEach((b,i)=>b.onclick=()=>show(i));show(0);window.roadUI?.compareStats(routes);
  el('backPlan').onclick=()=>{close();if(imported)paste();else end.focus()};
  el('usePlan').onclick=()=>{
   const r=routes[selected];close();
   if(JSON.stringify(draft)!==JSON.stringify(r))data.beforeDaily=copy(draft);
   setDraft(r);updatePlaces();
   if(!['正在播放','加载中'].includes(deck.state))clipQueue(r.points,0,'draft');
   el('draft').scrollIntoView({block:'nearest'});toast('已加入我的行程，点任一站可以换歌')
  }
 }
 function askPlace(results){
  return new Promise(resolve=>{
   modal('选择具体地点','<div id="poiResults">'+results.map(r=>'<button>'+escapeText(r.name)+'<small>'+escapeText(r.address)+'</small></button>').join('')+'</div>');
   function cancel(){resolve(null)}
   panel.addEventListener('close',cancel,{once:true});
   [...el('poiResults').children].forEach((b,i)=>b.onclick=()=>{panel.removeEventListener('close',cancel);close();resolve(results[i].point)})
  })
 }
 async function resolvePlace(name,input,token){
  const local=known(name,input);if(local)return local;
  if(!mapSession.connected())throw new Error('没找到「'+name+'」。请从列表选地点，或连接高德搜索。');
  message('正在高德查找「'+name+'」…');
  let found;
  try{found=await mapSession.search(name)}catch{throw new Error('高德搜索暂时不可用，请从列表中选择地点。')}
  if(token!==revision)return null;
  const hits=found.map(p=>({...p,point:fromGps(p.name,p.gps,p.gcj)})).filter(p=>p.point);
  if(!hits.length)throw new Error('城区地图范围内没找到「'+name+'」，换个更具体的名称试试。');
  const match=await askPlace(hits);
  if(match&&input)put(input,match);
  return match
 }
 async function plan(e){
  e.preventDefault();updatePlaces();locating++;el('locateStart').disabled=false;const token=++revision;
  el('suggest').disabled=true;
  try{
   if(!start.value.trim()||!end.value.trim())throw new Error('请输入起点和目的地。');
   const a=await resolvePlace(start.value.trim(),start,token);
   if(token!==revision)return;if(!a){changed();return}
   const b=await resolvePlace(end.value.trim(),end,token);
   if(token!==revision)return;if(!b){changed();return}
   put(start,a);put(end,b);compare(choices(a,b,draft.mode));message('')
  }catch(err){
   if(token!==revision)return;
   message(err.message,true);
   if(!mapSession.connected()&&err.message.includes('高德')){
    const launch=document.createElement('button');launch.type='button';launch.textContent='连接高德';launch.className='link';launch.onclick=()=>mapSession.setup();note.append(launch)
   }
  }finally{if(token===revision)el('suggest').disabled=false}
 }
 let pasted='';
 function paste(){
  updatePlaces();
  modal('导入我的路线','<p class="sub">按顺序粘贴 2–12 个音乐地点，每行一站，也可以用箭头或逗号分隔。保留你写的顺序，自动配歌。</p><textarea id="pasteNames" maxlength="720" aria-label="按顺序输入地点" placeholder="安贞桥 → 鼓楼 → 白塔"></textarea><div class="actions"><button class="outline" id="sampleTrip">试用示例</button><button class="solid" id="checkTrip">预览'+labelMode(draft.mode)+'路线</button></div><p id="pasteError" class="alert" role="alert"></p>');
  const box=el('pasteNames');box.value=pasted;box.oninput=()=>{pasted=box.value};
  el('sampleTrip').onclick=()=>{pasted=box.value='安贞桥 → 鼓楼 → 白塔'};
  el('checkTrip').onclick=()=>{
   pasted=box.value;
   const names=pasted.split(/(?:->|→|[、,，>＞\n；;]+)/).map(s=>s.trim()).filter(Boolean);
   const error=msg=>{el('pasteError').textContent=msg};
   if(names.length<2||names.length>12)return error('请输入 2–12 个地点。');
   const points=names.map(n=>known(n)),bad=points.indexOf(null);
   if(bad>=0)return error('第 '+(bad+1)+' 站「'+names[bad]+'」不在音乐地点库里，请改成已有地点，导入后可在地图上自由加站。');
   if(points.some((p,i)=>i&&km(p,points[i-1])<.055))return error('相邻的两个地点太近，请合并后再导入。');
   compare([{name:points[0].name+' → '+points.at(-1).name,mode:draft.mode,points}],true)
  }
 }
 function pin(){
  modal('在地图上选目的地','<label class="field">目的地名称<input maxlength="40" id="customEnd" placeholder="例如，我常去的桥洞"></label><div id="pinMap">'+mapMarkup([],'overview')+'</div><p id="pinNote" class="sub">点一下地图，再确认这个位置。</p><button id="useEnd" class="solid block" disabled>设为目的地</button>');
  let chosen;
  const map=el('pinMap'),confirm=el('useEnd');
  map.onclick=e=>{
   if(e.target.closest('cite'))return;
   const r=map.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
   chosen=pairAt('自选地点',x,y);if(!chosen)return;
   map.querySelector('.point')?.remove();
   map.querySelector('.plane').insertAdjacentHTML('beforeend','<span class="point route" style="--x:'+x+'%;--y:'+y+'%">终</span>');
   confirm.disabled=false;el('pinNote').textContent='已选中，可再次点击调整。'
  };
  confirm.onclick=()=>{if(!chosen)return;chosen.name=el('customEnd').value.trim()||chosen.name;put(end,chosen);close();changed()}
 }
 function locate(){
  changed();
  if(!window.navigator?.geolocation){message('此设备无法定位，请输入起点。',true);return}
  const n=++locating;el('locateStart').disabled=true;message('正在定位，请允许浏览器获取你的位置。');
  function done(p){
   if(n!==locating)return;
   changed();
   if(!p){message('未获取到城区地图范围内的位置，请输入起点。',true);return}
   put(start,p);message('已用当前位置作为起点。选定路线后，起点会保存在此设备的行程中。')
  }
  window.navigator.geolocation.getCurrentPosition(pos=>done(fromGps('我的位置',[pos.coords.longitude,pos.coords.latitude])),()=>done(null),{timeout:10000,maximumAge:30000})
 }
 for(const field of [start,end])field.oninput=()=>{pointFor.delete(field);changed()};
 el('swapTrip').onclick=()=>{
  const s=start.value,t=end.value,a=pointFor.get(start),b=pointFor.get(end);
  put(start,b);put(end,a);start.value=t;end.value=s;changed()
 };
 el('newTrip').onclick=()=>{go('trips');end.focus({preventScroll:true});end.select?.()};
 el('pinEnd').onclick=pin;el('pasteTrip').onclick=paste;el('locateStart').onclick=locate;
 form.onsubmit=plan;put(start,draft.points[0]);window.syncTripMode();updatePlaces();changed();
 return {choices,fromGps,known,updatePlaces}
})();
