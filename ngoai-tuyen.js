// Cài như app và xem khi mất mạng, phần chạy trong trang: đăng ký sw.js, báo đang mất mạng hay mạng yếu, báo có bản mới, lời mời cài ra màn hình chính.
// nguon/mew.js gọi tệp này nên trang nào có mew.js là có đủ. Không có mã chèn thẳng trong HTML để hợp với Content-Security-Policy. README: "Cài như app và xem khi mất mạng".
(()=>{
'use strict';
if(window.NgoaiTuyen)return;window.NgoaiTuyen=true;
// Keep verified HTTPS links in the user's tap, without opening a blank tab.
// The OS decides whether to hand the link to the installed app.
if(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
 const apps=new Set(['maps.google.com','maps.app.goo.gl','www.meta.ai','meta.ai','www.facebook.com','m.facebook.com','facebook.com','www.instagram.com','www.threads.com','www.tiktok.com','youtu.be','www.youtube.com','m.youtube.com','zalo.me','chat.zalo.me']);
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  const a=e.target.closest?.('a[href][target="_blank"]');
  if(!a||a.hasAttribute('download')||a.protocol!=='https:')return;
  const maps=a.hostname==='www.google.com'&&/^\/maps(?:\/|$)/.test(a.pathname);
  if(!maps&&!apps.has(a.hostname))return;
  a.target='_self';
  setTimeout(()=>{if(a.target==='_self')a.target='_blank'},0);
 },true);
}
const H=document.documentElement,duong=location.pathname.replace(/index\.html$/,''),trangMat=document.querySelector('#mat-mang');
const kho=(k,x)=>{try{return x===undefined?localStorage.getItem(k):x===null?localStorage.removeItem(k):localStorage.setItem(k,x)}catch{return null}};
if(trangMat&&(/^\/en(\/|$)/.test(duong)||kho('ngon-ngu')==='en'))H.lang='en';
const EN=H.lang==='en',t=(a,b)=>EN?b:a;
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e};
const nut=(x,c,f)=>{const b=el('button',c,x);b.type='button';b.addEventListener('click',f);return b};
// Chỉ đếm là có cài, có mở từ màn hình chính, có xem khi mất mạng. Trang Mew có cách đo riêng nên không đếm ở đó
const dem=x=>{if(!duong.startsWith('/mew-')&&typeof window.gtag==='function')window.gtag('event','select_content',{content_type:'cai-app',content_id:x})};
const gan=(rel,href)=>{if([...document.querySelectorAll(`link[rel~="${rel}"]`)].some(l=>rel!=='stylesheet'||l.href.includes(href)))return;const l=el('link');l.rel=rel;l.href=href;document.head.append(l)};
gan('stylesheet','/ngoai-tuyen.css');gan('manifest',(EN?'/en':'')+'/manifest.webmanifest');gan('apple-touch-icon','/icon-180.png');

// ---- Thanh báo mạng
const THANG='January February March April May June July August September October November December'.split(' ');
const gio=ms=>{const d=new Date(+ms+7*36e5),h=d.getUTCHours()+':'+String(d.getUTCMinutes()).padStart(2,'0'),ng=x=>x.toISOString().slice(0,10);
  return ng(d)===ng(new Date(Date.now()+7*36e5))?t('lúc '+h+' hôm nay','at '+h+' today'):t('lúc '+h+' ngày '+d.getUTCDate()+'/'+(d.getUTCMonth()+1),'at '+h+' on '+d.getUTCDate()+' '+THANG[d.getUTCMonth()])};
const meta=document.querySelector('meta[name=ban-luu]'),luuLuc=meta?+meta.content:0;
const DU=/^\/(en\/)?(su-kien\/|events\/)?$/.test(duong)?'/su-kien/su-kien.json':duong==='/xu-huong/'?'/xu-huong/xu-huong.json':'';
// Ngày ghi trong dữ liệu đã lưu, để không ai tưởng danh sách cũ là danh sách hôm nay
const ngayDu=async()=>{try{const r=DU&&await caches.match(DU);if(!r)return'';const d=Date.parse((await r.json()).cap_nhat);if(!d)return'';
  return duong==='/xu-huong/'?t('Xu hướng cập nhật '+gio(d)+'.','Trends updated '+gio(d)+'.'):t('Danh sách sự kiện cập nhật '+gio(d)+', có thể đã đổi.','Events list updated '+gio(d)+' and may have changed.')}catch{return''}};
