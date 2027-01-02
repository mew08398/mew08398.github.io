// Khung chat Hỏi Mèo, dùng chung cho trang du lịch và trang sự kiện. Câu hỏi được xử lý ngay trong máy người xem, không gửi đi đâu.
{
const T=window.T||((s,v)=>v?s.replace(/\{(\w+)\}/g,(_,k)=>v[k]):s),EN=window.NN; // chữ hiện cho người xem đi qua T để có bản tiếng Anh (ngon-ngu/)
const the=document.currentScript,goc=the.dataset.goc,trang=['su-kien/','xu-huong/'].find(x=>location.pathname.includes('/'+x));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const chamTay=matchMedia('(pointer:coarse)').matches;
const logo=()=>{const i=el('img');i.src=goc+'anh/meo-sieu-quay-nho.webp';i.width=160;i.height=157;i.alt='';return i};
const nut=(c,nhan,d)=>{const b=el('button',c);b.type='button';b.setAttribute('aria-label',nhan);if(d)b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;return b};

const BONG='M4.5 5.5h15a1.5 1.5 0 0 1 1.5 1.5v8.500a1.5 1.5 0 0 1-1.5 1.500H12l-4.500 3.500V17h-3A1.500 1.500 0 0 1 3 15.500V7a1.500 1.500 0 0 1 1.500-1.500zM9.800 9.300a2.200 2.200 0 1 1 3.200 2c-.7.4-1 .8-1 1.500M12 14.700v.05';
const mo=nut('hm-mo',T('Hỏi Mèo Siêu Quậy'),BONG);mo.prepend(logo());mo.append(el('span','',T('Hỏi Mèo')));mo.setAttribute('aria-expanded','false');
const hop=el('section','hm-hop');hop.hidden=true;hop.setAttribute('role','dialog');hop.setAttribute('aria-label',T('Hỏi Mèo Siêu Quậy'));
const dau=el('div','hm-dau'),dt=el('div');dt.append(el('b','',T('Hỏi Mèo Siêu Quậy')),el('small','',T('Robot trả lời tự động')));
const tat=nut('hm-tat',T('Đóng khung chat'),'M6 6l12 12M18 6L6 18');dau.append(logo(),dt);if(document.querySelector('#menu')){const b=el('button','mn-mo mn-nho','Menu');b.type='button';dau.append(b)}dau.append(tat);
const ds=el('div','hm-ds');ds.setAttribute('role','log');ds.setAttribute('aria-live','polite');ds.tabIndex=0;
const goi=el('div','hm-goi');
const f=el('form','hm-go'),o=el('input');o.type='text';o.maxLength=300;o.placeholder=EN?T('Hỏi về địa điểm, sự kiện...'):'Hỏi về Sài Gòn, AI, gia đình, lịch âm…';o.setAttribute('aria-label',T('Câu hỏi của bạn'));o.autocomplete='off';o.enterKeyHint='send';
const gui=nut('hm-gui',T('Gửi câu hỏi'),'M5 12h14M13 6l6 6-6 6');gui.type='submit';f.append(o,gui);
hop.append(dau,ds,goi,f);document.body.append(mo,hop);
// Chỗ đặt nút, để không bao giờ che chữ hay link: điện thoại nằm ở thanh tên trang, máy hẹp nằm trên thanh chính, máy rộng nằm ở lề trống bên phải.
// Khi đang cuộn trên điện thoại thì mở từ Menu. Trang bản cũ không có hai thanh này thì nút vẫn nổi như trước
{const m1=matchMedia('(max-width:640px)'),m2=matchMedia('(min-width:1400px)'),dat=()=>{const cho=m1.matches?document.querySelector('.dau-dt'):m2.matches?null:document.querySelector('nav.tc .in'),nn=cho&&cho.querySelector(':scope>a.nn');
  mo.classList.toggle('trong',!!nn);if(nn)nn.before(mo);else hop.before(mo)};dat();m1.addEventListener('change',dat);m2.addEventListener('change',dat);
const g=document.querySelector('#menu .mn-gan');if(g){const h=el('div','mn-hai'),b=nut('mn-hoi',T('Hỏi Mèo Siêu Quậy'),BONG);b.append(el('b','',T('Hỏi Mèo')));g.before(h);h.append(g,b);b.addEventListener('click',()=>{document.querySelector('#menu').close();moRa()})}}

// Địa chỉ trong câu trả lời: nội bộ thì đổi theo trang đang đứng, ngoài thì chỉ nhận https
const link=(chu,u,c)=>{
  const a=el('a',c,chu);
  if(/^https:\/\//.test(u)){a.href=u;a.target='_blank';a.rel='noopener';return a}
  if(/^\w+:/.test(u))return el('span',c,chu);
  if(EN){const p=EN.duong('/'+u);a.href=p.startsWith(location.pathname+'#')?p.slice(location.pathname.length):p}
  else if(trang&&u.startsWith(trang))a.href=u.slice(trang.length)||'#top';else a.href=goc+u;
  // Khung chat che gần hết màn hình điện thoại, nên đóng lại khi người xem đi tới một phần của trang
  if(a.getAttribute('href')[0]==='#')a.addEventListener('click',()=>{if(innerWidth<=640)dong(false)});
  return a;
};
const veThe=t=>{
  const c=el('div','hm-the');c.append(el('b','',t.ten));
  t.dong.forEach(x=>c.append(el('p','',x)));
  if(t.muc){const d=el('dl');t.muc.forEach(([a,b])=>d.append(el('dt','',a),el('dd','',b)));c.append(d)}
  const l=el('p','hm-lk');
  if(t.loai==='dia')l.append(link(T('Xem ảnh'),'#'+t.id));
  if(t.duong)l.append(link(T('Chỉ đường'),t.duong));
  if(t.nguon)l.append(link(T('Nguồn: ')+t.nguon[0],t.nguon[1]));
  if(l.children.length)c.append(l);return c;
};
const cuon=x=>{ds.scrollTop=x.offsetTop-ds.offsetTop-10};
const noi=(ai,chu)=>{const t=el('div','hm-tin '+ai);t.append(el('p','hm-chu',chu));ds.append(t);return t};
const veGoi=xs=>goi.replaceChildren(...xs.map(x=>{const b=el('button','',x);b.type='button';b.onclick=()=>hoi(x);return b}));

// Chỉ tải dữ liệu khi có người mở khung chat
const js=(src)=>new Promise((ok,loi)=>{const s=el('script');s.src=src;s.onload=ok;s.onerror=loi;document.head.append(s)});
const json=u=>fetch(goc+u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.json()});
let may,lucTai=0;
const tai=()=>{
  if(may&&Date.now()-lucTai<36e5)return may;
  lucTai=Date.now();
  may=(async()=>{
    let[d,s,x,,,,a]=await Promise.all([json(EN?'hoi-meo/du-lieu-en.json':'hoi-meo/du-lieu.json'),json('su-kien/su-kien.json'),json('xu-huong/xu-huong.json').catch(()=>null),
      typeof TraLoi==='undefined'&&js(goc+(EN?'hoi-meo/tra-loi-en.js?v=':'hoi-meo/tra-loi.js?v=')+the.dataset.v),typeof Lich==='undefined'&&js(goc+'su-kien/lich.js'),typeof LE_HOI==='undefined'&&js(goc+'su-kien/le-hoi.js').then(()=>EN&&js(goc+'ngon-ngu/en-le-hoi.js')),json('su-kien/tu-dong.json').catch(()=>null)]);
    if(Array.isArray(a?.su_kien))s.su_kien=[...s.su_kien,...a.su_kien];
    if(EN){s.su_kien=EN.suKien(s.su_kien);x=x&&{mon:EN.quan(x.mon)}}
    return TraLoi.tao({...d,su_kien:s.su_kien,le_hoi:LE_HOI,xu_huong:x,Lich});
  })();
  may.catch(()=>{may=null});return may;
};
let ban=false;
const hoi=async cau=>{
  cau=cau.trim();if(!cau||ban)return;ban=true;
  const minh=noi('minh',cau);goi.replaceChildren();cuon(minh);
  try{
    const r=(!EN&&window.MewTools?.answer(cau))||(await tai()).hoi(cau),t=noi('meo',r.chu);
    r.the.forEach(x=>t.append(veThe(x)));
    if(r.them)t.append(link(r.them[0],r.them[1],'hm-them'));
    veGoi(r.goi);
    // Chỉ đếm loại câu hỏi, không ghi lại nội dung người xem gõ
    if(window.gtag)gtag('event','select_content',{content_type:'hoi-meo',content_id:r.y});
  }catch(e){console.error(e);noi('meo',T('Mèo chưa tải được dữ liệu. Bạn xem lại mạng rồi hỏi lại giúp mình nhé.'));veGoi([cau])}
  cuon(minh);ban=false;
};
f.addEventListener('submit',e=>{e.preventDefault();const c=o.value;if(ban)return;o.value='';hoi(c)});

// Bàn phím điện thoại che mất ô nhập, nên co khung theo phần màn hình còn thấy
const vv=window.visualViewport;
const co=()=>{if(hop.hidden||!vv)return;const phim=innerHeight-vv.height-vv.offsetTop;hop.style.setProperty('--phim',(phim>80?phim:0)+'px');hop.style.setProperty('--cao',vv.height+'px')};
if(vv){vv.addEventListener('resize',co);vv.addEventListener('scroll',co)}
const moRa=()=>{
  hop.hidden=false;mo.hidden=!mo.classList.contains('trong');mo.setAttribute('aria-expanded','true');co();tai().catch(()=>{});
  if(!ds.children.length){noi('meo',EN?T('Meo! Mình là robot Mèo Siêu Quậy. Bạn muốn đi đâu, xem gì ở Sài Gòn? Gõ không dấu mình cũng hiểu.'):'Bạn muốn đi đâu ở Sài Gòn, học AI, xem lịch âm hay tính chi tiêu? Gõ không dấu cũng được.');veGoi(EN?EN.goi:['Hôm nay có gì vui?','Cuối tuần đi đâu với bé?','Chỗ chơi miễn phí','Lịch âm hôm nay','Học Excel','Chi tiêu gia đình'])}
  (chamTay?tat:o).focus({preventScroll:true});
};
const dong=(tra=true)=>{hop.hidden=true;mo.hidden=false;mo.setAttribute('aria-expanded','false');if(tra)mo.focus({preventScroll:true})};
mo.addEventListener('click',()=>hop.hidden?moRa():dong());tat.addEventListener('click',()=>dong());
// Chọn một mục trong Menu thì thu khung chat lại trên điện thoại
document.addEventListener('menu-di',()=>{if(!hop.hidden&&innerWidth<=640)dong(false)});
hop.addEventListener('keydown',e=>{if(e.key==='Escape')dong()});
}
