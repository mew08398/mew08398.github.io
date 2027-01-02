// Trang tự lọc theo ngày hôm nay (giờ Việt Nam) mỗi lần mở, nên sự kiện đã qua luôn tự ẩn.
{
const T=window.T||((s,v)=>v?s.replace(/\{(\w+)\}/g,(_,k)=>v[k]):s),EN=window.NN; // chữ hiện cho người xem đi qua T để có bản tiếng Anh (ngon-ngu/)
const ThoiTiet=window.ThoiTiet||{suKien:()=>'',caNgay:()=>'',oLich(){},tai(){}}; // trang bản cũ còn trong máy người xem chưa gọi thoi-tiet.js thì vẫn vẽ lịch
const SO_NGAY=10,$=(s,r=document)=>r.querySelector(s),{ngay,tach,lanToi}=Lich;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const THU=EN?EN.thu:['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const LOAI={'le-hoi':'Lễ hội','am-nhac':'Âm nhạc','san-khau':'Sân khấu','ra-mat':'Premiere ra mắt phim','phim':'Liên hoan phim','trien-lam':'Triển lãm, sách','gia-dinh':'Gia đình','the-thao':'Thể thao','am-thuc':'Ẩm thực','mua-sam':'Mua sắm','ton-giao':'Tôn giáo'};
const NHOM={'dan-gian':'Lễ hội, ngày lễ lớn','van-hoa':'Ngày hội văn hóa','chua':'Chùa, miếu','cong-giao':'Công giáo','hoi-giao':'Hồi giáo','an-giao':'Ấn giáo'};
for(const o of[LOAI,NHOM])for(const k in o)o[k]=T(o[k]);
const thu=new URLSearchParams(location.search).get('ngay');             // ?ngay=2027-02-01 để xem thử một ngày khác
const luc=()=>thu&&/^\d{4}-\d\d-\d\d$/.test(thu)?Date.parse(thu+'T08:00:00+07:00'):Date.now();
const homNay=()=>Math.floor((luc()+7*36e5)/864e5);
const so=s=>{const[y,m,d]=s.split('-').map(Number);return ngay(y,m,d)};
const gan=e=>e.khu==='trung-tam'||!!e.gan,hang=e=>e.mien_phi&&gan(e)?0:1,sao=()=>{const d=el('div');d.innerHTML=SAO;return d.firstChild}; // nhãn ngôi sao, quy tắc ở nguon/sao.js. hang: miễn phí gần trung tâm đứng trước, chủ trang yêu cầu 31/12/2026
const dm=n=>{const t=tach(n);return EN?EN.dm(t):t.d+'/'+t.m},dmy=n=>dm(n)+(EN?' ':'/')+tach(n).y,thangN=m=>EN?EN.thang[m-1]:'tháng '+m;
const web=u=>/^https:\/\//.test(u)?u:null;
const U=location.origin+location.pathname;
const DT=matchMedia('(max-width:640px)').matches,HIEN=DT?5:8; // số sự kiện hiện sẵn ở mỗi khu, còn lại nằm sau nút Xem thêm
let nay=homNay(),ds=[],loc=new URLSearchParams(location.search).get('loai')||'',tim=''; // ?loai=ra-mat mở sẵn bộ lọc
// So chữ không phân biệt dấu, hoa thường: gõ "soobin" hay "toc tien" đều ra
const tron=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const gioXem=e=>e.gio||(e.le?'':T('ban tổ chức chưa công bố giờ'));
// Dòng nghệ sĩ và chương trình, dùng chung cho danh sách và lịch
const phanDien=(e,cho)=>{const ns=e.nghe_si||[],p=el('p','ns');
  if(ns.length)p.append(el('b','',T('Nghệ sĩ: ')),ns.slice(0,6).join(', ')+(ns.length>6?T(' và {n} người nữa',{n:ns.length-6}):''));
  else if(e.loai==='am-nhac')p.append(el('b','',T('Nghệ sĩ: ')),T('chưa công bố'));
  if(p.childNodes.length)cho.append(p);
  if(!e.chuong_trinh&&ns.length<=6)return;
  const d=el('details','ct');d.append(el('summary','',e.chuong_trinh?ns.length>6?T('Xem chương trình và đủ nghệ sĩ'):T('Xem chương trình'):T('Xem đủ nghệ sĩ')));
  if(e.chuong_trinh){const u=el('ul');u.append(...e.chuong_trinh.map(x=>el('li','',x)));d.append(u)}
  if(ns.length>6)d.append(el('p','',ns.join(', ')));
  cho.append(d)};

const khoang=(a,b)=>a===b?THU[tach(a).w]+', '+dm(a):dm(a)+' – '+dm(b);
const nhan=(a,b)=>a>nay?(a-nay===1?T('Ngày mai'):T('Còn {n} ngày',{n:a-nay})):b===nay?(a===b?T('Hôm nay'):T('Ngày cuối')):T('Đang diễn ra');
const lien=(chu,url,c)=>{const a=el('a',c,chu);a.href=url;a.rel='noopener';a.target='_blank';return a};
// Mở thẳng đường đi từ chỗ người xem: gần trung tâm thì đi bộ, xa hơn thì xe công cộng
const duong=e=>lien(T('Chỉ đường'),'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(e.ban_do||e.dia_diem+', TP Hồ Chí Minh')+'&travelmode='+(gan(e)?'walking':'transit'),'di');
// Dòng nguồn dưới các nút: Nguồn: A, B. Cùng kiểu với nguon/khung.js
const dongNguon=ds=>{const xs=(ds||[]).filter(([,u])=>web(u)),p=el('p','src');if(!xs.length)return'';p.append(T('Nguồn: '));xs.forEach(([a,u],i)=>p.append(i?', ':'',lien(a,u)));return p};
const ganDo=e=>{const b=el('button','gan-do',T('Gần đó có gì?'));b.type='button';b.dataset.quanh=e.ten;return b}; // menu.js mở bảng gan-ban.js
const anh=(id,cho)=>{const m=ANH[id];if(!m)return;const i=el('img');i.src=m.s;i.width=m.w;i.height=m.h;i.alt=m.alt;i.loading='lazy';i.decoding='async';if(m.pos)i.style.objectPosition=m.pos;const k=el('div','hinh');k.append(i);cho.append(k)};

// Một sự kiện: ô ngày bên trái, nội dung bên phải
const muc=(e,kieu)=>{
  const li=el('li','sk '+kieu+(e.a<=nay?' dang':'')),t=tach(Math.max(e.a,nay));
  if(kieu==='to')anh(e.anh,li);
  const o=el('div','o');
  if(e.a<=nay&&e.chua_ro_den)o.append(el('small','',T('đang')),el('b','',T('mở')),el('small','',T('cửa')));
  else if(e.a<=nay&&e.b>nay){o.append(el('small','',T('đến')),el('b','',tach(e.b).d),el('small','',thangN(tach(e.b).m)))}
  else o.append(el('small','',e.a<=nay?T('Hôm nay'):THU[t.w]),el('b','',t.d),el('small','',thangN(t.m)));
  const n=el('div','nd');
  const tag=el('p','tag');tag.append(el('span','tt',nhan(e.a,e.b)),el('span','',LOAI[e.loai]||T('Sự kiện')));if(e.mien_phi)tag.append(el('span','mp',T('Miễn phí')));
  if(gan(e))tag.prepend(sao());if(e.tu_dong)tag.append(el('span','',T('Web tự lấy')));if(e.nhan_hang)tag.append(el('span','',T('Tổ chức: ')+e.nhan_hang));
  if(e.trang_thai==='doi')tag.append(el('span','bao',T('Đã đổi lịch')));
  n.append(tag,el('h3','',e.ten));
  const g=el('p','khi',(e.chua_ro_den?T('Từ {x}',{x:dmy(e.a)}):khoang(e.a,e.b))+(gioXem(e)?' · '+gioXem(e):''));
  n.append(g,el('p','noi',e.dia_diem));phanDien(e,n);
  if(e.gia)n.append(el('p','gia',T('Giá: ')+e.gia));n.append(ThoiTiet.suKien({...e,...e.goc},Math.max(e.a,nay),nay)); // dự báo: thoi-tiet.js
  if(e.mo_ta)n.append(el('p','mt',e.mo_ta));
  const go=el('p','lk');
  if(!e.chua_ro_noi)go.append(duong(e));if(gan(e)&&!e.le&&!e.chua_ro_noi)go.append(ganDo(e));
  if(!e.chua_ro_den){
    const day=Math.max(e.a,nay),fmt=d=>new Date(d*86400000).toISOString().slice(0,10).replaceAll('-','');
    const add=el('button','gan-do',EN?'Save date · '+dm(day):'Lưu lịch '+dm(day));add.type='button';
    add.title=EN?'Download all-day reminder':'Tải nhắc lịch cả ngày, xem giờ trong mô tả';
    add.onclick=()=>{
      const escape=s=>String(s).replaceAll('\\','\\\\').replace(/\r?\n|\r/g,'\\n').replace(/[,;]/g,'\\$&');
      const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mew//Saigon//VI','BEGIN:VEVENT',
        'UID:'+encodeURIComponent(e.id||e.ten)+'-'+fmt(day)+'@mew08398.github.io',
        'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',
        'DTSTART;VALUE=DATE:'+fmt(day),'DTEND;VALUE=DATE:'+fmt(day+1),
        'SUMMARY:'+escape(e.ten),'LOCATION:'+escape(e.dia_diem||''),
        'DESCRIPTION:'+escape([g.textContent,e.nguon?.[0]?.[1]].filter(Boolean).join(' · ')),
        'TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR',''].join('\r\n');
      const a=el('a'),url=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));
      a.href=url;a.download='Mew-'+fmt(day)+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    };go.append(add);
  }
  n.append(go,dongNguon(e.nguon));li.append(o,n);return li;
};
const veSapToi=()=>{
  const het=nay+SO_NGAY,bay=luc();
  // Sự kiện báo chí công bố + lễ hội hàng năm rơi vào 10 ngày tới
  // Khi tìm theo tên thì tìm hết mọi sự kiện đã biết, kể cả sau 10 ngày
  const q=tron(tim),sap=ds.filter(e=>e.trang_thai!=='huy').map(e=>({...e,a:so(e.tu),b:so(e.den)})).filter(e=>e.b>=nay&&!(e.het&&Date.parse(e.het)<bay));
  // Premiere công bố trước nhiều tuần: bấm bộ lọc này thì hiện hết, không giới hạn 10 ngày
  const RM='ra-mat',co=sap.filter(e=>q||e.a<=het||loc===RM&&e.loai===RM);
  $('#ds-ten').replaceChildren(...[...new Set(sap.flatMap(e=>e.nghe_si||[]))].sort((a,b)=>a.localeCompare(b,'vi')).map(x=>{const o=el('option');o.value=x;return o}));
  const le=LE_HOI.filter(l=>!l.q.thang).map(l=>{const x=lanToi(l.q,nay);return{ten:l.ten,gan:l.gan,loai:/^(dan-gian|van-hoa)$/.test(l.nhom)?'le-hoi':'ton-giao',khu:l.khu,a:x[0],b:x[1],gio:/âm|Giêng|Hồi|lunar|Islamic/.test(l.khi)?l.khi:'',dia_diem:l.noi,ban_do:l.ban_do,mo_ta:l.mo_ta,goc:l.goc,nguon:l.nguon?[l.nguon]:[],anh:l.anh,noi_bat:!!l.lon,le:true}}).filter(e=>e.a<=het);
  // Triển lãm dài ngày đã mở từ trước xếp cuối, nhường chỗ cho sự kiện sắp hết hoặc sắp tới
  const moc=e=>e.a<nay&&e.b>het?het+1:Math.max(e.a,nay);
  const w=tach(nay).w,t7=w?nay+6-w:nay-1,cuoi=e=>e.b>=Math.max(nay,t7)&&e.a<=t7+1;
  const tat=[...co,...le].sort((x,y)=>hang(x)-hang(y)||moc(x)-moc(y)||x.b-y.b);
  const loai=[...new Set([...tat.map(e=>e.loai),...(sap.some(e=>e.loai===RM)?[RM]:[])])].sort((a,b)=>Object.keys(LOAI).indexOf(a)-Object.keys(LOAI).indexOf(b)),mp=tat.some(e=>e.mien_phi);
  const nh=tat.some(e=>e.nhan_hang),ns=tat.some(e=>e.nghe_si);
  if(loc&&!['mp','hn','ct'].includes(loc)&&!(loc==='nh'&&nh)&&!(loc==='ns'&&ns)&&!loai.includes(loc))loc='';
  const L=$('#loc');L.replaceChildren(...[['',T('Tất cả')],['hn',T('Hôm nay')],['ct',T('Cuối tuần')],...(ns?[['ns',T('Có nghệ sĩ')]]:[]),...(mp?[['mp',T('Miễn phí')]]:[]),...(nh?[['nh',T('Nhãn hàng tổ chức')]]:[]),...loai.map(x=>[x,LOAI[x]||T('Khác')])].map(([v,c])=>{const b=el('button','',c);b.type='button';b.setAttribute('aria-pressed',v===loc);b.onclick=()=>{loc=v;veSapToi();[...$('#loc').children].find(x=>x.getAttribute('aria-pressed')==='true').focus({preventScroll:true})};return b}));
  const xem=tat.filter(e=>q?(' '+tron([e.ten,e.nhan_hang||'',...(e.nghe_si||[])].join(' '))).includes(' '+q):!loc||(loc==='ns'?!!e.nghe_si:loc==='hn'?e.a<=nay:loc==='ct'?cuoi(e):loc==='mp'?e.mien_phi:loc==='nh'?e.nhan_hang:e.loai===loc));
  const tt=xem.filter(e=>e.khu==='trung-tam'),to=[...co,...le].filter(e=>tt.includes(e)&&e.noi_bat&&ANH[e.anh]).sort((x,y)=>hang(x)-hang(y));
  // Ở trung tâm: tối đa ba sự kiện nổi bật có ảnh lớn, miễn phí trước rồi theo thứ tự trong su-kien.json; còn lại xếp thành danh sách
  const lon=to.slice(0,3),nho=tt.filter(e=>!lon.includes(e));
  const do_=(ul,xs,k)=>{
    const ms=xs.map(e=>muc(e,k));ul.replaceChildren(...ms);
    if(ul.nextElementSibling?.classList.contains('them'))ul.nextElementSibling.remove();
    if(ms.length<=HIEN+2)return;
    ms.forEach((x,i)=>x.hidden=i>=HIEN);const b=el('button','nut them',T('Xem thêm {n} sự kiện',{n:ms.length-HIEN}));b.type='button';
    b.onclick=()=>{b.remove();ms.forEach(x=>x.hidden=false);ms[HIEN].tabIndex=-1;ms[HIEN].focus({preventScroll:true})};ul.after(b)};
  const dat=(id,xs,k)=>{do_($('#'+id+' ul'),xs,k);$('#'+id).hidden=!xs.length};
  $('#tt-to').replaceChildren(...lon.map(e=>muc(e,'to')));$('#tt-to').hidden=!lon.length;$('#tt-to').dataset.n=lon.length;
  do_($('#tt-nho'),nho,'vua');$('#kv-tt').hidden=!tt.length;
  dat('kv-lc',xem.filter(e=>e.khu==='lan-can'),'vua');dat('kv-xa',xem.filter(e=>e.khu==='xa'),'gon');
  $('#trong').hidden=!!xem.length;
  $('#khoang').textContent=T('Từ {a} đến {b}',{a:dm(nay),b:dmy(het)});
  $('#trong').textContent=q?T('Chưa thấy sự kiện sắp tới nào có “{x}”. Bạn thử gõ ngắn hơn, hoặc quay lại sau vì danh sách cập nhật mỗi ngày.',{x:tim.trim()}):T('Chưa có sự kiện nào được công bố cho mục này trong 10 ngày tới.');
  $('#loc').hidden=!!q;
  $('#dem').textContent=q?T('{n} sự kiện sắp tới có “{x}”',{n:xem.length,x:tim.trim()}):T('{n} sự kiện',{n:xem.length})+(xem.some(gan)?T(', trong đó {n} gần trung tâm',{n:xem.filter(gan).length}):'')+(!q&&xem.some(e=>!hang(e))&&xem.some(hang)?T('. Miễn phí ở trung tâm xếp trước'):'');
};
$('#tim').addEventListener('input',e=>{tim=e.target.value;veSapToi()});
$('#tim').form.addEventListener('submit',e=>{e.preventDefault();$('#tim').blur()});
const veHangNam=()=>{
  const xs=LE_HOI.map(l=>{const x=lanToi(l.q,nay);return{...l,a:x[0],b:x[1]}}).sort((x,y)=>x.a-y.a);
  const the=l=>{const li=el('li','lh'),t=tach(l.a),o=el('div','o');
    if(l.q.thang)o.append(el('small','',T('tháng')),el('b','',EN?EN.thang[l.q.thang-1].slice(0,3):l.q.thang),el('small','',t.y));else o.append(el('small','',THU[t.w]),el('b','',t.d),el('small','',EN?EN.thang[t.m-1].slice(0,3)+' '+t.y:t.m+'/'+t.y));
    const n=el('div','nd'),tag=el('p','tag');if(gan(l))tag.append(sao());tag.append(el('span','',NHOM[l.nhom]));n.append(tag,el('h3','',l.ten));
    n.append(el('p','khi',l.khi+(l.b>l.a&&!l.q.duong&&!l.q.thang?T(' (năm {y}: {a} – {b})',{y:t.y,a:dm(l.a),b:dm(l.b)}):'')),el('p','noi',l.noi),el('p','mt',l.mo_ta));
    const g=el('p','lk');g.append(duong({...l,dia_diem:l.noi}));n.append(g,dongNguon(l.nguon&&[l.nguon]));li.append(o,n);return li};
  const loc2=k=>xs.filter(l=>l.khu===k||(k==='tp'&&l.khu!=='xa'));
  const tp=loc2('tp').map(the),nut=$('#them'),H=DT?4:8;tp.forEach((x,i)=>x.hidden=i>=H&&!nut.hidden);$('#hn-tp').replaceChildren(...tp);nut.textContent=T('Xem thêm {n} ngày lễ trong năm',{n:tp.length-H});
  nut.onclick=()=>{nut.hidden=true;tp.forEach(x=>x.hidden=false);tp[H].tabIndex=-1;tp[H].focus({preventScroll:true})};$('#hn-xa').replaceChildren(...loc2('xa').map(the));
  // Băng ảnh: các lễ lớn sắp tới gần nhất
  const co=new Set();
  $('#bang').replaceChildren(...xs.filter(l=>l.lon&&ANH[l.anh]&&!co.has(l.anh)&&co.add(l.anh)).slice(0,9).map(l=>{const li=el('li'),k=el('div','the');anh(l.anh,k);const s=el('span');s.append(el('small','',l.q.thang?EN?EN.thang[l.q.thang-1]+' '+tach(l.a).y:'Tháng '+l.q.thang+'/'+tach(l.a).y:khoang(l.a,l.b)+(l.a>nay?T(' · còn {n} ngày',{n:l.a-nay}):'')),l.ten);k.append(s);if(gan(l))k.append(sao());li.append(k);return li}));
};

