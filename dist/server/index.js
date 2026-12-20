const json=(obj,status=200)=>Response.json(obj,{status,headers:{'Cache-Control':'private, no-store'}});
const fields=['place','song','artist','kind','note'];
const norm=t=>t.normalize('NFKC').replace(/\s+/gu,'').toLowerCase();
const readColumns='id,place,x,y,song,artist,netease,kind,note,cue,created';
async function contributions(request,env,path){
 const author=request.headers.get('oai-authenticated-user-id');
 if(!author)return json({error:'请先登录，再查看或添加音乐地点。'},401);
 const store=env.DB;
 const reviewer=!!env.ATLAS_REVIEWER_EMAIL&&request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()===env.ATLAS_REVIEWER_EMAIL;

 if(path==='/api/places'&&request.method==='GET'){
  const rows=await store.prepare('SELECT '+readColumns+",author=? AS mine FROM contributions WHERE status='approved' ORDER BY id DESC LIMIT 1000" ).bind(author).all();
  const inbox=await store.prepare("SELECT author=? AS mine,status,"+readColumns+" FROM contributions WHERE (author=? AND status!='approved') OR (?=1 AND status='pending') ORDER BY id DESC LIMIT 500").bind(author,author,reviewer?1:0).all();
  return json({places:rows.results,submissions:inbox.results,reviewer:!!reviewer})
 }
 const origin=request.headers.get('Origin');
 if(request.headers.get('X-Atlas')!=='1'||(origin&&origin!==new URL(request.url).origin))return json({error:'请从站内提交。'},403);
 if(request.method==='PATCH'&&/^\/api\/places\/\d+$/.test(path)){
  if(!reviewer)return json({error:'只有站点所有者可以审核。'},403);
  const id=Number(path.split('/').pop());
  const {status}=await request.json().catch(()=>null)||{};
  if(!['approved','rejected'].includes(status))return json({error:'请选择审核结果。'},400);
  const sql=status==='approved'?"UPDATE contributions SET status='approved' WHERE id=? AND status='pending' RETURNING id":"UPDATE contributions SET status='rejected',unique_point='rejected:'||id WHERE id=? AND status='pending' RETURNING id";
  const row=await store.prepare(sql).bind(id).first();
  return row?json({ok:true}):json({error:'这条投稿已经处理或撤回。'},409)
 }
 if(request.method==='DELETE'&&/^\/api\/places\/\d+$/.test(path)){
  const row=await store.prepare('DELETE FROM contributions WHERE id=? AND author=? RETURNING id').bind(Number(path.split('/').pop()),author).first();
  return row?json({ok:true}):json({error:'投稿不存在，或不是你的投稿。'},404)
 }
 if(request.method!=='POST'||path!=='/api/places')return json({error:'不支持的操作。'},405);
 if(!request.headers.get('Content-Type')?.startsWith('application/json')||Number(request.headers.get('Content-Length'))>8192)return json({error:'请检查投稿内容。'},400);
 const data=await request.json().catch(()=>null);
 if(!data||fields.some((f,i)=>typeof data[f]!=='string'||!data[f].trim()||data[f].length>[48,100,80,12,140][i]||/[<>\u0000-\u001f]/u.test(data[f])))return json({error:'请检查地点、歌曲和关联说明，避免特殊字符。'},400);
 const [place,song,artist,kind,note]=fields.map(f=>data[f].trim());
 const {x,y,netease=null,cue=null}=data;
 if(![x,y].every(n=>Number.isFinite(n)&&n>=0&&n<=100)||!['歌词提到','专辑封面','音乐人足迹','演出场地','音乐记忆'].includes(kind)||
    (cue!==null&&(kind!=='歌词提到'||!Number.isInteger(cue)||cue<0||cue>3600))||
    (netease!==null&&(!Number.isSafeInteger(netease)||netease<1||netease>999999999999)))return json({error:'请检查选点、歌曲 ID 和时间。'},400);
 const key=JSON.stringify([place,song,artist].map(norm));
 const record=await store.prepare('INSERT INTO contributions (author,unique_point,place,x,y,song,artist,netease,kind,note,cue,created,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(unique_point) DO NOTHING RETURNING '+readColumns).bind(author,key,place,x,y,song,artist,netease,kind,note,cue,Date.now(),'pending').first();
 if(!record)return json({error:'这个地点已有这首歌，或正在审核中。'},409);
 return json({record:{...record,mine:1,status:'pending'}},201)
}
// Saved credentials belong to the signed-in Site user. Bind the authenticated
// encryption to that user so a record cannot be transferred between accounts.
const bytes=new TextEncoder();
const unpack=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pack=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
async function credentials(env,owner,input){
 const key=await crypto.subtle.importKey('raw',unpack(env.ATLAS_SETTINGS_KEY),'AES-GCM',false,['encrypt','decrypt']);
 const additionalData=bytes.encode('atlas-map-v1:'+owner);
 if(input){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData},key,bytes.encode(JSON.stringify(input)));
  await env.DB.prepare('INSERT INTO map_connections(owner,sealed) VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET sealed=excluded.sealed').bind(owner,pack(iv)+'.'+pack(sealed)).run();
  return input
 }
 const row=await env.DB.prepare('SELECT sealed FROM map_connections WHERE owner=?').bind(owner).first();
 if(!row)return null;
 const [iv,data]=row.sealed.split('.');
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:unpack(iv),additionalData},key,unpack(data));
 return JSON.parse(new TextDecoder().decode(plain))
}
const fieldOK=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{16,128}$/.test(s);
async function amap(request,env){
 const owner=request.headers.get('oai-authenticated-user-id');
 if(!owner)return json({error:'请先登录。'},401);
 const url=new URL(request.url),origin=request.headers.get('Origin'),site=request.headers.get('Sec-Fetch-Site');
 if((origin&&origin!==url.origin)||(site&&site!=='same-origin'&&site!=='none'))return json({error:'请从站内操作。'},403);
 if(url.pathname==='/api/map-connection'){
  if(request.headers.get('X-Atlas')!=='1')return json({error:'请从站内操作。'},403);
  if(request.method==='DELETE'){
   await env.DB.prepare('DELETE FROM map_connections WHERE owner=?').bind(owner).run();
   return json({ok:true})
  }
  if(request.method==='PUT'){
   if(!request.headers.get('Content-Type')?.startsWith('application/json')||Number(request.headers.get('Content-Length'))>1024)return json({error:'请检查密钥格式。'},400);
   const {key,code}=await request.json().catch(()=>null)||{};
   if(!fieldOK(key)||!fieldOK(code)||key===code)return json({error:'请核对 Key 和安全密钥。'},400);
   await credentials(env,owner,{key,code});
   return json({ok:true})
  }
  if(request.method!=='GET')return json({error:'不支持的操作。'},405);
  const saved=await credentials(env,owner);
  return json({key:saved?.key??null})
 }
 // Relay only the AMap services used by the map SDK, without forwarding
 // browser cookies, Site authentication headers, or upstream redirects.
 const path=url.pathname.slice('/_AMapService'.length);
 if(!/^\/v[345]\/(?:direction\/(?:walking|bicycling|riding)|assistant\/coordinate\/convert|place\/(?:text|around|detail|polygon)|geocode\/(?:geo|regeo)|config\/district|ip|position\/ip|map\/styles|assistant\/inputtips)\/?$/.test(path))return json({error:'不支持的地图服务。'},404);
 if(!['GET','POST'].includes(request.method))return json({error:'不支持的操作。'},405);
 const saved=await credentials(env,owner);
 if(!saved)return json({error:'请先连接高德。'},403);
 const params=url.searchParams;
 if(params.has('callback')&&!/^[a-zA-Z_$][\w$.]{0,127}$/.test(params.get('callback')))return json({error:'无效回调。'},400);
 let body;
 if(request.method==='POST'){
  if(!request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')||Number(request.headers.get('Content-Length'))>32768)return json({error:'不支持的地图请求。'},400);
  body=new URLSearchParams(await request.text());
  if(body.toString().length>32768)return json({error:'请求过长。'},400)
 }
 for(const args of [params,body]){
  if(!args)continue;
  for(const name of [...args.keys()]){
   if(name.toLowerCase()==='jscode')args.delete(name);
   if(name.toLowerCase()==='key'){
    if(args.getAll(name).some(v=>v!==saved.key))return json({error:'密钥已更换，请刷新。'},403);
    args.delete(name)
   }
  }
 }
 params.set('key',saved.key);params.set('jscode',saved.code);
 const host=path.startsWith('/v4/map/styles')?'webapi.amap.com':'restapi.amap.com';
 const res=await fetch('https://'+host+path+'?'+params,{method:request.method,body,redirect:'manual',headers:{Referer:url.origin+'/' }});
 if(!res.ok)return json({error:'高德服务暂不可用。'},502);
 const text=await res.text();
 if(text.includes(saved.code))return json({error:'地图服务响应异常。'},502);
 const javascript=params.has('callback')||/javascript/i.test(res.headers.get('Content-Type')||'');
 return new Response(text,{headers:{'Content-Type':javascript?'application/javascript; charset=utf-8':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'}})
}
export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(path==='/api/map-connection'||path.startsWith('/_AMapService/')){
   try{return await amap(request,env)}catch{return json({error:'暂时无法读取或更新高德连接，请稍后重试。'},503)}
  }
  if(path==='/api/places'||path.startsWith('/api/places/')){
   try{return await contributions(request,env,path)}catch{return json({error:'暂时无法保存或读取投稿，请稍后重试。'},503)}
  }
  return env.ASSETS.fetch(request)
 }
}
