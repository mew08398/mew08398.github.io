// ===== CÔNG TẮC: phần xem khi mất mạng. Trang bị lỗi vì phần này thì đổi true thành false rồi đăng. KHÔNG xóa và không đổi tên tệp này. =====
const BAT=true;
// Cách làm: README, phần "Cài như app và xem khi mất mạng". Quy tắc gốc: có mạng thì luôn lấy bản trên mạng trước,
// bản lưu trên máy chỉ dùng khi mạng hỏng hoặc quá chậm. Nhờ vậy không ai đang có mạng mà bị giữ ở bản cũ.
const KHO={trang:'meo-trang-1',tep:'meo-tep-1',anh:'meo-anh-1'},CUA_MINH=/^meo-(trang|tep|anh)-/;
if(!BAT){
  // Tắt: xóa mọi bản lưu rồi tự gỡ khỏi máy người xem. Hộ chiếu nằm ở localStorage nên không bị đụng tới
  self.addEventListener('install',()=>self.skipWaiting());
  self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(CUA_MINH.test(k))await caches.delete(k);await self.registration.unregister()})()));
}else{
// Trang lưu sẵn sau lần xem đầu, theo ngôn ngữ. Trang khác được lưu khi khách mở, không cần khai báo ở đâu
const CHINH={vi:['/','/su-kien/','/di-lai/','/cam-nang/','/ho-chieu/'],en:['/en/','/en/events/','/en/getting-around/','/en/guide/','/en/passport/','/']};
const MAT='/mat-mang.html';
// Không bao giờ đụng tới: báo cáo có mật khẩu, khung đếm lượt xem. Google Analytics, thời tiết, bản đồ là trang khác nên cũng không đụng
const BO=/^\/hoi-vien-vip(\/|$)|^\/bao-cao(\/|$)|^\/nguon\/luot-xem|^\/sw\.js$/;
const HASH=/^\?v=[0-9a-f]{8}$/;                 // mã phiên bản do build.js tạo
const CHO={trang:4000,json:4000,tep:3000,anh:3000,gan:8000}; // mili giây chờ mạng khi đã có bản lưu
const GIU={trang:60,anh:80,ban:3};              // số trang, số ảnh, số phiên bản của mỗi tệp được giữ
const LAU=6*36e5;                               // làm mới các trang lưu sẵn nhiều nhất 6 giờ một lần
const nghi=ms=>new Promise(r=>setTimeout(r,ms));
let yeu=0;                                      // lần gần nhất mạng hỏng hoặc quá chậm

const loaiCua=(u,r)=>{const m=/\.(\w+)$/.exec(u.pathname),d=m&&m[1].toLowerCase();
  if(r&&r.mode==='navigate'||!d||d==='html')return'trang';
  return/^(js|css|json|woff2?|webmanifest)$/.test(d)?'tep':/^(webp|png|jpe?g|svg|gif|avif|ico)$/.test(d)?'anh':null};
// Trang và dữ liệu lưu theo đường dẫn, bỏ phần ?b=, ?loai=. Tệp và ảnh lưu kèm ?v=
const laJson=u=>/\.json$/.test(u.pathname);
const khoa=(u,loai)=>loai==='trang'?u.pathname.replace(/index\.html$/,''):laJson(u)?u.pathname:u.pathname+u.search;
const cat=async(loai,k,p)=>{
  const b=await p.blob(),h=new Headers(p.headers);h.delete('content-encoding');h.delete('content-length');h.set('x-luu-luc',Date.now());
  try{await(await caches.open(KHO[loai])).put(k,new Response(b,{headers:h}))}
  catch{await caches.delete(KHO.anh)}}; // hết chỗ trên máy: bỏ ảnh trước
const luuDuoc=(p,loai)=>p.ok&&p.status===200&&p.type==='basic'&&!p.redirected&&(loai!=='trang'||/text\/html/.test(p.headers.get('content-type')));

// Hỏi mạng. Trang và tệp không có mã phiên bản thì luôn hỏi máy chủ xem có bản mới không, để không lẫn bản cũ trong bộ nhớ tạm 10 phút
const lay=(r,u,loai)=>{
  if(r.cache==='force-cache')return fetch(r); // nút Back
  if(r.mode==='navigate')return fetch(u.href,{cache:r.cache==='reload'?'reload':'no-cache',redirect:'manual',credentials:'same-origin'});
  return r.cache==='default'&&loai!=='anh'&&!HASH.test(u.search)?fetch(r,{cache:'no-cache'}):fetch(r)};

// Không có đúng bản cần: lấy phiên bản khác của cùng tệp, cỡ khác của cùng ảnh, hoặc trang thiếu dấu / ở cuối
const tuongTu=async(kho,u,loai)=>{
  if(loai==='trang')return u.pathname.endsWith('/')?undefined:kho.match(u.pathname+'/');
  const goc=p=>loai==='anh'?p.replace(/(-nho|-vua)?(\.\w+)$/,'$2'):p;
  const ds=(await kho.keys()).filter(x=>goc(new URL(x.url).pathname)===goc(u.pathname));
  return ds.length?kho.match(ds[ds.length-1]):undefined};
const TRONG=()=>new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><path fill="#e6ebed" d="M0 0h4v3H0z"/></svg>',{headers:{'content-type':'image/svg+xml'}});
const nhan=async(id,tin)=>{if(!id)return;for(let i=0;i<20;i++){const c=await self.clients.get(id);if(c)return c.postMessage(tin);await nghi(250)}};
// Trả bản lưu. Trang được đánh dấu giờ lưu bằng thẻ meta, dữ liệu thì báo cho trang đang mở, để ngoai-tuyen.js nói rõ với khách
const tuKho=async(p,loai,e,u)=>{
  const luc=+p.headers.get('x-luu-luc')||0;
  if(loai==='trang'){const s=await p.text();return new Response(s.replace('</head>',`<meta name="ban-luu" content="${luc}" data-ma="${(p.headers.get('etag')||'').replace(/[^\w-]/g,'')}"></head>`),{headers:p.headers})}
  if(laJson(u))e.waitUntil(nhan(e.clientId,{meo:'du-lieu-cu',luc}));
  return p};

const tra=async(e,r,u,loai)=>{
  const kho=await caches.open(KHO[loai]),k=khoa(u,loai),json=laJson(u),dung=await kho.match(k),cu=dung||await tuongTu(kho,u,loai);
  const mang=lay(r,u,loai),vuaYeu=Date.now()-yeu<15000;
  const cho=dung?vuaYeu?HASH.test(u.search)?0:1500:json?CHO.json:CHO[loai]:CHO.gan;
  const kq=await Promise.race([mang.then(p=>p.status>=500&&cu?{hong:true}:{p},()=>({hong:true})),...(cu?[nghi(cho).then(()=>({cham:true}))]:[])]);
  if(kq.p){const p=kq.p;
    if(luuDuoc(p,loai))e.waitUntil(cat(loai,k,p.clone()).catch(()=>{}));
    else if(p.status===404||p.status===410)e.waitUntil(kho.delete(k));
    return p}
  yeu=Date.now();
  // Mạng chậm: đưa bản lưu ngay, bản mới về sau thì lưu lại và báo cho khách
  if(kq.cham)e.waitUntil(mang.then(async p=>{if(!luuDuoc(p,loai))return;
    const so=loai==='trang'||json,truoc=so&&dung&&await(await kho.match(k))?.text();await cat(loai,k,p);
    if(so&&truoc!==await(await kho.match(k))?.text())await nhan(e.resultingClientId||e.clientId,{meo:'ban-moi'})}).catch(()=>{}));
  else mang.catch(()=>{});
  if(cu)return tuKho(cu,loai,e,u);
  if(r.mode==='navigate'){const m=await kho.match(MAT);if(m)return m}
  if(loai==='anh')return TRONG();
  return Response.error()};

self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||BO.test(u.pathname)||r.destination==='iframe'||r.headers.has('range')||r.cache==='only-if-cached')return;
  const loai=loaiCua(u,r);if(loai)e.respondWith(tra(e,r,u,loai).catch(()=>fetch(r)))});