// ---- Lịch tháng: số sự kiện mỗi ngày, bấm vào ngày để xem tóm tắt và chép bài đăng ----
const DAI=21; // sự kiện dài hơn số ngày này chỉ tính vào ngày mở cửa, các ngày sau nằm ở dòng "Đang mở dài ngày"
const NEN=[['th','Threads','https://www.threads.com/intent/post?text='],['fb','Facebook','https://www.facebook.com/'],['zl','Zalo','https://chat.zalo.me/'],['tt','TikTok','https://www.tiktok.com/upload'],['ig','Instagram','https://www.instagram.com/']];
const THE={'le-hoi':'lehoi','am-nhac':'amnhac','san-khau':'sankhau','ra-mat':'ramatphim','phim':'phimchieurap','trien-lam':'trienlam','gia-dinh':'giadinh','the-thao':'thethao','am-thuc':'amthuc','mua-sam':'muasam','ton-giao':'tongiao'};
let thang=null,chonNgay=null,nen='th';
const locLich={mp:false,tt:false}; // bộ lọc của lịch: miễn phí, trung tâm; bật được cả hai
const qua=e=>(!locLich.mp||e.mien_phi)&&(!locLich.tt||gan(e));
const thuDay=n=>{const x=THU[tach(n).w];return x==='Chủ nhật'?'Chủ nhật':x.replace('Thứ','thứ')};
const dauThang=n=>{const t=tach(n);return ngay(t.y,t.m,1)},themThang=(n,k)=>{const t=tach(n),i=t.y*12+t.m-1+k;return ngay(Math.floor(i/12),i%12+1,1)};
const leGoc=(l,x)=>({ten:l.ten,gan:l.gan,loai:/^(dan-gian|van-hoa)$/.test(l.nhom)?'le-hoi':'ton-giao',khu:l.khu,a:x[0],b:x[1],dia_diem:l.noi,ban_do:l.ban_do,mo_ta:l.mo_ta,goc:l.goc,nguon:l.nguon?[l.nguon]:[],noi_bat:!!l.lon,le:true});
// Mọi sự kiện đã biết chạm vào khoảng [a,b]
const trongKhoang=(a,b)=>{
  const bay=luc(),r=ds.filter(e=>e.trang_thai!=='huy'&&!(e.het&&Date.parse(e.het)<bay)).map(e=>({...e,a:so(e.tu),b:so(e.den)})).filter(e=>e.b>=a&&e.a<=b);
  for(const l of LE_HOI)if(!l.q.thang)for(let x=lanToi(l.q,a);x&&x[0]<=b;x=lanToi(l.q,x[1]+1))r.push(leGoc(l,x));
  return r.filter(qua)};
