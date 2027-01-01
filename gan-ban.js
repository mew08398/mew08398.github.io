// "Gần bạn lúc này": chọn chỗ đang mở và sự kiện đang hoặc sắp diễn ra gần người xem, theo giờ TP.HCM.
// Cũng vẽ khung "Giờ này đi đâu?" ở đầu trang du lịch và bảng "Gần đó có gì" của từng nơi. Vị trí chỉ nằm trong bộ nhớ của trang đang mở: không gửi đi, không lưu, không ghi vào số liệu.
// Phần đầu (GanBan) chạy được cả trong Node để kiểm tra dữ liệu; phần sau là giao diện.
{
const GOC=[10.77663,106.70316]; // Nhà hát Thành phố, cùng điểm gốc với nhãn ngôi sao (nguon/sao.js)
const XA=25;   // km: xa trung tâm hơn mức này thì gợi ý quanh trung tâm
const VUA=10;  // km: ưu tiên chỗ trong khoảng này
const SAP=180; // phút: sự kiện bắt đầu trong khoảng này thì tính là sắp diễn ra; sự kiện noi_bat thì 6 giờ
const km=(a,b)=>Math.hypot((a[0]-b[0])*110.6,(a[1]-b[1])*109.35);
const doi=s=>{const[a,b]=s.split(':');return+a*60+ +b};
const congNgay=(s,n)=>new Date(Date.parse(s+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
// Đọc dòng giờ mở cửa thành các khung [phút mở, phút đóng hoặc null] cho một ngày. Không đọc được thì trả về [], không đoán.
const khung=(chu,ngay)=>{
  const x=new Date(ngay+'T00:00:00Z'),thu=x.getUTCDay(),dm=x.getUTCDate()+'/'+(x.getUTCMonth()+1);
  const c=String(chu||'').split(/, mùng|\(/)[0].replace(/\s*[–-]\s*(?=\d{1,2}:)/g,'–');
  if(/nghỉ thứ Hai/i.test(c)&&thu===1)return[];
  if(/ngoài trời|mở cả ngày/i.test(c))return[[360,1320]];
  // Giờ gắn với một ngày cụ thể ("19:00 ngày 2/2", "rạng sáng 1/1") chỉ tính cho đúng ngày đó
  const r=[],rieng=/(\d{1,2}:\d\d)(?:–(\d{1,2}:\d\d))?\s*(?:ngày|rạng sáng)\s*(\d{1,2}\/\d{1,2})/g;let m,con=c;
  while(m=rieng.exec(c)){if(m[3]===dm&&!/đến\s*$/i.test(c.slice(0,m.index)))r.push([doi(m[1]),m[2]?doi(m[2]):null]);con=con.replace(m[0],'')}
  const kep=[...con.matchAll(/(\d{1,2}:\d\d)–(\d{1,2}:\d\d)/g)].map(m=>[doi(m[1]),doi(m[2])]);
  if(kep.length)return kep.map(([a,b])=>[a,b<=a?b+1440:b]);
  if(r.length||con!==c||/chưa công bố/.test(c))return r;
  if(m=/từ (\d{1,2}:\d\d)[^\d]*đến (\d{1,2}:\d\d)/i.exec(c)){const a=doi(m[1]),b=doi(m[2]);return[[a,b<=a?b+1440:b]]}
  // "6:00 tới trưa": chỉ chắc tới 11:00
  if(m=/(\d{1,2}:\d\d) tới trưa/.exec(c))return[[doi(m[1]),660,'trua']];
  if(m=/^\D*?từ (\d{1,2}:\d\d)/i.exec(c))return[[doi(m[1]),null,true]];
  return[...c.matchAll(/(\d{1,2}:\d\d)/g)].slice(0,/ và /.test(c)?9:1).map(m=>[doi(m[1]),null])};
// Tình trạng của một nơi lúc này. luc: {ngay:'2026-12-31',phut:1130}. Trả về null nếu không hợp để đi bây giờ
const tinh=(x,luc)=>{
  // Chỗ ngoài trời: hợp để đi từ 5:00 tới 23:00
  if(x.luon){if((x.tu&&(luc.ngay<x.tu||luc.ngay>x.den))||luc.phut<300||luc.phut>=1380)return null;return{k:'mo',a:300,b:1380,luon:true}}
  let sau=null;
  for(const d of[-1,0,1]){
    const ng=congNgay(luc.ngay,d);// Đếm ngược lúc 0:00 ngày hôm sau vẫn thuộc sự kiện của đêm trước
    if(x.tu&&(ng<x.tu||ng>x.den)&&!(ng===congNgay(x.den,1)&&/\D0:\d\d ngày/.test(x.gio)))continue;
    for(const[a0,b0,mo]of khung(x.mo||x.gio,ng)){
      const a=a0+d*1440,b=b0===null?null:b0+d*1440,p=luc.phut;
      if(a<=p){
        if(b!==null&&p<b){if(b-p<=(x.nhom==='an'?20:30))continue;return{k:'mo',a,b,trua:mo==='trua'}}
        // Biết giờ bắt đầu mà không biết giờ kết thúc: nói đúng như vậy, và chỉ trong 6 giờ đầu, trước 22:30
        if(b===null&&mo===true&&p-a<360&&p<1350)return{k:'tu',a}
      }else if(!sau||a<sau.a)sau={k:'sap',a,b};
    }}
  return sau};
// bo, trong: khi xem quanh một nơi thì bỏ chính nơi đó và chỉ lấy chỗ trong bán kính này (km)
const chon=(ds,luc,tu,bo,trong)=>{
  const xa=tu?km(tu,GOC):0,diem=tu&&xa<=XA?tu:GOC;
  const co=ds.filter(x=>x.td&&x.ten!==bo&&!(trong&&km(diem,x.td)>trong)).map(x=>({...x,km:km(diem,x.td),t:tinh(x,luc)})).filter(x=>x.t&&(!x.het||Date.parse(x.het)>luc.ms));
  const p=luc.phut,nhom={};
  for(const k of['an','choi','tham-quan']){
    const xs=co.filter(x=>(x.toi&&p>=1050?'choi':x.nhom)===k),gan=y=>{const v=y.filter(x=>x.km<=VUA);return v.length?v:y};
    const nay=gan(xs.filter(x=>x.t.k!=='sap'||x.suKien&&x.t.a-p<=(x.lon?360:SAP))).sort((a,b)=>a.km-b.km);
    // Đang mở ít quá (khuya, sáng sớm) thì thêm chỗ mở cửa sớm nhất sắp tới
    const them=nay.length<3?gan(xs.filter(x=>x.t.k==='sap'&&!nay.includes(x)&&x.t.a-p<=600)).sort((a,b)=>a.t.a+a.km*20-b.t.a-b.km*20).slice(0,4-nay.length):[];
    nhom[k]=[...nay,...them]}
  const thu=p<300?['an','choi','tham-quan']:p<570?['an','tham-quan','choi']:p<660?['tham-quan','an','choi']:p<840?['an','tham-quan','choi']:p<1050?['tham-quan','choi','an']:p<1200?['an','choi','tham-quan']:['choi','an','tham-quan'];
  return{xa,diem,quanh:diem===GOC?'goc':'ban',nhom:thu.map(k=>[k,nhom[k]]).filter(x=>x[1].length),mo:co.filter(x=>x.t.k!=='sap').length}};
// Mỗi nhóm một chỗ hợp nhất lúc này, đi bộ được từ Nhà hát Thành phố, cho khung "Giờ này đi đâu?". mp: sự kiện miễn phí được cộng điểm. mua: trời dễ mưa thì tránh chỗ ngoài trời
const nhanh=(ds,luc,mua)=>{const p=luc.phut,diem=x=>x.km+(x.km>3?5:0)+(x.t.k==='sap'&&!(x.suKien&&(x.lon||x.t.a-p<=120))?3+(x.t.a-p)/120:0)+(x.t.luon?mua?6:p<1050?1:.6:0)-(x.suKien&&(x.t.k==='sap'||x.tu===x.den)&&x.t.a-p<=120?2:0)-(x.lon&&x.t.b-x.t.a<=360||x.lon&&x.t.k==='sap'?3:0)+(x.t.b&&!x.suat&&!x.suKien&&x.t.b-p<60?2:0)-(x.suKien&&x.mp?1:0);
  return chon(ds,luc,null).nhom.map(([k,xs])=>[k,[...xs].sort((a,b)=>diem(a)-diem(b))[0]])};
// Giờ nên xem quanh một sự kiện chưa tới ngày: trước giờ bắt đầu 90 phút, không rõ giờ thì 18:00
const lucSK=(x,luc)=>{if(!x.tu||x.tu<=luc.ngay)return luc;const k=khung(x.gio,x.tu)[0],d=new Date(x.tu+'T00:00:00Z');
  const phut=!k?1080:k[0]<420?1080:k[1]===null||k[1]-k[0]<=300?Math.max(k[0]-90,420):Math.min(Math.max(k[0],luc.phut),k[1]-90);return{ngay:x.tu,phut,thu:d.getUTCDay(),ms:+d-7*36e5+phut*6e4,sau:true}};
// Metro còn chạy hay không. M: di-lai.json, metro.chay. Ban ngày thì không cần nhắc, trả về null
const metro=(M,luc)=>{const p=luc.phut,g=n=>{const d=congNgay(luc.ngay,n);return M.rieng[d]||(([0,5,6].includes(new Date(d+'T00:00:00Z').getUTCDay()))?M.cuoi_tuan:M.thuong)},n=g(0);
  if(n.dem&&p<doi(n.dem[1]))return{k:p<doi(n.dem[0])?'dem-sap':'dem',g:n.dem[p<doi(n.dem[0])?0:1]};
  if(p<doi(n.gio[0]))return p<300?{k:'nghi',g:n.gio[0]}:null;
  if(p<1140)return null;const m=g(1).dem;
  return p<doi(n.gio[1])?{k:'con',g:n.gio[1],dem:m}:{k:'het',g:g(1).gio[0],dem:m}};
// Tìm tọa độ của nơi tổ chức sự kiện trong su-kien/noi.json
const timNoi=(noi,e)=>{for(const s of[e.dia_diem,e.ban_do||''])for(const k in noi)if(s.toLowerCase().includes(k.toLowerCase()))return noi[k];return undefined};
const GanBan={khung,tinh,chon,nhanh,lucSK,metro,timNoi,km,GOC};
if(typeof document==='undefined')module.exports=GanBan;
else{
const T=window.T||((s,v)=>v?s.replace(/\{(\w+)\}/g,(_,k)=>v[k]):s);
const goc=new URL(document.currentScript.src).origin,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const THU=[T('Chủ nhật'),T('thứ Hai'),T('thứ Ba'),T('thứ Tư'),T('thứ Năm'),T('thứ Sáu'),T('thứ Bảy')];
const TEN={an:T('Ăn uống'),choi:T('Vui chơi, sự kiện'),'tham-quan':T('Tham quan')};
const lucNay=()=>{const g=new URL(location.href).searchParams.get('luc'),d=g?new Date(g+':00Z'):new Date(Date.now()+7*36e5);return{ngay:d.toISOString().slice(0,10),phut:d.getUTCHours()*60+d.getUTCMinutes(),thu:d.getUTCDay(),ms:d-7*36e5}};
const EN=window.NN,gio=p=>{p=(p+2880)%1440;const s=Math.floor(p/60)+':'+String(p%60).padStart(2,'0');return EN?EN.doi(s):s};
const xa=k=>k<.95?T('{n} m',{n:Math.max(50,Math.round(k*20)*50)}):T('{n} km',{n:(k<10?Math.round(k*10)/10:Math.round(k)).toLocaleString(document.documentElement.lang)});
const loi=(x,p)=>{const t=x.t,mot=x.suat||x.suKien&&(x.tu===x.den||t.b&&t.b-t.a<=300||/ngày \d|rạng sáng/.test(x.gio)); // mot: diễn một suất, không phải chỗ mở cửa cả ngày
  if(x.dong)return t.k==='mo'?T('Đông vui tới khoảng {g}',{g:gio(t.b)}):T('Đông vui từ khoảng {g}',{g:gio(t.a)});
  if(t.k==='mo')return t.luon?T('Ngoài trời, ghé lúc nào cũng được'):t.trua?T('Đang mở, bán tới trưa'):t.b-p<=60&&!mot?T('Sắp đóng cửa, lúc {g}',{g:gio(t.b)}):mot?T('Đang diễn ra tới {g}',{g:gio(t.b)}):T('Đang mở tới {g}',{g:gio(t.b)});
  if(t.k==='tu')return T('Đã mở từ {g}',{g:gio(t.a)});
  const mai=t.a>=1440,k=t.a-p;
  return mot?(k<60?T('Bắt đầu lúc {g}, còn {n} phút',{g:gio(t.a),n:k}):mai?t.a<1620?T('Bắt đầu lúc {g} đêm nay',{g:gio(t.a)}):T('Bắt đầu lúc {g} ngày mai',{g:gio(t.a)}):T('Bắt đầu lúc {g}',{g:gio(t.a)})):mai?T('Mở lúc {g} sáng mai',{g:gio(t.a)}):T('Mở lúc {g}',{g:gio(t.a)})};
let ds=null,hop=null,vt=null,than=null,quanh=null,dang=null; // vt chỉ sống tới khi rời trang
const tai=()=>dang||=taiVe().catch(e=>{dang=null;throw e});
const taiVe=async()=>{
  const j=u=>fetch(goc+u,{cache:'no-cache'}).then(r=>r.json());
  const[g,s,n,x]=await Promise.all([j('/gan-ban.json'),j('/su-kien/su-kien.json'),j('/su-kien/noi.json'),j('/xu-huong/xu-huong.json')]);
  // Bản tiếng Anh: chỉ lấy mục đã có trường en, giờ vẫn đọc từ trường gio gốc. goc: tên tiếng Việt, để nút data-quanh tìm đúng nơi ở cả hai bản
  if(EN){g.noi=g.noi.filter(a=>a.en).map(a=>({...a,goc:a.ten,...a.en}));x.mon=EN.quan(x.mon).map((m,i)=>({...x.mon.find(a=>a.ten===m.ten),mon:m.mon,gia:m.gia}));s.su_kien=s.su_kien.filter(e=>!EN.THIEU(e).length)}
  ds=[...g.noi,...x.mon.map(m=>({nhom:'an',ten:m.ten,tom:m.mon+', '+m.gia,gio:m.gio,td:m.toa_do,hinh:m.hinh,dich:m.ten+', '+m.dc})),
   ...s.su_kien.filter(e=>e.trang_thai!=='huy'&&!e.chua_ro_noi).map(e=>({nhom:'choi',suKien:true,...(e.noi_bat?{lon:true}:{}),...(e.mien_phi?{mp:true}:{}),...(/ngoài trời/i.test(e.gio||'')?{luon:true}:{}),ten:EN?e.en.ten:e.ten,goc:e.ten,tom:(EN?e.en.dia_diem||EN.noi(e.dia_diem):e.dia_diem).split(',')[0]+(e.mien_phi?', '+T('miễn phí'):''),gio:e.gio,tu:e.tu,den:e.den,het:e.het,td:timNoi(n,e)||null,hinh:'su-kien',dich:e.ban_do||e.dia_diem}))];
  ds.hinh=g.hinh;ds.metro=g.metro};
const banDo=x=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(x.dich+', TP Hồ Chí Minh')+'&travelmode='+(x.km<=2.5?'walking':'transit');
const chuMetro=luc=>{const m=metro(ds.metro,luc),g=x=>EN?EN.doi(x):x;if(!m)return'';const d=m.dem?' '+T('Sau giao thừa có thêm tàu {a} – {b}, miễn vé.',{a:g(m.dem[0]),b:g(m.dem[1])}):'';
  return m.k==='con'?T('Metro chạy tới {g} tối nay.',{g:g(m.g)})+d:m.k==='het'?T('Metro đã nghỉ, {g} sáng mai chạy lại.',{g:g(m.g)})+d:m.k==='nghi'?T('Metro đã nghỉ, {g} sáng chạy lại. Đi xa thì gọi xe công nghệ.',{g:g(m.g)}):m.k==='dem'?T('Metro đang chạy thêm tới {g}, miễn vé.',{g:g(m.g)}):T('Metro chạy thêm từ {g}, miễn vé.',{g:g(m.g)})};
const chuLuc=luc=>{const p=luc.phut,b=p<300?T('khuya'):p<660?T('sáng'):p<840?T('trưa'):p<1080?T('chiều'):p<1320?T('tối'):T('khuya');return{g:gio(p),b,t:THU[luc.thu]}};
const ve=tin=>{
  const Q=quanh&&ds.find(x=>x.ten===quanh||x.goc===quanh)||null,qt=Q&&Q.td,tq=Q?Q.ten:quanh,luc=Q?lucSK(Q,lucNay()):lucNay(),r=qt?chon(ds,luc,qt,tq,1.5):chon(ds,luc,vt),p=luc.phut,o=than;o.replaceChildren();
  hop.querySelector('h2').textContent=quanh?T('Quanh {t}',{t:tq}):T('Gần bạn lúc này');
  hop.querySelector('.gb-luc').textContent=luc.sau?T('Gợi ý cho {g} {b} {t} {n}',{...chuLuc(luc),n:(x=>EN?EN.doi(x):x)(+luc.ngay.slice(8)+'/'+ +luc.ngay.slice(5,7))}):T('{g} {b} {t}, giờ Sài Gòn',chuLuc(luc));
  const b=el('div','gb-vt'),c=el('p','',tin||(quanh?qt?T('Đang tính từ {t}.',{t:tq}):T('Mèo chưa có vị trí của nơi này, nên tính từ Nhà hát Thành phố.'):r.quanh==='ban'?T('Đang tính từ chỗ bạn đứng.'):r.xa>XA?T('Bạn đang cách trung tâm khoảng {n}, nên Mèo gợi ý quanh Nhà hát Thành phố.',{n:xa(r.xa)}):T('Đang tính từ Nhà hát Thành phố.')));
  const n=el('button','nut',vt&&!quanh?T('Cập nhật vị trí'):T('Dùng vị trí của tôi')),cho=el('p','gb-cho');n.type='button';n.onclick=()=>hoi(n);cho.setAttribute('role','status');b.append(c,n,cho);if(!vt||quanh){b.append(el('p','gb-rieng',T('Vị trí chỉ dùng để tính khoảng cách ngay trên máy bạn. Trang không gửi đi đâu và không lưu lại.')))}
  o.append(b);const mt=chuMetro(luc);if(mt)o.append(el('p','gb-khuya',mt));
  if(r.mo<4&&(p<360||p>=1320))o.append(el('p','gb-khuya',T('Giờ này phần lớn đã đóng cửa. Chỗ ghi giờ mở là nơi mở cửa sớm nhất.')));
  if(!r.nhom.length)o.append(el('p','',T('Chưa tìm được chỗ nào hợp giờ này. Bạn thử xem lịch sự kiện nhé.')));
  for(const[k,xs]of r.nhom){const s=el('section','gb-nhom gb-'+k),u=el('ul');s.append(el('h3','',TEN[k]),u);
    xs.forEach((x,i)=>{const l=el('li');l.hidden=i>3;const h=el('i');h.innerHTML=ds.hinh[x.hinh]||'';const d=el('div');const a=el('a','gb-di',T('Chỉ đường'));
      a.href=banDo(x);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',T('Chỉ đường tới {t}',{t:x.ten}));
      const g=el('p','gb-gio'+(x.t.k==='sap'?' sap':''),loi(x,p));d.append(el('h4','',x.ten),el('p','',x.tom),g);const f=el('div','gb-xa');f.append(el('b','',xa(x.km)),a);l.append(h,d,f);u.append(l)});
    if(xs.length>4){const n=el('button','gb-them',T('Xem thêm {n} chỗ',{n:xs.length-4}));n.type='button';n.onclick=()=>{n.remove();[...u.children].forEach(x=>x.hidden=false);u.children[4].querySelector('a').focus({preventScroll:true})};s.append(n)}
    o.append(s)}
  o.append(el('p','gb-ghi',T('Khoảng cách tính theo đường chim bay. Dịp lễ, Tết giờ mở cửa có thể đổi.')));hop.scrollTop=0};
// Hỏi vị trí. Có trình duyệt (hay gặp khi mở trang ngay trong ứng dụng khác) không trả lời gì, kể cả khi quá timeout, nên tự đếm CHO_LAU rồi hiện cách làm tiếp và nút thử lại.
// Trả lời muộn vẫn dùng, trừ khi người xem đã đóng bảng hoặc chuyển sang xem quanh nơi khác (phien đổi). Lỗi thì chỉ nghe lần hỏi mới nhất.
const CHO_LAU=15000;
let phien=0,lan=0,hen=0;
const ngung=()=>{phien++;clearTimeout(hen)};
const hoi=nut=>{const ph=phien,l=++lan,cho=than.querySelector('.gb-cho'),cu=vt&&!quanh,chu=nut.dataset.chu||=nut.textContent;clearTimeout(hen);
  const bao=m=>{nut.disabled=false;nut.textContent=m?T('Thử lại'):chu;cho.textContent=m};
  const hong=(m,them)=>{ngung();if(cu)return bao(T('Chưa tìm được vị trí mới, nên Mèo giữ chỗ cũ.'));quanh=null;ve(m);if(them)than.querySelector('.gb-cho').textContent=them};
  if(!navigator.geolocation)return hong(T('Trình duyệt này không xem được vị trí, nên Mèo tính từ Nhà hát Thành phố.'));
  nut.disabled=true;nut.textContent=T('Đang tìm vị trí...');cho.textContent='';
  hen=setTimeout(()=>bao(T('Trình duyệt chưa trả lời. Nếu thấy ô hỏi vị trí, bạn chọn Cho phép. Nếu không thấy, hãy mở trang này bằng Chrome hoặc Safari rồi thử lại.')),CHO_LAU);
  navigator.geolocation.getCurrentPosition(p=>{if(ph!==phien)return;ngung();quanh=null;vt=[p.coords.latitude,p.coords.longitude];const s=p.coords.accuracy;ve(s>800&&km(vt,GOC)<=XA?T('Đang tính từ chỗ bạn đứng, có thể lệch khoảng {n}.',{n:xa(s/1000)}):'')},
    e=>{if(ph!==phien||l!==lan)return;e.code===1?hong(T('Bạn chưa cho phép xem vị trí, nên Mèo tính từ Nhà hát Thành phố.'),T('Muốn dùng vị trí, bạn bật quyền vị trí cho trang này trong trình duyệt, hoặc mở trang bằng Chrome hay Safari.')):hong(T('Chưa tìm được vị trí, nên Mèo tính từ Nhà hát Thành phố.'))},{maximumAge:cu?0:60000,timeout:12000})};
// Mở bảng. ngay=true: người xem đã bấm nút ghi rõ là dùng vị trí
// quanhNoi: tên một nơi, món ăn hoặc sự kiện trên trang, để xem quanh đó có gì
window.moGanBan=async(ngay,quanhNoi)=>{ngung();const ph=phien;quanh=quanhNoi||null;
  if(!hop){hop=el('dialog','gb');hop.id='gan-ban';hop.setAttribute('aria-labelledby','gb-ten');const d=el('div','gb-dau'),x=el('button','gb-dong');x.type='button';x.setAttribute('aria-label',T('Đóng'));x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const h=el('h2','',T('Gần bạn lúc này'));h.id='gb-ten';d.append(h,el('p','gb-luc',''),x);than=el('div','gb-than');hop.append(d,than);document.body.append(hop);
    hop.addEventListener('close',ngung);x.onclick=()=>hop.close();hop.addEventListener('click',e=>{if(e.target===hop)hop.close()})}
  if(!hop.open)hop.showModal();
  if(!ds){than.replaceChildren(el('p','',T('Đang tải...')));try{await tai()}catch{if(ph===phien)than.replaceChildren(el('p','',T('Mạng đang chập chờn, bạn đóng bảng này rồi thử lại nhé.')));return}if(ph!==phien)return}
  ve('');if(ngay&&!vt&&!quanh)hoi(than.querySelector('.gb-vt button'))};
// ---- Khung "Giờ này đi đâu?" ở đầu trang du lịch: có sẵn ba gợi ý mà không cần vị trí ----
const khungNay=document.getElementById('luc-nay');
if(khungNay){
  let troi=null;
  const veNay=()=>{if(!ds)return;const luc=lucNay(),mua=!!troi&&/^(mua|mua-to|dong)$/.test(troi.loai),xs=nhanh(ds,luc,mua),u=khungNay.querySelector('.nay-ds');
    khungNay.querySelector('.nay-gio').textContent=T('{g} {b} {t}, tính từ Nhà hát Thành phố',chuLuc(luc));
    u.replaceChildren(...xs.map(([k,x])=>{const l=el('li','nay-'+k),a=el('a');a.href=banDo(x);a.target='_blank';a.rel='noopener';const h=el('i');h.innerHTML=ds.hinh[x.hinh]||'';const d=el('span','nay-chu');
      d.append(el('b','',x.ten),el('span','',x.tom),el('span','nay-mo'+(x.t.k==='sap'?' sap':''),loi(x,luc.phut)));const f=el('span','nay-xa');f.append(el('b','',xa(x.km)),el('span','',T('Chỉ đường')));a.append(h,d,f);l.append(a);return l}));
    const tin=[chuMetro(luc),troi?(mua?v=>T('{n}, {l} trong 3 giờ tới, nên chọn chỗ trong nhà.',v):v=>T('{n}, {l} trong 3 giờ tới.',v))({n:(troi.t0===troi.t1?'':troi.t0+'–')+troi.t1+'°C',l:troi.chu.toLowerCase()}):''].filter(Boolean),b=khungNay.querySelector('.nay-bao');
    b.textContent=tin.join(' ');b.hidden=!tin.length;if(troi){const a=el('a','',T('Dự báo: {n}',{n:troi.nguon[0]}));a.href=troi.nguon[1];a.target='_blank';a.rel='noopener';b.append(' ',a)}
    // Tuyến đi bộ: đánh dấu tuyến bắt đầu được ngay
    document.querySelectorAll('.tn [data-tu]').forEach(x=>{const m=x.querySelector('.tn-luc');m.dataset.chu||=m.textContent;const d=luc.phut>=+x.dataset.tu&&luc.phut<=+x.dataset.den;m.textContent=d?T('Đi được ngay bây giờ'):m.dataset.chu;m.classList.toggle('duoc',d)})};
  tai().then(veNay).catch(()=>khungNay.classList.add('hong'));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)veNay()});
  // Thời tiết ba giờ tới ở trung tâm, dùng chung mã với trang sự kiện. Không gửi vị trí người xem. Không tải được thì thôi
  if(khungNay.dataset.troi&&!new URL(location.href).searchParams.get('luc'))khungNay.dataset.troi.split(' ').reduce((p,u)=>p.then(()=>new Promise((ok,no)=>{const x=document.createElement('script');x.src=u;x.onload=ok;x.onerror=no;document.head.append(x)})),Promise.resolve()).then(()=>ThoiTiet.baGio()).then(t=>{if(t){troi=t;veNay()}}).catch(()=>{})}
}}