let bao=null,kieu='',hen=0;
const hienBao=async(k,chu,nutChu)=>{
  kieu=k;const them=k==='moi'?'':await ngayDu();if(kieu!==k)return;
  if(!bao){bao=el('div','nt-bao');bao.setAttribute('role','status');const sau=document.querySelector('.dau-dt')||document.querySelector('.skip');sau?sau.after(bao):document.body.prepend(bao)}
  const p=el('p');p.append(el('b','',chu[0]),' '+chu[1]+(them?' '+them:''));bao.dataset.k=k;bao.replaceChildren(p,nut(nutChu||t('Thử lại','Try again'),'',()=>location.reload()));
  // Đang đọc giữa trang: hiện nổi vài giây rồi về chỗ ở đầu trang, không che chữ lâu
  clearTimeout(hen);const noi=scrollY>160;bao.classList.toggle('noi',noi);if(noi)hen=setTimeout(()=>bao&&bao.classList.remove('noi'),k==='moi'?15000:7000)};
const anBao=()=>{kieu='';if(bao){bao.remove();bao=null}};
const mat=()=>{if(trangMat)return;H.classList.add('mat-mang');kho('xem-mat-mang','1');
  hienBao('mat',[t('Không có mạng.','You are offline.'),luuLuc?t('Đang xem bản lưu '+gio(luuLuc)+'.','Showing the copy saved '+gio(luuLuc)+'.'):t('Trang này vẫn xem được. Link ra ngoài và bản đồ cần có mạng.','This page still works. Outside links and maps need a connection.')])};
const yeu=luc=>{if(trangMat||kieu)return;hienBao('yeu',[t('Chưa tải được bản mới.','Latest version not loaded yet.'),t('Đang xem bản lưu '+gio(luc)+'.','Showing the copy saved '+gio(luc)+'.')])};
const coMoi=()=>hienBao('moi',[t('Có bản mới.','A newer version is ready.'),t('Tải lại để xem nội dung mới nhất.','Reload to see the latest.')],t('Tải lại','Reload'));

// ---- Bản mới: app cài ra màn hình chính có thể mở suốt nhiều ngày, nên khi khách quay lại thì so với bản trên mạng
const SW=navigator.serviceWorker;
const gui=tin=>new Promise(ok=>{const w=SW&&SW.controller;if(!w)return ok(null);const c=new MessageChannel();c.port1.onmessage=e=>ok(e.data);w.postMessage(tin,[c.port2]);setTimeout(()=>ok(null),20000)});
const docKho=async()=>{try{const r=await caches.match(duong);return r?await r.text():null}catch{return null}};
let goc=null,anLuc=0,daGo=false;
document.addEventListener('input',()=>daGo=true,true);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('main button'))daGo=true},true);
const soBan=async lau=>{if(goc===null)goc=await docKho();
  const r=await gui({meo:'xem-moi',trang:duong});if(!r||!r.xong)return;const nay=await docKho();
  if(goc===null||nay===null||nay===goc)return'nhu-cu';
  // Rời đi đã lâu, chưa gõ hay bấm gì và không mở khung nào: tự mở bản mới. Còn lại chỉ báo
  if(lau&&!daGo&&!document.querySelector('dialog[open]'))location.reload();else coMoi();return'moi'};
document.addEventListener('visibilitychange',()=>{if(document.hidden){anLuc=Date.now();return}const ms=anLuc?Date.now()-anLuc:0;
  if(ms>6e5&&navigator.onLine){if(SW)SW.getRegistration().then(r=>r&&r.update()).catch(()=>{});soBan(ms>18e5)}});
addEventListener('offline',mat);
addEventListener('online',async()=>{H.classList.remove('mat-mang');if(trangMat)return location.reload();
  const r=await soBan(false);if(r==='nhu-cu'){if(kieu==='mat'&&DU)coMoi();else if(kieu!=='moi')anBao()}});