// ---- Lưu sẵn. Danh sách tệp tự đọc từ HTML, CSS, JS của từng trang, không phải khai báo
const lo=async(u,loai)=>{ // tải và lưu một địa chỉ, trả về chữ bên trong
  const k=khoa(u,loai),co=await(await caches.open(KHO[loai])).match(k);
  if(co&&HASH.test(u.search))return co.text();
  const p=await fetch(u.href,{cache:'no-cache',credentials:'same-origin',priority:'low'});if(!luuDuoc(p,loai))return'';
  const c=p.clone();await cat(loai,k,p);return c.text()};
const tepTrong=(s,goc,kieu)=>{const ra=new Set(),them=(x,g)=>{try{const u=new URL(x,g);if(u.origin===location.origin&&!BO.test(u.pathname)&&!/\/nguon\/(build|kiem)/.test(u.pathname))ra.add(u.href)}catch{}};
  if(kieu==='html')for(const m of s.matchAll(/="([^"<>]*\.(?:js|css|webmanifest)(?:\?[^"]*)?)"/g))m[1].split(' ').forEach(x=>them(x,goc));
  if(kieu==='css')for(const m of s.matchAll(/url\(["']?([^"')]+\.woff2)/g))them(m[1],goc);
  if(kieu==='js')for(const m of s.matchAll(/['"`]\/?((?:[\w-]+\/)*[\w-]+\.json|(?:[\w-]+\/)+[\w-]+\.(?:js|css))(?=['"`?])/g))them('/'+m[1],location.origin);
  return[...ra]};
const luuTrang=async(duong,xong)=>{
  const u=new URL(duong,location.origin),p=await fetch(u.href,{cache:'no-cache',credentials:'same-origin',priority:'low'});if(!luuDuoc(p,'trang'))return;
  const s=await p.clone().text(),cho=tepTrong(s,u.href,'html');for(const m of s.matchAll(/src="([^"]*meo-sieu-quay-nho\.webp[^"]*)"/g))cho.push(new URL(m[1],u).href);
  // Tệp xong hết rồi mới lưu trang, để bản lưu không bao giờ thiếu tệp
  const chay=async()=>{for(let x;x=cho.shift();){if(xong.has(x))continue;xong.add(x);const v=new URL(x),l=loaiCua(v);if(!l||l==='trang')continue;
    const chu=await lo(v,l),d=/\.(css|js)$/.exec(v.pathname);if(d)cho.push(...tepTrong(chu,v.href,d[1]))}};
  await Promise.all([1,2,3,4].map(chay));await chay();await cat('trang',khoa(u,'trang'),p)};
const don=async()=>{
  const t=await caches.open(KHO.tep),nhom={};for(const r of await t.keys())(nhom[new URL(r.url).pathname]||=[]).push(r);
  for(const ds of Object.values(nhom))for(const r of ds.slice(0,-GIU.ban))await t.delete(r);
  for(const l of['anh','trang']){const k=await caches.open(KHO[l]),ds=(await k.keys()).filter(r=>![MAT,...CHINH.vi,...CHINH.en].includes(new URL(r.url).pathname));for(const r of ds.slice(0,-GIU[l]))await k.delete(r)}};
let dangGiu=Promise.resolve();
const giu=async d=>{
  // Lần đầu: trang đang mở tải trước khi có phần này, nên lưu lại từ bộ nhớ tạm của trình duyệt, không tốn thêm mạng
  for(const x of[d.trang,...(d.tep||[])]){const u=new URL(x,location.origin);if(u.origin!==location.origin||BO.test(u.pathname))continue;const l=loaiCua(u);if(!l)continue;
    const k=khoa(u,l);if(await(await caches.open(KHO[l])).match(k))continue;try{const p=await fetch(u.href,{credentials:'same-origin'});if(luuDuoc(p,l))await cat(l,k,p)}catch{}}
  const nn=d.nn==='en'?'en':'vi',t=await caches.open(KHO.tep),moc='/~luu-san-'+nn,co=await t.match(moc);
  if(!d.nhe&&!(co&&Date.now()-await co.text()<LAU)){const xong=new Set();await luuTrang(MAT,xong);for(const p of CHINH[nn])await luuTrang(p,xong);await t.put(moc,new Response(String(Date.now())))}
  await don()};
self.addEventListener('message',e=>{const d=e.data||{},tl=x=>e.ports[0]&&e.ports[0].postMessage(x);
  if(d.meo==='giu')e.waitUntil(dangGiu=dangGiu.then(()=>giu(d)).then(()=>tl({xong:true}),()=>tl({hong:true})));
  // Khách quay lại trang đã mở từ lâu: tải bản mới về kho, trang tự so
  if(d.meo==='xem-moi')e.waitUntil((async()=>{try{const u=new URL(d.trang,location.origin);if(!BO.test(u.pathname))await luuTrang(u.pathname,new Set());tl({xong:true})}catch{tl({hong:true})}})())});
self.addEventListener('install',e=>e.waitUntil((async()=>{await luuTrang(MAT,new Set());await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(CUA_MINH.test(k)&&!Object.values(KHO).includes(k))await caches.delete(k);await self.clients.claim()})()));
}
