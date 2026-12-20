'use strict';
const $=s=>document.querySelector(s),el=id=>document.getElementById(id),escapeText=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),copy=o=>JSON.parse(JSON.stringify(o));
const tracks=Object.assign({},[
['疯土','刘森','张自忠路',57.85,53.51,1860234971,'歌词地标','走到张自忠路的路牌下，让歌声和迎面吹来的风碰个面。','每次路过，都想让那一句刚好落在这里。'],
['鼓楼','赵雷','鼓楼',42.92,44.63,447926067,'歌名地标','从鼓楼东大街走到红墙下，听赵雷唱这片街区的日常。','我把耳机摘下一边，刚好听到路口的车铃。'],
['安和桥','宋冬野','积水潭',31.75,38.98,27646205,'听众选曲','沿着水岸往南走，把这首歌留给天色暗下来的十分钟。','在这儿听它，想起来很久以前一起坐过的末班车。'],
['心要野','后海大鲨鱼','后海',38.51,49.03,406072138,'听众选曲','沿湖慢慢走，等鼓点起来，再钻回热闹的街巷。','从湖边骑出来，鼓点正好落在脚踏板上。'],
['雀斑','卢凯彤','三里屯',82.95,60.62,25640797,'听众选曲','穿过傍晚亮起的橱窗，听一段轻快的吉他。','在人声里认出第一句，我就知道周末来了。'],
['生如夏花','朴树','景山东街',49.82,64.8,139357,'听众选曲','从公园东侧出发，让旋律顺着树影铺开。','夏天最后一次散步，我在树下把它听了两遍。'],
['My Jinji','落日飞车','雍和宫',58.78,29.71,438462713,'听众选曲','巷子里的咖啡店刚刚开门，适合放慢脚步。','我们走错了路，多听了半首歌。'],
['生活因你而火热','新裤子','西四',25.35,71.44,406737702,'听众选曲','一段适合出发的吉他，把平常的街道变成演出现场。','第一次去看演出前，我在这里等了朋友二十分钟。'],
['Goodbye','toe','东直门桥下',73.71,42.69,1820027893,'听众选曲','把数学摇滚的切分节奏留在桥洞里，听鼓点追着车流跑。','每次穿过桥洞，我都想听数学摇滚。'],
['秦皇岛','万能青年旅店','北海南门',41.71,83.81,386835,'听众选曲','湖面起风的时候，给自己一小段想象海边的时间。','城市里没有海，闭上眼睛听了一会儿。'],
['南锣鼓巷','接个吻，开一枪','南锣鼓巷',48.11,48.26,433059656,'歌名地标','在同名街巷里找一个安静的转角，听这段轻快的电子乐。','人群散了以后，老胡同才慢慢静下来。'],
['城市','张悬','新街口',18.95,38.98,326712,'听众选曲','街边乐器店的灯陆续亮起来，城市有了另一种速度。','路过那家琴行，我又想起以前排练的星期三。']
,["走在什刹海的冰面上(live)", "新裤子", "什刹海", 36.8, 53.0, 409060218, "歌名地标", "沿着湖岸走，把唱到什刹海的那一段留给水面。", "第一次来这里是冬天，冰上的声音比音乐还响。", "cover0.jpg"], ["Between The Lines", "Bonobo", "东四", 57.8, 64.4, 16785490, "路线选曲", "胡同里的自行车铃，落在贝斯和鼓点之间。", "喜欢在傍晚从东四慢慢走回家。", "cover1.jpg"], ["雨夜", "刘森", "安定门", 49.4, 28, 2040895407, "路线选曲", "把这首歌放在下雨的夜路上，听伞沿滴水的节奏。", "一到老城的雨夜，就会想到这首歌。", "cover2.png"], ["two moons", "toe", "西直门桥", 11, 34, 22664745, "路线选曲", "留一段 toe 的吉他给桥下忽明忽暗的灯。", "路灯一盏接着一盏，像在给吉他打拍子。", "cover3.jpg"], ["一个人的街头", "椅子乐团 The Chairs", "美术馆", 53, 58.5, 1487202782, "路线选曲", "看完展，沿着街口往南，适合一个人慢慢散步。", "偶尔也想独自出发，走一段没有目的地的路。", "cover4.jpg"], ["大风吹", "草东没有派对", "朝阳门", 72, 58, 411314657, "路线选曲", "穿过朝阳门的路口，等一阵风和吉他一起吹过来。", "耳机里风很大，街上反倒安静了。", "cover5.jpg"], ["出游", "窦唯", "北锣鼓巷", 47, 34, 77370, "路线选曲", "窦唯的声音适合没有计划的出门。下一条胡同，到了再选。", "有一天沿着这条街，走到天都黑了。", "cover6.png"], ["夏日漱石 (Summer Cozy Rock)", "橘子海 (Orange Ocean)", "团结湖", 89, 49, 1359818052, "路线选曲", "让夏天的旋律绕着湖边转一圈，冬天也能听见浪。", "每回路过都像回到放假的第一天。", "cover7.jpg"]]);
const art=id=>tracks[id][9]||id+([0,9].includes(+id)?'.png':'.jpg'),cover=id=>'<img loading="lazy" referrerpolicy="no-referrer" src="'+art(id)+'" alt="'+tracks[id][0]+' 专辑封面">',ids=[0,1,8,10,3,6,7,5,9,2,11,4,12,13,14,15,16,17,18,19];
// Remap v4 positions into the expanded square OpenFreeMap viewport.
const remap=(x,y)=>[((13486+125/450+x*.064)/2-6741-230/450)*450/28.1,((6204+238/450+y*.0384)/2-3100-55/450)*450/28.1];
for(const k of ids)[tracks[k][3],tracks[k][4]]=remap(tracks[k][3],tracks[k][4]);
tracks[0][10]=112;tracks[0][11]='张自忠路';
tracks[10][1]='接个吻，开一枪 / CLARE';
window.HHPlaces.places.forEach((song,i)=>{tracks[i+20]=song;ids.push(i+20)});
const archivedSongs=new Map();
for(const [key,[songId,title,artist,image,available]] of Object.entries(window.HHPlaces.picks)){
 const id=Number(key),old=tracks[id],raw=old[5];
 tracks[raw]=old.slice();tracks[raw][9]=art(id);archivedSongs.set(id,raw);
 tracks[id]=[title,artist,old[2],old[3],old[4],songId,'路线选曲','','',image,0,'',available]
}
// Keep both former recordings available to saved trips. New visits to the
// white pagoda use the artwork of Ne Zha's studio album, not a lyric cue.
const BAITA=40,oldTower=2707163356;
tracks[tracks[BAITA][5]]=tracks[BAITA].slice();
tracks[BAITA]=['闹海','哪吒乐队','北海公园白塔',tracks[BAITA][3],tracks[BAITA][4],368913,'专辑封面','','','naohai.png',0,''];
const isSleeve=id=>id===BAITA&&tracks[id]?.[5]===368913&&tracks[id][2]==='北海公园白塔';
// Additional music-place pairs from the Beijing rock walk. Do not replace a
// listener's own song at the same place, or treat an association as a lyric.
const rockWalk=[70,BAITA,71,72,73,74,0,75,76];
const extraPlaces=[
 ['鼓楼','赵雷','什刹海湖边',116.3807,39.9366,447926067,'歌词地标','1.jpg','什刹海也是这首歌里的一站。'],
 ['安和桥','宋冬野','4号线 · 安河桥北方向',116.3668,39.9247,27646205,'专辑与站牌','2.jpg','图中是列车方向。地图以西四站北行站台为示意点。'],
 ['南山南','马頔','北海北站',116.3804,39.9335,29715551,'歌词地标','rock72.jpg','地铁 6 号线 · 北海北站'],
 ['没有理想的人不伤心','新裤子','独音唱片',116.4076,39.9414,28009051,'唱片店','rock73.jpg','交道口东大街 · 歌里唱的是唱片店，店名来自听众的选择。'],
 ["Don't Break My Heart",'黑豹乐队','窦唯旧居附近',116.4041,39.9435,357263,'音乐人足迹','rock74.png','交道口北三条 · 只标记公共街巷，请勿打扰住户。'],
 ['十九岁','赵雷','江湖酒馆',116.4018,39.9356,530995556,'歌词地标','rock75.jpg','东棉花胡同 · 歌里的江湖门前。'],
 ['旧城之王','木马Muma','School 酒吧',116.4066,39.9469,1329734169,'歌词地标','rock76.jpg','五道营胡同 · School']
];
const guestPins=new Map(),pinNotes=new Map();
const listenerMemory=id=>guestPins.get(id)?.kind==='音乐记忆';
extraPlaces.forEach(([title,artist,place,lng,lat,sid,kind,image,note],j)=>{
 const x=((lng+180)/360*8192-6741-230/450)*450/28.1;
 const y=((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*4096-3100-55/450)*450/28.1;
 const id=70+j;
 tracks[id]=[title,artist,place,x,y,sid,kind,'','',image,0,''];
 pinNotes.set(id,note)
});
const rockPins=extraPlaces.map((_,j)=>70+j);
const mapIds=()=>[...ids,...rockPins,...guestPins.keys()];
const sharedKey=id=>10000000000000+id;
function cacheContribution(r,visible=true){
 if(!r||!Number.isSafeInteger(r.id)||r.id<1||!Number.isFinite(r.x)||!Number.isFinite(r.y)||!r.place||!r.song||!r.artist)return;
 const id=sharedKey(r.id),raw=Number(r.netease)||0;
 const known=[...ids,...rockPins].find(n=>tracks[n][5]===raw);
 const listed=raw&&window.HHMusic.all.find(s=>s[0]===raw);
 const image=known!=null?art(known):listed?.[3]?.startsWith('https://')?listed[3]+'?param=180y180':'record.svg';
 tracks[id]=[escapeText(r.song),escapeText(r.artist),escapeText(r.place),r.x,r.y,raw,'听众投稿 · '+escapeText(r.kind),'','',image,0,''];
 if(visible){guestPins.set(id,r);pinNotes.set(id,r.note)}
}
// Only reviewed sung place names count. Match the recording AND the mapped place
// after all daily substitutions. Cue seconds mark the start of a lyric line.
const lyricStops=[
 [0,1860234971,'张自忠路','张自忠路',[112]],
 [20,437387265,'安贞桥','安贞桥',[349]],
 [1,447926067,'鼓楼','鼓楼',[25,106]],
 [22,28289259,'鼓楼大街站','鼓楼地铁',[13,217]],
 [21,1817430967,'雍和宫站','雍和宫',[37]],
 [28,1974443816,'三里屯酒吧街','三里屯',[100,162,191]],
 [45,2068643495,'知春路','知春路',[108,118]],
 [50,2694360250,'北京站','北京站',[189]],
 [70,447926067,'什刹海湖边','什刹海',[194]],
 [72,29715551,'北海北站','北海北',[243,273]],
 [75,530995556,'江湖酒馆','江湖',[195]],
 [76,1329734169,'School 酒吧','School',[137]]
];
function lyricAt(id){
 const row=lyricStops.find(r=>r[0]===id);
 if(!row||tracks[id]?.[5]!==row[1]||tracks[id][2]!==row[2])return null;
 return {word:row[3],times:row[4]}
}
const lyricIds=()=>lyricStops.map(r=>r[0]).filter(lyricAt);
const pilgrimIds=()=>{
 const list=lyricIds();if(isSleeve(BAITA))list.splice(3,0,BAITA);return [...new Set([...list,...rockPins,...[...guestPins.keys()].filter(id=>!listenerMemory(id))])]
};
const pilgrimageRoute=()=>{
 const points=pilgrimIds().map(station),ordered=[];
 // Start on the western edge and take the nearest remaining music landmark.
 points.sort((a,b)=>a.id===focus?-1:b.id===focus?1:a.x-b.x);
 if(points.length)ordered.push(points.shift());
 while(points.length&&ordered.length<12){
  const last=ordered.at(-1),d=p=>Math.hypot(last.x-p.x,last.y-p.y);
  points.sort((a,b)=>d(a)-d(b));const next=points.shift();if(d(next)>.22)ordered.push(next)
 }
 return {name:'歌里的北京 · 音乐圣地巡礼',points:ordered,mode:1}
};
const station=id=>({id,name:guestPins.get(id)?.place||tracks[id][2],x:tracks[id][3],y:tracks[id][4],song:id,lead:id===0?5:0,offset:0});
const charts=[
 ['在安贞桥等一只渡渡鸟',[20,39,42,57,21,49,31,8,38,0,26,24],1],
 ['桥洞里多响了一拍',[55,54,62,28,8,38,17],1],
 ['到鼓楼还差一首歌',[32,23,63,1,61,22],0],
 ['五道营的猫还没回家',[14,68,64,49,31],0],
 ['末班车开过长安街',[50,41,36,56,60,59],1],
 ['下课铃响到五道口',[35,27,45,48,67,66],1],
 ['前门往南，天还亮着',[25,47,52,34,58],1],
 ['胡同里谁在放歌',[29,24,11,2,53,61],0],
 ['白塔在水里晃了晃',[12,32,40,9,5,44],0],
 ['沿着亮马河走到天黑',[55,54,62,30,19],0],
 ['又在西直门绕了一圈',[46,51,33,37,15],1],
 ['国贸只剩几扇亮着的窗',[65,43,69,4,28,30],1]
];
function rankings(day){
 const k=((dayIndex(day)%charts.length)+charts.length)%charts.length;
 return Array.from({length:6},(_,i)=>charts[(k+i)%charts.length])
}
const asRoute=([name,path,mode])=>({name,points:path.map(station),mode});
const presets=charts.map(asRoute);
// Recognize an old built-in title without overriding personal route names.
const previousTitles=["渡渡鸟飞过北三环", "东直门，桥下变拍", "从银锭桥走到鼓楼", "雍和宫的傍晚", "长安街的末班车", "五道口下课以后", "从前门往南走", "胡同口的旧唱片", "从什刹海到白塔", "日落后的亮马河", "在城西绕一圈", "东边的夜行车"];
function updatePresetNames(saved){
 for(const r of [saved.daily,saved.previousDay,saved.draft,saved.beforeDaily,...(saved.routes||[])]){
  if(!r?.name)continue;
  const stamp=r.name.match(/^\d{2}\.\d{2} · /)?.[0]||'';
  const index=previousTitles.indexOf(r.name.slice(stamp.length));
  if(index<0)continue;
  const [name,stops]=charts[index];
  if(r.points&&!stamp&&r.points.map(p=>p.id).join()!==stops.join())continue;
  r.name=stamp+name
 }
}

let data={likes:[],routes:[],stamps:[],history:[],draft:copy(presets[0])};
try{
 const saved=JSON.parse(localStorage.getItem('hearhere-atlas-1')||'{}');
 if(saved.layout!==5){
  for(const route of [saved.draft,saved.beforeDaily,...(saved.routes||[]),...(saved.history||[])])for(const p of route?.points||[])[p.x,p.y]=remap(p.x,p.y);
  for(const p of saved.stamps||[])[p.x,p.y]=remap(p.x,p.y);
  if(saved.daily?.path?.length)saved.previousDay=saved.daily;
  delete saved.daily
 }
 if(!saved.favoriteEdition){
  // Keep the exact recordings attached to saved trips, history and stamps.
  const keep=p=>{if(archivedSongs.has(p.song))p.song=archivedSongs.get(p.song)};
  for(const r of [...(saved.routes||[]),...(saved.history||[]),saved.beforeDaily])r?.points?.forEach(keep);
  saved.stamps?.forEach(keep);
  for(const p of saved.draft?.points||[]){
   if(p.song!==p.id)keep(p);
   else if(archivedSongs.has(p.id)&&p.offset===tracks[archivedSongs.get(p.id)][10])p.offset=0
  }
 }
 if(!saved.towerEdition){
  // Leave past listens intact. Remap the previous pin in likes and future trips.
  for(const p of [...(saved.stamps||[]),...(saved.history||[]).flatMap(r=>r.points||[])])if(p.song===BAITA)p.song=1805380249;
  saved.likes=[...new Set((saved.likes||[]).map(i=>i===oldTower?BAITA:i))];
  for(const r of [saved.draft,saved.beforeDaily,...(saved.routes||[])])for(const p of r?.points||[]){
   if(p.id===oldTower)p.id=BAITA;
   if(p.id===BAITA&&(p.song===oldTower||p.song===BAITA)){p.song=BAITA;p.offset=0}
  }
 }
 if(!saved.titleEdition)updatePresetNames(saved);
 if(!saved.fullTracks){
  for(const r of [saved.draft,saved.beforeDaily,...(saved.routes||[]),...(saved.history||[])])for(const p of r?.points||[]){
   if(p.song===p.id&&p.offset===lyricAt(p.id)?.times[0])p.offset=0
  }
 }
 Object.assign(data,saved,{fullTracks:1,titleEdition:1,layout:5,favoriteEdition:1,towerEdition:1})
}catch{}
for(const r of data.contributionCache||[])cacheContribution(r,!r.archived);
let focus=0,filter=0,category=1,draft=data.draft,editor=null,journey=null,offline=false,toastTimer,zoomLevel=1,customNo=0;
const panel=el('panel'),sheet=el('sheet');
function save(){data.draft=draft;try{localStorage.setItem('hearhere-atlas-1',JSON.stringify(data))}catch{offline=true}}
function toast(msg){const t=el('toast');(panel.open?panel:document.body).append(t);t.textContent=msg+(offline?' · 仅本次会话有效':'');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.textContent='',2400)}
function go(id){if(window.atlasNav)window.atlasNav(id);else el(id).scrollIntoView({block:'start'})}
const btn=(a,label,cls='outline',attr='')=>'<button class="'+cls+'" data-go="'+a+'" '+attr+'>'+label+'</button>';
function tabs(labels,index,prefix){return labels.map((l,i)=>btn(prefix+i,l,i===index?'sel':'','aria-pressed="'+(i===index)+'"')).join('')}
function modal(title,body,keepTrip=false){window.roadUI?.release(keepTrip);sheet.innerHTML='<div class="paneltop"><h3>'+escapeText(title)+'</h3>'+btn('close','×','square','aria-label="关闭"')+'</div>'+body;if(!panel.open)panel.showModal();panel.scrollTop=0}
function close(){window.roadUI?.release();fromDaily=false;stopAudio();if(journey){journey=null;renderTrip()}editor=null;panel.close();document.body.append(el('toast'))}
panel.addEventListener('cancel',e=>{e.preventDefault();close()});panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)close()};
const motionQuery=window.matchMedia?.('(prefers-reduced-motion: reduce)');
const dayKey=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const dayIndex=day=>Math.floor((Date.parse(day)-Date.UTC(2026,11,20))/86400000);
// Curated listening affinities apply only to daily discovery. They are not
// evidence for the lyric or sleeve entries on the pilgrimage map.
// Additional recordings come from the listener's imported playlists. Each
// family uses a small set of suitable existing stops, never a new lyric claim.
const families=[
 [0,/^(toe|Fayzz|大象体操|惘闻|上海秋天|Shanghai Qiutian|文雀|Chinese Football|American Football|Black Country, New Road|Racing Mount Pleasant|海朋森|Mogwai|tricot|Elephant Gym|康士坦的变化球|落日飛車|LITE|Sigur Rós)$/i,[8,15,31,35,36,57,27,23,13,33,62,69,45,37,38,48]],
 [1,/^(刘森|水仙斗活佛|腰乐队|万能青年旅店|陈绮贞|张悬|陈粒|声音玩具|窦唯|马頔|赵雷|宋冬野|三册柏|短跑小说|张玮玮|尧十三|苏打绿|郭顶|福禄寿FloruitShow|魏如萱|旅行团乐队)$/,[5,14,62,64,66,67,18,63,61,9,65,2,11,24,42,16]],
 [2,/^(椅子乐团 The Chairs|落日飞车|橘子海.*|鱼条 Fish Stick|甜約翰 Sweet John|VOOID|SoulFa 灵魂沙发|温室杂草|白日密语|温和治疗.*|She Her Her Hers|Schoolgirl byebye|電氣櫻桃|电气樱桃|Men I Trust|Peach Pit|Ginger Root|Fishmans|海豚刑警|イルカポリス 海豚刑警|Crispy脆乐团|夏日入侵企画|告五人|方格毛毯|卢广仲|藤井風|The Stone Roses|BLU-SWING|Two Door Cinema Club|Tizzy Bac)$/i,[6,16,19,24,30,32,39,41,49,59,68,4,54,55,62,3,12]],
 [3,/^(哪吒乐队|花墙FancyWall|草东没有派对|扎进心脏的智齿|岛屿心情|回春丹|犬儒乐队|虎啸春|后海大鲨鱼|新裤子|Carsick Cars|透明杂志|当代电影大师|缺省|东京事变|東京事変|椎名林檎|疯医|Bad Sweetheart|Nirvana|Oasis|Bo Peep|VH .+|超级市场|卧轨的火车.*|南青乐队|Stereophonics|Red Hot Chili Peppers|棱镜乐队|きのこ帝国|betcover!!)$/i,[3,7,10,12,17,26,29,44,48,46,25,9,65,27,4,31,69]],
 [4,/^(deca joins|王菲|窦靖童|Radiohead|Cocteau Twins|Glass Animals|Bonobo|JORDANN|愚月FoolMoon|陈嫺静|陳嫺靜|Jessica Pratt|The xx|Beach House|Slowdive|Sufjan Stevens|Lana Del Rey|Cigarettes After Sex|M83|The Marías|Frank Ocean|Chet Baker|安溥|Laufey|The 1975|小瀬村晶)$/i,[13,14,15,16,23,34,41,56,57,60,61,64,68,51,43,62,36]]
];
const favorites=new Set(window.HHMusic.lists[0]?.[1]||[]);
const altBase=new Map(),atPlace=new Map(),familyOf=new Map();
const placeOf=k=>altBase.get(k)??k;
const existingSongs=new Set([...ids,...rockPins].map(k=>tracks[k][5]));
const songNames=new Set([...ids,...rockPins].map(k=>tracks[k][1]+'|'+tracks[k][0]));
for(const [raw,title,artist,url] of window.HHMusic.all){
 if(!Number.isSafeInteger(raw)||raw<=100||tracks[raw]||existingSongs.has(raw)||!url?.startsWith('https://'))continue;
 const family=families.find(g=>g[1].test(artist));
 if(!family||/伴奏|翻唱|纯享版|remaster|伴唱|demo|特別版|特别版|live|现场版|instrumental|remix/i.test(title))continue;
 const signature=artist+'|'+title;
 if(songNames.has(signature))continue;
 const [group,,spots]=family;
 const place=spots[(raw%997)%spots.length];
 const base=tracks[place];
 tracks[raw]=[escapeText(title),escapeText(artist),base[2],base[3],base[4],raw,'沿途选曲','','',url+'?param=240y240',0,''];
 songNames.add(signature);existingSongs.add(raw);altBase.set(raw,place);familyOf.set(raw,group);
 if(!atPlace.has(place))atPlace.set(place,[]);
 atPlace.get(place).push(raw)
}
const editionPool=[...ids,...altBase.keys()];
const editionSize=18;
function fillEdition(first,more){
 const places=new Set(),result=[];
 for(const id of [...first,...more,...ids]){
  if(places.has(placeOf(id)))continue;
  places.add(placeOf(id));result.push(id);
  if(result.length===editionSize)break
 }
 return result
}
const soundGroups=[
 [8,15,31,35,36,57,27,23,13,33,62],
 [0,5,14,62,64,66,67,20,18,1,2,28,63,61,9,65],
 [6,16,19,21,24,30,32,34,39,41,49,59,60,68,4],
 [3,7,10,12,17,22,26,29,40,44,48,46,69,25,9,65],
 [0,13,14,15,16,23,28,34,41,50,56,57,60,61,64,68]
];
for(const [key,group] of familyOf)soundGroups[group].push(key);
const timesOfDay=[
 [5,6,11,16,19,24,27,32,39,42,45,59,63,64,68],
 [3,7,8,10,13,15,17,20,22,26,27,31,35,36,40,45,69],
 [0,1,2,5,6,8,9,12,19,20,21,23,30,31,40,62,64,68],
 soundGroups[4]
];
const shortWalks=[
 ['张自忠路，风刚好',[0,38,8,28],1],
 ['过了桥，鼓点还在',[8,31,21,57],1],
 ['绕到湖的另一边',[40,32,23,63,1],0],
 ['沿着树影往北走',[0,18,14,42],0],
 ['晚一点再坐地铁',[1,22,14,68,6],0],
 ['在河边等一阵风',[62,4,28,19],1],
 ['从五道营拐个弯',[68,64,6,21],0],
 ['再多走一个路口',[0,13,16,5],0]
];
const listeningHour=()=>new Date(Date.now()+8*3600000).getUTCHours();
function noteListen(p,skipped=false){
 const id=p?.song;
 if(!editionPool.includes(id))return;
 const trail=Array.isArray(data.listening)?data.listening:[];
 data.listening=[{id,skipped},...trail].slice(0,48);save()
}
function recommend(day,batch=0,hour=listeningHour()){
 const seed=dayIndex(day)*37+batch*53;
 const variation=id=>{const n=Math.sin((seed+31)*37.31+(id+1)*24.83)*9131.29;return n-Math.floor(n)};
 const period=hour<5||hour>=21?3:hour<11?0:hour<17?1:2;
 const history=(data.listening||[]).slice(0,36);
 const previous=data.daily?.order||[],recent=new Set(previous);
 const weights=new Map(),add=(id,n)=>{if(editionPool.includes(id))weights.set(id,(weights.get(id)||0)+n)};
 data.likes.slice(0,20).forEach((id,i)=>add(id,5/(1+.12*i)));
 for(const route of data.routes.slice(0,4))route.points.forEach(p=>add(p.song,1.5));
 for(const route of data.history.slice(0,3))route.points.forEach(p=>add(p.song,.6));
 history.forEach(({id,skipped},i)=>add(id,(skipped?-4:2.2)/(1+.12*i)));
 const groups=soundGroups.map(g=>Math.max(-1,Math.min(2,g.reduce((v,k)=>v+(weights.get(k)||0),0)/5)));
 const familyClock=[[2,1],[0,3],[1,2],[4,0]][period];
 const recentPlays=new Set(history.slice(0,7).map(h=>h.id));
 const seen=new Set((data.recentEditions||[]).flat());
 const scores=new Map(editionPool.map(id=>{
  let n=variation(id)*1.8+(timesOfDay[period].includes(id)?1.65:0);
  n+=soundGroups.reduce((sum,g,k)=>sum+(g.includes(id)?groups[k]:0),0);
  n+=Math.max(-6,Math.min(4,weights.get(id)||0));
  for(const [k,w] of weights)if(k!==id&&tracks[k][1]===tracks[id][1])n+=Math.max(-.6,Math.min(1.25,w*.25));
  if([0,8,20,40].includes(id))n+=1.3;
  if(recent.has(id))n-=batch?4:1.8;
  if(recentPlays.has(id))n-=2.6;
  if(seen.has(id))n-=2;
  if(altBase.has(id)){
   const group=familyOf.get(id);
   n+=familyClock.includes(group)?1.25:0;
   if(favorites.has(id))n+=.8;
   if(data.likes.includes(placeOf(id)))n+=1;
   if(period===3&&group===4)n-=1.15;
   if(group===0)n+=.48
  }
  return [id,n]
 }));
 const catalog=[...charts,...shortWalks];
 const ranked=catalog.map(([name,path,mode],i)=>{
  const values=path.map(id=>scores.get(id));
  let score=values.reduce((a,b)=>a+b,0)/values.length+.44*values[0]+variation(i+100)*1.4;
  if(data.daily?.name===name)score-=9;
  if(data.previousDay?.name===name)score-=3;
  if((period===0||period===1)&&/末班|天黑|晚一点|几扇亮/.test(name))score-=4;
  if(period===3&&/天还亮/.test(name))score-=4;
  return {name,path,mode,score}
 }).sort((a,b)=>b.score-a.score);
 const {name,path:route,mode}=ranked[0];
 const artists=new Map(),locations=new Set(),sleeves=new Set();
 const note=k=>{const a=tracks[k][1];artists.set(a,(artists.get(a)||0)+1);locations.add(placeOf(k));sleeves.add(art(k))};
 const path=route.map((base,i)=>{
  let choice=base;
  if(!lyricAt(base)&&!isSleeve(base)&&base!==8&&i!==0){
   const options=atPlace.get(base)||[];
   let max=scores.get(base)+(recent.has(base)?0:1.1);
   for(const k of options){
    const affinity=soundGroups[familyOf.get(k)].includes(base)?1:0;
    const score=scores.get(k)+affinity-(artists.get(tracks[k][1])||0)*3;
    if(score>max){max=score;choice=k}
   }
  }
  note(choice);return choice
 });
 const order=path.slice();
 const related=new Set(soundGroups.filter(g=>path.some(id=>g.includes(id))).flat());
 const byRank=editionPool.map(id=>[id,scores.get(id)+(related.has(id) ? .85 : 0)+(!weights.has(id) ? .65 : 0)]).sort((a,b)=>b[1]-a[1]);
 for(const limit of [1,2,Infinity]){
  for(const [id] of byRank){
   if(order.length===editionSize)break;
   if(locations.has(placeOf(id))||(limit!==Infinity&&sleeves.has(art(id)))||(artists.get(tracks[id][1])||0)>=limit)continue;
   order.push(id);note(id)
  }
  if(order.length===editionSize)break
 }
 return {day,batch,name,order,path,mode,personal:true}
}
const validDaily=(d,day)=>d?.day===day&&Array.isArray(d.order)&&[12,editionSize].includes(d.order.length)&&d.order.every(k=>editionPool.includes(k))&&new Set(d.order).size===d.order.length&&Array.isArray(d.path)&&d.path.every(k=>d.order.includes(k))&&new Set(d.path).size===d.path.length&&[0,1].includes(d.mode)&&Number.isInteger(d.batch);
// Retain edited routes on upgrade. Only refresh untouched editions.
const untouched=data.daily&&!data.daily.personal&&charts.some(([n,path])=>data.daily.name===n&&data.daily.path?.join()===path.join());
let daily=validDaily(data.daily,dayKey())&&!untouched?data.daily:recommend(dayKey());
if(daily.order.length<editionSize){
 const next=recommend(dayKey(),daily.batch);
 const original=[...charts,...shortWalks].find(([name])=>name===daily.name);
 if(original&&original[1].join()===daily.path.join()&&original[2]===daily.mode&&!data.previousDay)daily=next;
 else daily.order=fillEdition(daily.order,next.order)
}
if(validDaily(data.previousDay,dayKey()))data.previousDay.order=fillEdition(data.previousDay.order,daily.order);
const rackOrder=daily.order;
const dailyRoute=()=>({name:daily.day.slice(5).replace('-','.')+' · '+(daily.name||'我的音乐路线'),points:daily.path.map(station),mode:daily.mode});
const selectedRoute=()=>filter===3?dailyRoute():filter===1?pilgrimageRoute():draft;
const routeLabel=()=>daily.day.slice(5).replace('-','.')+'  '+['SUN','MON','TUE','WED','THU','FRI','SAT'][new Date(daily.day).getUTCDay()];
filter=3;focus=rackOrder[0];data.daily=daily;save();
const rack=el('rack');
const digits=n=>String(n).padStart(2,'0');
rack.setAttribute('aria-label','每日推荐，可横向滑动。点专辑看地图，点角标增减站点。');
function renderRack(){
 el('edition').textContent=routeLabel();el('edition').dateTime=daily.day;
 el('undoMix').hidden=!validDaily(data.previousDay,daily.day);
 rack.innerHTML=rackOrder.map(id=>{
  const [song,,place]=tracks[id];
  return '<div class="sleeve">'+btn('dailyPick'+id,cover(id)+'<b class="albumTitle">'+song+'</b><small class="albumPlace">'+escapeText(place)+'</small>','album','aria-label="'+escapeText(song+'，在地图上查看'+place)+'"')+btn('toggleStop'+id,'','stopTag')+'</div>'
 }).join('');
 updateNumbers()
}
function updateNumbers(){
 window.drawEdition?.();
 el('viewDay').textContent='查看路线 · '+daily.path.length+' 站';
 for(const id of rackOrder){
  const n=daily.path.indexOf(id),tag=rack.querySelector('[data-go="toggleStop'+id+'"]');
  tag.textContent=n<0?'＋':digits(n+1);tag.setAttribute('aria-pressed',String(n>=0));
  const label=(n<0?'加入今日路线':'移出今日路线')+' · '+tracks[id][2];
  tag.setAttribute('aria-label',label);tag.title=label
 }
}
function nextEdition(day,batch,restore=false){
 if(!restore)data.recentEditions=[daily.order.slice(),...(data.recentEditions||[])].slice(0,5);
 const next=restore?copy(data.previousDay):recommend(day,batch);
 if(restore||day!==daily.day)delete data.previousDay;
 else data.previousDay=copy(daily);
 rackOrder.splice(0,rackOrder.length,...next.order);next.order=rackOrder;
 daily=data.daily=next;focus=rackOrder[0];filter=3;zoomLevel=1;
 halt();rack.scrollLeft=0;renderRack();if(!['正在播放','加载中'].includes(deck.state))clipQueue(rackOrder.map(station),0,'edition');refresh()
}
function ensureToday(){
 if(dayKey()!==daily.day&&!panel.open)nextEdition(dayKey(),0)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ensureToday()});
