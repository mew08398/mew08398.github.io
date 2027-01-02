// Ẩn mục đã qua ngày (giờ Việt Nam), kể cả khi trang chưa kịp cập nhật
{
const nay=new Date(Date.now()+7*36e5).toISOString().slice(0,10);
document.querySelectorAll('[data-den]').forEach(x=>x.hidden=x.dataset.den<nay);
const con=x=>!!x.querySelector('li.muc:not([hidden])');
document.querySelector('#het-sk').hidden=con(document.querySelector('#su-kien'));
for(const x of document.querySelectorAll('#chu-de,#tin,#trend,.bc-khoi,.sap-khoi,.dc-khoi'))x.hidden=!con(x);
// Tiêu đề nhỏ và ô đầu trang mà mọi mục bên dưới đã hết hạn thì ẩn theo
for(const h of document.querySelectorAll('#trend .phu-de'))h.hidden=![...h.nextElementSibling.children].some(x=>!x.hidden);
for(const l of document.querySelectorAll('.dau li'))l.hidden=!l.querySelector('b:not([hidden])');
// Các mục đầu đã hết hạn thì mở luôn phần Xem thêm, hoặc bỏ nút khi phần đó cũng trống
for(const x of document.querySelectorAll('.them')){if(!con(x))x.hidden=true;else if(!con(x.previousElementSibling))x.open=true}
for(const l of document.querySelectorAll('.ml a'))l.hidden=!!document.querySelector(l.hash).hidden;
// Điện thoại: mỗi bảng chỉ hiện ba tới năm mục đầu, còn lại nằm trong nút Xem thêm. Hàng vuốt ngang (style.css) thì gộp hết vào một hàng
if(matchMedia('(max-width:640px)').matches){
  const ro=u=>[...u.children].filter(x=>!x.hidden);
  for(const[chon,n,chu]of[['#chu-de .cd',3,'chủ đề'],['#nguoi .cd',3,'người'],['.ns',3,''],['.tin',3,'tin'],['.bh',5,'bài'],['.mv',3,'MV']])for(const u of document.querySelectorAll(chon)){
    if(u.closest('.them')||ro(u).length<=n)continue;let d=u.nextElementSibling;
    if(!d||!d.matches('.them')){d=document.createElement('details');d.className='them';const s=document.createElement('summary'),a=document.createElement('span'),b=document.createElement('span');b.textContent='Thu gọn';s.append(a,b);const v=u.cloneNode(false);v.classList.add('sau');if(u.matches('.bh'))v.style.counterReset='b '+n;d.append(s,v);a.textContent='Xem thêm 0 '+chu;u.after(d)}
    const v=d.querySelector('ol,ul');v.prepend(...ro(u).slice(n));d.hidden=false;const a=d.querySelector('summary span');a.textContent=a.textContent.replace(/\d+/,ro(v).length)}
  for(const d of document.querySelectorAll('.sk-ds+.them')){d.previousElementSibling.append(...d.querySelector('.sk-ds').children);d.hidden=true}
  for(const u of document.querySelectorAll('.dd-bang,.sk-ds,.bc'))u.tabIndex=0}
// Gợi ý đăng bài: chọn nền tảng cho cả trang (bấm lại để đóng) hoặc riêng từng chủ đề, rồi chép bài mẫu
const chon=(g,n)=>{g.querySelectorAll('.nt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));g.querySelectorAll('.bai').forEach(b=>b.hidden=b.dataset.n!==n);const t=g.querySelector('.nt'),b=t.querySelector('[aria-pressed=true]');t.scrollLeft=b.offsetLeft-t.offsetLeft-40};
const nen=document.querySelector('#chon-nen'),gy=[...document.querySelectorAll('.gy')];
nen.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const mo=b.getAttribute('aria-pressed')!=='true';
  for(const x of nen.children)x.setAttribute('aria-pressed',mo&&x===b);for(const g of gy){g.open=mo;if(mo)chon(g,b.dataset.n)}});
document.querySelector('main').addEventListener('click',async e=>{const n=e.target.closest('.gy .nt button');if(n)return chon(n.closest('.gy'),n.dataset.n);
  const b=e.target.closest('.chep');if(!b)return;const cu=b.dataset.cu??=b.textContent;
  try{await navigator.clipboard.writeText(b.dataset.chep);b.textContent='Đã chép'}catch{b.textContent='Chưa chép được, hãy chọn chữ rồi chép'}setTimeout(()=>b.textContent=cu,2500)});
// Phần máy tự lấy (README, “Web tự cập nhật”): bảng bài hát mới hơn bản làm tay thì thay vào, và tin phim. Không tải được thì trang giữ nguyên
fetch('/xu-huong/tu-dong.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{
  const dm=x=>+x.slice(8,10)+'/'+ +x.slice(5,7),$=s=>document.querySelector(s),cu=$('.bh')?.dataset.ngay,b=d?.bai_hat,li=[...document.querySelectorAll('.bh>li')],hai=new Date(Date.now()+(7-21*24)*36e5).toISOString().slice(0,10);
  if(b&&cu&&b.den_ngay>cu&&b.den_ngay>=hai&&b.bang?.length===10&&li.length===10&&b.bang.every(x=>x.ten&&x.ai&&x.luot>0)){
    b.bang.forEach((x,i)=>{const o=li[i];o.querySelector('h3').textContent=x.ten;o.querySelector('.ten-bai p').textContent=x.ai;o.querySelector('.lg').textContent=(Math.round(x.luot/1e3)*1e3).toLocaleString('vi-VN');o.querySelector('.vach i').style.width=(x.luot/b.bang[0].luot*100).toFixed(1)+'%'});
    $('#bh-luc').textContent='Lượt nghe 7 ngày trên Spotify Việt Nam, tính tới '+dm(b.den_ngay)+'. Web tự cập nhật.';
    $('#bai-hat').hidden=false;const n=$('.ml a[href="#bai-hat"]'),t=$('.dau a[href="#bai-hat"] b');if(n)n.hidden=false;if(t){t.textContent=b.bang[0].ten+', '+b.bang[0].ai.split(',')[0];t.hidden=false;t.closest('li').hidden=false}}
  // Bản làm tay đã cũ hơn hai tuần: ghi giờ của phần máy tự lấy, và không gọi là bảng xếp hạng phim khi bảng đã ẩn
  const luc=$('.bia-xh .luc'),n=/ngày (\d+)\/(\d+)\/(\d+)/.exec(luc?.textContent||'');if(n&&d?.luc&&Date.parse(d.luc)-Date.UTC(n[3],n[2]-1,n[1])>14*864e5)luc.textContent='Web tự cập nhật lúc '+d.luc.slice(11,16)+' ngày '+dm(d.luc)+'/'+d.luc.slice(0,4);
  if($('.chieu-khoi')?.hidden)$('#phim h2').textContent='Phim chiếu rạp';
  const k=$('.tin-phim'),bao={'vnexpress.net':'VnExpress','tuoitre.vn':'Tuổi Trẻ'};if(!k||!Array.isArray(d?.tin_phim))return;
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
  for(const x of d.tin_phim.slice(0,6)){let u;try{u=new URL(x.url)}catch{continue}const tuoi=Date.now()-Date.parse(x.luc);if(u.protocol!=='https:'||!bao[u.host]||!(tuoi>=0&&tuoi<10*864e5)||typeof x.ten!=='string')continue;
    const l=el('li','muc'),h=el('h3'),a=el('a','',x.ten);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';h.append(a);l.append(el('p','khi',bao[u.host]+' · '+dm(x.luc)),h);k.querySelector('ul').append(l)}
  k.hidden=!k.querySelector('li');
}).catch(()=>{});
const U=location.origin+location.pathname;
document.querySelector('.gui').addEventListener('click',async e=>{const b=e.target,cu=b.textContent;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);b.textContent='Đã chép link'}catch{b.textContent=U}setTimeout(()=>b.textContent=cu,2500)});
}
