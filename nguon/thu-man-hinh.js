'use strict';
// Công cụ cho người sửa trang, không có link nào dẫn tới. Trình duyệt thử không thu hẹp dưới 500 px nên đặt trang vào khung hẹp cùng tên miền.
// ?p=/su-kien/&w=360&h=780&y=1200  xem một trang, cuộn tới y. &bam=chữ trên nút  bấm một nút trước (nhiều nút cách nhau bằng |)
// ?luoi=1&p=/su-kien/&h=1300&tu=0  nhiều khúc của một trang cạnh nhau, tu là khúc đầu. p có nhiều trang thì mỗi trang một khúc
// ?ra=1&w=360[&p=/a/,/b/]          đo mọi trang: tràn ngang, chữ bị cắt, ảnh hỏng, lỗi mã. &bam=1 thì bấm hết các nút rồi đo lại
(async()=>{
const q=new URLSearchParams(location.search),W=+q.get('w')||360,Hh=+q.get('h')||780,cho=ms=>new Promise(r=>setTimeout(r,ms));
const TRANG=['/','/su-kien/','/xu-huong/','/bi-quyet/','/di-lai/','/cam-nang/','/ho-chieu/','/en/','/en/events/','/en/getting-around/','/en/guide/','/en/passport/','/404.html','/mat-mang.html','/bao-cao/','/mew-ai/','/mew-ai/oppo-find-x9/','/mew-gia-dinh/','/mew-huyen-hoc/','/mew-ky-nang/'];
const o=document.createElement('div');const hop=o.attachShadow({mode:'closed'});hop.innerHTML='<style>iframe{display:block;border:0;outline:1px solid #c33}</style>'; // khung nằm trong vùng kín để bản đọc trang của trình duyệt thử không dài
document.body.append(o);await cho(300);
const mo=async(p,rong=W,lan=0)=>{const f=document.createElement('iframe');f.style.width=rong+'px';f.style.height=Hh+'px';(hop.querySelector('div')||hop).append(f);const loi=[];
  await fetch(p,{cache:'reload'}).catch(()=>{}); // khung hay lấy bản cũ trong bộ nhớ tạm 10 phút
  const xong=new Promise(r=>f.onload=r);f.src=p;
  // gắn bắt lỗi sớm nhất có thể
  for(let i=0;i<400;i++){try{if(f.contentWindow.location.pathname===new URL(p,location).pathname)break}catch{}await cho(5)}
  const w=f.contentWindow;w.addEventListener('error',e=>loi.push(e.target!==w&&e.target.tagName?'không tải được '+(e.target.src||e.target.href):'LỖI '+e.message+' '+(e.filename||'').split('/').pop()+':'+e.lineno),true);w.addEventListener('unhandledrejection',e=>loi.push('LỖI hứa '+(e.reason?.message||e.reason)));
  await Promise.race([xong,cho(15000)]);await cho(300);if(/Unicorn|503|429/.test(w.document.title+w.document.body.textContent.slice(0,300))&&lan<5){f.remove();await cho(3000);return mo(p,rong,lan+1)}
  const ss=new w.CSSStyleSheet();ss.replaceSync('::-webkit-scrollbar{display:none}');w.document.adoptedStyleSheets=[...w.document.adoptedStyleSheets,ss];await cho(1200);return{f,w,d:w.document,loi}};
const ten=e=>{const s=e.closest('[id]');return(s?'#'+s.id+' ':'')+e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).join('.'):'')+' "'+(e.textContent||e.alt||e.placeholder||'').trim().replace(/\s+/g,' ').slice(0,50)+'"'};
const do1=(w,d,goc=d.body)=>{const ra=new Set(),R=d.documentElement.clientWidth;if(d.documentElement.scrollWidth>R+1)ra.add('TRANG TRÀN NGANG '+d.documentElement.scrollWidth+'/'+R);
  for(const e of goc.querySelectorAll('*')){if(/^(SCRIPT|STYLE|OPTION|BR|TEMPLATE)$/.test(e.tagName)||e.closest('svg')&&e.tagName!=='svg')continue;const c=w.getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none'||c.display==='contents')continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;
    let cuon=false;for(let a=e.parentElement;a&&a!==d.body;a=a.parentElement){const x=w.getComputedStyle(a);if(/auto|scroll|hidden|clip/.test(x.overflowX)){cuon=true;break}if(x.position==='fixed')break}
    if(!cuon&&(r.right>R+1.5||r.left<-1.5&&r.left>-900)&&!/vh|sr-only|visually|boqua/.test(e.className))ra.add('lệch ra ngoài '+Math.round(r.left)+'→'+Math.round(r.right)+' '+ten(e));
    const chu=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());
    if(chu&&/hidden|clip/.test(c.overflowX+c.overflowY)&&c.webkitLineClamp==='none'&&(e.scrollWidth>e.clientWidth+1&&c.display!=='inline'||e.scrollHeight>e.clientHeight+3)&&e.clientWidth>2)ra.add('chữ bị cắt '+e.scrollWidth+'/'+e.clientWidth+' '+e.scrollHeight+'/'+e.clientHeight+' '+ten(e));
    if(chu&&!/hidden|clip|auto|scroll/.test(c.overflowX)&&c.display!=='inline'&&e.clientWidth&&e.scrollWidth>e.clientWidth+2)ra.add('chữ tràn khung '+e.scrollWidth+'/'+e.clientWidth+' '+ten(e));
    if(chu&&parseFloat(c.fontSize)<10.4)ra.add('chữ nhỏ '+c.fontSize+' '+ten(e));
    if(e.tagName==='IMG'&&e.complete&&!e.naturalWidth&&e.getAttribute('src'))ra.add('ảnh hỏng '+e.src)}
  return ra};
