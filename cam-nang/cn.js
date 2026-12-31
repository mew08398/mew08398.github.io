// Trang mẹo cho khách: ẩn mẹo hết hạn, phóng to câu tiếng Việt để đưa cho người bán hàng, tài xế xem (chỉ ở bản tiếng Anh).
{
const nay=new Date(Date.now()+7*36e5).toISOString().slice(0,10),$=s=>document.querySelector(s);
document.querySelectorAll('[data-het]').forEach(x=>x.hidden=x.dataset.het<nay);
const hop=$('#to-chu');
if(hop){const chu=hop.querySelector('.tc'),nghia=hop.querySelector('.tn'),doc=hop.querySelector('.doc');let truoc=null;
  // Chỉ hiện nút đọc khi máy có giọng tiếng Việt
  const giong=()=>window.speechSynthesis?speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang)):null;
  const xem=()=>{doc.hidden=!giong()};if(window.speechSynthesis)speechSynthesis.onvoiceschanged=xem;
  document.querySelectorAll('[data-cau]').forEach(b=>b.addEventListener('click',()=>{chu.textContent=b.dataset.cau;nghia.textContent=b.dataset.nghia;xem();hop.showModal()}));
  doc.addEventListener('click',()=>{const v=giong();if(!v)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(chu.textContent);u.voice=v;u.lang=v.lang;u.rate=.85;speechSynthesis.speak(u)});
  hop.querySelector('.dong').addEventListener('click',()=>hop.close());hop.addEventListener('click',e=>{if(e.target===hop)hop.close()})}
const links=[...document.querySelectorAll('nav a[href^="#"]:not(.ten):not([href="#top"])')],secs=[...document.querySelectorAll('section')];
const mark=()=>{let id='';for(const s of secs)if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id;for(const l of links)l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')};
addEventListener('scroll',mark,{passive:true});mark();
}