const KHU=['trung-tam','lan-can','xa'];
const cuaNgay=(xs,n)=>{const c=xs.filter(e=>e.a<=n&&e.b>=n),dai=e=>e.b-e.a>DAI&&e.a!==n;
  return{chinh:c.filter(e=>!dai(e)).sort((x,y)=>hang(x)-hang(y)||!!y.noi_bat-!!x.noi_bat||KHU.indexOf(x.khu)-KHU.indexOf(y.khu)||!!y.nghe_si-!!x.nghe_si||(x.b-x.a)-(y.b-y.a)),dai:c.filter(dai)}};
// Giờ chỉ ghi vào bài khi chắc chắn đúng cho ngày đó
const gioNgay=e=>EN?e.gio&&(e.a===e.b||!/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b|not announced/.test(e.gio))?e.gio:'':e.gio&&(e.a===e.b||/rạng sáng/.test(e.gio)||/^(Từ )?\d/.test(e.gio)&&!/ngày \d|\d\/\d/.test(e.gio))?e.gio:'';
const noiGon=e=>e.dia_diem.split(',')[0];
const baiDang=(n,p,{chinh,dai})=>{
  const t=tach(n),xs=chinh.length?chinh:dai,w=t.w,cuoi=w===0||w===6;
  const loai=[...new Set(xs.map(e=>e.loai))].map(x=>THE[x]).filter(Boolean);
  // Nghệ sĩ của sự kiện đứng đầu bài: fan hay tìm theo tên
  const the=(xs.slice(0,8).find(e=>e.nghe_si)?.nghe_si||[]).map(x=>tron(x.replace(/^(NSND|NSƯT|MC|DJ|Nhạc trưởng) /,'')).replace(/ /g,'')).slice(0,{fb:1,zl:1,tt:2,ig:2}[p]||0);
  const tags=[...new Set(['sukiensaigon',...the,'saigon',...(locLich.mp?['mienphi']:[]),...(cuoi?['cuoituan']:[]),...loai,'tphcm'])].slice(0,{th:1,fb:3,zl:3,tt:5,ig:5}[p]).map(x=>'#'+x).join(' ');
  const dau='Sài Gòn '+thuDay(n)+' '+dm(n)+' có gì chơi'+(locLich.mp?' miễn phí':'')+(locLich.tt?' gần trung tâm':'')+'?',link=U+'?b='+p+'-lich#'+t.d+'-'+t.m+(locLich.mp?'-mp':'')+(locLich.tt?'-tt':'');
  const dong=e=>{const g=gioNgay(e).replace(' (dự kiến)',', dự kiến').replace(/(^|, )ban tổ chức chưa công bố.*/i,''),ns=(e.nghe_si||[]).filter(x=>e.loai!=='am-nhac'||!e.ten.includes(x));return'• '+e.ten+(g?' ('+g+')':'')+'\n'+(ns.length?'Có '+ns.slice(0,p==='th'?4:8).join(', ')+(ns.length>(p==='th'?4:8)?'...':'')+'\n':'')+noiGon(e)+(e.mien_phi?', miễn phí':e.gia&&e.gia.length<32?', '+e.gia.charAt(0).toLowerCase()+e.gia.slice(1):'')};
  const ghep=k=>[dau,'',...xs.slice(0,k).map(dong),...(xs.length>k?['','Còn '+(xs.length-k)+' sự kiện nữa trong ngày:']:['','Xem chương trình, giá vé và đường đi:']),link,'',tags].join('\n');
  let k=Math.min(xs.length,p==='th'?xs.length:8);while(k>1&&p==='th'&&[...ghep(k)].length>500)k--;
  return ghep(k)};
