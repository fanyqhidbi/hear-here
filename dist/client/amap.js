'use strict';
// The JS SDK gets its Web Key. The paired security code stays on the server after setup.
const mapSession=(()=>{
 const status=msg=>{el('amStatus').textContent=msg};
 let autoFilter=-1,lastLayer='',api,map,coordinates,markers=[],legs=[],planMarkers=[],locationMarker,active=false,busy=false,run=0,currentSig='',lastFilter=-1,lastFocus=-1,used=false;
 const readPoint=p=>[p.getLng?.()??p.lng??p[0],p.getLat?.()??p.lat??p[1]].map(Number);
 function geographic(p){
  const u=(6741+230/450+p.x*28.1/450)/8192,v=(3100+55/450+p.y*28.1/450)/8192;
  return [u*360-180,Math.atan(Math.sinh(Math.PI*(1-2*v)))*180/Math.PI]
 }
 function waitFor(work,timeout=14000){
  return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(new Error('timeout')),timeout);
   function end(fn,r){clearTimeout(timer);fn(r)}
   try{work(x=>end(resolve,x),e=>end(reject,e))}catch(e){end(reject,e)}
  })
 }
 function translated(pts){
  return waitFor((ok,fail)=>api.convertFrom(pts.map(p=>new api.LngLat(...geographic(p))),'gps',(state,res)=>{
   if(state!=='complete'||res?.locations?.length!==pts.length)return fail(new Error('coordinates'));
   const list=res.locations.map(readPoint);
   if(!list.every(p=>p.every(Number.isFinite)))return fail(new Error('coordinates'));
   ok(list)
  }))
 }
 let checked=false,connecting=false,saved=false,problem='',manualSetup=false;
 async function settings(method='GET',value){
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),12000);
  try{
   const res=await fetch('/api/map-connection',{method,cache:'no-store',credentials:'same-origin',signal:abort.signal,
    headers:{'X-Atlas':'1','Content-Type':'application/json'},body:value?JSON.stringify(value):undefined});
   if(!res.ok||!res.headers.get('content-type')?.includes('application/json'))throw Error('settings');
   return await res.json()
  }finally{clearTimeout(timeout)}
 }
 function paintConnection(){
  const b=el('amConnect');
  b.disabled=connecting;
  b.textContent=connecting?'连接中…':coordinates?(active?'切回示意图':'切回高德'):saved?'管理高德连接':problem?'重试连接':'连接高德';
  if(document.body.dataset.page==='trips')syncDraft()
 }
 async function connect(key){
  used=true;
  window._AMapSecurityConfig={serviceHost:window.location.origin+'/_AMapService'};
  const script=document.createElement('script');
  await waitFor((ok,fail)=>{
   window.hearHereReady=()=>window.AMap?.Map?ok():fail(new Error('load'));
   script.src='https://webapi.amap.com/maps?v=2.0&key='+encodeURIComponent(key)+'&callback=hearHereReady';
   script.onerror=()=>fail(new Error('load'));
   document.head.append(script)
  }).finally(()=>{script.remove();delete window.hearHereReady});
  api=window.AMap;
  const locs=[],pins=mapIds();
  for(let j=0;j<pins.length;j+=35){
   if(j)await new Promise(ok=>setTimeout(ok,650));
   locs.push(...await translated(pins.slice(j,j+35).map(station)))
  }
  coordinates=new Map(pins.map((id,i)=>[id,locs[i]]));
  if(mapIds().some(id=>!coordinates.has(id)))await addPins();
  if(!coordinates)throw Error('coordinates');
  active=true;
  if(document.body.dataset.page==='explore')show(true);
  if(panel.open&&el('stopMap'))showRoad(draft,'draft',journey?.index??-1)
 }
 function connectionFailed(){
  delete window._AMapSecurityConfig;show(false);coordinates=null;api=null;
  problem='已保存，暂未连上高德。刷新可重试，或检查密钥和域名白名单。'
 }
 async function restore(){
  const page=document.body.dataset.page;
  if(page!=='trips'&&tripPending){clearTimeout(tripTimer);++tripVersion;tripPending=false;tripKey=''}
  if(page!=='explore'){clearTimeout(routeTimer);if(busy)resetPlan()}
  if(checked||connecting||!['trips','explore'].includes(page))return;
  connecting=true;problem='';paintConnection();
  try{
   const {key}=await settings();
   checked=true;saved=!!key;
   if(key)await connect(key)
  }catch{
   if(saved)connectionFailed();
   else{checked=true;problem='暂时无法读取高德设置'}
  }finally{
   connecting=false;paintConnection();
   if(manualSetup&&!panel.open){manualSetup=false;if(saved)manage();else if(!problem)setup()}
  }
 }
 function manage(){
  modal('高德地图设置','<div class="connect"><p>'+(problem||'已加密保存到你的账号。进入地图或行程时会自动连接。')+'</p><div class="actions">'+
   (problem?'<button id="amRetry" class="solid">刷新重试</button>':'')+
   '<button id="amReplace" class="outline">更换密钥</button><button id="amErase" class="outline">清除已保存的密钥</button></div><p class="alert" id="amError" role="alert"></p></div>');
  if(el('amRetry'))el('amRetry').onclick=()=>window.location.reload();
  el('amReplace').onclick=()=>setup(true);
  el('amErase').onclick=()=>{
   modal('清除高德密钥？','<p class="sub">当前账号将停止自动连接。已保存的行程、收藏和音乐地点都会保留。</p><div class="actions">'+btn('close','取消')+'<button class="solid" id="amConfirmErase">确认清除</button></div><p class="alert" role="alert" id="amError"></p>');
   const confirm=el('amConfirmErase'),err=el('amError');
   confirm.onclick=async()=>{
    confirm.disabled=true;
    try{await settings('DELETE');window.location.reload()}
    catch{confirm.disabled=false;err.textContent='清除失败，请稍后重试。'}
   }
  }
 }
 function setup(replace=false){
  if(connecting)return;
  if(replace!==true){
   if(coordinates){show(!active);return}
   if(saved){manage();return}
   if(problem){checked=false;restore();return}
  }
  modal(replace===true?'更换高德密钥':'连接高德地图','<div class="connect"><p>从同一行复制 Key 和安全密钥。</p><a href="https://console.amap.com/dev/key/app" target="_blank" rel="noopener noreferrer">打开高德控制台 · 我的应用</a><form id="amForm" autocomplete="off"><label class="field">Key（Web 端 JS API）<input type="password" id="amKey" required maxlength="128" autocomplete="off" spellcheck="false" placeholder="粘贴 Key"></label><label class="field">安全密钥（安全码 / securityJsCode）<input type="password" id="amSecret" required maxlength="128" autocomplete="off" spellcheck="false" placeholder="粘贴安全密钥"></label><p class="sub">加密保存到你的账号，刷新或再次打开时自动连接。可在「高德设置」里更换或清除。</p><p class="sub">高德会收到规划所需的站点坐标，调用会消耗你的高德额度。</p><div class="actions"><button id="amSubmit" class="solid" type="submit">保存并连接</button><button type="button" class="outline" id="amCancel">取消</button></div><div role="status" id="amError" class="alert"></div></form></div>');
  const form=el('amForm'),error=el('amError'),submit=el('amSubmit');
  el('amCancel').onclick=()=>{form.reset();close()};
  form.onsubmit=async e=>{
   e.preventDefault();if(connecting)return;
   const key=el('amKey').value.trim(),code=el('amSecret').value.trim();
   if(!/^[a-zA-Z0-9_-]{16,128}$/.test(key)||!/^[a-zA-Z0-9_-]{16,128}$/.test(code)||key===code){error.textContent='请核对两项内容，分别复制 Key 和安全密钥，不含其他文字。';return}
   if(window.location.protocol!=='https:'){error.textContent='请从已加入白名单的在线网址连接高德。';return}
   error.textContent='';connecting=true;submit.disabled=true;submit.textContent='保存中…';paintConnection();
   try{
    await settings('PUT',{key,code});
    form.reset();checked=true;saved=true;problem='';
    if(used){window.location.reload();return}
    submit.textContent='连接中…';
    try{await connect(key)}catch{connectionFailed()}
    if(form.isConnected&&panel.open){if(problem)manage();else close()}
    if(!problem)toast('高德已连接，下次自动连接')
   }catch{
    error.textContent='未能保存，请检查网络和登录状态后重试。';
    submit.disabled=false;submit.textContent='重新保存'
   }finally{connecting=false;paintConnection()}
  }
 }
 function show(on){
  active=on;el('atlas').hidden=on;el('amLive').hidden=!on;el('amConnect').textContent=on?'切回示意图':coordinates?'切回高德':'连接高德';
  if(!on){resetPlan();const label=el('story').querySelector('.dayStats span');if(label&&daily.path.length>1)label.textContent=daily.path.length+' 站 · 直线估算 '+stats(dailyRoute());lastLayer='';autoFilter=-1;if(map){map.destroy();map=null}el('amCanvas').replaceChildren();locationMarker=null;markers=[];lastFilter=-1;lastFocus=-1;return}
  map=new api.Map('amCanvas',{viewMode:'2D',center:coordinates.get(placeOf(focus)),zoom:13,resizeEnable:true,showIndoorMap:false});
  status('高德地图 · 点唱片查看地点。');
  sync()
 }
 function signature(){const r=selectedRoute();return JSON.stringify([filter,routeKey(r)])}
 function resetPlan(){
  run++;busy=false;el('amPlan').disabled=false;
  clearTimeout(routeTimer);liveInfo='';if(legs.length&&map)map.remove(legs);legs=[];
  if(planMarkers.length&&map)map.remove(planMarkers);planMarkers=[];currentSig=''
 }
 function sync(){
  if(!active||!map)return;
  if(filter!==lastFilter)autoFilter=-1;
  if(currentSig&&currentSig!==signature()){resetPlan();status('行程有变化，正在更新路线。')}
  const current=selectedRoute(),isDaily=filter===3;
  el('amPlan').textContent=(isDaily?'规划今日路线':filter===1?'规划巡礼路线':'规划当前行程')+' · '+(current.mode?'骑车':'步行');
  el('amPlan').disabled=busy||current.points.length<2;
  const layer=isDaily?JSON.stringify([rackOrder,daily.path,daily.mode]):String(filter);
  updateDailyInfo();autoPlan();
  if(layer===lastLayer&&focus===lastFocus)return;
  if(layer!==lastLayer&&!currentSig)status(isDaily&&current.points.length>=2?'正在准备高德路线…':'高德地图 · 点唱片查看地点。')
  if(markers.length)map.remove(markers);
  markers=filtered().map(id=>{
   const selected=focus===id,inRoute=isDaily&&daily.path.includes(id),size=selected?50:inRoute?40:isDaily?28:34;
   const node=document.createElement('button');node.type='button';node.className='amDisc'+(selected?' current':inRoute?' stop':isDaily?' extra':'');node.ariaLabel=tracks[id][2];node.innerHTML=cover(id)+routePin(id);
   const pin=new api.Marker({position:coordinates.get(placeOf(id)),offset:new api.Pixel(-size/2,-size/2),content:node,title:tracks[id][2],zIndex:selected?200:inRoute?155:110});
   pin.on('click',()=>act('pin'+id));return pin
  });
  map.add(markers);
  if(filter!==lastFilter||layer!==lastLayer)map.setFitView(markers,true,[48,48,48,48],15);
  else if(focus!==lastFocus)map.setCenter(coordinates.get(placeOf(focus)));
  lastLayer=layer;lastFilter=filter;lastFocus=focus
 }
 const plugin=name=>waitFor(ok=>api.plugin(['AMap.'+name],ok));
 async function locate(){
  const target=map;el('amLocate').disabled=true;status('正在请求位置，请留意浏览器的授权提示。');
  try{
   await plugin('Geolocation');
   if(!active||map!==target)return;
   const pos=await waitFor((ok,fail)=>new api.Geolocation({enableHighAccuracy:true,timeout:10000,showMarker:false,showCircle:false,panToLocation:false}).getCurrentPosition((state,r)=>state==='complete'&&r.position?ok(r.position):fail()));
   if(!active||map!==target)return;
   if(locationMarker)map.remove(locationMarker);locationMarker=new api.Marker({position:pos,title:'我的位置'});map.add(locationMarker);map.setZoomAndCenter(16,pos);status('已标出当前位置，仅用于本次查看。')
  }catch{if(active&&map===target)status('未能定位。请检查浏览器定位权限，或手动移动地图。')}
  finally{el('amLocate').disabled=false}
 }
 // Cache directed road segments only for this page session. A change to one
 // stop reuses the other segments, including requests still in progress.
 const roadLegs=new Map(), converted=new Map(), ready=new Map();
 let queue=Promise.resolve(), nextCall=0;
 const routeKey=r=>JSON.stringify([r.mode,r.points.map(p=>p.gcj||[p.id,p.x,p.y])]);
 const info=r=>(r.distance/1000).toFixed(1)+' km · 约 '+Math.ceil(r.time/60)+' 分钟';
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 async function positions(pts){
  const missing=pts.filter(p=>!p.gcj&&!coordinates.has(placeOf(p.id))&&!converted.has(p.x+','+p.y));
  for(let j=0;j<missing.length;j+=35){
   const batch=missing.slice(j,j+35),values=await translated(batch);
   batch.forEach((p,i)=>converted.set(p.x+','+p.y,values[i]))
  }
  return pts.map(p=>p.gcj||coordinates.get(placeOf(p.id))||converted.get(p.x+','+p.y))
 }
 function routePath(route){
  const steps=route.rides?.length?route.rides:route.steps;
  const raw=steps?.length?steps.flatMap(step=>step.path||[]):route.path||[];
  const path=raw.map(readPoint);
  if(path.length<2||!path.every(x=>x.every(Number.isFinite)))throw Error('no road shape');
  return path
 }
 function leg(type,a,b,valid){
  const key=JSON.stringify([type,a,b]);
  if(roadLegs.has(key))return roadLegs.get(key);
  const job=queue.then(async()=>{
   if(!valid())throw Error('stale');
   if(nextCall>Date.now())await wait(Math.min(480,nextCall-Date.now()));
   if(!valid())throw Error('stale');
   nextCall=Date.now()+480;
   const service=new api[type]({hideMarkers:true,autoFitView:false});
   const route=await waitFor((ok,fail)=>service.search(a,b,(state,result)=>{
    const first=result?.routes?.[0];
    if(state==='complete'&&first)ok(first);else fail(Error('no route'))
   }));
   const distance=Number(route.distance),time=Number(route.time);
   if(!Number.isFinite(distance+time)||distance<0||time<0)throw Error('no metrics');
   return {path:routePath(route),distance,time}
  });
  queue=job.catch(()=>{roadLegs.delete(key)});
  roadLegs.set(key,job);
  if(roadLegs.size>200)roadLegs.delete(roadLegs.keys().next().value);
  return job
 }
 async function roads(r,valid,progress=()=>{}){
  const points=r.points.slice(),type=r.mode?'Riding':'Walking';
  if(points.length<2)throw Error('missing stops');
  if(!ready.has(type))ready.set(type,plugin(type).catch(e=>{ready.delete(type);throw e}));
  await ready.get(type);
  if(!valid())throw Error('stale');
  const pins=await positions(points),parts=[];
  let distance=0,time=0;
  for(let i=1;i<pins.length;i++){
   if(!valid())throw Error('stale');
   progress(i,pins.length-1);
   const args=[type,pins[i-1],pins[i],valid];
   let part;
   try{part=await leg(...args)}catch(e){
    if(e.message!=='stale'||!valid())throw e;
    part=await leg(...args)
   }
   parts.push(part);distance+=part.distance;time+=part.time
  }
  return {pins,parts,distance,time}
 }
 function linesFor(result){
  return result.parts.map(part=>new api.Polyline({path:part.path,strokeColor:'#dc2622',strokeWeight:6,strokeOpacity:.94,isOutline:true,outlineColor:'#fff',borderWeight:2,lineJoin:'round',lineCap:'round'}))
 }
 async function plan(){
  if(!active||!map||busy)return;
  const r=selectedRoute(),label=r.mode?'骑行':'步行';
  if(r.points.length<2){status('至少需要两个音乐地点。');return}
  resetPlan();const token=run;currentSig=signature();busy=true;el('amPlan').disabled=true;
  const valid=()=>token===run&&active&&!!map;
  updateDailyInfo();status('正在规划'+label+'路线…');
  try{
   const result=await roads(r,valid,(i,n)=>status('正在规划'+label+'路线 · '+i+' / '+n));
   if(!valid())return;
   legs=linesFor(result);map.add(legs);
   planMarkers=filter===3?[]:result.pins.map((position,i)=>new api.Marker({position,offset:new api.Pixel(-12,-12),content:'<span class="amNumber">'+(i+1)+'</span>',zIndex:260}));
   if(planMarkers.length)map.add(planMarkers);
   map.setFitView([...legs,...planMarkers],true,[52,52,52,52],16);
   liveInfo=info(result);updateDailyInfo();
   status('高德'+label+' · '+r.points.length+' 站 · '+liveInfo)
  }catch{if(valid()){resetPlan();updateDailyInfo();status('未取得道路路线，当前只显示站点。可重新规划。')}}
  finally{if(valid()){busy=false;el('amPlan').disabled=false}}
 }
 function updateDailyInfo(){
  const text=el('story').querySelector('.dayStats span');
  if(text&&filter===3&&daily.path.length>1)text.textContent=daily.path.length+' 站 · '+(liveInfo||(busy?'规划中…':'直线估算 '+stats(dailyRoute())))
 }
 let routeTimer,liveInfo='';
 function autoPlan(){
  clearTimeout(routeTimer);
  if(!active||!map||document.body.dataset.page!=='explore'||currentSig||selectedRoute().points.length<2)return;
  if(filter===3||autoFilter===filter)routeTimer=setTimeout(plan,220)
 }
 let dialogMap,preview,dialogVersion=0,tripVersion=0,tripKey='',tripResult=null,tripPending=false,tripTimer;
 function release(keepTrip=false){
  ++dialogVersion;
  if(keepTrip&&preview?.key===routeKey(draft))return;
  preview=null;
  dialogMap?.destroy();dialogMap=null
 }
 function tripText(message,retry=false){
  const note=el('tripRoad');if(!note)return;
  note.textContent=message;
  if(connecting)return;
  if(saved){
   const manageButton=document.createElement('button');manageButton.type='button';manageButton.className='link';
   manageButton.textContent='高德设置';manageButton.onclick=manage;note.append(manageButton)
  }
  if(!saved||retry){
   const button=document.createElement('button');button.type='button';button.className='link';
   button.textContent=retry||problem?'重试':'连接高德';
   button.onclick=()=>retry?syncDraft(true):setup();note.append(button)
  }
 }
 function displayTrip(){
  const text=el('draft').querySelector('.routeInfo span');
  if(text)text.textContent=tripResult?info(tripResult):tripPending?'正在规划…':stats(draft)
 }
 function syncDraft(force=false){
  if(document.body.dataset.page!=='trips')return;
  const key=routeKey(draft);
  if(!coordinates){
   tripText(connecting?'正在连接高德…':problem||'未连接高德 · 直线估算');return
  }
  if(!force&&key===tripKey&&(tripResult||tripPending)){
   displayTrip();if(tripResult)tripText('高德道路规划 · 行程为模拟体验');return
  }
  tripKey=key;tripResult=null;tripPending=true;displayTrip();
  const version=++tripVersion,valid=()=>version===tripVersion&&key===routeKey(draft)&&!!coordinates;
  clearTimeout(tripTimer);
  tripText('高德正在规划路线…');
  tripTimer=setTimeout(async()=>{
   if(!valid())return;
   try{
    const result=await roads(draft,valid,(i,n)=>tripText('高德规划中 · '+i+' / '+n));
    if(!valid())return;
    tripResult=result;tripText('高德道路规划 · 行程为模拟体验')
   }catch{if(valid())tripText('高德规划失败 · 暂按直线估算',true)}
   finally{if(valid()){tripPending=false;displayTrip()}}
  },180)
 }
 function renderRoadMap(box,result,r,kind,current){
  const target=document.createElement('div');target.className='roadCanvas';
  box.after(target);box.hidden=true;
  try{
   dialogMap=new api.Map(target,{viewMode:'2D',center:result.pins[0],zoom:13,resizeEnable:true,showIndoorMap:false});
   const lines=linesFor(result);
   const labels=[];
   const pins=result.pins.map((position,i)=>{
    const action=kind==='draft'?'visit':kind==='draw'?'editpoint':'';
    const label=document.createElement(action?'button':'span');
    label.className='roadPin'+(i===current?' current':'');
    label.textContent=i+1;label.setAttribute('aria-label',(i+1)+' · '+r.points[i].name);
    labels.push(label);if(action)label.type='button';
    const marker=new api.Marker({position,offset:new api.Pixel(-15,-15),content:label,zIndex:i===current?300:200,bubble:false,title:r.points[i].name});
    if(action){
     marker.on('click',()=>act(action+i));
     label.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(action+i)}}
    }
    return marker
   });
   if(kind==='draft')preview={key:routeKey(r),target,pins,result,labels};
   if(kind==='draw')dialogMap.on('click',e=>{
    if(!editor||el('nodeForm')||!e.lnglat)return;
    const pt=planner.fromGps('音乐地点 '+(customNo+1),toPaper(e.lnglat),readPoint(e.lnglat));
    if(!pt)return toast('请在北京城区地图范围内加站');
    customNo++;editPoint(editor.points.length,pt)
   });
   dialogMap.add([...lines,...pins]);dialogMap.setFitView([...lines,...pins],true,[40,40,40,40],16)
  }catch(e){preview=null;target.remove();box.hidden=false;dialogMap?.destroy();dialogMap=null;throw e}
 }
 function showRoad(r,kind,current=-1){
  release(kind==='draft');
  const parent=kind==='draft'?el('stopMap'):kind==='compare'?el('previewPath'):sheet;
  const box=parent?.querySelector('.map');
  if(!box||r.points.length<2)return;
  parent.querySelector('.roadCanvas')?.remove();box.hidden=false;
  const description=parent.querySelector('.roadMessage')||document.createElement('p');
  description.className='roadMessage';description.setAttribute('role','status');box.after(description);
  const metric=kind==='draft'?parent.querySelector('.routeInfo span'):kind==='draw'?el('editStats'):null;
  const version=dialogVersion,key=routeKey(r);
  const valid=()=>dialogVersion===version&&panel.open&&box.isConnected&&key===routeKey(r);
  const fallback=msg=>{
   box.classList.remove('routing');description.textContent=msg+' · 虚线仅示意站点顺序';
   if(metric)metric.textContent=stats(r)
  };
  if(!coordinates){fallback('未连接高德');return}
  const paint=result=>{
   if(preview&&kind==='draft'&&preview.key===key){
    box.after(preview.target);box.hidden=true;
    preview.labels.forEach((label,i)=>{
     label.classList.toggle('current',i===current);
     preview.pins[i].setzIndex?.(i===current?300:200)
    });
    dialogMap.resize?.()
   }else renderRoadMap(box,result,r,kind,current);
   description.textContent='高德'+(r.mode?'骑行':'步行')+'路线';
   if(metric)metric.textContent=info(result)
  };
  if(preview&&kind==='draft'&&preview.key===key){paint(preview.result);return}
  box.classList.add('routing');
  if(metric)metric.textContent='正在规划…';
  description.textContent='正在规划高德路线…';
  const report=(i,n)=>{if(valid())description.textContent='规划道路路线 · '+i+' / '+n};
  const task=key===tripKey&&tripResult?Promise.resolve(tripResult):roads(r,valid,report);
  task.then(result=>{
   if(!valid())return;
   paint(result);
   if(kind==='draft'&&tripKey===key&&!tripResult){tripResult=result;tripText('高德道路规划 · 行程为模拟体验');displayTrip()}
   if(kind==='compare')el('alternatives').children[current].querySelector('small').textContent=info(result)
  }).catch(()=>{
   if(!valid())return;
   fallback('未取得高德路线');
   const retry=document.createElement('button');retry.className='link';retry.textContent='重试';retry.type='button';
   retry.onclick=()=>showRoad(r,kind,current);description.append(retry)
  })
 }
 function compareStats(routes){
  if(!coordinates)return;
  const list=el('alternatives'),valid=()=>list.isConnected&&panel.open;
  routes.forEach(async(r,i)=>{
   const metric=list.children[i].querySelector('small');
   metric.textContent='正在规划…';
   try{const result=await roads(r,valid);if(valid())metric.textContent=info(result)}
   catch{if(valid())metric.textContent='直线估算 · '+stats(r)}
  })
 }
 window.roadUI={release,syncDraft,showRoad,compareStats};
 panel.addEventListener('close',()=>{if(!panel.open)el('amForm')?.reset()});
 el('amConnect').onclick=setup;el('amPlan').onclick=()=>{autoFilter=filter;return plan()};el('amLocate').onclick=locate;
 el('amReset').onclick=()=>{map.setFitView([...markers,...legs,...planMarkers],true,[48,48,48,48],15);status('已回到全部可见地标。')};
 el('amOff').onclick=manage;
 // PlaceSearch returns GCJ-02. Keep the original coordinate for road planning.
 // The nearest translated pin supplies the local correction for the paper preview.
 function toPaper(pos){
  const [lng,lat]=readPoint(pos);
  let best=Infinity,delta;
  for(const [k,c] of coordinates){
   const d=Math.hypot(lng-c[0],lat-c[1]);
   if(d<best){best=d;const gps=geographic(station(k));delta=[c[0]-gps[0],c[1]-gps[1]]}
  }
  return [lng-delta[0],lat-delta[1]]
 }
 async function search(name){
  if(!api||!coordinates)return [];
  await plugin('PlaceSearch');
  const service=new api.PlaceSearch({city:'010',citylimit:true,pageSize:6,pageIndex:1});
  const found=await waitFor((ok,fail)=>service.search(name,(state,result)=>{
   if(state==='no_data')ok([]);
   else if(state==='complete')ok(result?.poiList?.pois||[]);
   else fail(new Error('search'))
  }));
  return found.filter(p=>p.location&&p.name).map(p=>({name:p.name,address:[p.adname,p.address].filter(Boolean).join(' '),gcj:readPoint(p.location),gps:toPaper(p.location)}))
 }
 async function addPins(){
  if(!coordinates)return;
  const missing=mapIds().filter(id=>!coordinates.has(id));
  try{
   for(let i=0;i<missing.length;i+=35){
    const chunk=missing.slice(i,i+35),values=await translated(chunk.map(station));
    chunk.forEach((id,j)=>coordinates.set(id,values[j]))
   }
   lastLayer=''
  }catch{show(false);coordinates=null;api=null;el('amConnect').textContent='刷新后重连高德';toast('新增点位暂时无法转换，已切换到示意图')}
 }
 function resize(){
  if(active&&!map){show(true);return}
  if(!active||!map)return;
  autoPlan();
  map.resize?.();
  if(!currentSig&&markers.length)map.setFitView(markers,true,[48,48,48,48],15)
 }
 return {sync,setup,search,resize,addPins,restore,requestSetup:()=>{manualSetup=true},connected:()=>!!coordinates}
})();

window.syncAMap=mapSession.sync;
window.restoreMapConnection=mapSession.restore;
if(new URLSearchParams(window.location.search).get('setup')==='map'){
 window.history.replaceState(null,'',window.location.pathname+'#explore');
 mapSession.requestSetup()
}