if(q.get('luoi')){hop.innerHTML='<style>:host{display:block}iframe{border:0;outline:1px solid #c33;flex:none}div{display:flex;gap:6px;zoom:'+(q.get('z')||.74)+'}</style>';const k=document.createElement('div');hop.append(k);const n=+q.get('n')||7,tu=+q.get('tu')||0;
  for(const p of q.get('p').split(','))for(let i=0;i<(q.get('p').includes(',')?1:n);i++)mo(p).then(({w,d,f})=>{d.querySelectorAll('img[loading=lazy]').forEach(a=>a.loading='eager');setTimeout(()=>w.scrollTo({top:(tu+i)*Hh,behavior:'instant'}),900)});
  return}
if(!q.get('ra')){const{d,w}=await mo(q.get('p')||'/');for(const t of(q.get('bam')||'').split('|').filter(Boolean)){const b=[...d.querySelectorAll('button,summary,a,label')].filter(x=>(x.getAttribute('aria-label')||x.textContent).replace(/\s+/g,' ').trim().includes(t)&&x.getClientRects().length);b[0]?.click();await cho(700)}
  if(q.has('y'))w.scrollTo({top:+q.get('y'),behavior:'instant'});const t=q.get('toi')&&d.querySelector(q.get('toi'));t?.scrollIntoView({behavior:'instant'});return}
const luu={...localStorage},pre=document.createElement('pre');document.body.prepend(pre);const in1=s=>pre.textContent+=s+'\n';
for(const p of(q.get('p')||'').split(',').filter(Boolean).concat(q.get('p')?[]:TRANG)){const{f,w,d,loi}=await mo(p);
  w.alert=w.confirm=w.print=()=>true;w.open=()=>null;try{Object.defineProperty(w.navigator,'share',{value:undefined,configurable:true});Object.defineProperty(w.navigator,'mediaDevices',{value:undefined,configurable:true});Object.defineProperty(w.navigator,'geolocation',{value:{getCurrentPosition(a,b){b&&b({code:1})}},configurable:true})}catch{}
  d.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');await cho(1200);
  const a=do1(w,d);in1('## '+p+' cao '+d.documentElement.scrollHeight+' px');for(const x of a)in1('  '+x);
  if(q.get('bam')){const da=new Set(),moi=new Set();let so=0;for(let v=0;v<3;v++)for(const b of[...d.querySelectorAll('button,summary,[role=tab]')]){if(!b.isConnected||b.disabled||!b.getClientRects().length)continue;const k=(b.closest('[id]')?.id||'')+'|'+b.className+'|'+(b.getAttribute('aria-label')||b.textContent).trim().slice(0,40);if(da.has(k))continue;da.add(k);if(/Xóa hết|Delete|Erase everything/i.test(k))continue;so++;try{b.click()}catch(e){loi.push('ném '+e.message)}await cho(25);
      const hop=d.querySelector('dialog[open]');for(const x of do1(w,d,hop||d.body))if(!a.has(x)){a.add(x);moi.add(x+'  ← bấm ['+k.slice(0,60)+']')}}
    in1('  bấm '+so+' nút');for(const x of moi)in1('  + '+x)}
  for(const x of new Set(loi))in1('  '+x);f.remove()}
localStorage.clear();for(const k in luu)localStorage.setItem(k,luu[k]);in1('XONG-CA-BAI');
})();