window.addEventListener('pageshow',ensureToday);
setInterval(ensureToday,60000);
function showDaily(id){
 filter=3;focus=id??daily.path[0]??rackOrder[0];zoomLevel=1;
 renderMap();go('explore')
}
function toggleStop(id){
 if(!rackOrder.includes(id))return;
 const ix=daily.path.indexOf(id);
 if(ix<0)daily.path.push(id);else daily.path.splice(ix,1);
 filter=3;focus=id;zoomLevel=1;
 save();updateNumbers();syncQueue();renderMap();
 toast((ix<0?'已加入':'已移除')+'「'+tracks[id][2]+'」 · '+daily.path.length+' 站')
}
function dayStory(){
 const r=dailyRoute(),added=daily.path.includes(focus),n=daily.path.length;
 const list=daily.path.map((id,i)=>'<div class="stopRow'+(id===focus?' chosen':'')+'">'+btn('hear'+id,'<em>'+digits(i+1)+'</em>'+cover(id)+'<b>'+tracks[id][2]+'</b><small>'+tracks[id][0]+'</small>','stopName','data-listening="'+id+'" aria-label="播放'+tracks[id][0]+'"')+btn('toggleStop'+id,'×','removeStop','aria-label="移除'+tracks[id][2]+'"')+'</div>').join('');
 return '<div class="dayStory"><div class="row"><h3>今日路线</h3>'+modeTabs(r,'dayMode')+'</div>'+
 '<div class="row dayStats"><span>'+n+' 站'+(n>1?' · 直线估算 '+stats(r):' · 至少选择两站')+'</span>'+btn('dayReverse','反转路线','link',n<2?'disabled':'')+'</div>'+
 '<div class="focusSong">'+btn('hear'+focus,cover(focus)+icon('play'),'listenCover','aria-label="试听'+tracks[focus][0]+'"')+'<div><b>'+tracks[focus][0]+'</b><small>'+tracks[focus][1]+' · '+tracks[focus][2]+'</small>'+cueLabel(focus)+'</div>'+btn('toggleStop'+focus,added?'移出路线':'＋ 加入路线',added?'outline':'solid')+'</div>'+
 '<div class="routeCaption"><b>'+escapeText(daily.name||'自选路线')+'</b>'+btn('listenDay','播放路线','link',n?'':'disabled')+'</div><div class="dayList">'+(list||'<p class="sub">点地图上的专辑，选择第一站。</p>')+'</div>'+
 '<div class="actions">'+btn('dayEdit','编辑路线','outline',n<2?'disabled':'')+btn('useDay','生成我的行程','solid',n<2?'disabled':'')+'</div></div>'
}
function routePin(id){
 const num=filter===3?daily.path.indexOf(id)+1:0;
 return num?'<em class="pinNo">'+num+'</em>':''
}
renderRack();
let drag=null,moved=false,coast=0;
function halt(){cancelAnimationFrame(coast)}
rack.addEventListener('dragstart',e=>e.preventDefault());
rack.addEventListener('pointerdown',e=>{
 halt();moved=false;if(e.pointerType!=='mouse'||e.button!==0)return;
 drag={x:e.clientX,scroll:rack.scrollLeft,last:e.clientX,t:e.timeStamp,v:0,id:e.pointerId}
});
rack.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x;
 if(!moved&&Math.abs(dx)<5)return;
 if(!moved){rack.setPointerCapture?.(e.pointerId);rack.classList.add('grabbing');moved=true}
 const dt=Math.max(1,e.timeStamp-drag.t);
 drag.v=.6*drag.v+.4*(drag.last-e.clientX)/dt;drag.t=e.timeStamp;drag.last=e.clientX;
 rack.scrollLeft=drag.scroll-dx
});
function release(e){
 if(!drag)return;
 const d=drag;drag=null;rack.classList.remove('grabbing');
 if(!moved||e.type==='pointercancel'||motionQuery?.matches||e.timeStamp-d.t>80)return;
 let v=Math.max(-2.2,Math.min(2.2,d.v)),time=performance.now(),pos=rack.scrollLeft;
 function step(now){const dt=Math.min(32,now-time);time=now;v*=Math.exp(-dt/150);pos+=v*dt;rack.scrollLeft=pos;if(Math.abs(v)>.025&&pos>0&&pos<rack.scrollWidth-rack.clientWidth)coast=requestAnimationFrame(step)}
 coast=requestAnimationFrame(step)
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])rack.addEventListener(ev,release);
rack.addEventListener('pointerleave',()=>{if(!moved)drag=null});
rack.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation();moved=false}},true);
rack.addEventListener('wheel',e=>{
 halt();if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
 const max=rack.scrollWidth-rack.clientWidth;
 if(e.deltaY<0?rack.scrollLeft<1:rack.scrollLeft>=max-1)return;
 e.preventDefault();rack.scrollLeft+=e.deltaY*(e.deltaMode===1?22:1)
},{passive:false});
rack.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const b=e.target.closest('.sleeve'),next=(e.key==='ArrowLeft'?b?.previousElementSibling:b?.nextElementSibling)?.querySelector(e.target.closest('.stopTag')?'.stopTag':'.album');
 if(next){e.preventDefault();halt();next.focus()}
});
const music=window.HHMusic;
const bySong=new Map(ids.map(k=>[tracks[k][5],k])),searchNames=new Map(),catalogKeys=[];
for(const [id,title,artist,url] of music.all){
 const key=bySong.get(id)??id;
 if(!tracks[key])tracks[key]=[escapeText(title),escapeText(artist),'',0,0,id,'','','',url?url+'?param=160y160':'record.svg'];
 bySong.set(id,key);
 searchNames.set(key,(title+' '+artist).toLocaleLowerCase());
 catalogKeys.push(key)
}
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement&&e.target.dataset.fallback!=='1'){e.target.dataset.fallback='1';e.target.src='record.svg'}},true);
function songLink(k){const t=tracks[k];return t[5]?'https://music.163.com/song?id='+t[5]:'https://music.163.com/#/search/m/?s='+encodeURIComponent(t[0]+' '+t[1])}
function external(id){if(!id)return '<a href="https://music.163.com/" target="_blank" rel="noopener">打开网易云搜索</a>';return '<a data-player="true" href="orpheus://song/'+id+'">打开网易云</a><a href="https://music.163.com/song?id='+id+'" target="_blank" rel="noopener noreferrer">网页版</a>'}
const songOptions=(v)=>[...new Set([v,...mapIds()])].map(k=>'<option value="'+k+'" '+(k===v?'selected':'')+'>'+tracks[k][0]+' / '+tracks[k][1]+'</option>').join('');
function openMusic(forNode){
 const view=forNode?el('nodeForm'):null;
 if(view){if(view.reportValidity&&!view.reportValidity())return;Object.assign(pending.p,{name:el('place').value,song:+el('song').value,lead:+el('lead').value,offset:+el('offset').value})}
 modal('网易云音乐 / 我的歌单','<div class="fields"><label class="field">选择歌单<select id="musicList"><option value="-1">全部可选曲目 · '+catalogKeys.length+' 首</option>'+music.lists.map(([name,keys],i)=>'<option value="'+i+'">'+escapeText(name)+' · '+keys.length+' 首</option>').join('')+'</select></label><label class="field">搜索<input id="musicQuery" type="search" placeholder="歌曲或歌手" autocomplete="off"></label>'+(forNode?btn('returnNode','返回节点','outline'):'<label class="field">设为这站的音乐<select id="targetPlace">'+draft.points.map((p,i)=>'<option value="'+i+'">'+(i+1)+' · '+escapeText(p.name)+'</option>').join('')+'</select></label>')+'</div><div class="row"><small id="resultCount" aria-live="polite"></small><span id="playlistLink"></span></div><div id="results"></div><div id="pagination"></div><p class="sub">本机曲目与歌单快照，部分歌单仅含预览曲目。点击「打开网易云」尝试唤起客户端，也可使用网页版。</p>');
 let page=0,keys=[],size=24;
 const refreshResults=()=>{
  const input=el('musicQuery').value.trim().toLocaleLowerCase().split(/\s+/),selected=music.lists[Number(el('musicList').value)];
  keys=(selected?selected[1].map(id=>bySong.get(id)):catalogKeys).filter(k=>searchNames.has(k)&&input.every(part=>searchNames.get(k).includes(part)));
  el('playlistLink').innerHTML=selected?'<a target="_blank" rel="noopener noreferrer" href="https://music.163.com/playlist?id='+selected[2]+'">查看原歌单</a>':'';
  page=0;show()
 };
 function show(){
  el('resultCount').textContent=keys.length?'共 '+keys.length+' 首 · '+(page*size+1)+'–'+Math.min(keys.length,(page+1)*size):'没找到这首歌，换个关键词试试。';
  el('results').innerHTML=keys.slice(page*size,(page+1)*size).map(k=>'<div class="musicRow">'+cover(k)+'<div><b>'+tracks[k][0]+'</b><small>'+tracks[k][1]+'</small></div><div class="launch">'+external(tracks[k][5])+'</div><button class="outline" type="button" data-track="'+k+'">'+(forNode?'选这首':'设为配乐')+'</button></div>').join('');
  el('results').scrollTop=0;el('pagination').innerHTML=keys.length>size?'<button id="older" '+(page?'':'disabled')+'>上一页</button><small>'+(page+1)+' / '+Math.ceil(keys.length/size)+'</small><button id="newer" '+((page+1)*size<keys.length?'':'disabled')+'>下一页</button>':'';
  if(el('older')){el('older').onclick=()=>{page--;show()};el('newer').onclick=()=>{page++;show()}}
 }
 el('musicQuery').oninput=refreshResults;el('musicList').onchange=refreshResults;refreshResults();
 el('results').onclick=e=>{
  const b=e.target.closest('[data-track]');if(!b)return;
  const k=+b.dataset.track;
  if(forNode){editPoint(pending.i,{...pending.p,song:k,offset:0});return}
  const p=draft.points[+el('targetPlace').value];p.song=k;p.offset=0;close();refresh();go('trips');toast('已更换「'+p.name+'」的配乐')
 }
}
const filtered=()=>filter===3?rackOrder:filter===1?pilgrimIds():mapIds().filter(i=>filter===0||listenerMemory(i)||tracks[i][8]&&tracks[i][6]!=='歌词地标');
const distance=ps=>ps.reduce((s,p,i)=>i?s+Math.hypot((p.x-ps[i-1].x)*.234,(p.y-ps[i-1].y)*.234):s,0);
function stats(r){let d=distance(r.points);return d.toFixed(1)+' km · 约 '+Math.round(d/(r.mode?14:4)*60)+' 分钟'}
let baseZoom=1;
function mapMarkup(points,kind,cur=-1){
const atlas=kind==='atlas',pick=kind==='draw';
let center=atlas?points.find(p=>p.id===focus):null,z=atlas?zoomLevel:1;
if(points.length>1&&!pick&&((atlas&&(filter===3||filter===1)&&zoomLevel===1)||!atlas)){
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y),x0=Math.min(...xs),y0=Math.min(...ys),x1=Math.max(...xs),y1=Math.max(...ys);
 center={x:(x0+x1)/2,y:(y0+y1)/2};
 z=Math.max(1,Math.min(3.5,80/Math.max(x1-x0,y1-y0,1)));if(atlas)baseZoom=z;
}
let shift=(v,z)=>Math.max(-50*(z-1),Math.min(50*(z-1),(50-v)*z));
const routed=atlas&&filter===3;const path=routed?daily.path.map(station):points;
const line=(atlas&&!routed)||path.length<2?'':'<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><polyline points="'+path.map(p=>(p.x*10)+','+(p.y*10)).join(' ')+'" fill="none" stroke="white" vector-effect="non-scaling-stroke" stroke-width="6"/><polyline points="'+path.map(p=>(p.x*10)+','+(p.y*10)).join(' ')+'" fill="none" stroke="#dc2622" stroke-dasharray="5 5" vector-effect="non-scaling-stroke" stroke-width="3" stroke-linejoin="round"/></svg>';
return '<div class="map '+(pick?'pick':'')+'"><div class="plane" style="--zoom:'+z+';--tx:'+shift(center?.x||50,z)+'%;--ty:'+shift(center?.y||50,z)+'%">'+[['西城',32,54],['东城',54,42],['朝阳',80,62],['海淀',23,26],['丰台',29,83]].map(([name,x,y])=>'<span class="maplabel" style="left:'+x+'%;top:'+y+'%">'+name+'</span>').join('')+line+points.map((p,i)=>btn(atlas?'pin'+p.id:pick?'editpoint'+i:'visit'+i,atlas?cover(p.id)+routePin(p.id)+'<b>'+escapeText(p.name)+'</b>':i+1,'point '+(atlas?(routed&&!daily.path.includes(p.id)?'extra ':''):'route ')+((atlas?p.id===focus:i===cur)?'on':''),'style="--x:'+p.x+'%;--y:'+p.y+'%" aria-label="'+escapeText(p.name)+'"')).join('')+'</div>'+(atlas?'<div class="zoom">'+btn('zin','＋','','aria-label="放大地图"')+btn('zout','−','','aria-label="缩小地图"')+'</div>':'')+'<cite>© OpenStreetMap 贡献者 · OpenFreeMap · 示意点位</cite></div>'}
let expandedPlaces=false;
function renderMap(){
const listScroll=el('story').querySelector('.dayList,.directoryList')?.scrollTop||0;
el('filters').innerHTML=btn('filter3','每日路线',filter===3?'sel':'','aria-pressed="'+(filter===3)+'"')+tabs(['全部地点','圣地巡礼','听众记忆'],filter,'filter');el('atlas').innerHTML=mapMarkup(filtered().map(station),'atlas');
el('story').innerHTML=filter===3?dayStory():listPlaces();
renderSound();
const list=el('story').querySelector('.dayList,.directoryList');
if(list){
 const current=list.querySelector('.chosen');list.scrollTop=listScroll;
 if(current&&list.clientHeight){
  const outer=list.getBoundingClientRect(),inner=current.getBoundingClientRect();
  if(inner.bottom>outer.bottom)list.scrollTop+=inner.bottom-outer.bottom;
  if(inner.top<outer.top)list.scrollTop+=inner.top-outer.top
 }
}
window.syncAMap?.();
}
function routeRow(p,i,act,now=false){return btn(act+i,'<em>'+String(i+1).padStart(2,'0')+'</em>'+cover(p.song)+'<b>'+escapeText(p.name)+'<small>'+tracks[p.song][0]+' · '+tracks[p.song][1]+'</small></b><small>'+(p.lead?'提前 '+p.lead+' 秒':'到站播放')+'<br>'+clock(p.offset)+' 起</small>','songrow'+(now?' now':''))}
function clock(s){return [Math.floor(s/60),Math.floor(s%60)].map(v=>String(v).padStart(2,'0')).join(':')}
const modeTabs=(r,key)=>'<div class="tabs">'+tabs(['步行 Citywalk','骑车'],r.mode,key)+'</div>';
function renderTrip(){
el('presets').innerHTML=rankings(dayKey()).map(([name,path,mode],i)=>btn('rank'+i,'<em>'+digits(i+1)+'</em>'+cover(path[0])+'<b>'+name+'<small>'+(mode?'骑行':'步行')+' · '+path.length+' 站 · '+tracks[path[0]][2]+'</small></b>',draft.name===name?'active':'')).join('');
window.syncTripMode?.();
el('draft').innerHTML='<div class="draftHeading"><h3>'+escapeText(draft.name)+'</h3>'+routeInfo()+'</div>'+
 (data.beforeDaily?btn('restoreDraft','恢复上一份草稿','link restoreDraft'):'')+
 draft.points.map((p,i)=>'<div class="draftStop">'+routeRow(p,i,'direct')+dropButton(i,true)+'</div>').join('')+'<div class="actions">'+btn('listenDraft','播放行程')+btn('edit','绘制 / 编辑路线')+btn('addpoint','＋ 音乐地点')+btn('saveRoute',data.routes.some(r=>JSON.stringify(r)===JSON.stringify(draft))?'♥ 已收藏':'♡ 收藏路线')+btn('start','▶ 开始行程','solid')+'</div>'
window.roadUI?.syncDraft()
}
function renderCollection(){
 const cats=['','收藏路线','音乐邮戳','历史行程'],lists=[[],data.routes,data.stamps,data.history],list=lists[category];
 el('categories').innerHTML=[1,2,3].map(i=>btn('cat'+i,cats[i]+' '+lists[i].length,i===category?'sel':'','aria-pressed="'+(category===i)+'"')).join('');
 el('shelf').innerHTML=!list.length?'<p class="placeholder">'+['','收藏一条路线，下次接着走。','走完模拟行程，收集沿途的音乐邮戳。','完成的行程会按时间留在这里。'][category]+'</p>'+btn('trips','我的行程','solid'):category===2?'<div class="library">'+list.map((s,i)=>btn('stamp'+i,'<small>HEAR HERE</small>'+cover(s.song)+'<b>'+escapeText(s.name)+'</b><small>'+escapeText(s.date)+' · 模拟到访</small>','stamp')).join('')+'</div>':list.map((r,i)=>btn('load'+i,cover(r.points[0].song)+'<b>'+escapeText(r.name)+'<small>'+(r.mode?'骑车':'步行')+' · '+stats(r)+' '+(r.date||'')+'</small></b><span>载入行程</span>','songrow')).join('')
}
function refresh(){save();renderMap();renderTrip();renderCollection()}
function rememberDraft(){
 if(!presets.some(r=>JSON.stringify(r)===JSON.stringify(draft))&&!data.routes.some(r=>JSON.stringify(r)===JSON.stringify(draft)))data.beforeDaily=copy(draft)
}
function setDraft(r){if(r.name===dailyRoute().name&&JSON.stringify(r)!==JSON.stringify(draft))rememberDraft();draft=copy(r);delete draft.date;refresh();go('trips')}
let fromDaily=false;function beginEditor(r,fromDay=false){fromDaily=fromDay;editor=copy(r);editScreen()}
function capture(){if(el('routeName'))editor.name=el('routeName').value.trim()}
function editScreen(){
modal('我的行程 / 规划路线','<div class="editor"><div>'+mapMarkup(editor.points,'draw')+'<p class="sub">点地图空白处添加沿途地点，点数字修改歌曲。</p><div class="row">'+btn('undo','撤销末站','link',editor.points.length?'':'disabled')+btn('reverse','反转路线','link')+btn('empty','清空草稿站点','link')+'</div></div><div><label class="field">行程名称<input id="routeName" maxlength="30" placeholder="给这次出发起个名字" value="'+escapeText(editor.name)+'"></label><label class="field">路线<select id="pattern"><option value="">当前路线 / 在地图上自由绘制</option>'+presets.map((r,i)=>'<option value="'+i+'">'+r.name+'</option>').join('')+'</select></label><div class="row">'+modeTabs(editor,'em')+'<small id="editStats">'+stats(editor)+'</small></div><div class="list">'+editor.points.map((p,i)=>routeRow(p,i,'editpoint')).join('')+'</div><div class="actions">'+btn('choose','＋ 添加音乐地点')+btn('saveEdit','保存行程','solid')+'</div><p class="alert" id="err" role="alert"></p></div></div>')
window.roadUI?.showRoad(editor,'draw');
el('pattern').onchange=e=>{if(e.target.value==='')return;capture();let r=presets[+e.target.value];if(!editor.name||editor.name==='我的北京行程'||presets.some(a=>a.name===editor.name))editor.name=r.name;editor.points=copy(r.points);editScreen()}
}
function choose(){capture();modal('添加音乐地点','<div class="row">'+btn('backedit','回到路线','link')+'<small>或回到路线，直接在地图上选点</small></div><div class="library">'+mapIds().map(i=>btn('insert'+i,cover(i)+'<b>'+tracks[i][2]+'<small>'+tracks[i][0]+'</small></b>','songrow')).join('')+btn('contribute','<span aria-hidden="true">＋</span><b>添加自己的地点<small>审核通过后更新到地图</small></b>','songrow ownPlace')+'</div>')}
let pending=null;
function editPoint(i,p){capture();pending={i,p:copy(p||editor.points[i])};const pt=pending.p;
modal(i<editor.points.length?'设置歌曲与播放节点':'添加音乐地点','<div class="editor"><div>'+mapMarkup(i===editor.points.length?[...editor.points,pt]:editor.points,'draw',i)+'<p class="sub">按下保存后，地点会出现在行程里。歌曲时间从 00:00 算起。</p></div><form id="nodeForm"><label class="field">地点名称<input id="place" required maxlength="24" value="'+escapeText(pt.name)+'" placeholder="例如，回家路上的桥洞"></label><label class="field">到这里听<select id="song">'+songOptions(pt.song)+'</select></label>'+btn('chooseMusic','从网易云歌单选歌','source-link','type="button"')+'<div class="launch" id="playLinks">'+external(tracks[pt.song][5])+'</div><div class="formgrid"><label class="field">提前几秒播放<input id="lead" type="number" required min="0" max="60" value="'+pt.lead+'"></label><label class="field">从歌曲第几秒起<input id="offset" type="number" required min="0" max="3600" value="'+pt.offset+'"></label></div><div class="actions">'+btn('backedit','取消','outline','type="button"')+(i<editor.points.length?btn('remove','移除地点','outline','type="button"'):'')+'<button class="solid" type="submit">保存节点</button></div></form></div>');
window.roadUI?.showRoad({...editor,points:i===editor.points.length?[...editor.points,pt]:editor.points},'node',i);
el('song').onchange=()=>{el('offset').value=0;el('playLinks').innerHTML=external(tracks[+el('song').value][5])};el('nodeForm').onsubmit=e=>{e.preventDefault();if(!el('place').value.trim()){el('place').focus();return}Object.assign(pt,{name:el('place').value.trim(),song:+el('song').value,lead:+el('lead').value,offset:+el('offset').value});editor.points[i]=pt;editScreen()}
}
let player,clockTimer,files={};
function stopAudio(){clearInterval(clockTimer);if(player){const old=player;player=null;old.onended=null;old.pause();old.removeAttribute?.('src');old.load?.()}}
function notice(s){if(el('audioNote'))el('audioNote').textContent=s}
function pauseStation(){
 if(!journey)return;
 journey.paused=true;player?.pause();el('arrival').textContent='已暂停';
 sheet.querySelector('[data-go=repeat]').textContent='继续本站';
 sheet.querySelector('[data-go=pause]').hidden=true
}
function resumeStation(){
 if(!journey)return;
 if(!player||!journey.paused||player.error){visit(journey.index);return}
 journey.paused=false;
 sheet.querySelector('[data-go=repeat]').textContent='重听本站';
 sheet.querySelector('[data-go=pause]').hidden=false;
 el('arrival').textContent='继续播放';
 player.play().catch(()=>{if(journey)pauseStation()})
}
function playStop(p){
 const a=player=new Audio();
 const fail=()=>{if(player!==a)return;notice('网页音源暂不可用，可选本地音频或手动前往下一站。')};
 a.onloadedmetadata=()=>{if(player!==a)return;if(p.offset>0&&p.offset<a.duration)a.currentTime=p.offset};
 a.ontimeupdate=()=>{
  if(player!==a||!el('tripSeek'))return;
  const d=a.duration;
  if(Number.isFinite(d)&&d>0){el('tripSeek').disabled=false;el('tripSeek').max=d;el('tripSeek').value=a.currentTime;el('tripTime').textContent=clock(a.currentTime)+' / '+clock(d)}
 };
 el('tripSeek').oninput=e=>{if(player===a)a.currentTime=Number(e.target.value)};
 a.onended=()=>{if(player===a&&journey&&!journey.paused){noteListen(p);forward()}};
 a.onerror=fail;
 if(!files[p.song]&&!tracks[p.song][5]){fail();return}
 a.src=files[p.song]?.url||streamFor(p.song);
 a.play().catch(e=>{if(player!==a||e.name==='AbortError')return;if(e.name==='NotAllowedError'){pauseStation();notice('请点「继续本站」开始播放。')}else fail()})
}
// Only the editable draft changes. Saved routes and the daily selection keep their own stops.
let removedStop=null;
function canDrop(i){
 return draft.points.length>2 && !!draft.points[i] &&
  (!journey || (i!==journey.index && !journey.visited.has(i)))
}
function dropButton(i,compact=false){
 if(!canDrop(i))return '';
 const label='移除第 '+(i+1)+' 站 '+draft.points[i].name;
 return btn('dropStop'+i,compact?'×':'移除','dropStop'+(compact?' compact':''),'aria-label="'+escapeText(label)+'" title="'+escapeText(label)+'"')
}
function canUndoStop(){
 return removedStop?.route===draft && removedStop.after===JSON.stringify(draft.points)
}
function undoStopButton(){
 return canUndoStop()?btn('undoStop','撤销移除','link undoStop'):''
}
function routeInfo(){
 return '<div class="routeInfo"><span>'+stats(draft)+'</span>'+undoStopButton()+'</div>'
}
function stopMap(){
 const i=journey?.index??-1;
 const pending=journey?draft.points.map((p,k)=>canDrop(k)?
  '<div class="pickedStop"><b>'+digits(k+1)+'　'+escapeText(p.name)+'</b>'+dropButton(k)+'</div>':'').join(''):'';
 return mapMarkup(draft.points,'overview',i)+
  (journey?'<div class="steps">'+draft.points.map((_,k)=>'<i class="'+(k<=i?'active':'')+'"></i>').join('')+'</div>':'')+
  routeInfo()+'<div id="stopChoice" aria-live="polite"></div>'+
  (pending?'<details class="stopList"><summary>调整未到访站点</summary>'+pending+'</details>':'')
}
function chooseStop(i){
 const box=el('stopChoice'),p=draft.points[i];
 if(!box||!panel.open||!p)return;
 const list=el('stopMap').querySelector('details');if(list)list.open=false;
 const primary=journey?(i===journey.index?'<small>当前站</small>':btn('goStop'+i,'去这站','link')):btn('file'+i,'选音频','link');
 box.innerHTML='<div class="pickedStop"><b>'+digits(i+1)+'　'+escapeText(p.name)+'</b>'+primary+dropButton(i)+'</div>';
 box.querySelector('button')?.focus?.({preventScroll:true})
}
function changeStop(i,undo=false){
 if(undo ? !canUndoStop() : !canDrop(i))return;
 const points=draft.points;
 const sameQueue=deck.source==='draft'&&JSON.stringify(deck.queue)===JSON.stringify(points);
 const current=points[journey?.index],playing=points[deck.i];
 const seen=journey?[...journey.visited].map(k=>points[k]):[];
 const name=undo?removedStop.point.name:points[i].name;
 if(undo){
  points.splice(removedStop.index,0,removedStop.point);removedStop=null
 }else{
  const [point]=points.splice(i,1);
  removedStop={route:draft,point,index:i,after:JSON.stringify(points)}
 }
 if(journey){
  journey.index=points.indexOf(current);
  journey.visited=new Set(seen.map(p=>points.indexOf(p)).filter(k=>k>=0))
 }
 if(sameQueue){
  if(points.includes(playing)){deck.queue=copy(points);deck.i=points.indexOf(playing);renderSound()}
  else clipQueue(points,Math.min(i,points.length-1),'draft',['正在播放','加载中'].includes(deck.state))
 }
 refresh();
 // Keep the same player, seek position, pause state and arrival timer.
 if(journey){
  const expanded=el('stopMap').querySelector('details')?.open;
  window.roadUI?.release();el('stopMap').innerHTML=stopMap();window.roadUI?.showRoad(draft,'draft',journey.index);
  const list=el('stopMap').querySelector('details');if(expanded&&list)list.open=true;
  sheet.querySelector('.paneltop h3').textContent=journeyTitle();
  sheet.querySelector('[data-go=forward]').textContent=journey.index===points.length-1?'完成行程':'下一站'
 }else if(panel.open&&el('file')){
  const scroll=panel.scrollTop;start();panel.scrollTop=scroll
 }
 toast((undo?'已恢复「':'已移除「')+name+'」')
}
function journeyTitle(){return '行程预演 / '+(journey.index+1)+' · '+draft.points.length}
function start(){
 const stops=draft.points.map((p,i)=>'<div class="startStop"><em>'+digits(i+1)+'</em>'+cover(p.song)+
  '<b>'+escapeText(p.name)+'<small>'+tracks[p.song][0]+' · '+clock(p.offset)+'</small></b>'+
  btn('file'+i,files[p.song]?'已选音频':'选音频','link')+dropButton(i)+'</div>').join('');
 modal('开始行程','<div class="editor"><div><div id="stopMap">'+stopMap()+'</div><h3>'+escapeText(draft.name)+'</h3></div>'+
  '<div><b>行程预演 · 整首播放</b><p class="sub">点站点编号可调整路线，听完一首再前往下一站。</p>'+stops+
  '<input id="file" type="file" hidden accept="audio/*"><div class="actions">'+btn('play','▶ 开始模拟','solid')+'</div></div></div>')
 window.roadUI?.showRoad(draft,'draft')
}
function visit(i){
stopAudio();if(!journey)return;let r=draft,p=r.points[i];if(!p)return;
if(removedStop?.route===draft&&removedStop.index<=i)removedStop=null;
journey.index=i;journey.paused=false;const song=tracks[p.song],lead=Math.min(5,p.lead*.5);
modal(journeyTitle(),'<div class="editor"><div id="stopMap">'+stopMap()+'</div><div><div class="disc">'+cover(p.song)+'<div><small id="arrival">'+(lead?'即将到达 · 提前 '+p.lead+' 秒起播':'已到达')+'</small><div class="playing">'+escapeText(p.name)+'</div><b>'+song[0]+' / '+song[1]+'</b></div></div><p class="sub" id="audioNote">'+(files[p.song]?'本地音频':'网易云试听')+'　/　起播 '+clock(p.offset)+'</p><div class="tripSeekLine"><input type="range" id="tripSeek" min="0" max="1" value="0" step=".1" aria-label="行程播放进度" disabled><small id="tripTime">00:00 / –:––</small></div><div class="actions">'+btn('repeat','重听本站')+btn('pause','暂停')+btn('forward',i===r.points.length-1?'完成行程':'下一站','solid')+'</div><div class="launch" style="margin-top:12px">'+external(song[5])+'</div><p class="sub">完成整段行程后，会保存到访邮戳和历史行程。</p></div></div>',true);
window.roadUI?.showRoad(draft,'draft',i);
if(typeof Audio!=='undefined')playStop(p);const start=Date.now();function update(){if(journey&&!journey.paused&&(Date.now()-start)/1000>=lead&&el('arrival')){el('arrival').textContent='已到达 · '+(r.mode?'骑车':'步行');journey.visited.add(journey.index)}}update();if(lead)clockTimer=setInterval(update,250)
}
function forward(){if(!journey)return;journey.visited.add(journey.index);if(journey.index<draft.points.length-1)visit(journey.index+1);else finish()}
function finish(){
stopAudio();const date=new Date().toLocaleDateString('zh-CN'),r=copy(draft),visited=r.points.filter((_,i)=>journey.visited.has(i));
if(visited.length!==r.points.length){visit(r.points.findIndex((_,i)=>!journey.visited.has(i)));return}
data.history.unshift({...r,date});data.stamps.unshift(...visited.map(p=>({...p,date})));journey=null;refresh();
modal('行程完成','<p class="headline">'+escapeText(r.name)+'</p><p class="sub">收集了 '+visited.length+' 枚音乐邮戳，已记入历史行程。</p><div class="library">'+visited.map(p=>'<div class="stamp"><small>HEAR HERE</small>'+cover(p.song)+'<b>'+escapeText(p.name)+'</b><small>'+date+' · 模拟到访</small></div>').join('')+'</div><div class="actions">'+btn('stamps','查看我的邮戳','solid')+btn('close','回到行程')+'</div>')
}
function pick(id){focus=id;filter=listenerMemory(id)?2:pilgrimIds().includes(id)?1:0;renderMap();go('explore')}
function applyEditor(){capture();if(!editor.name||editor.points.length<2){el('err').textContent='请填写行程名称，至少添加两个地点。';return}if(fromDaily)rememberDraft();draft=editor;close();refresh();go('trips');toast('行程已保存')}
function act(key){
let [,action,num]=key.match(/^([a-zA-Z]+)(\d*)$/),i=Number(num);
switch(action){
case 'listen':toggleSound();break;
case 'previous':skipSound(-1);break;
case 'skip':skipSound(1);break;
case 'hear':if(filter===3&&rackOrder.includes(i)){focus=i;renderMap();}hearPlace(i);break;
case 'pickFile':{const f=el('trackFile'),k=trackAt().song;f.value='';f.onchange=()=>{if(!f.files[0])return;if(files[k])URL.revokeObjectURL(files[k].url);files[k]={url:URL.createObjectURL(f.files[0])};if(trackAt().song===k)clipQueue(deck.queue,deck.i,deck.source,true)};f.click();break}
case 'wordCloud':cloud();break;
case 'word':displayWord(i);break;
case 'keywordSong':playWord(i);break;
case 'removeShare':window.removeContribution?.(focus);break;
case 'wordPlace':close();if(lyricAt(i)){filter=1;zoomLevel=1;focus=i;renderMap();go('explore')}break;
case 'lyricCue':{
 const offset=lyricAt(focus)?.times[i]??guestPins.get(focus)?.cue;
 if(offset!=null)clipQueue([{...station(focus),offset}],0,'cue',true);
 break
}
case 'rank':{
 const route=rankings(dayKey())[i],newRoute=asRoute(route);
 rememberDraft();data.previousDay=copy(daily);
 const edition={day:dayKey(),batch:i,name:route[0],path:route[1].slice(),mode:route[2],personal:true,
  order:fillEdition(route[1],daily.order)};
 rackOrder.splice(0,rackOrder.length,...edition.order);edition.order=rackOrder;daily=data.daily=edition;
 filter=3;zoomLevel=1;focus=rackOrder[0];rack.scrollLeft=0;
 renderRack();setDraft(newRoute);if(!['正在播放','加载中'].includes(deck.state))clipQueue(draft.points,0,'draft');break
}
case 'listenEdition':listenAt(rackOrder.map(station),0,'edition');break;
case 'listenDay':if(daily.path.length)clipQueue(dailyQueue(),0,'daily',true);break;
case 'listenDraft':{
 const matches=draft.points.length===daily.path.length&&draft.points.every((p,k)=>p.id===daily.path[k]&&p.song===p.id);
 if(matches)showDaily();else{filter=0;focus=mapIds().includes(draft.points[0].id)?draft.points[0].id:focus;renderMap();go('explore')}
 clipQueue(draft.points,0,matches?'daily':'draft',true);break
}
case 'music':openMusic(false);break;
case 'chooseMusic':openMusic(true);break;
case 'returnNode':editPoint(pending.i,pending.p);break;
case 'dailyPick':showDaily(i);break;
case 'viewDay':showDaily();break;
case 'restoreDraft':if(data.beforeDaily){const prev=data.beforeDaily;data.beforeDaily=draft;draft=prev;refresh();go('trips')}break;
case 'mix':nextEdition(dayKey(),daily.batch+1);break;
case 'undoMix':if(validDaily(data.previousDay,daily.day))nextEdition(daily.day,0,true);break;
case 'toggleStop':toggleStop(i);break;
case 'dayMode':daily.mode=i;save();renderMap();break;
case 'dayReverse':daily.path.reverse();focus=daily.path[0]??focus;save();updateNumbers();syncQueue();renderMap();break;
case 'dayEdit':if(daily.path.length>=2)beginEditor(dailyRoute(),true);break;
case 'useDay':if(daily.path.length>=2){setDraft(dailyRoute());toast('已生成行程，可继续调整歌曲和播放节点')}break;
case 'pick':pick(i);break;
case 'like':{let saved=data.likes.includes(i);data.likes=saved?data.likes.filter(k=>k!==i):[i,...data.likes];refresh();toast(saved?'已取消收藏':'地点已收藏');break}
case 'map':go('explore');break;
case 'trips':go('trips');break;
case 'likes':case 'stamps':close();category=action==='likes'?1:2;renderCollection();go('collection');break;
case 'expandPlaces':expandedPlaces=!expandedPlaces;renderMap();el('story').querySelector('.modeSwitch')?.focus?.({preventScroll:true});break;
case 'filter':filter=i;focus=filtered()[0];zoomLevel=1;renderMap();break;
case 'pin':if(filtered().includes(i)){focus=i;renderMap()}break;
case 'zin':case 'zout':zoomLevel=Math.max(1.001,Math.min(5,((filter===3||filter===1)&&zoomLevel===1?baseZoom:zoomLevel)+(action==='zin'?1:-1)));renderMap();break;
case 'rockWalk':rememberDraft();setDraft({name:'北京摇滚圣地巡礼',points:rockWalk.map(station),mode:1});break;
case 'tour':{const tour=pilgrimageRoute();if(tour.points.length>1){rememberDraft();setDraft(tour)}break}
case 'add':if(!draft.points.some(p=>p.id===i)){if(draft.name==='歌里的北京 · 音乐圣地巡礼'&&!pilgrimIds().includes(i))draft.name='歌里的北京 · 自选路线';draft.points.push(station(i));refresh();toast('已加入「'+draft.name+'」')}else toast('这站已在行程中，可点开设置歌曲');go('trips');break;
case 'mode':draft.mode=i;refresh();break;
case 'preset':setDraft(presets[i]);break;
case 'new':beginEditor({name:'我的北京行程',mode:draft.mode,points:[]});break;
case 'edit':beginEditor(draft);break;
case 'direct':editor=copy(draft);editPoint(i);break;
case 'em':capture();editor.mode=i;editScreen();break;
case 'saveEdit':applyEditor();break;
case 'addpoint':editor=copy(draft);choose();break;
case 'choose':choose();break;
case 'contribute':window.openContribution?.(true);break;
case 'insert':editPoint(editor.points.length,station(i));break;
case 'editpoint':if(editor&&!el('nodeForm'))editPoint(i);break;
case 'backedit':editScreen();break;
case 'remove':editor.points.splice(pending.i,1);editScreen();break;
case 'undo':case 'reverse':case 'empty':capture();if(action==='undo')editor.points.pop();else if(action==='reverse')editor.points.reverse();else editor.points=[];editScreen();break;
case 'close':close();break;
case 'saveRoute':{let k=data.routes.findIndex(r=>JSON.stringify(r)===JSON.stringify(draft));if(k<0)data.routes.unshift(copy(draft));else data.routes.splice(k,1);refresh();toast(k<0?'路线已收藏':'已取消收藏路线');break}
case 'cat':category=[1,2,3].includes(i)?i:1;renderCollection();break;
case 'load':setDraft((category===1?data.routes:data.history)[i]);break;
case 'stamp':{const p=data.stamps[i];modal(p.name,'<div class="coverTitle">'+cover(p.song)+'<div><small>'+escapeText(p.date)+' · 模拟到访</small><h3>'+tracks[p.song][0]+' · '+tracks[p.song][1]+'</h3>'+btn('markSong','在网易云音乐查看','link')+'</div></div>');sheet.querySelector('[data-go="markSong"]').outerHTML='<a target="_blank" rel="noopener" href="'+songLink(p.song)+'">在网易云音乐查看</a>';break}
case 'start':start();break;
case 'file':{const f=el('file'),id=draft.points[i].song;f.onchange=()=>{if(!f.files[0])return;if(files[id])URL.revokeObjectURL(files[id].url);files[id]={url:URL.createObjectURL(f.files[0])};start()};f.click();break}
case 'play':deck.audio?.pause();journey={visited:new Set()};visit(0);break;
case 'visit':chooseStop(i);break;
case 'goStop':if(journey&&draft.points[i]){journey.visited.add(journey.index);visit(i)}break;
case 'dropStop':changeStop(i);break;
case 'undoStop':changeStop(0,true);break;
case 'pause':pauseStation();break;
case 'repeat':resumeStation();break;
case 'forward':forward();break
}}
document.addEventListener('click',e=>{
if(journey&&e.target.closest('.stopList summary'))el('stopChoice').textContent='';
if(journey&&e.target.closest('a')){pauseStation();return}
const b=e.target.closest('button[data-go]');if(b){act(b.dataset.go);return}
const map=e.target.closest('.map.pick');if(!map||!editor||el('nodeForm')||e.target.closest('cite'))return;
const r=map.getBoundingClientRect(),x=100*(e.clientX-r.left)/r.width,y=100*(e.clientY-r.top)/r.height;
editPoint(editor.points.length,{x,y,id:'custom'+Date.now(),song:0,name:'音乐地点 '+(editor.points.length+1),lead:0,offset:0})
});
const streamFor=id=>'https://music.163.com/song/media/outer/url?id='+tracks[id][5]+'.mp3';
const wave='<span class="meter" aria-hidden="true">'+[7,14,21,11,17,8].map(v=>'<i style="height:'+v+'px"></i>').join('')+'</span>';
const icon=kind=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="'+({play:'M6 3v18l15-9Z',pause:'M5 4h5v16H5ZM14 4h5v16h-5Z',prev:'M4 4h3v16H4Zm15 0L7 12l12 8Z',next:'M17 4h3v16h-3ZM5 4l12 8-12 8Z'}[kind])+'"/></svg>';
const deck={queue:[],i:0,state:'待播放',audio:null,source:'daily',failed:false};
function trackAt(){return deck.queue[deck.i]}
function clipQueue(list,index=0,source='daily',play=false){
 if(!list.length)return;
 const old=deck.audio;deck.audio=null;if(old){old.pause();old.removeAttribute('src');old.load?.()}
 deck.queue=copy(list);deck.i=index;deck.source=source;deck.state='待播放';deck.failed=false;
 renderSound();if(play)toggleSound()
}
function dailyQueue(){return (daily.path.length?daily.path:rackOrder).map(station)}
function syncQueue(){
 if(deck.source!=='daily')return;
 const q=dailyQueue(),old=trackAt(),j=q.findIndex(p=>p.id===old?.id);
 if(j>=0){deck.queue=q;deck.i=j;renderSound()}else clipQueue(q)
}
function tickSound(){
 const a=deck.audio,t=a?.currentTime||0,d=a?.duration||0;
 const slider=el('seek');if(!slider)return;
 slider.disabled=!(d>0&&Number.isFinite(d));slider.max=slider.disabled?1:d;slider.value=t;
 slider.style.setProperty('--done',(slider.disabled?0:100*t/d)+'%');
 el('elapsed').textContent=clock(Math.floor(t));el('duration').textContent=slider.disabled?'–:––':clock(Math.floor(d))
}
function renderSound(){
 const pt=trackAt();if(!pt||!el('headsUp'))return;
 const a=tracks[pt.song],on=deck.state==='正在播放',count=digits(deck.i+1)+' <span>/ '+digits(deck.queue.length)+'</span>';
 const toggle=btn('listen',icon(on||deck.state==='加载中'?'pause':'play'),'audioButton toggle','aria-label="'+(on?'暂停':deck.state==='加载中'?'取消加载':'播放')+'"');
 const title='<b>'+a[0]+'</b><span class="artist">'+a[1]+'</span>';
 el('headsUp').innerHTML='<div class="nowTitle">'+wave+toggle+'<span class="soundStatus" role="status">'+deck.state+'</span>'+title+(pt.name?'<span class="place">'+escapeText(pt.name)+'</span>':'')+'</div><i></i><div class="folio" aria-label="播放进度">'+count+'</div>'+btn('skip',icon('next'),'audioButton','aria-label="下一首"');
 el('mapPlayer').innerHTML='<div class="miniRow">'+cover(pt.song)+'<div class="miniName">'+title+'</div><div class="transport">'+btn('previous',icon('prev'),'audioButton','aria-label="上一首"')+toggle+btn('skip',icon('next'),'audioButton','aria-label="下一首"')+'</div></div><div class="seekLine"><small id="elapsed"></small><input id="seek" type="range" min="0" step=".1" aria-label="播放进度"><small id="duration"></small></div><div class="playInfo"><span>'+(deck.failed?'此曲暂无网页音源':deck.state+' · '+digits(deck.i+1)+' / '+digits(deck.queue.length))+'</span>'+btn('pickFile','本地音频','link')+'<a href="'+songLink(pt.song)+'" target="_blank" rel="noopener noreferrer">打开网易云</a></div>';
 el('seek').oninput=e=>{if(deck.audio&&Number.isFinite(deck.audio.duration))deck.audio.currentTime=Number(e.target.value);tickSound()};
 document.body.classList.toggle('isPlaying',on);tickSound();window.syncPlayerUI?.();
 for(const b of rack.querySelectorAll('.album'))b.setAttribute('aria-current',String(b.dataset.go==='dailyPick'+pt.song));
 for(const el of document.querySelectorAll('[data-listening]'))el.classList.toggle('sounding',on&&String(pt.song)===el.dataset.listening)
}
function listenAt(list,index,source){
 const now=trackAt();
 if(deck.audio&&now?.song===list[index].song&&deck.source===source&&deck.i===index&&list.length===deck.queue.length&&list.every((p,k)=>deck.queue[k].song===p.song)){toggleSound();return}
 clipQueue(list,index,source,true)
}
function skipSound(step,auto=false){
 if(!auto&&step===1&&deck.state==='正在播放'&&deck.audio&&!deck.failed){
  const elapsed=deck.audio.currentTime-(trackAt()?.offset||0);
  if(elapsed>0&&elapsed<20)noteListen(trackAt(),true);
  else if(elapsed>=60)noteListen(trackAt())
 }
 if(auto&&deck.i===deck.queue.length-1){deck.state='播放结束';renderSound();return}
 const j=(deck.i+step+deck.queue.length)%deck.queue.length;
 clipQueue(deck.queue,j,deck.source,true);const pt=trackAt();
 if(['daily','edition'].includes(deck.source)&&filter===3&&rackOrder.includes(pt.id)){focus=pt.id;renderMap()}
}
function toggleSound(){
 const p=trackAt();if(!p)return;
 if(deck.audio&&['正在播放','加载中'].includes(deck.state)){deck.audio.pause();deck.state='已暂停';renderSound();return}
 const fresh=!deck.audio||deck.failed;
 const a=fresh?new Audio():deck.audio;deck.audio=a;deck.failed=false;deck.state='加载中';renderSound();
 const state=msg=>{if(deck.audio===a&&deck.state!==msg){deck.state=msg;renderSound()}};
 const fail=()=>{if(deck.audio!==a||deck.failed||deck.state==='已暂停')return;
  deck.failed=true;state('试听受限');toast('这首歌暂时无法在网页播放，可打开网易云或选择本地音频。')};
 if(fresh){
  a.preload='metadata';a.onplaying=()=>state('正在播放');a.onwaiting=()=>{if(!a.paused&&!deck.failed)state('加载中')};
  a.onpause=()=>{if(!a.ended&&!deck.failed)state('已暂停')};
  a.ontimeupdate=()=>{if(deck.audio===a)tickSound()};
  a.onloadedmetadata=()=>{if(deck.audio!==a)return;if(p.offset>0&&p.offset<a.duration)a.currentTime=p.offset;tickSound()};
  a.onended=()=>{if(deck.audio===a){noteListen(p);skipSound(1,true)}};
  a.onerror=fail;if(!files[p.song]&&!tracks[p.song][5]){fail();return}a.src=files[p.song]?.url||streamFor(p.song)
 }
 a.play().catch(e=>{if(e?.name==='NotAllowedError')state('点击播放');else if(e?.name!=='AbortError')fail()})
}
function hearPlace(id){
 const list=filter===3&&daily.path.includes(id)?daily.path:[id];
 listenAt(list.map(station),list.indexOf(id),filter===3&&daily.path.includes(id)?'daily':'pin')
}
function cueLabel(id){
 const hit=lyricAt(id);
 if(isSleeve(id))return '<span class="cue">专辑封面 ·《他在时间门外》</span>';
 if(guestPins.has(id))return '<span class="cue">'+tracks[id][6]+'</span>';
 if(filter===1&&hit)return '<span class="cue">歌词唱到「'+hit.word+'」'+(hit.times.length>1?' · 多次出现':'')+'</span>';
 return '<span class="cue">'+(hit?clock(hit.times[0])+' · '+hit.word:tracks[id][6])+'</span>'
}
function listPlaces(){
 const a=tracks[focus],list=filtered();
 if(!list.length)return '<p class="sub">这里暂时还没有核实过的地点。</p>';
 const symbol='<svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="'+(expandedPlaces?'M0 1h16v2H0zM0 7h16v2H0zM0 13h16v2H0z':'M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z')+'"/></svg>';
 const switcher=btn('expandPlaces','<b>'+list.length+' 个音乐地点</b>'+symbol+(expandedPlaces?'收起':'展开全部'),'modeSwitch','aria-expanded="'+expandedPlaces+'" aria-controls="places"');
 return '<div class="directory'+(expandedPlaces?' open':'')+'"><div class="coverTitle">'+cover(focus)+'<div><small>'+cueLabel(focus)+'</small><h3>'+a[2]+'</h3><b>'+a[0]+' · '+a[1]+'</b></div></div>'+
 (guestPins.get(focus)?.cue!=null?'<div class="cueLinks">听众标记 '+btn('lyricCue0','▶ '+clock(guestPins.get(focus).cue),'link')+'</div>':'')+
 (filter===1&&lyricAt(focus)?'<div class="cueLinks"><span>听这一句</span>'+lyricAt(focus).times.map((t,i)=>btn('lyricCue'+i,'▶ '+clock(t),'link','aria-label="从 '+clock(t)+' 听歌词"')).join('')+'</div>':'')+
 (pinNotes.has(focus)?'<div class="pinNote">'+escapeText(pinNotes.get(focus))+(guestPins.get(focus)?.mine?btn('removeShare','撤回投稿','link'):'')+'</div>':'')+
 (filter===2&&!guestPins.has(focus)?'<div class="storytext">“'+a[8]+'”<br><small>听众记忆 · 示例</small></div>':'')+
 '<div class="actions">'+btn('hear'+focus,'试听','solid')+btn('add'+focus,'＋ 加入行程')+btn('like'+focus,data.likes.includes(focus)?'♥ 已收藏':'♡ 收藏地点')+'</div>'+
 '<div class="row dirHead">'+switcher+'</div><div class="directoryList" id="places">'+list.map(id=>btn('pin'+id,cover(id)+'<span>'+tracks[id][2]+'</span><small>'+tracks[id][0]+'</small>','dirItem'+(id===focus?' chosen':''),'aria-pressed="'+(id===focus)+'" aria-label="'+escapeText(tracks[id][2]+' · '+tracks[id][0]+'，'+tracks[id][1])+'"')).join('')+'</div>'+
 (filter===1?'<div class="tourButtons">'+btn('tour','从这里出发','outline',list.length<2?'disabled':'')+btn('rockWalk','北京摇滚巡礼 · 9 站','solid')+'</div>':'')+'</div>'
}
const words=Object.entries(window.HHPlaces.terms);
function cloud(){
 const placeIds=lyricIds();
 modal('歌词词云','<div class="cloudLayout"><div><b>唱到的地点</b><div class="placeWords">'+placeIds.map(id=>btn('wordPlace'+id,lyricAt(id).word,'wordPlace')).join('')+'</div><p class="sub">从歌单中 '+window.HHPlaces.total+' 首有歌词的歌曲里提取意象，数字代表匹配的歌曲数。</p><div class="cloudWords">'+words.map(([word,rows],i)=>btn('word'+i,word+'<sup>'+rows.length+'</sup>','cloudWord','style="font-size:'+Math.round(14+19*Math.sqrt(rows.length/words[0][1].length))+'px"')).join('')+'</div></div><div id="cloudSongs"></div></div>');
 displayWord(0)
}
function displayWord(i){
 const [word,rows]=words[i];document.querySelectorAll('.cloudWord').forEach(b=>b.classList.toggle('sel',b.dataset.go==='word'+i));
 el('cloudSongs').innerHTML='<b>'+word+' · '+rows.length+' 首</b><div class="cloudList">'+rows.map(([raw,at],n)=>{
 const k=bySong.get(raw);return k===undefined?'':btn('keywordSong'+n,'<em>'+clock(at)+'</em><b>'+tracks[k][0]+'<small>'+tracks[k][1]+'</small></b>'+icon('play'),'songrow')
 }).join('')+'</div>';el('cloudSongs').dataset.word=i
}
function playWord(n){
 const [word,rows]=words[+el('cloudSongs').dataset.word];close();
 const q=rows.map(([id,offset])=>({song:bySong.get(id),name:word,offset}));clipQueue(q,n,'words',true);go('explore')
}

clipQueue(rackOrder.map(station),0,'edition');
renderMap();renderTrip();renderCollection();
if(new URLSearchParams(window.location?.search||'').get('view')==='pilgrimage')act('filter1');
