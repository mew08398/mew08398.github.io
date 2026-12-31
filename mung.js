// Hiệu ứng mừng sinh nhật trang và năm mới, tự chạy hằng năm từ 30/12 tới hết 1/1 theo giờ Việt Nam. Không cần sửa mỗi năm.
// Ngày sinh của trang chỉ khai báo ở đây; dòng ở chân trang (ngon-ngu/dich.js) cũng đọc từ dòng này.
const SINH='2026-12-30';
{
const en=document.documentElement.lang==='en',thu=new URLSearchParams(location.search).get('ngay'); // ?ngay=2027-12-30 để xem thử
const bu=thu&&/^\d{4}-\d\d-\d\d$/.test(thu)?Date.parse(thu+'T08:00:00+07:00')-Date.now():0;
const ngay=()=>new Date(Date.now()+bu+7*36e5).toISOString().slice(0,10); // ngày ở Việt Nam, dù máy ở múi giờ nào
const kho=(o,k,v)=>{try{return v===undefined?window[o].getItem(k):window[o].setItem(k,v)}catch{return null}};
const goc=en?'/en/events/':'/su-kien/';
const loi=n=>{const y=+n.slice(0,4),d=n.slice(5),t=y-+SINH.slice(0,4);
  if(d===SINH.slice(5)&&t>0)return en?{mu:1,to:`Mèo Siêu Quậy turns ${t} today!`,nho:`Thank you for exploring Saigon with this cat. Next up: ${y+1}!`,nut:'What’s on for New Year',di:goc+'#31-12'}
    :{mu:1,to:`Mèo Siêu Quậy tròn ${t} tuổi!`,nho:`Cảm ơn bạn đã đi chơi Sài Gòn cùng Mèo. Mai mốt là sang ${y+1} rồi!`,nut:'Xem lễ đón năm mới',di:goc+'#31-12'};
  if(d==='12-31')return en?{to:`Tonight Saigon welcomes ${y+1}!`,nho:'Wear comfy shoes, keep your phone close and come early. Happy New Year from the cat!',nut:'See tonight’s events',di:goc+'#31-12'}
    :{to:`Tối nay Sài Gòn đón năm ${y+1}!`,nho:'Mang giày êm, giữ kỹ điện thoại và nhớ đi sớm. Mèo chúc bạn giao thừa thật vui!',nut:'Xem tối nay có gì',di:goc+'#31-12'};
  if(d==='01-01')return en?{to:`Happy New Year ${y}!`,nho:'May your year be full of good trips and good noodles.',nut:'What’s on today',di:goc+'#1-1'}
    :{to:`Chúc mừng năm mới ${y}!`,nho:'Mèo chúc bạn một năm đi thật nhiều, ăn thật ngon.',nut:'Hôm nay có gì vui',di:goc+'#1-1'}};
// Pháo giấy vài giây, vẽ trên lớp không nhận chạm nên không cản đọc hay bấm. Ai chọn giảm chuyển động thì không có
const phao=()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden)return;
  const c=document.createElement('canvas'),g=c.getContext('2d');if(!g)return;c.className='mung-phao';c.setAttribute('aria-hidden','true');
  const w=c.width=innerWidth,h=c.height=innerHeight,mau=['#ffc93c','#c8201a','#ff7a59','#2f9e6e','#3b82c4','#ffffff'],hat=[];
  const no=(x,y,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,v=2+Math.random()*6;hat.push({x,y,u:Math.cos(a)*v,v:Math.sin(a)*v-3,k:4+Math.random()*5,q:a,m:mau[i%mau.length],s:1})}};
  document.body.append(c);const dau=performance.now(),lan=[[0,.2,.3],[450,.8,.22],[950,.5,.18],[1600,.3,.35],[2200,.72,.3]];
  const ve=t=>{while(lan.length&&t-dau>=lan[0][0]){const[,x,y]=lan.shift();no(x*w,y*h,w<641?26:40)}
    g.clearRect(0,0,w,h);
    for(const p of hat){p.u*=.985;p.v=p.v*.985+.09;p.x+=p.u;p.y+=p.v;p.q+=.12;p.s-=.006;if(p.s<=0)continue;g.save();g.globalAlpha=Math.min(1,p.s*2);g.translate(p.x,p.y);g.rotate(p.q);g.fillStyle=p.m;g.fillRect(-p.k/2,-p.k/4,p.k,p.k/2);g.restore()}
    if((lan.length||hat.some(p=>p.s>0))&&t-dau<7000)requestAnimationFrame(ve);else c.remove()};
  requestAnimationFrame(ve)};
const MU='<svg class="mung-mu" viewBox="0 0 60 66" aria-hidden="true"><path d="M30 8 54 58Q30 68 6 58z" fill="#2f9e6e" stroke="#14252e" stroke-width="3" stroke-linejoin="round"/><path d="M22 25l19 6M14 42l34 7" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="8" r="6.500" fill="#ffc93c" stroke="#14252e" stroke-width="3"/></svg>';
let khung=null,dang='';
const hien=()=>{
  const n=ngay(),l=loi(n);
  if(n===dang)return;dang=n;if(khung){khung.remove();khung=null}
  if(!l||kho('localStorage','mung')===n)return;
  const d=khung=document.createElement('aside');d.className='mung';d.setAttribute('aria-label',en?'Greeting':'Lời chúc');
  d.innerHTML='<div class="mung-meo">'+(l.mu?MU:'')+'<img src="/anh/meo-sieu-quay-nho.webp" width="160" height="157" alt=""></div><div class="mung-chu"><b></b><span></span></div><a class="nut sang"></a><button type="button" class="mung-dong"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  d.querySelector('b').textContent=l.to;d.querySelector('span').textContent=l.nho;
  const a=d.querySelector('a');a.textContent=l.nut;a.href=l.di;
  const x=d.querySelector('button');x.setAttribute('aria-label',en?'Close greeting':'Đóng lời chúc');x.onclick=()=>{kho('localStorage','mung',n);d.remove();khung=null};
  document.querySelector('.skip').after(d);
  if(kho('sessionStorage','mung-phao')!==n){kho('sessionStorage','mung-phao',n);setTimeout(phao,500)}};
hien();
// Để trang mở qua nửa đêm thì lời chúc tự đổi
const hen=()=>{const con=864e5-(Date.now()+bu+7*36e5)%864e5;setTimeout(()=>{hien();hen()},con+500)};hen();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)hien()});
}