// ---- Đăng ký và lưu sẵn. Máy bật tiết kiệm dữ liệu hoặc mạng 2G thì chỉ lưu trang khách đã mở
if(SW&&window.isSecureContext){
  SW.addEventListener('message',e=>{const d=e.data||{};if(d.meo==='du-lieu-cu')navigator.onLine?yeu(d.luc):kieu||mat();if(d.meo==='ban-moi')coMoi()});
  if(SW.startMessages)SW.startMessages();
  const chay=()=>setTimeout(async()=>{try{
    await SW.register('/sw.js');const r=await SW.ready,m=navigator.connection||{};
    const tep=performance.getEntriesByType('resource').map(x=>x.name).filter(x=>x.startsWith(location.origin+'/'));
    if(!trangMat&&navigator.onLine&&!luuLuc)r.active.postMessage({meo:'giu',nn:EN?'en':'vi',trang:duong,tep,nhe:!!m.saveData||/2g/.test(m.effectiveType||'')});
    setTimeout(async()=>{if(goc===null)goc=await docKho()},4000)}catch{}},1500);
  document.readyState==='complete'?chay():addEventListener('load',chay)}
if(!navigator.onLine)mat();else if(luuLuc){yeu(luuLuc);
  // Bản trên mạng có thể về tới máy trước cả khi tệp này chạy, nên tự nhìn vào kho vài lần: khác thì báo, giống thì thôi báo mạng yếu
  const xem=async()=>{if(kieu!=='yeu')return true;const r=await caches.match(duong);if(!r||+r.headers.get('x-luu-luc')===luuLuc)return false;
    (r.headers.get('etag')||'').replace(/[^\w-]/g,'')===meta.dataset.ma&&meta.dataset.ma?anBao():coMoi();return true};
  (async()=>{for(const ms of[1500,3000,5000,10000,20000]){await new Promise(r=>setTimeout(r,ms));try{if(await xem())return}catch{}}})()}
else if(!trangMat&&kho('xem-mat-mang')){dem('xem-khi-mat-mang');kho('xem-mat-mang',null)}

// ---- Trang báo mất mạng: khách mở trang chưa từng lưu. Chỉ ra những trang đang có sẵn trên máy
if(trangMat){
  trangMat.querySelectorAll('[data-l]').forEach(x=>x.hidden=x.dataset.l!==(EN?'en':'vi'));document.title=t('Không có mạng | Mèo Siêu Quậy','You are offline | Mèo Siêu Quậy');
  trangMat.querySelectorAll('.nt-lai').forEach(b=>b.addEventListener('click',()=>location.reload()));
  (async()=>{try{const ds=[];for(const k of await caches.keys())if(k.startsWith('meo-trang-')){const c=await caches.open(k);for(const r of await c.keys()){const p=new URL(r.url).pathname;if(p==='/mat-mang.html'||/^\/en\//.test(p)!==EN&&!(EN&&p.startsWith('/mew-')))continue;
      const m=/<title>([^<|·]*)/.exec(await(await c.match(r)).text());ds.push([p,m?m[1].trim().replace(/&amp;/g,'&'):p])}}
    const u=trangMat.querySelector('.nt-co');ds.sort((a,b)=>a[0].length-b[0].length).slice(0,12).forEach(([p,x])=>{const l=el('li'),a=el('a','',p==='/'||p==='/en/'?t('Trang chủ','Home'):x);a.href=p;l.append(a);u.append(l)});
    if(ds.length)trangMat.querySelectorAll('.nt-sanco').forEach(x=>x.hidden=false)}catch{}})();
  return}

// ---- Cài ra màn hình chính
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,and=/Android/.test(ua);
const trongApp=/FBAN|FBAV|FB_IAB|Instagram|Zalo|musical_ly|Bytedance|TikTok|trill|Barcelona|Line\/|MicroMessenger|; wv\)/i.test(ua)||ios&&!/Safari\//.test(ua);
// Safari trên Mac từ bản 17: có Tệp > Thêm vào Dock nếu máy chạy macOS 14 trở lên. Safari 17 cũng có trên macOS cũ hơn mà trình duyệt không nói ra, nên hướng dẫn có câu dự phòng
const mac=!ios&&/Macintosh/.test(ua)&&/^Apple/.test(navigator.vendor)&&!/Chrome|Chromium|Edg|OPR|Firefox/.test(ua)&&+(/Version\/(\d+)[\d.]* Safari\//.exec(ua)||[])[1]>=17;
const mayTinh=!ios&&!and&&!trongApp,NHAN=mayTinh?t('Cài vào máy tính','Install on this computer'):t('Cài ra màn hình chính','Add to home screen');
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true){kho('cai-app','xong');
  // Xin trình duyệt đừng tự xóa dấu hộ chiếu và bản lưu
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  try{if(!sessionStorage.getItem('dem-app')){sessionStorage.setItem('dem-app','1');dem('mo-tu-man-hinh')}}catch{}
  return}
