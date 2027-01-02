// Không có JavaScript thì mọi thông tin vẫn hiện đủ ngay dưới từng địa điểm.
{
const T=window.T||((s,v)=>v?s.replace(/\{(\w+)\}/g,(_,k)=>v[k]):s); // chữ hiện cho người xem đi qua T để có bản tiếng Anh (ngon-ngu/)
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const hop=$('#xem'),ruot=$('.ruot',hop),items=$$('article'),goc=document.title;

// Chia sẻ: điện thoại mở bảng chia sẻ của máy (Zalo, Messenger...), máy tính thì chép link
const gui=async(nut,url,title)=>{
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title,url})}catch{}return}
  const cu=nut.textContent;
  try{await navigator.clipboard.writeText(url);nut.textContent=T('Đã chép link')}catch{nut.textContent=url}
  setTimeout(()=>nut.textContent=cu,2500);
};
const trang=location.origin+location.pathname;
$$('.gui').forEach(b=>{if(navigator.share&&matchMedia('(pointer:coarse)').matches)b.textContent=T('Gửi qua Zalo, Messenger');b.addEventListener('click',()=>gui(b,trang,goc))});

// Khung chi tiết: mỗi địa điểm có link riêng (#cu-chi), nút Quay lại của điện thoại sẽ đóng khung
let tuMo=false;
const mo=a=>{
  const h=document.createElement('h2');h.id='xem-ten';h.textContent=$('h3',a).textContent;
  const img=$('img',a).cloneNode();img.loading='eager';img.sizes='(max-width:640px) 100vw, 760px';
  const khu=$('.khu',a).cloneNode(true),more=$('.more',a).cloneNode(true);
  const b=document.createElement('button');b.type='button';b.className='nut sang';b.textContent=T('Chia sẻ nơi này');
  b.addEventListener('click',()=>gui(b,trang+'#'+a.id,h.textContent+' | '+goc));
  if(window.MewTools)window.MewTools.place(more,a.id);else $('.go',more).append(b);
  const sao=$('.anh .sao',a);if(sao)khu.append(' ',sao.cloneNode(true)); // trang bản cũ để nhãn sao trên ảnh
  ruot.replaceChildren(img,khu,h,more);
  document.title=h.textContent+' | '+goc;
  window.MewTools?.sync();if(!hop.open)hop.showModal();
  hop.scrollTop=0;
};
const xet=()=>{
  const a=document.getElementById(location.hash.slice(1));
  if(a&&a.matches('article'))mo(a);
  else{if(hop.open)hop.close();document.title=goc}
};
document.addEventListener('click',e=>{
  const l=e.target.closest('a[href^="#"]');if(!l)return;
  if(l.hash.startsWith('#loc-')){e.preventDefault();history.pushState(null,'',l.hash);xet();theoLoc();return}
  const a=document.getElementById(l.hash.slice(1));
  if(!a||!a.matches('article'))return;
  e.preventDefault();history.pushState(null,'',l.hash);tuMo=true;xet();
});
const dong=()=>{if(tuMo){tuMo=false;history.back()}else{history.replaceState(null,'',location.pathname+location.search);xet()}};
hop.addEventListener('cancel',e=>{e.preventDefault();dong()});
hop.addEventListener('click',e=>{if(e.target===hop||e.target.closest('.dong'))dong()});
addEventListener('popstate',()=>{tuMo=false;xet()});
xet();

