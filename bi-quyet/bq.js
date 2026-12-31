// Chọn nền tảng (nhận cả địa chỉ dạng #tiktok), chép khung bài, chép link
{
const nut=[...document.querySelectorAll('.loc button')],nen=[...document.querySelectorAll('.nen')];
const chon=id=>{if(!nen.some(x=>x.id===id))return false;nen.forEach(x=>x.hidden=x.id!==id);nut.forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===id));
  const b=nut.find(x=>x.dataset.n===id),t=b.parentNode;t.scrollLeft=b.offsetLeft-t.offsetLeft-40;return true};
const theo=()=>{const id=location.hash.slice(1);if(chon(id))document.getElementById(id).scrollIntoView()};
nut.forEach(b=>b.addEventListener('click',()=>{chon(b.dataset.n);history.replaceState(null,'','#'+b.dataset.n);
  const x=document.getElementById(b.dataset.n);if(x.getBoundingClientRect().top<0)x.scrollIntoView()}));
document.querySelector('table').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash){e.preventDefault();theo()}});
addEventListener('hashchange',theo);theo();
const bao=(b,x)=>{const cu=b.dataset.cu??=b.textContent;b.textContent=x;setTimeout(()=>b.textContent=cu,2500)};
document.querySelectorAll('.chep-k').forEach(b=>b.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(b.previousElementSibling.textContent);bao(b,'Đã chép')}catch{bao(b,'Chưa chép được, hãy chọn chữ rồi chép')}
  if(window.gtag)gtag('event','select_content',{content_type:'bi-quyet',content_id:'Khung bài '+b.dataset.ten})}));
const links=[...document.querySelectorAll('nav a[href^="#"]:not(.ten):not([href="#top"])')],secs=[...document.querySelectorAll('section')];
const mark=()=>{let id='';for(const x of secs)if(x.getBoundingClientRect().top<innerHeight*.4)id=x.id;for(const l of links)l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')};
addEventListener('scroll',mark,{passive:true});mark();
const U=location.origin+location.pathname;
document.querySelector('.gui').addEventListener('click',async e=>{const b=e.target;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);bao(b,'Đã chép link')}catch{bao(b,U)}});
}