const chepChu=async(b,chu)=>{const cu=b.dataset.cu??=b.textContent;let ok=true;try{await navigator.clipboard.writeText(chu)}catch{ok=false}
  b.textContent=ok?'Đã chép':'Chưa chép được, hãy giữ vào bài để chọn chữ';setTimeout(()=>b.textContent=cu,2500);return ok};
const ghiChep=(p,n)=>window.gtag&&gtag('event','select_content',{content_type:'chep-bai',content_id:p+' '+dmy(n)});
const veNgay=()=>{
  const k=$('#ngay');k.hidden=chonNgay===null;if(k.hidden)return;
  const n=chonNgay,c=cuaNgay(trongKhoang(n,n),n);
  k.replaceChildren();const h=el('h3','',THU[tach(n).w]+', '+dmy(n));h.tabIndex=-1;
  k.append(h,el('p','ph',c.chinh.length?T('{n} sự kiện',{n:c.chinh.length})+(locLich.mp?T(' miễn phí'):'')+(locLich.tt?T(' gần trung tâm'):T(', {n} gần trung tâm',{n:c.chinh.filter(gan).length}))+T('. Bấm vào tên để xem thêm.'):locLich.mp||locLich.tt?T('Không có sự kiện nào khớp bộ lọc trong ngày này.'):T('Chưa có sự kiện nào được công bố riêng cho ngày này.')),ThoiTiet.caNgay(n));
  const dong=e=>{const li=el('li'),ar=el('article'),d=el('details'),s=el('summary');s.append(el('h3','',e.ten),el('p','',[gioNgay(e)||(!e.gio||/chưa công bố|not announced/.test(e.gio)?gioXem(e):''),noiGon(e)].filter(Boolean).join(' · ')));if(e.nghe_si)s.append(el('p','ns',e.nghe_si.slice(0,3).join(', ')+(e.nghe_si.length>3?T(' và {n} người nữa',{n:e.nghe_si.length-3}):'')));
    if(gan(e))s.children[1].append(' ',sao());if(e.mien_phi)s.children[1].append(' ',el('span','mp',T('Miễn phí')));d.append(s);if(e.mo_ta)d.append(el('p','mt',e.mo_ta));phanDien(e,d);if(e.gia)d.append(el('p','',T('Giá: ')+e.gia));if(e.gio&&!gioNgay(e))d.append(el('p','',T('Giờ: ')+e.gio));d.append(ThoiTiet.suKien({...e,...e.goc},n,nay,true));
    const g=el('p','lk');if(!e.chua_ro_noi)g.append(duong(e));if(gan(e)&&!e.le&&!e.chua_ro_noi)g.append(ganDo(e));d.append(g,dongNguon(e.nguon));ar.append(d);li.append(ar);return li};
  if(c.chinh.length){const ul=el('ul','tomtat'),ms=c.chinh.map(dong);ul.append(...ms);k.append(ul);
    if(ms.length>7){ms.forEach((x,i)=>x.hidden=i>=5);const b=el('button','nut them',T('Xem thêm {n} sự kiện',{n:ms.length-5}));b.type='button';b.onclick=()=>{b.remove();ms.forEach(x=>x.hidden=false);ms[5].querySelector('summary').focus({preventScroll:true})};k.append(b)}}
  if(c.dai.length){const d=el('details','mo-dai'),ul=el('ul','tomtat');ul.append(...c.dai.map(dong));d.append(el('summary','',T('{n} nơi đang mở dài ngày',{n:c.dai.length})),ul);k.append(d)}
  if(EN||!c.chinh.length&&!c.dai.length)return; // bài đăng sẵn chỉ dành cho người xây kênh Việt
  const bx=el('div','dang-bai'),nt=el('div','nt'),bai=el('p','mau'),nut=el('p','nuts'),chep=el('button','nut','Chép bài và hashtag'),mo=el('a','nut sang');
  nt.setAttribute('role','group');nt.setAttribute('aria-label','Chọn nền tảng');chep.type='button';mo.target='_blank';mo.rel='noopener';
  const ve1=()=>{const[p,ten,u]=NEN.find(x=>x[0]===nen),chu=baiDang(n,p,c);bai.textContent=chu;[...nt.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===p));
    mo.textContent=p==='th'?'Đăng lên Threads':'Chép và mở '+ten;mo.href=p==='th'?u+encodeURIComponent(chu):u};
  nt.append(...NEN.map(([p,ten])=>{const b=el('button','',ten);b.type='button';b.dataset.n=p;b.onclick=()=>{nen=p;ve1()};return b}));
  chep.onclick=()=>{chepChu(chep,bai.textContent);ghiChep(nen,n)};
  mo.onclick=()=>{if(nen!=='th')navigator.clipboard?.writeText(bai.textContent).catch(()=>{});ghiChep(nen,n)};
  nut.append(chep,mo);
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){const g=el('button','nut sang','Gửi qua ứng dụng');g.type='button';g.onclick=()=>{navigator.share({text:bai.textContent}).catch(()=>{});ghiChep(nen,n)};nut.append(g)}
  bx.append(el('h4','','Bài đăng sẵn cho ngày này'),nt,bai,nut);k.append(bx);ve1()};
