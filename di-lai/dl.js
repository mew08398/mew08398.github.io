// Trang đi lại: ẩn thông báo hết ngày và báo chuyến buýt sông sắp tới (giờ Việt Nam). Không có JavaScript thì bảng giờ vẫn đủ.
{
const T=window.T||((s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k])); // ngon-ngu/nn.js có thì dùng để dịch
const nay=new URL(location.href).searchParams.get('luc'),vn=nay?new Date(nay+':00Z'):new Date(Date.now()+7*36e5);
const ngay=vn.toISOString().slice(0,10),phut=vn.getUTCHours()*60+vn.getUTCMinutes(),cuoi=[0,6].includes(vn.getUTCDay());
document.querySelectorAll('[data-het]').forEach(x=>x.hidden=x.dataset.het<ngay);
const p=x=>+x.slice(0,2)*60+ +x.slice(3),gon=x=>x.replace(/^0/,'');
const o=[...document.querySelectorAll('.o-gio [data-g]')].filter(x=>cuoi||!x.parentNode.dataset.ct).sort((a,b)=>p(a.dataset.g)-p(b.dataset.g));
const toi=o.find(x=>p(x.dataset.g)>=phut),bao=document.querySelector('#chuyen-toi');
if(toi){toi.classList.add('ke');const k=p(toi.dataset.g)-phut;bao.textContent=k<60?T('Chuyến tới: {g}, còn {n} phút',{g:gon(toi.dataset.g),n:k}):T('Chuyến tới: {g}',{g:gon(toi.dataset.g)})}
else bao.textContent=T('Hôm nay đã hết chuyến. Sáng mai chạy từ {g}.',{g:gon(o[0].dataset.g)});
bao.hidden=false;
const links=[...document.querySelectorAll('nav a[href^="#"]:not(.ten):not([href="#top"])')],secs=[...document.querySelectorAll('section')];
const mark=()=>{let id='';for(const s of secs)if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id;for(const l of links)l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')};
addEventListener('scroll',mark,{passive:true});mark();
}
