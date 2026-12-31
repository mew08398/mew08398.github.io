// Ẩn mục đã qua ngày (giờ Việt Nam), kể cả khi trang chưa kịp cập nhật
{
const nay=new Date(Date.now()+7*36e5).toISOString().slice(0,10);
document.querySelectorAll('[data-den]').forEach(x=>x.hidden=x.dataset.den<nay);
const con=x=>!!x.querySelector('li.muc:not([hidden])');
document.querySelector('#het-sk').hidden=con(document.querySelector('#su-kien'));
for(const x of document.querySelectorAll('#tin,.bc-khoi,.sap-khoi,.dc-khoi'))x.hidden=!con(x);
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
const U=location.origin+location.pathname;
document.querySelector('.gui').addEventListener('click',async e=>{const b=e.target,cu=b.textContent;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);b.textContent='Đã chép link'}catch{b.textContent=U}setTimeout(()=>b.textContent=cu,2500)});
}
