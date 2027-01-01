// Node 20+. Use a fresh private directory. Read the existing VIP password
// from protected stdin only. Never commit raw source, credentials or reports.
// node sync.cjs source.json lich-meta.json vault.json
// Publish ONLY lich-meta.next.json as hoi-vien-vip/lich-meta.json.
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const json=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const canonical=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const digest=x=>crypto.createHash('sha256').update(canonical(x)).digest('hex');
const validDay=d=>/^20\d\d-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
function validate(s){
 assert(s?.meta&&Array.isArray(s.suKien)&&s.suKien.length>0&&s.meta.total===s.suKien.length,'Incomplete calendar');
 assert(s.meta.timezone==='Asia/Ho_Chi_Minh'&&typeof s.meta.updatedAt==='string'&&s.meta.updatedAt.trim(),'Missing source version');
 const ids=new Set();
 for(const e of s.suKien){
  assert(e&&typeof e.tieuDeGoc==='string'&&e.tieuDeGoc.trim(),'Missing title');
  const temporary=/\b(?:check sau|note tạm|note tam)\b/iu.test([e.tieuDeGoc,e.phanLoai,e.ghiChu].join(' '));
  assert(validDay(e.ngay)||(temporary&&!e.ngay),'Invalid date');
  for(const k of ['gio','diaDiem','ghiChu'])assert(typeof e[k]==='string'||(temporary&&e[k]==null),'Invalid field '+k);
  assert((temporary&&e.phanLoai==null)||(Array.isArray(e.phanLoai)&&e.phanLoai.every(v=>typeof v==='string')),'Invalid labels');
  assert(typeof e.gioTamGiuCho==='boolean'||(temporary&&e.gioTamGiuCho==null),'Invalid time flag');
  for(const end of [e.den,e.ngayKetThuc,e.ngayDen])if(end)assert(validDay(end)&&end>=e.ngay,'Invalid end date');
  if(e.id!=null){assert(!ids.has(String(e.id)),'Duplicate ID');ids.add(String(e.id))}
 }
}
const version=s=>{
 const m=s.meta.updatedAt.match(/(\d{1,2})\/(\d{1,2})\/(20\d\d)/);
 return m?[m[3],m[2].padStart(2,'0'),m[1].padStart(2,'0')].join('-'):s.meta.updatedAt.match(/20\d\d-\d\d-\d\d/)?.[0];
};
const title=e=>e.tieuDeGoc.normalize('NFC').replace(/^(?:👌\s*|(?:VIP|FREE|Cần Vé|\[CHECK SAU[^\]]*\]|\[NOTE TẠM\])\s+)+/iu,'').toLowerCase().trim();
const identity=e=>[e.ngay,title(e)];
const body=({id,...rest})=>rest;
function changes(old,now){
 const removed=new Set(old),added=new Set(now),changed=[];
 // Sequential source numbers can change on insertion. Pair exact records first.
 for(const fn of [body,identity,e=>title(e),e=>e.diaDiem&&e.gio&&!e.gioTamGiuCho?[e.ngay,e.diaDiem,e.gio]:null]){
  const group=seq=>{const map=new Map();for(const e of seq){const v=fn(e);if(!v)continue;const id=canonical(v);map.set(id,map.has(id)?null:e)}return map};
  const a=group(removed),b=group(added);
  for(const [k,left] of a){const right=b.get(k);if(!left||!right)continue;
   removed.delete(left);added.delete(right);
   if(canonical(body(left))!==canonical(body(right)))changed.push([left,right]);
  }
 }
 const label=e=>[e.ngay,e.tieuDeGoc];
 return {total:now.length,added:[...added].map(label),edited:changed.map(pair=>pair.map(label)),removed:[...removed].map(label)};
}
const aad=Buffer.from('mew:vip:feed:2');
function open(key,file,purpose){
 const data=Buffer.from(file.data,'base64');
 const cipher=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(file.iv,'base64'));
 cipher.setAAD(purpose);cipher.setAuthTag(data.subarray(-16));
 return JSON.parse(Buffer.concat([cipher.update(data.subarray(0,-16)),cipher.final()]).toString('utf8'));
}
function build(source,live,vault,password){
 validate(source);
 assert(live.version===2&&(live.empty===true&&!live.data||!live.empty&&live.data&&live.iv),'Invalid published file');
 assert(password,'VIP access unavailable');
 const key=crypto.pbkdf2Sync(password,Buffer.from(vault.salt,'base64'),750000,32,'sha256');
 try{
  const old=live.empty?null:open(key,live,aad);
  if(!old)open(key,vault,Buffer.from('mew:vip:content:1'));
  else{
   validate(old);
   if(digest(source)===digest(old))return {report:{unchanged:true,total:source.suKien.length,added:[],edited:[],removed:[]}};
   if(version(old)&&version(source))assert(version(source)>=version(old),'Stale source');
  }
  const report=changes(old?old.suKien:[],source.suKien);
  const iv=crypto.randomBytes(12);
  const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);cipher.setAAD(aad);
  const data=Buffer.concat([cipher.update(JSON.stringify(source),'utf8'),cipher.final(),cipher.getAuthTag()]);
  const payload={version:2,iv:iv.toString('base64'),data:data.toString('base64')};
  assert.equal(digest(open(key,payload,aad)),digest(source));
  return {payload,report};
 }finally{key.fill(0)}
}
module.exports={build,validate,changes};
if(require.main===module){
 const [input,current,gate]=process.argv.slice(2);
 const {payload,report}=build(json(input),json(current),json(gate),fs.readFileSync(0,'utf8').trim());
 if(payload)fs.writeFileSync('lich-meta.next.json',JSON.stringify(payload),{flag:'wx',mode:0o600});
 console.log(JSON.stringify(report,null,2));
}