let the=null,muc=null;
const thoi=x=>{kho('cai-app',x);if(the)the.remove();the=null;if(x==='xong'&&muc){muc.remove();muc=null}};
const coDau=()=>{try{return JSON.parse(kho('ho-chieu')).dau.length>0}catch{return false}};
const huongDan=()=>{
  const d=el('dialog','nt-hd'),h=el('h2','',trongApp?t('Mở bằng trình duyệt trước đã','Open this in your browser first'):mayTinh?t('Cài Mèo vào máy tính','Install Mèo on this computer'):t('Cài Mèo ra màn hình chính','Add Mèo to your home screen')),o=el('ol');h.id='nt-hd-ten';d.setAttribute('aria-labelledby','nt-hd-ten');
  const b=trongApp?[t('Bấm nút ba chấm ⋯ hoặc ⋮ ở góc màn hình.','Tap the three dots ⋯ or ⋮ in the corner.'),ios?t('Chọn mở bằng trình duyệt hoặc Safari.','Choose to open in your browser or Safari.'):t('Chọn mở bằng trình duyệt hoặc Chrome.','Choose to open in your browser or Chrome.'),t('Không thấy mục đó thì chép link dưới đây rồi dán vào trình duyệt.','If you can’t find it, copy the link below and paste it into your browser.')]
    :ios?[t('Bấm nút Chia sẻ, hình ô vuông có mũi tên lên. Không thấy thì bấm ⋯ trước.','Tap Share, the square with an arrow pointing up. If it isn’t there, tap ⋯ first.'),t('Kéo xuống, chọn “Thêm vào MH chính”.','Scroll down and choose “Add to Home Screen”.'),t('Bấm Thêm.','Tap Add.'),t('Mở Mèo từ màn hình chính một lần khi còn mạng, để máy lưu sẵn nội dung.','Open Mèo from your home screen once while online, so it can save its pages.')]
    :mac?[t('Trên thanh menu ở đầu màn hình, chọn Tệp, rồi “Thêm vào Dock”.','In the menu bar at the top of the screen, choose File, then “Add to Dock”.'),t('Bấm Thêm.','Click Add.'),t('Mở Mèo từ Dock một lần khi còn mạng, để máy lưu sẵn nội dung.','Open Mèo from the Dock once while online, so it can save its pages.')]
    :mayTinh?[t('Mở menu ⋮ hoặc ⋯ ở góc trình duyệt.','Open the ⋮ or ⋯ menu in the corner of your browser.'),t('Tìm mục cài trang này thành ứng dụng.','Look for the option to install this site as an app.')]
    :[t('Bấm nút ba chấm ⋮ ở góc trình duyệt.','Tap the three dots ⋮ in your browser.'),t('Chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.','Choose “Install app” or “Add to Home screen”.'),t('Bấm Cài đặt hoặc Thêm.','Tap Install or Add.')];
  b.forEach(x=>o.append(el('li','',x)));d.append(h,o);
  if(mac)d.append(el('p','nt-luu',t('Không thấy “Thêm vào Dock”? Mục này cần macOS 14 trở lên. Máy cũ hơn thì mở trang bằng Chrome hoặc Edge để cài.','No “Add to Dock”? It needs macOS 14 or later. On an older Mac, open this site in Chrome or Edge to install it.')));
  if((ios||mac)&&!trongApp&&coDau()){const p=el('p','nt-luu'),a=el('a','',t('Lưu bản sao trước','Save a backup first'));a.href=t('/ho-chieu/#giu','/en/passport/#giu');a.addEventListener('click',()=>d.close());
    p.append(mac?t('Dấu hộ chiếu trong Safari không tự sang app. ','Passport stamps in Safari don’t move to the app by themselves. '):t('Trên iPhone, dấu hộ chiếu trong trình duyệt không tự sang app. ','On iPhone, passport stamps in the browser don’t move to the app by themselves. '),a,t(', rồi mở bản sao đó trong app.',', then open that backup in the app.'));d.append(p)}
  const hang=el('p','nt-nuts');if(trongApp)hang.append(nut(t('Chép link','Copy link'),'nt-chinh',async e=>{const u=location.origin+duong,n=e.target;try{await navigator.clipboard.writeText(u);n.textContent=t('Đã chép','Copied')}catch{n.textContent=u}}));
  hang.append(nut(t('Đóng','Close'),'nt-phu',()=>d.close()));d.append(hang);d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()};