const veLich=()=>{
  const goc=dauThang(nay);if(thang===null||thang<goc)thang=goc;if(chonNgay!==null&&chonNgay<nay)chonNgay=null;
  // Lấp đủ tuần cuối bằng mấy ngày đầu tháng sau, để cuối tháng vẫn thấy cuối tuần tới
  const het=themThang(thang,1)-1,cuoi=het+(7-tach(het).w)%7,xs=trongKhoang(Math.max(thang,nay),cuoi),t=tach(thang),o=$('#o-lich');
  $('#ten-thang').textContent=EN?EN.thang[t.m-1]+' '+t.y:'Tháng '+t.m+', '+t.y;$('#thang-truoc').disabled=thang<=goc;$('#thang-sau').disabled=thang>=themThang(goc,11);
  const ra=[];for(let i=(t.w+6)%7;i--;)ra.push(el('span'));
  for(let n=thang;n<=cuoi;n++){const d=tach(n).d;
    if(n<nay){ra.push(el('span','qua',d));continue}
    const c=cuaNgay(xs,n),s=c.chinh.length,b=el('button','m'+(s>9?3:s>4?2:s?1:0));b.type='button';b.append(el('b','',n>het?dm(n):d));
    if(s)b.append(el('small','',s));const le=c.chinh.find(e=>e.le&&e.noi_bat);if(le)b.classList.add('le');
    if(n===nay)b.classList.add('nay');b.setAttribute('aria-pressed',n===chonNgay);
    b.setAttribute('aria-label',THU[tach(n).w]+' '+dm(n)+(n===nay?T(', hôm nay'):'')+', '+(s?T('{n} sự kiện',{n:s}):T('chưa có sự kiện'))+(le?', '+le.ten:''));
    ThoiTiet.oLich(b,n);b.onclick=()=>{chonNgay=n;[...o.querySelectorAll('button')].forEach(x=>x.setAttribute('aria-pressed',x===b));veNgay();toiNgay()};ra.push(b)}
  o.replaceChildren(...ra)};
