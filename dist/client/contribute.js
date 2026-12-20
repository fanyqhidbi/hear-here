'use strict';
(()=>{
 const endpoint='/api/places',add=el('addMusicPin');
 let revision=0,reviewer=false,submissions=[];
 const normal=s=>String(s).toLowerCase().replace(/\s/g,'');
 const value=id=>el(id).value.trim();
 
 async function send(path='',options={}){
  const r=await fetch(endpoint+path,{credentials:'same-origin',cache:'no-store',...options});
  if(!r.headers.get('content-type')?.includes('application/json'))throw Error('暂时无法连接投稿服务，请稍后再试。');
  const body=await r.json();
  if(!r.ok)throw Error(body.error||'没有保存成功，请稍后重试。');
  return body
 }
 async function install(rows){
  const retained=new Set([...(data.likes||[]),...(data.stamps||[]).map(p=>p.song),...[draft,data.beforeDaily,...data.routes,...data.history].flatMap(r=>r?.points?.map(p=>p.song)||[])]);
  const keys=new Set(rows.map(r=>r.id));
  const archived=(data.contributionCache||[]).filter(r=>!keys.has(r.id)&&retained.has(sharedKey(r.id))).map(r=>({...r,archived:true}));
  data.contributionCache=[...rows,...archived];
  for(const id of guestPins.keys())pinNotes.delete(id);
  guestPins.clear();rows.forEach(r=>cacheContribution(r));
  if(!filtered().includes(focus))focus=filtered()[0]??0;
  save();planner.updatePlaces();await mapSession.addPins();renderMap()
 }
 async function sync(){
  const token=++revision;
  try{
   const {places,reviewer:admin,submissions:rows}=await send();
   if(token!==revision)return;
   reviewer=!!admin;submissions=rows||[];drawInboxLink();
   if(token===revision&&Array.isArray(places)&&JSON.stringify(places)!==JSON.stringify([...guestPins.values()]))await install(places)
  }catch{ /* Existing songs and locally cached stops remain usable offline. */ }
 }
 window.removeContribution=id=>{
  const row=guestPins.get(id);if(!row?.mine)return;
  modal('撤回这个地点？','<p class="sub">撤回后，其他人将不再看到这条投稿。已经保存的行程不会被删除。</p><div class="actions">'+btn('close','取消')+'<button id="withdraw" class="solid">确认撤回</button></div><p id="withdrawError" role="alert"></p>');
  el('withdraw').onclick=async()=>{
   const button=el('withdraw');button.disabled=true;
   try{
    ++revision;await send('/'+row.id,{method:'DELETE',headers:{'X-Atlas':'1'}});
    data.likes=data.likes.filter(k=>k!==id);
    await install([...guestPins.values()].filter(r=>r.id!==row.id));
    if(button.isConnected)close();renderCollection();toast('已撤回投稿')
   }catch(e){if(button.isConnected){el('withdrawError').textContent=e.message;button.disabled=false}}
  }
 };
 function drawInboxLink(){
  const count=submissions.filter(row=>row.status==='pending').length;
  el('inbox').hidden=!reviewer&&!submissions.length;
  el('inbox').textContent=(reviewer?'地点审核':'我的投稿')+(count?' · '+count:'')
 }
 function inbox(){
  const list=submissions.map(row=>{
   const pending=row.status==='pending';
   const action=(cmd,label)=>'<button class="'+(cmd==='approved'?'solid':'outline')+'" data-decision="'+cmd+'" data-item="'+row.id+'">'+label+'</button>';
   return '<article class="reviewRow"><div><b>'+escapeText(row.place)+'</b><small>　'+(pending?'待审核':'未通过')+'</small><p>'+escapeText(row.song)+' · '+escapeText(row.artist)+'</p><p>'+escapeText(row.kind)+(row.cue==null?'':' · '+clock(row.cue))+'　'+escapeText(row.note)+'</p></div><div class="actions">'+
     action('view','查看位置')+(reviewer&&pending?action('approved','通过')+action('rejected','不通过'):'')+(row.mine?action('withdraw',pending?'撤回':'移除记录'):'')+'</div></article>'
  }).join('');
  modal(reviewer?'地点审核':'我的投稿','<div id="reviewList">'+(list||'<p class="sub">暂无待处理的投稿。</p>')+'</div><p id="reviewError" class="alert" role="alert"></p>');
  const area=el('reviewList');
  area.onclick=async e=>{
   const b=e.target.closest('[data-decision]');if(!b)return;
   const decision=b.dataset.decision,id=Number(b.dataset.item),row=submissions.find(r=>r.id===id);
   if(!row)return;
   if(decision==='view'){
    const preview=area.querySelector('.reviewMap');if(preview)preview.remove();
    const box=document.createElement('div');box.className='reviewMap';box.innerHTML=mapMarkup([],'overview');
    box.querySelector('.plane').insertAdjacentHTML('beforeend','<span class="point route" style="--x:'+row.x+'%;--y:'+row.y+'%">●</span>');
    b.closest('article').append(box);return
   }
   const err=el('reviewError');
   area.querySelectorAll('button').forEach(item=>item.disabled=true);
   try{
    ++revision;
    await send('/'+id,{method:decision==='withdraw'?'DELETE':'PATCH',headers:{'Content-Type':'application/json','X-Atlas':'1'},body:decision==='withdraw'?undefined:JSON.stringify({status:decision})});
    submissions=submissions.filter(item=>item.id!==id);drawInboxLink();
    await sync();
    if(area.isConnected&&panel.open)inbox();
    toast(decision==='approved'?'已通过 · '+row.place:decision==='rejected'?'未通过审核':'已移除投稿')
   }catch(ex){err.textContent=ex.message;area.querySelectorAll('button').forEach(item=>item.disabled=false)}
  }
 }
 el('inbox').onclick=async()=>{await sync();inbox()};
 function editor(fromChooser=false){
  const pins=mapIds().map(station),current=fromChooser?null:station(focus);
  const songs=new Map();
  for(const id of mapIds()){
   const t=tracks[id];
   if(t[5])songs.set(t[5],[t[5],t[0],t[1]])
  }
  for(const row of window.HHMusic.all)songs.set(row[0],row);
  let point=current;
  modal('添加音乐地点','<form id="pinForm"><div class="editor"><div>'+
   '<label class="field">在哪里听<input id="pinName" required maxlength="48" list="pinPlaces" autocomplete="off" placeholder="输入地点名，或在图上选点"></label>'+
   '<datalist id="pinPlaces">'+[...new Set(pins.map(p=>p.name))].map(name=>'<option value="'+escapeText(name)+'"></option>').join('')+'</datalist>'+
   '<div id="shareMap"></div><p id="pinLocation" class="sub" aria-live="polite"></p></div><div>'+
   '<label class="field">歌曲<input id="findTrack" required maxlength="100" placeholder="搜歌名或歌手，也可以直接填写" autocomplete="off"></label><div id="matches"></div>'+
   '<label class="field">歌手或乐队<input id="pinArtist" required maxlength="80" autocomplete="off"></label>'+
   '<label class="field">网易云歌曲链接或 ID（选填）<input id="pinSource" maxlength="420" placeholder="选择搜索结果后自动填入"></label>'+
   '<label class="field">这首歌和这里的关系<select id="pinKind"><option>歌词提到</option><option>专辑封面</option><option>音乐人足迹</option><option>演出场地</option><option>音乐记忆</option></select></label>'+
   '<label class="field">哪一句唱到这里，或你发现的联系<input id="pinDetail" required maxlength="140" placeholder="比如，第二段唱到了这座桥"></label>'+
   '<label class="field" id="cueField">歌词时间（选填）<input id="pinTime" placeholder="分:秒，例如 01:52" maxlength="6" inputmode="text"></label>'+
   '<p class="sub">通过审核后，地点会出现在地图和行程地点库里。请选公共地点，不要填写住址或联系方式。</p>'+
   '<div class="actions">'+btn(fromChooser?'choose':'close','取消','outline','type="button"')+'<button type="submit" id="pinSubmit" class="solid">提交审核</button></div><p role="alert" id="pinError" class="alert"></p>'+
   '</div></div></form>');
  const form=el('pinForm'),map=el('shareMap'),where=el('pinName'),matches=el('matches'),query=el('findTrack'),source=el('pinSource');
  where.value=current?.name||'';
  function mark(p){
   point=p;map.innerHTML=mapMarkup([],'overview');
   if(p)map.querySelector('.plane').insertAdjacentHTML('beforeend','<span class="point route" style="--x:'+p.x+'%;--y:'+p.y+'%">●</span>');
   el('pinLocation').textContent=p?'已选中「'+(where.value||'自选地点')+'」。点地图可调整位置。':'选择已有地点，或在地图上点一下标记新位置。'
  }
  mark(point);
  where.oninput=()=>{const found=pins.find(p=>normal(p.name)===normal(where.value));mark(found||(point?.manual?point:null))};
  map.onclick=e=>{
   if(e.target.closest('cite'))return;
   const box=map.querySelector('.map').getBoundingClientRect();
   const x=(e.clientX-box.left)/box.width*100,y=(e.clientY-box.top)/box.height*100;
   if(x<0||x>100||y<0||y>100)return;
   if(pins.some(p=>normal(p.name)===normal(where.value)))where.value='';
   mark({x,y,manual:true})
  };
  const search=()=>{
   const key=normal(query.value);source.value='';matches.replaceChildren();
   if(!key)return;
   const found=[...songs.values()].filter(r=>normal(r[1]+' '+r[2]).includes(key)).slice(0,6);
   for(const [id,song,artist] of found){
    const b=document.createElement('button');b.type='button';b.textContent=song+' · '+artist;
    b.onclick=()=>{query.value=song;el('pinArtist').value=artist;source.value=id;matches.replaceChildren()};
    matches.append(b)
   }
  };
  query.oninput=search;
  el('pinKind').onchange=()=>{el('cueField').hidden=value('pinKind')!=='歌词提到'};
  el('pinArtist').oninput=()=>{if(songs.has(+source.value)&&songs.get(+source.value)[2]!==value('pinArtist'))source.value=''};
  form.onsubmit=async e=>{
   e.preventDefault();const err=el('pinError'),submit=el('pinSubmit');
   err.textContent='';
   if(!point){err.textContent='请在地图上选一个地点。';return}
   const place=value('pinName'),song=value('findTrack'),artist=value('pinArtist'),kind=value('pinKind'),note=value('pinDetail');
   if(!place||!song||!artist||!note||!kind){err.textContent='请补全地点、歌曲、歌手和关联说明。';return}
   const src=value('pinSource'),match=src.match(/^(\d{1,12})$|(?:music\.163\.com\/(?:#\/)?(?:m\/)?song(?:\?[^#]*?\bid=|\/))(\d{1,12})/);
   if(src&&!match){err.textContent='请填写网易云歌曲 ID 或带有歌曲 ID 的链接。';return}
   const raw=match?Number(match[1]||match[2]):null;
   const t=kind==='歌词提到'?value('pinTime'):'';
   if(t&&!/^\d{1,3}[:：][0-5]\d$/.test(t)){err.textContent='歌词时间请按 01:52 的格式填写。';return}
   const cue=t?t.split(/[:：]/).reduce((n,k)=>60*n+Number(k),0):null;
   if(mapIds().some(id=>{
    const a=tracks[id];return normal(a[2])===normal(place)&&((raw&&a[5]===raw)||(normal(a[0])===normal(song)&&normal(a[1])===normal(artist)))
   })){err.textContent='这个地点已经有这首歌了，可以再选一首。';return}
   submit.disabled=true;submit.textContent='保存中…';
   try{
    ++revision;
    const {record}=await send('',{method:'POST',headers:{'Content-Type':'application/json','X-Atlas':'1'},body:JSON.stringify({place,x:point.x,y:point.y,song,artist,netease:raw,kind,note,cue})});
    submissions=[record,...submissions];drawInboxLink();
    if(!form.isConnected||!panel.open)return;
    if(fromChooser)choose();else close();
    toast('已提交「'+place+'」，审核通过后会自动更新')
   }catch(ex){if(form.isConnected){err.textContent=ex.message;submit.disabled=false;submit.textContent='重新提交'}}
  }
 }
 add.onclick=()=>editor(false);
 window.openContribution=editor;
 window.refreshContributions=sync;
 if(typeof window.fetch==='function'){sync();window.addEventListener('pageshow',e=>{if(e.persisted)sync()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!panel.open)sync()})}
})();
