'use strict';
(()=>{
const $=id=>document.getElementById(id),enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true}),box='mew:vip:events:1';
const from64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function to64(x){let s='';for(let i=0;i<x.length;i+=8192)s+=String.fromCharCode(...x.subarray(i,i+8192));return btoa(s)}
async function derive(pass,salt){
 const root=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:from64(salt),iterations:750000},root,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function read(key,x,purpose){
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(x.iv),additionalData:enc.encode(purpose)},key,from64(x.data));
 return JSON.parse(dec.decode(data));
}
async function seal(key,x){
 const iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(box)},key,enc.encode(JSON.stringify(x)));
 return JSON.stringify({iv:to64(iv),data:to64(new Uint8Array(data))});
}
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').trim();
const localDay=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);
function parse(s){
 const lines=s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const name=lines.find(x=>/^(?:tên sự kiện|sự kiện|tên|event)\s*[:\-]/i.test(x))||lines[0]||'';
 const where=lines.find(x=>/^(địa điểm|địa chỉ|tại|location|nơi tổ chức|📍)\s*/i.test(x))||'';
 const dates=[...s.matchAll(/\b(?:(20\d\d)-(\d{2})-(\d{2})|(\d{1,2})[./-](\d{1,2})[./-](20\d\d))\b/g)].map(m=>{
  const d=[m[1]||m[6],(m[2]||m[5]).padStart(2,'0'),(m[3]||m[4]).padStart(2,'0')].join('-');
  return Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)?d:'';
 });
 const hr=s.match(/\b([01]?\d|2[0-3])\s*(?::|h|giờ)\s*([0-5]\d)?(?!\d)/i);
 return {title:name.replace(/^(?:tên sự kiện|sự kiện|tên|event)\s*[:\-]\s*/i,'').slice(0,180),place:where.replace(/^(địa điểm|địa chỉ|tại|location|nơi tổ chức|📍)\s*[:\-]?\s*/i,'').slice(0,300),start:dates[0]||'',end:dates[1]&&dates[1]>dates[0]&&/(?:đến|tới|[-–—])\s*(?:ngày\s*)?\d{1,2}[./-]/i.test(s.replace(/\d{1,2}[./-]\d{1,2}[./-]20\d\d/,' '))?dates[1]:'',time:hr?hr[1].padStart(2,'0')+':'+(hr[2]||'00'):''};
}
const el=(tag,t='',cl='')=>{const n=document.createElement(tag);n.textContent=t;if(cl)n.className=cl;return n};
const btn=(s,f)=>{const b=el('button',s);b.type='button';b.onclick=f;return b};
const ext=(text,url)=>{const a=el('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
const vn=d=>d.split('-').reverse().join('/');
function ended(e){return (e.den||e.tu)<localDay()||Boolean(e.het&&Date.parse(e.het)<Date.now())}
function filter(data,mode,term,saved){
 const key=norm(term),today=localDay();
 return data.filter(e=>e.trang_thai!=='huy'&&e.tu&&e.ten&&(!key||norm([e.ten,e.dia_diem,e.mo_ta,e.nghe_si?.join?.(' '),e.gio].join(' ')).includes(key))&&
 (mode==='all'||(mode==='today'&&e.tu<=today&&!ended(e))||(mode==='past'&&ended(e))||(mode==='private'&&e.own)||(mode==='mine'&&saved.includes(e.id))||(mode==='next'&&!ended(e))))
 .sort((a,b)=>Number(ended(a))-Number(ended(b))||(ended(a)?-1:1)*a.tu.localeCompare(b.tu)||a.ten.localeCompare(b.ten,'vi'));
}
let session=0,timer,expire,privateMode=false;
function reset(){
 window.MewEventImport?.clear(privateMode);
 session++;clearTimeout(timer);privateMode=false;
 $('room').replaceChildren();$('room').hidden=true;$('gate').hidden=false;
 $('password').value='';$('password').type='password';$('reveal').textContent='Hiện';$('reveal').setAttribute('aria-pressed','false');
 $('error').textContent='';$('unlock').disabled=false;
}
function lock(){reset();window.scrollTo(0,0)}
function touch(){
 if(!privateMode)return;
 if(Date.now()>=expire){lock();return}
 clearTimeout(timer);expire=Date.now()+900000;timer=setTimeout(lock,900000);
}
for(const e of ['pointerdown','keydown','scroll'])document.addEventListener(e,touch,{passive:true});
document.addEventListener('visibilitychange',()=>{if(privateMode&&Date.now()>=expire)lock()});
window.addEventListener('pagehide',()=>{window.MewEventImport?.clear(true);reset()});
$('reveal').onclick=()=>{const b=$('password'),show=b.type==='password';b.type=show?'text':'password';$('reveal').textContent=show?'Ẩn':'Hiện';$('reveal').setAttribute('aria-pressed',String(show))};
$('login').onsubmit=async ev=>{
 ev.preventDefault();if($('unlock').disabled)return;
 const cur=++session;
 $('unlock').disabled=true;$('error').textContent='Đang kiểm tra…';
 let error='Chưa tải được dữ liệu. Hãy kiểm tra kết nối rồi mở lại.';
 try{
  if(!window.crypto?.subtle){error='Cần mở bằng HTTPS trên trình duyệt hỗ trợ Web Crypto.';throw Error()}
  const resp=await fetch('./vault.json',{cache:'no-store'});if(!resp.ok)throw Error();
  const v=await resp.json();if(cur!==session)return;
  const key=await derive($('password').value,v.salt);
  error='Không mở được. Kiểm tra mật khẩu rồi thử lại.';
  const content=await read(key,v,'mew:vip:content:1');
  if(cur!==session)return;
  $('password').value='';
  let record={items:[],pins:[],checks:{}},raw=null,blocked=false;
  try{raw=localStorage.getItem(box);if(raw)record=await read(key,JSON.parse(raw),box)}
  catch{blocked=true}
  if(cur!==session)return;
  error='Không khởi tạo được trang. Hãy tải lại.';
  $('room').innerHTML=content.markup;
  $('gate').hidden=true;$('room').hidden=false;privateMode=true;expire=Date.now()+900000;touch();
  init(content,key,record,raw,blocked,cur);
 }catch{if(session===cur){reset();$('error').textContent=error}}
};
function init(content,key,r,prev,blocked,cur){
 const alive=()=>session===cur;
 let feed=[],limit=9,picked='',editing='',busy=false,fetchNo=0;
 const notice=s=>{if(alive())$('notice').textContent=s};
 const all=()=>[...r.items,...feed];
 const isPinned=e=>r.pins.includes(e.id);
 const pages={calendar:'Sự kiện VIP',planner:'Kế hoạch',guide:'Sổ tay',ads:'Đo quảng cáo'};
 for(const [id,label] of Object.entries(pages))$('tabs').append(btn(label,()=>page(id)));
 function page(id){
  for(const k of [...Object.keys(pages),'editor'])$(k).hidden=k!==id;
  [...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(Object.keys(pages)[i]===id)));
  if(id==='planner')plan();
  if(id==='calendar')list();
  $('room').scrollIntoView({block:'start'});
 }
 $('lock').onclick=lock;
 async function save(mut,after){
  if(busy||!alive())return;
  if(blocked){notice('Không thể đọc kho cục bộ. Để tránh mất lịch, trang tạm khóa thao tác ghi.');return}
  busy=true;
  try{
   const copy=JSON.parse(JSON.stringify(r));mut(copy);
   const serialized=await seal(key,copy);if(!alive())return;
   if(localStorage.getItem(box)!==prev){notice('Lịch đã thay đổi ở thẻ khác. Khóa và mở lại để đọc bản mới.');return}
   localStorage.setItem(box,serialized);prev=serialized;r=copy;notice('');after();
  }catch{notice('Không lưu được trên máy. Kiểm tra dung lượng và quyền lưu của trình duyệt.')}
  finally{busy=false}
 }
 function list(){
  const data=filter(all(),$('scope').value,$('filter').value,r.pins);
  $('count').textContent=data.length?data.length+' sự kiện · '+r.items.length+' mục nhập tay':'Không có sự kiện phù hợp. Thử đổi bộ lọc hoặc dán sự kiện mới.';
  $('list').replaceChildren();
  for(const e of data.slice(0,limit)){
   const card=el('article','','paper event'),top=el('div','','badge'),body=el('details'),tools=el('div','','actions');
   top.append(el('b',e.own?'Nhập tay':'Mèo Siêu Quậy'),el('span',ended(e)?'Đã qua':e.tu<=localDay()?'Đang diễn ra':vn(e.tu)));
   card.append(top,el('h3',e.ten),el('p',[vn(e.tu)+(e.den&&e.den!==e.tu?' – '+vn(e.den):''),e.gio].filter(Boolean).join(' · '),'date'));
   if(e.dia_diem)card.append(el('p',e.dia_diem));
   if(e.mien_phi||e.gia)card.append(el('small',e.mien_phi?'Miễn phí':e.gia));
   body.append(el('summary','Xem chi tiết'),el('p',e.mo_ta||'Chưa có mô tả.','notes'));
   if(!e.own){
    for(const [name,u] of e.nguon||[])if(/^https:\/\//i.test(u))body.append(ext(name+' ↗',u),' ');
    if(e.ban_do||e.dia_diem)body.append(ext('Bản đồ ↗','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.ban_do||e.dia_diem)));
   }
   card.append(body);
   const pin=btn(isPinned(e)?'✓ Đã lưu':'＋ Lưu lịch',()=>save(x=>{x.pins=isPinned(e)?x.pins.filter(j=>j!==e.id):[...x.pins,e.id]},()=>list()));
   pin.setAttribute('aria-pressed',String(isPinned(e)));
   tools.append(pin,btn('Lên kế hoạch',()=>{picked=e.id;page('planner')}));
   if(e.own)tools.append(btn('Sửa',()=>edit(e)),btn('Xóa',()=>{
    if(!confirm('Xóa sự kiện và danh sách việc riêng của sự kiện này?'))return;
    save(x=>{x.items=x.items.filter(j=>j.id!==e.id);x.pins=x.pins.filter(j=>j!==e.id);delete x.checks[e.id]},()=>{if(picked===e.id)picked='';list()});
   }));
   card.append(tools);$('list').append(card);
  }
  $('more').hidden=data.length<=limit;
 }
 async function load(){
  const seq=++fetchNo;$('fresh').textContent='Đang lấy lịch từ Mèo Siêu Quậy…';
  try{
   const resp=await fetch('/su-kien/su-kien.json',{cache:'no-cache'});if(!resp.ok)throw Error();
   const a=await resp.json();if(!alive()||seq!==fetchNo)return;
   feed=a.su_kien.filter(e=>e.trang_thai!=='huy').map(e=>({...e,own:false}));
   $('fresh').textContent='Lịch web cập nhật '+vn(a.cap_nhat.slice(0,10))+'. Kiểm tra giờ và nơi tổ chức trước khi đi.';
  }catch{if(!alive()||seq!==fetchNo)return;$('fresh').textContent='Chưa lấy được lịch mới. Vẫn xem được lịch riêng. Bấm Cập nhật để thử lại.'}
  list();
 }
 $('filter').oninput=$('scope').onchange=()=>{limit=9;list()};$('sync').onclick=load;$('more').onclick=()=>{limit+=9;list()};
 function edit(e,auto=false){
  notice('');
  $('editform').reset();editing=e?.id||'';$('invalid').textContent='';
  $('edTitle').textContent=editing?'Sửa sự kiện':'Dán sự kiện';
  if(e)for(const [id,v] of Object.entries({title:e.ten,raw:e.mo_ta,start:e.tu,end:e.den!==e.tu?e.den:'',time:e.gio,place:e.dia_diem}))$(id).value=v||'';
  page('editor');if(!auto)$('raw').focus({preventScroll:true});
 }
 $('add').onclick=()=>edit();$('cancel').onclick=()=>page('calendar');
 function applyDraft(item,open){
  if(open){
   if(!$('editor').hidden&&['title','raw','start','end','time','place'].some(k=>$(k).value)&&!confirm('Thay nội dung đang nhập bằng bản nháp mới?'))return;
   edit(null,true);
  }
  if(item.blank)return;
  if(item.bad){$('invalid').textContent='Link chưa đầy đủ. Dán phần chữ Meta AI trả về hoặc điền thông tin bằng tay.';return}
  $('raw').value=item.raw;
  for(const [k,v] of Object.entries(item.fields))$(k).value=v;
  $('invalid').textContent=item.incomplete?'Ngày hoặc giờ chưa rõ. Kiểm tra và bổ sung trước khi lưu.':'';
  notice('Đã điền bản nháp. Kiểm tra rồi bấm Lưu sự kiện.');
 }
 function fill(force){
  const item=window.MewEventImport?.extract($('raw').value);
  if(item){
   if(editing&&!force){$('invalid').textContent='Bấm Đọc lại từ nội dung để thay thông tin hiện có.';return}
   applyDraft(item,false);return;
  }
  $('invalid').textContent='';
  const a=parse($('raw').value);
  for(const [k,v] of Object.entries(a))if(force||!$(k).value)$(k).value=v;
 }
 $('raw').oninput=e=>{if(e.inputType==='insertFromPaste'||(!editing&&e.data?.length>8))fill(false)};
 $('parse').onclick=()=>fill(true);
 $('editform').onsubmit=e=>{
  e.preventDefault();const val=k=>$(k).value.trim(),id=editing||'vip-'+crypto.randomUUID();
  const item={id,own:true,ten:val('title'),tu:val('start'),den:val('end')||val('start'),gio:val('time'),dia_diem:val('place'),mo_ta:val('raw')};
  if(!item.ten||!item.tu||item.den<item.tu){$('invalid').textContent='Kiểm tra tên và ngày kết thúc. Ngày cuối phải từ ngày bắt đầu trở đi.';return}
  if(all().some(x=>x.id!==id&&norm(x.ten)===norm(item.ten)&&x.tu===item.tu)&&!confirm('Đã có sự kiện cùng tên và ngày. Lưu thêm bản riêng?'))return;
  save(x=>{x.items=[item,...x.items.filter(j=>j.id!==id)];if(!x.pins.includes(id))x.pins.push(id)},()=>{picked=id;$('filter').value='';$('scope').value='private';limit=9;page('calendar');notice('Đã lưu trên trình duyệt này.')});
 };
 const stages=['Trước','Trong','Sau'];
 function plan(){
  const sel=$('choice');sel.replaceChildren();
  const options=filter(all(),'all','',r.pins).sort((a,b)=>Number(isPinned(b))-Number(isPinned(a)));
  for(const e of options)sel.append(new Option(vn(e.tu)+' · '+e.ten,e.id));
  if(!options.length)sel.append(new Option('Kế hoạch chung','general'));
  if(options.some(e=>e.id===picked))sel.value=picked;
  picked=sel.value;renderChecks();draft(0);
 }
 $('choice').onchange=()=>{picked=$('choice').value;renderChecks();draft(0)};
 function renderChecks(){
  const done=r.checks[picked]||[];$('checks').replaceChildren();
  $('progress').textContent='Đã xong '+done.length+'/'+content.checks.length+' việc';
  content.checks.forEach((line,i)=>{
   const b=el('input'),label=el('label');b.type='checkbox';b.checked=done.includes(i);
   b.onchange=()=>{const id=picked,checked=b.checked;b.checked=!checked;
    save(x=>{x.checks[id]=checked?[...done,i]:done.filter(j=>j!==i)},renderChecks)};
   label.append(b,el('span',line));$('checks').append(label);
  });
 }
 function draft(i){
  const e=all().find(x=>x.id===picked)||{},t=e.ten||'[tên sự kiện]',loc=e.dia_diem||'[địa điểm]',date=e.tu?vn(e.tu):'[ngày]';
  $('draft').value=[
   'Đi '+t+' lần đầu nên vào cổng nào?\n📍 '+loc+' · '+date+' · '+(e.gio||'[giờ]')+'\nMình dự định đi [phương tiện]. Bạn muốn mình kiểm tra đường đi hay chỗ ăn gần nhất?\nNguồn lịch: [nguồn]',
   'Mình vừa đến '+t+'. Lúc [giờ thực tế], cổng [tên] mất [số phút] để vào. Nếu đi cùng gia đình, bạn có thể nghỉ tại [điểm đã kiểm tra]. Bạn muốn xem khu nào tiếp theo?',
   'Sau một buổi tại '+t+', đây là ba điều mình muốn biết trước khi đi.\n1. [Giờ đến]\n2. [Khoản chi thực tế]\n3. [Cách về]\nBạn sẽ chọn trải nghiệm nào?'
  ][i];
  [...$('stages').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 }
 stages.forEach((s,i)=>$('stages').append(btn(s,()=>draft(i))));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').value);notice('Đã sao chép bản nháp.')}catch{if(alive()){$('draft').select();notice('Đã chọn bản nháp. Dùng lệnh sao chép của máy.')}}};
 function story(i){
  const [tag,title,lead,parts,links=[]]=content.guides[i],out=$('story');
  out.replaceChildren(el('div',tag,'kicker'),el('h2',title),el('p',lead,'lede'));
  for(const [h,p] of parts)out.append(el('h3',h),el('p',p));
  if(links.length){out.append(el('h3','Đọc thêm'));for(const [l,u] of links)out.append(ext(l+' ↗',u),el('br'))}
  if(i<content.guides.length-1)out.append(btn('Bài tiếp theo →',()=>{story(i+1);out.scrollIntoView()}));
  [...$('topics').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 }
 content.guides.forEach(([tag],i)=>$('topics').append(btn(tag,()=>{story(i);$('story').scrollIntoView()})));story(0);
 const cash=v=>Math.round(v).toLocaleString('vi-VN')+'đ';
 function calc(){
  const scores=['A','B'].map(n=>{
   const [spend,clicks,conversions]=[0,1,2].map(i=>$(n+i).valueAsNumber);
   const valid=[spend,clicks,conversions].every(x=>Number.isSafeInteger(x)&&x>=0)&&spend>0;
   const rate=valid&&conversions>0?spend/conversions:null;
   $('res'+n).textContent=valid?'Chi phí mỗi nhấp '+(clicks?cash(spend/clicks):'—')+' · Mỗi kết quả '+(rate===null?'—':cash(rate)):'Nhập số nguyên hợp lệ và mức chi lớn hơn 0.';
   return rate;
  });
  $('adResult').textContent=scores.includes(null)?'Cần có chi phí và ít nhất một kết quả của mỗi mẫu để so sánh.':scores[0]===scores[1]?'Hai mẫu có cùng chi phí mỗi kết quả.':'Mẫu '+(scores[0]<scores[1]?'A':'B')+' có chi phí mỗi kết quả thấp hơn. Kiểm tra chất lượng và số lượng kết quả trước khi tăng ngân sách.';
 }
 for(const n of ['A','B']){
  const box=el('div','','paper');box.append(el('h3','Mẫu '+n));
  ['Đã chi (đồng)','Lượt nhấp','Số kết quả'].forEach((t,i)=>{const l=el('label',t),input=el('input');input.type='number';input.id=n+i;input.min=0;input.oninput=calc;l.append(input);box.append(l)});
  const out=el('p');out.id='res'+n;box.append(out);$('variants').append(box);
 }
 $('example').onclick=()=>{[200000,100,4,200000,60,6].forEach((x,i)=>$((i<3?'A':'B')+i%3).value=x);calc()};
 $('example').click();page('calendar');load();
 window.MewEventImport?.connect(item=>applyDraft(item,true));
 if(blocked)notice('Trình duyệt chặn lưu hoặc lịch cũ không đọc được. Trang sẽ giữ nguyên dữ liệu cũ.');
}
})();