// Lọc theo khu vực hoặc sở thích
const nuts=$$('.chon button,.loc:not(.tn-nut) button');
const loc=b=>{
  const bo=b.dataset.khu&&b.getAttribute('aria-pressed')==='true';
  if(bo)b=$('.loc:not(.tn-nut) button');
  nuts.forEach(x=>x.setAttribute('aria-pressed',x===b));
  let n=0;
  for(const a of items){
    const ok=b.dataset.khu?a.dataset.khu===b.dataset.khu:!b.dataset.loc||a.dataset.loc.split(' ').includes(b.dataset.loc);
    a.hidden=!ok;n+=ok;
  }
  const ten=b.dataset.khu?$('span',b).firstChild.textContent:b.dataset.loc?b.textContent:'';
  $('.dem').textContent=T('{n} địa điểm',{n})+(ten?': '+ten:'');
};
nuts.forEach(b=>b.addEventListener('click',()=>loc(b)));
// Địa chỉ dạng #loc-toi (từ Menu) mở sẵn bộ lọc
const theoLoc=()=>{const m=/^#loc-([a-z-]+)$/.exec(location.hash),b=m&&$(`.loc button[data-loc="${m[1]}"]`);if(!b)return;loc(b);b.scrollIntoView({block:'nearest',inline:'center'});$('#dia-diem').scrollIntoView()};
addEventListener('hashchange',theoLoc);

// Băng ảnh nổi bật
const bang=$('.bang'),mui=$$('.mui button');
const xem=()=>{mui[0].disabled=bang.scrollLeft<8;mui[1].disabled=bang.scrollLeft>bang.scrollWidth-bang.clientWidth-8};
mui.forEach(b=>b.addEventListener('click',()=>bang.scrollBy({left:b.dataset.d*bang.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));
bang.addEventListener('scroll',xem,{passive:true});addEventListener('resize',xem);xem();

// Tuyến đi bộ theo thời gian: hiện một tuyến, mở sẵn tuyến hợp với giờ này
const tns=$$('.tn-nut button'),chonTuyen=id=>{tns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.tuyen===id));$$('.tn-the').forEach(x=>x.hidden=x.id!=='tuyen-'+id)};
{const d=new Date(Date.now()+7*36e5),q=new URL(location.href).searchParams.get('luc'),p=q?+q.slice(11,13)*60+ +q.slice(14,16):d.getUTCHours()*60+d.getUTCMinutes();
const hop1=$$('.tn-the').filter(x=>p>=+x.dataset.tu&&p<=+x.dataset.den),x=p>=1020?$('#tuyen-buoi-toi'):p<600&&hop1.find(x=>x.id==='tuyen-nua-ngay')||hop1[0]||$('.tn-the');if(x)chonTuyen(x.id.slice(6))}
tns.forEach(b=>b.addEventListener('click',()=>chonTuyen(b.dataset.tuyen)));
// Mở trang từ một mục trong Menu (#an-uong, #loc-tre…): các khung phía trên còn đổi chiều cao trong lúc tải,
// nên giữ đúng mục đó trên màn hình tới khi người xem chạm, cuộn hoặc hết 3 giây
{theoLoc();const x=/^#loc-/.test(location.hash)?$('#dia-diem'):/^#[a-z-]+$/.test(location.hash)&&$(location.hash);
if(x&&x.matches('section,.nay')&&(performance.getEntriesByType('navigation')[0]||{}).type!=='back_forward'){
  const ve=()=>x.scrollIntoView({behavior:'instant'}),ro=new ResizeObserver(ve),thoi=()=>ro.disconnect();
  ro.observe(document.body);['wheel','touchstart','pointerdown','keydown'].forEach(k=>addEventListener(k,thoi,{once:true,passive:true}));setTimeout(thoi,3000)}}
// Lấy vài sự kiện ở trung tâm, miễn phí trước, cho khung mời xem trang sự kiện
Promise.all([fetch('/su-kien/su-kien.json',{cache:'no-cache'}).then(r=>r.json()),fetch('/su-kien/tu-dong.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)]).then(([d,a])=>{
  d.su_kien=[...d.su_kien,...(Array.isArray(a?.su_kien)?a.su_kien:[])]; // mục máy tự lấy xếp sau mục làm tay
  const g=n=>new Date(Date.now()+7*36e5+n*864e5).toISOString().slice(0,10),nay=g(0),het=g(10);
  const x=(window.NN?NN.suKien(d.su_kien):d.su_kien).filter(e=>(e.khu==='trung-tam'||e.gan)&&e.trang_thai!=='huy'&&e.den>=nay&&e.tu<=het&&!(e.het&&Date.parse(e.het)<Date.now())).sort((a,b)=>!!b.mien_phi-!!a.mien_phi||!!b.noi_bat-!!a.noi_bat||(a.tu<b.tu?-1:1)).slice(0,3);
  if(x.length)$('#sk-tin').textContent=(x.every(e=>e.mien_phi)?T('Miễn phí ở trung tâm: '):T('Trong 10 ngày tới: '))+x.map(e=>e.ten).join('; ')+'.';
}).catch(()=>{});
// Khung mời xem Hộ chiếu Sài Gòn: đã có dấu thì nói luôn bao nhiêu dấu (ho-chieu/nut.js giữ dữ liệu trên máy)
addEventListener('load',()=>{const o=$('#hc-tin'),n=window.HoChieu?HoChieu.doc().dau.length:0;if(o&&n)o.textContent=T('Bạn đã có {n} dấu. Xem tiếp hành trình.',{n})});
// Vài chủ đề đang hot cho khung mời xem trang xu hướng
if($('#xh-tin'))fetch('/xu-huong/xu-huong.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{
  const nay=new Date(Date.now()+7*36e5).toISOString().slice(0,10),x=Date.now()-Date.parse(d.cap_nhat)>21*864e5?[]:d.chu_de.filter(c=>!c.den||c.den>=nay).slice(0,3); // ba tuần không cập nhật thì thôi nhắc
  if(x.length)$('#xh-tin').textContent='Đang hot: '+x.map(c=>c.ten).join('; ')+'.';
}).catch(()=>{});
}