// Trên điện thoại bảng tóm tắt nằm dưới lịch: cuộn tới nếu nó đang ở ngoài màn hình
const toiNgay=()=>{const r=$('#ngay').getBoundingClientRect();if(r.top>innerHeight*.55||r.top<60)$('#ngay').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
const doiThang=k=>{thang=themThang(thang,k);veLich()};
const loc2n=[...document.querySelectorAll('#loc-lich button')],veLoc=()=>loc2n.forEach(b=>b.setAttribute('aria-pressed',locLich[b.dataset.l]));
loc2n.forEach(b=>b.onclick=()=>{locLich[b.dataset.l]=!locLich[b.dataset.l];veLoc();veLich();veNgay()});
$('#thang-truoc').onclick=()=>doiThang(-1);$('#thang-sau').onclick=()=>doiThang(1);
// Link trong bài đăng mở đúng ngày: #9-1 là ngày 9/1 gần nhất sắp tới
let daMo=false;
const moNgay=()=>{if(daMo)return;daMo=true;const m=/^#(\d{1,2})-(\d{1,2})(-mp)?(-tt)?$/.exec(location.hash);
  if(m){locLich.mp=!!m[3];locLich.tt=!!m[4];veLoc();const y=tach(nay).y,n=[y,y+1].map(z=>ngay(z,+m[2],+m[1])).find(x=>x>=nay&&tach(x).d===+m[1]);if(n!==undefined&&n<themThang(dauThang(nay),12)){chonNgay=n;thang=dauThang(n);setTimeout(()=>$(matchMedia('(min-width:1001px)').matches?'#lich':'#ngay').scrollIntoView(),60)}}
  if(chonNgay===null&&matchMedia('(min-width:1001px)').matches)chonNgay=nay};
// Bấm một link có ngày ngay trên trang này (lời chúc năm mới) thì mở đúng ngày đó
addEventListener('hashchange',()=>{if(/^#\d/.test(location.hash)){daMo=false;ve()}});
// Tới từ Menu ở trang khác: danh sách vẽ xong mới biết vị trí đúng, nên cuộn lại tới phần được chọn
let daToi=false;
const ve=()=>{nay=homNay();moNgay();veLich();veNgay();veSapToi();veHangNam();ThoiTiet.tai();
  if(!daToi){daToi=true;const x=/^#[a-z-]+$/.test(location.hash)&&$(location.hash);if(x&&x.matches('section')&&scrollY<innerHeight*3)setTimeout(()=>{
    // Dự báo thời tiết tải sau làm các khung phía trên cao thêm: giữ đúng mục tới khi người xem chạm, cuộn hoặc hết 3 giây
    const ve=()=>x.scrollIntoView({behavior:'instant'}),ro=new ResizeObserver(ve),thoi=()=>ro.disconnect();
    ve();ro.observe(document.body);['wheel','touchstart','pointerdown','keydown'].forEach(k=>addEventListener(k,thoi,{once:true,passive:true}));setTimeout(thoi,3000)},60)}};
// tu-dong.json: sự kiện máy tự lấy (README, “Web tự cập nhật”). Thiếu hay hỏng thì trang vẫn chạy với danh sách làm tay. Cùng một nguồn thì mục làm tay thắng
const themTuDong=(ds,a)=>{const co=new Set(ds.flatMap(e=>(e.nguon||[]).map(x=>x[1])));return[...ds,...(Array.isArray(a?.su_kien)?a.su_kien:[]).filter(e=>e&&e.tu_dong&&e.ten&&e.dia_diem&&/^\d{4}-\d\d-\d\d$/.test(e.tu)&&/^\d{4}-\d\d-\d\d$/.test(e.den)&&web(e.nguon?.[0]?.[1])&&!co.has(e.nguon[0][1]))]};
const tai=()=>Promise.all([fetch('/su-kien/su-kien.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.json()}),fetch('/su-kien/tu-dong.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)]).then(([d,a])=>{
  const xs=themTuDong(d.su_kien,a);ds=EN?EN.suKien(xs):xs;const t=Math.floor((Math.max(Date.parse(d.cap_nhat),Date.parse(a?.luc)||0)+7*36e5)/864e5);$('#moi').textContent=T('Danh sách cập nhật ngày {x}.',{x:dmy(t)});ve();
}).catch(()=>{ve();$('#moi').textContent=T('Chưa tải được danh sách sự kiện mới. Bạn thử mở lại trang nhé.')});
tai();
// Để trang mở qua đêm thì khi quay lại sẽ tự vẽ theo ngày mới
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tai()});

$('.gui').addEventListener('click',async e=>{const b=e.target,cu=b.textContent;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);b.textContent=T('Đã chép link')}catch{b.textContent=U}setTimeout(()=>b.textContent=cu,2500)});
}