const cai=async()=>{const m=document.querySelector('#menu');if(m&&m.open)m.close();const e=window.MoiCai;if(!e)return huongDan();
  window.MoiCai=null;e.prompt();const r=await e.userChoice.catch(()=>({}));thoi(r.outcome==='accepted'?'xong':'de-sau')};
const ve=()=>{
  const da=kho('cai-app');if(da==='xong'||!(window.MoiCai||ios||mac||trongApp||and))return;
  const ruot=document.querySelector('#menu .mn-ruot');if(ruot&&!muc){muc=nut(NHAN,'nt-muc',cai);ruot.append(muc)}
  // Chrome trên Android báo riêng khi cài được, và không báo nữa khi đã cài: chưa báo thì chưa mời
  if(da||the||!(window.MoiCai||ios||mac||trongApp||!/Chrome\//.test(ua)))return;
  the=el('aside','nt-cai');the.setAttribute('aria-label',NHAN);const i=el('img');i.src='/anh/bieu-tuong-192.png';i.width=i.height=56;i.alt='';i.loading='lazy';
  const c=el('div');c.append(el('b','',mayTinh?t('Cài Mèo vào máy tính','Install Mèo on this computer'):t('Cài Mèo ra màn hình chính','Keep Mèo on your home screen')),el('p','',mayTinh?t('Có cửa sổ riêng, xem được cả khi mất mạng. Miễn phí, không cần kho ứng dụng.','Opens in its own window and works offline. Free, no app store needed.'):t('Mở một chạm, xem được cả khi mất mạng. Miễn phí, không cần kho ứng dụng.','Opens in one tap and works offline. Free, no app store needed.')));
  const g=el('p','nt-nuts');g.append(nut(window.MoiCai?t('Cài ngay','Install'):t('Xem cách cài','Show me how'),'nt-chinh',cai),nut(t('Để sau','Not now'),'nt-phu',()=>thoi('de-sau')));the.append(i,c,g);
  const l3=document.querySelector('.loi3'),f=document.querySelector('body>footer')||document.querySelector('footer');l3?l3.after(the):f?f.before(the):document.body.append(the)};
document.addEventListener('moi-cai',()=>{if(kho('cai-app')==='xong')kho('cai-app',null);if(the){the.remove();the=null}ve()});
addEventListener('appinstalled',()=>{dem('da-cai');thoi('xong')});
ve();
})();

// Cùng dùng bộ nạp của ứng dụng, không phụ thuộc bản HTML đang lưu trên máy.
if(/^\/(?:(?:mew-ai|su-kien|xu-huong|cam-nang|di-lai)\/)?(?:index\.html)?$/.test(location.pathname)){
 const news=document.createElement('script');
 news.src='/tu-dong/hien.js';news.fetchPriority='low';
 document.head.append(news);
}
