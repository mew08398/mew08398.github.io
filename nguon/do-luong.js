(()=>{
// Google Analytics dùng chung cho trang du lịch và Mew AI. Để trống MA thì trang không đo gì.
// Chỉ đo trên trang thật, không đo khi xem thử ở nơi khác. Tắt tín hiệu quảng cáo của Google.
const MA='G-8Y5FKGYDS3';
// Chạy trong trang: đếm lượt mở trang, lượt bấm và nguồn của link riêng cho từng bài đăng.
const chay=function(MA,cauHinhRieng){
  if(location.hostname!=='mew08398.github.io')return;
  // ?dem=0 để máy đang mở không bị đếm nữa (chủ trang mở một lần trên mỗi máy của mình), ?dem=1 để đếm lại
  try{const d=new URL(location.href).searchParams.get('dem');
    if(d==='0'){localStorage.setItem('khong-dem','1');alert('Từ giờ máy này không bị đếm vào số liệu.')}
    if(d==='1'){localStorage.removeItem('khong-dem');alert('Máy này được đếm lại.')}
    if(localStorage.getItem('khong-dem'))return}catch{}
  // Trình duyệt tự động (máy kiểm tra trang) không phải người xem
  if(!cauHinhRieng&&navigator.webdriver)return;
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+MA;document.head.append(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());
  const cd={allow_google_signals:false,allow_ad_personalization_signals:false};
  // Mew AI tự lọc dữ liệu và chỉ ghi các thao tác đã hoàn tất.
  if(cauHinhRieng)return cauHinhRieng(MA,cd);
  // Link riêng cho bài đăng: ?b=fb-tet-nguyen-hue. Hai chữ đầu là nền tảng, phần sau là tên bài.
  // Google chỉ nhận nguồn chắc chắn khi utm nằm trên địa chỉ thật, nên đổi sang utm, đợi đếm xong rồi mới dọn địa chỉ cho gọn
  const u=new URL(location.href),b=(u.searchParams.get('b')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,60);
  if(b){const n={fb:'facebook',zl:'zalo',tt:'tiktok',yt:'youtube',ig:'instagram',th:'threads'}[b.split('-')[0]];
    const them={utm_source:n||'link-rieng',utm_medium:n?'social':'referral',utm_campaign:b};
    u.searchParams.delete('b');for(const k in them)u.searchParams.set(k,them[k]);history.replaceState(history.state,'',u);
    let xong=false;
    const don=()=>{if(xong)return;xong=true;const v=new URL(location.href);for(const k in them)v.searchParams.delete(k);history.replaceState(history.state,'',v)};
    try{new PerformanceObserver((l,o)=>{if(l.getEntries().some(x=>x.name.includes('/collect'))){o.disconnect();don()}}).observe({type:'resource'})}catch{}
    setTimeout(don,10000)}
  gtag('config',MA,cd);
  // Lượt bấm: chỉ ghi tên nội dung được bấm, mỗi lần bấm tối đa một lượt. Menu, đổi ngôn ngữ, mở "Gần bạn" và câu hỏi cho Mèo ghi ở tệp riêng của chúng
  document.addEventListener('click',e=>{
    // tên chỗ gần người xem cho biết họ đang ở đâu, nên trong bảng này chỉ đếm là có bấm chỉ đường
    if(e.target.closest('#gan-ban'))return e.target.closest('.gb-di')&&gtag('event','select_content',{content_type:'gan-ban',content_id:'chi-duong'});
    const q=x=>e.target.closest(x),a=q('a'),o=q('.sk,.lh,.muc,.ruot,article'),h=o&&o.querySelector('h2,h3'),ten=h?h.textContent.trim():'';
    const ghi=(loai,t)=>t&&gtag('event','select_content',{content_type:loai,content_id:t.trim().slice(0,90)});
    if(q('.gui')||q('.go button'))return gtag('event','share',{method:'gui-link',content_type:ten?'dia-diem':'trang',item_id:ten||location.pathname});
    if(q('.loc button,.chon button')){const n=q('button'),t=(n.querySelector('span')||n).firstChild.textContent;return t!=='Tất cả'&&ghi('bo-loc',t)}
    if(q('.chep'))return ghi('xu-huong',ten);
    if(q('.mn-mo'))return ghi('mo','menu');
    if(q('.mn-hoi')||q('.hm-mo[aria-expanded=false]'))return ghi('mo','hoi-meo');
    if(q('#o-lich button'))return ghi('lich','chon-ngay');
    if(!a||a.dataset.nn||q('#menu'))return;
    // Ba gợi ý "Giờ này đi đâu?": chỉ ghi loại gợi ý (an, choi, tham-quan), không ghi tên chỗ
    const gy=q('.nay-ds li');if(gy)return ghi('goi-y',gy.className.replace('nay-',''));
    // Các lối đi trong trang: thanh chính, mục lục dính, ba ô ở trang chủ, chân trang
    for(const[v,loai]of[['nav.tc','thanh-chinh'],['.ml','muc-luc'],['.loi3','loi-vao'],['footer','chan-trang']])if(q(v)){
      if(a.origin!==location.origin)return; // link ra ngoài Google tự đếm
      return ghi(loai,(a.querySelector('.chu b')||a).textContent)}
    if(a.href.includes('facebook.com/sharer'))return gtag('event','share',{method:'facebook',content_type:'trang',item_id:location.pathname});
    if(a.matches('.gm'))return ghi('danh-gia',ten);
    if(a.href.includes('google.com/maps'))return ghi('chi-duong',ten);
    if(a.closest('.lk,.src'))return ghi(location.pathname.startsWith('/xu-huong')?'xu-huong':'su-kien',ten);
    if(a.hash&&a.pathname===location.pathname){const d=document.getElementById(a.hash.slice(1));if(d&&d.matches('article'))ghi('dia-diem',d.querySelector('h3').textContent)}
  },true);
  // Phần nào của trang được xem tới: nằm giữa màn hình đủ một giây, mỗi phần một lượt cho mỗi lần mở trang. Lướt ngang qua thì không tính
  document.addEventListener('DOMContentLoaded',()=>{
    if(!window.IntersectionObserver)return;
    const cho=new Map(),io=new IntersectionObserver(ds=>ds.forEach(x=>{const p=x.target;clearTimeout(cho.get(p));
      if(x.isIntersecting)cho.set(p,setTimeout(()=>{if(document.hidden)return;io.unobserve(p);gtag('event','xem_phan',{content_type:'phan',content_id:p.id})},1000))}),{rootMargin:'-30% 0px'});
    document.querySelectorAll('section[id],#luc-nay').forEach(p=>io.observe(p))});
  // Trang hiện ra nhanh hay chậm: mốc ảnh hoặc khối chữ lớn nhất hiện xong (lcp). Máy không có mốc này (iPhone đời cũ) thì lấy mốc chữ đầu tiên (fcp).
  // Ngưỡng của Google: lcp 2,5 và 4 giây, fcp 1,8 và 3 giây
  if(!document.hidden)try{let lcp=0,xong=false;const do1=new PerformanceObserver(l=>l.getEntries().forEach(x=>lcp=x.startTime));
    do1.observe({type:'largest-contentful-paint',buffered:true});
    const gui=()=>{if(xong)return;const f=performance.getEntriesByName('first-contentful-paint')[0],k=lcp?'lcp':'fcp',t=lcp||f&&f.startTime;if(!t)return;xong=true;do1.disconnect();
      const[a,b]=lcp?[2500,4000]:[1800,3000];gtag('event','toc_do',{content_type:'toc-do',content_id:k+(t<=a?'-nhanh':t<=b?'-vua':'-cham')})};
    ['pointerdown','keydown'].forEach(k=>addEventListener(k,gui,{once:true,capture:true}));
    document.addEventListener('visibilitychange',()=>document.hidden&&gui());addEventListener('pagehide',gui)}catch{}
};
if(typeof module==='undefined'||!module.exports){
  // Trang tĩnh gọi trực tiếp, không chạy bộ lắng nghe lượt bấm của trang du lịch.
  if(MA&&document.currentScript?.hasAttribute('data-mew-ai')){
    window.khoiTaoMewGA=configure=>chay(MA,configure);
  }
  return;
}
const the=MA?`<script>(${chay.toString().replace(/^\s*\/\/.*$/gm,'').replace(/\n\s*/g,'\n').replace(/\n+/g,'\n')})('${MA}')</script>`:'';
// Điều khoản Google Analytics yêu cầu báo cho người xem biết trang có dùng công cụ này, nên phần "Quyền riêng tư" phải nằm ở trang công khai.
module.exports={the,ghiChu:MA?'<details class="anh-cr"><summary>Quyền riêng tư</summary><p>Dấu, cảm nhận và nick trong Hộ chiếu Sài Gòn chỉ lưu trên máy bạn, trang không nhận được.</p><p>Trang dùng Google Analytics và cookie để đếm lượt xem, phần nào được xem tới, nút nào được bấm, trang mở nhanh hay chậm, có được cài ra màn hình chính hay xem khi mất mạng không, để sắp xếp trang dễ dùng hơn. Trang không hỏi tên hay số điện thoại và không ghi vị trí của bạn. <a href="https://policies.google.com/technologies/partner-sites?hl=vi" rel="noopener">Google dùng dữ liệu này thế nào</a>.</p></details>':''};
})();
