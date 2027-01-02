// Web tự lấy sự kiện miễn phí, bảng bài hát, dọn mục đã qua và dò link hỏng. GitHub chạy hai lần mỗi ngày, xem README phần "Web tự cập nhật".
// Chạy: node tu-dong/tu-lay.cjs [--don]   (--don: dọn cả mục đã qua ngày trong su-kien.json)
// Không tài khoản, không khóa, không AI. Chỉ đọc trang công khai mà nguồn cho phép, chỉ ghi dữ kiện (tên, ngày, nơi, link), không chép bài hay ảnh.
// Mục tự lấy nằm ở tệp riêng nên không bao giờ ghi đè mục làm tay. Thiếu tên, ngày, nơi hoặc link thì bỏ.
const fs=require('fs'),path=require('path');
const SAO=require('../nguon/sao.js'),{timNoi}=require('../gan-ban.js'),Lich=require('../su-kien/lich.js'),LE=require('../su-kien/le-hoi.js');
const NGAY=864e5,UA='Mew08398 event reader/1.0 (+https://mew08398.github.io/)';
const doc=(f,khac)=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){if(khac===undefined)throw e;return khac}};
const ngayVN=t=>new Date(t+7*36e5).toISOString().slice(0,10),gioVN=t=>new Date(t+7*36e5).toISOString().slice(11,16);
const isoVN=t=>new Date(t+7*36e5).toISOString().slice(0,19)+'+07:00';
const nghi=ms=>new Promise(r=>setTimeout(r,ms));

// ---- Tải trang: chỉ đúng tên miền của nguồn, không theo chuyển hướng, có giới hạn cỡ và thời gian
async function tai(u,host){
  const x=new URL(u);if(x.protocol!=='https:'||x.host!==host)throw Error('sai tên miền');
  const r=await fetch(u,{headers:{'User-Agent':UA},redirect:'manual',signal:AbortSignal.timeout(20000)});
  if(r.status!==200)throw Error('mã '+r.status);
  const s=await r.text();if(s.length>3e6)throw Error('quá lớn');return s}
const linkTot=(u,host)=>{try{const x=new URL(u);return x.protocol==='https:'&&x.host===host&&!x.username&&!x.search&&!x.hash&&u.length<300&&!/[\s<>"\\]/.test(u)}catch{return false}};

// ---- Đọc dữ liệu có cấu trúc (schema.org) trong trang
const jsonLd=s=>[...s.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>{try{const d=JSON.parse(m[1]);return Array.isArray(d)?d:[d]}catch{return[]}});
const THUC={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const sach=s=>typeof s==='string'?s.replace(/&(?:#(\d+)|(\w+));/g,(m,n,k)=>n?String.fromCodePoint(Math.min(+n,0x10ffff)):THUC[k]??m).normalize('NFC').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,' ').replace(/\s+/g,' ').trim():'';
const thuong=s=>s.toLowerCase().normalize('NFC');

// ---- Quy tắc chọn
const BO=/tuyển dụng|việc làm|nghề nghiệp|tuyển sinh|du học|học bổng|khóa học|khai giảng|webinar|workshop|talkshow|\btalk\b|tọa đàm|thảo luận|trực tuyến|online|đầu tư|bất động sản|chứng khoán|forex|crypto|tiền số|cá cược|casino|18\+|đoàn phim|cinetour|cine ?tour|suất chiếu|họp báo|hội nghị|hội thảo|sơ kết|tổng kết|livestream|đã hủy|tạm hoãn|hoãn/i;
const LOAI=[['the-thao',/giải chạy|marathon|chạy bộ|bóng đá|giải đấu|fun ?run|đua thuyền|đua xe đạp/],['san-khau',/kịch|cải lương|hát bội|múa rối|xiếc/],['trien-lam',/triển lãm|trưng bày|hội sách|đường sách|exhibition|gallery|art space/],['am-nhac',/đêm nhạc|hòa nhạc|ca nhạc|âm nhạc|concert|acoustic|live ?show|live music/],
  ['mua-sam',/hội chợ|mua sắm|phiên chợ|chợ|\bsale\b/],['am-thuc',/ẩm thực|món ngon|bánh|cà phê|food/],['gia-dinh',/trẻ em|thiếu nhi|gia đình/],['le-hoi',/lễ hội|festival|ngày hội|hội xuân|hội hoa|hoa xuân|đường hoa|tết|giáng sinh|noel|đèn|trung thu|diễu hành|carnival|countdown/]];
// Phường của TP.HCM cũ, quanh trung tâm. Nơi không thuộc danh sách này và không có trong noi.json thì bỏ, vì máy không tự biết là gần hay xa
const Q1='Sài Gòn|Bến Thành|Cầu Ông Lãnh|Tân Định';
const PHUONG=new Set((Q1+'|Bàn Cờ|Xuân Hòa|Nhiêu Lộc|Xóm Chiếu|Khánh Hội|Vĩnh Hội|Chợ Quán|An Đông|Chợ Lớn|Bình Tây|Bình Tiên|Bình Phú|Phú Lâm|Tân Thuận|Phú Thuận|Tân Mỹ|Tân Hưng|Chánh Hưng|Phú Định|Bình Đông|Diên Hồng|Vườn Lài|Hòa Hưng|Minh Phụng|Bình Thới|Hòa Bình|Phú Thọ|Gia Định|Bình Thạnh|Bình Lợi Trung|Thạnh Mỹ Tây|Bình Quới|Hạnh Thông|An Nhơn|Gò Vấp|An Hội Đông|Thông Tây Hội|An Hội Tây|Đức Nhuận|Cầu Kiệu|Phú Nhuận|Tân Sơn Hòa|Tân Sơn Nhất|Tân Hòa|Bảy Hiền|Tân Bình|Tân Sơn|Tây Thạnh|Tân Sơn Nhì|Phú Thọ Hòa|Tân Phú|Phú Thạnh|Hiệp Bình|An Khánh|Bình Trưng|Cát Lái|Thủ Đức').split('|').map(thuong));
const XA=/vũng tàu|bà rịa|bình dương|thủ dầu một|dầu tiếng|cần giờ|côn đảo|hà nội|đà nẵng|đà lạt|cần thơ|huế|nha trang/i;
const gonNoi=s=>s.replace(/,?\s*(Thành phố Hồ Chí Minh|TP\.? ?Hồ Chí Minh|TP\.? ?HCM|TPHCM|Việt Nam)\.?\s*$/i,'').replace(/[,;\s]+$/,'');
function noiChon(l,NOI,cu){ // trả về {dia_diem,khu,gan} hoặc null
  const ten=gonNoi(sach(l?.name)),dc=gonNoi(sach(l?.address?.streetAddress));
  let chu=ten;if(dc&&!thuong(ten).includes(thuong(dc)))chu=!ten||thuong(dc).includes(thuong(ten))?dc||ten:ten+', '+dc;
  if(chu.includes(';'))chu=chu.split(';')[0].trim();                 // nhiều nơi: lấy nơi đầu, ghi chú ở mô tả
  chu=gonNoi(chu);if(chu.length<8||chu.length>160||/[<>]/.test(chu)||XA.test(chu)||!/^[\p{L}\d]/u.test(chu))return null;
  const ph=thuong((/phường ([^,()]+)/i.exec(chu)||[])[1]||'').trim(),q1=new RegExp('^('+thuong(Q1)+')$').test(ph)||/quận 1(?!\d)|\bq\.? ?1(?!\d)/i.test(chu);
  const td=timNoi(NOI,{dia_diem:chu});
  if(td===undefined&&!q1&&!PHUONG.has(ph))return null;
  const giong=cu.find(e=>thuong(chu).startsWith(thuong(e.dia_diem.split(',')[0]))&&e.khu!=='xa'); // nơi đã có trên trang thì theo đúng cách xếp đang dùng
  if(giong)return{dia_diem:chu,khu:giong.khu,...(giong.gan?{gan:true}:{})};
  if(q1)return{dia_diem:chu,khu:'trung-tam'};
  return{dia_diem:chu,khu:'lan-can',...(td&&SAO.km(td)<=SAO.KM?{gan:true}:{})}}
// Một mục schema.org Event thành một sự kiện của trang. Trả về chuỗi là lý do bỏ
function doi(x,url,n,bay,NOI,cu){
  const ten=sach(x.name).replace(/^\[[^\]]{1,40}\]\s*/,''),t=thuong(ten);
  if(ten.length<8||ten.length>120||/[<>]|https?:/.test(ten))return'tên không rõ';
  if(BO.test(ten))return'không hợp trang';
  if(x.eventStatus&&!/EventScheduled$/.test(x.eventStatus))return'đổi lịch hoặc hủy';
  if(x.isAccessibleForFree!==true||(x.offers&&[].concat(x.offers).some(o=>+o.price>0||+o.lowPrice>0||+o.highPrice>0)))return'có thu phí hoặc không rõ';
  const a=Date.parse(x.startDate);let b=Date.parse(x.endDate||x.startDate);if(!a||!b||b<a)return'ngày không rõ';
  const tu=ngayVN(a),gd=gioVN(b);let den=ngayVN(b);
  if(den>tu&&(gd==='00:00'||gd<'05:00'&&b-a<NGAY))den=ngayVN(b-NGAY);  // kết thúc sau nửa đêm vẫn tính cho ngày hôm trước
  if(den<ngayVN(bay)||tu===den&&b>a&&b<bay)return'đã qua';
  if(tu>ngayVN(bay+75*NGAY))return'còn quá xa';if(b-a>120*NGAY)return'kéo dài quá 120 ngày';
  const loai=(LOAI.find(([,r])=>r.test(t))||(n.ma==='lmx'&&(/gallery|galerie|art space|bảo tàng/.test(thuong(sach(x.location?.name)))&&['trien-lam']))||[])[0];if(!loai)return'không rõ loại';
  const noi=noiChon(x.location,NOI,cu);if(!noi)return'nơi tổ chức không rõ hoặc ở xa';
  if(n.ma==='lmx'&&noi.khu!=='trung-tam'&&!noi.gan)return'không gần trung tâm';  // trang vé: chỉ lấy sự kiện miễn phí ở trung tâm, chủ trang yêu cầu 31/12/2026
  const motNgay=tu===den,g=gioVN(a),coGio=g!=='00:00';
  const gio=!motNgay?'Xem giờ mở cửa ở nguồn':!coGio?'':b>a&&!/^(23:59|00:00)$/.test(gd)?g+'–'+gd:'Từ '+g;
  return{id:'td-'+n.ma+'-'+url.split('/').pop().slice(-16),ten,loai,...noi,tu,den,...(gio?{gio}:{}),mien_phi:true,...(motNgay&&b>a?{het:isoVN(b)}:{}),
    mo_ta:`Web tự lấy từ ${n.goi}, chưa có người kiểm tra lại. Bạn xem giờ và cách vào cửa ở nguồn trước khi đi.`,nguon:[[n.ten,url]],en:false,tu_dong:n.ma}}

// ---- Trùng với mục làm tay: mục làm tay luôn thắng
const BOT=new Set('nam tai tphcm tp hcm thanh pho ho chi minh su kien chuong trinh va cua the in at of lan thu viet'.split(' '));
const tron=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const tu_=s=>new Set(tron(s).split(' ').filter(w=>w.length>1&&!BOT.has(w)&&!/^20\d\d$/.test(w)));
const giongTen=(a,b)=>{const x=tu_(a),y=tu_(b),n=Math.min(x.size,y.size);return n?[...x].filter(w=>y.has(w)).length/n:0};
const trung=(a,b)=>{if(b.nguon?.some(([,u])=>u===a.nguon[0][1]))return true;
  if(a.tu>b.den||b.tu>a.den)return false;const k=giongTen(a.ten,b.ten),noi=tron(a.dia_diem).startsWith(tron((b.dia_diem||'~').split(',')[0]))||tron(b.dia_diem||'').startsWith(tron(a.dia_diem.split(',')[0]));
  return k>=.75||noi&&k>=.4||noi&&a.tu===b.tu&&a.den===b.den};

// ---- Hai nguồn sự kiện. Tắt một nguồn: xóa dòng của nguồn đó
const NGUON=[
  {ma:'tp',ten:'Cổng thông tin TP.HCM',goi:'lịch sự kiện của Thành phố',host:'hello.hochiminhcity.gov.vn',trang:'https://hello.hochiminhcity.gov.vn/vi/events',link:s=>[...s.matchAll(/(\/vi\/events\/[0-9a-f]{8}-[0-9a-f-]{27})(?![0-9a-f-])/g)].map(m=>'https://hello.hochiminhcity.gov.vn'+m[1])},
  {ma:'lmx',ten:'Sự kiện 360',goi:'trang Sự kiện 360',host:'sukien.lmx.vn',trang:'https://sukien.lmx.vn/mien-phi',link:s=>jsonLd(s).filter(x=>x['@type']==='ItemList').flatMap(x=>(x.itemListElement||[]).map(i=>i.url))}];
async function laySuKien(cu,c,bay,lay=tai,cho=1200){
  const tay=doc('su-kien/su-kien.json').su_kien,NOI=doc('su-kien/noi.json'),nay=ngayVN(bay),conHan=e=>e.den>=nay&&!(e.het&&Date.parse(e.het)<bay);
  const nN=Math.floor((bay+7*36e5)/NGAY),le=LE.filter(l=>!l.q.thang).map(l=>{const x=Lich.lanToi(l.q,nN);return{ten:l.ten,dia_diem:l.noi,tu:new Date(x[0]*NGAY).toISOString().slice(0,10),den:new Date(x[1]*NGAY).toISOString().slice(0,10)}});
  const ra={luc:isoVN(bay),nguon:{},su_kien:[]};
  for(const n of NGUON){
    const truoc=(cu.su_kien||[]).filter(e=>e.tu_dong===n.ma&&conHan(e)),so=cu.nguon?.[n.ma]||{},bo={};let moi=[],doc_=0,hong=0,loi='';
    try{
      const ds=[...new Set(n.link(await lay(n.trang,n.host)))].filter(u=>linkTot(u,n.host)).slice(0,40);if(!ds.length)throw Error('không thấy sự kiện nào trong trang');
      for(const u of[...new Set([...ds,...truoc.map(e=>e.nguon[0][1])])]){await nghi(cho);
        try{const x=jsonLd(await lay(u,n.host)).find(x=>x['@type']==='Event');if(!x)throw Error('không có dữ liệu');doc_++;const e=doi(x,u,n,bay,NOI,tay);if(typeof e==='string')bo[e]=(bo[e]||0)+1;else moi.push(e)}
        catch(e){if(/mã (404|410)/.test(e.message)){bo['nguồn đã gỡ']=(bo['nguồn đã gỡ']||0)+1;continue}hong++;const g=truoc.find(x=>x.nguon[0][1]===u);if(g)moi.push(g)}}
      // Ít hơn hẳn lần trước thì coi là nguồn đang trục trặc, giữ bản cũ. Ba lượt liền vẫn vậy thì tin số mới
      if(!doc_||hong>doc_)loi='nhiều trang không mở được';else if(so.so&&doc_<so.so*.4&&(so.it||0)<2)loi='ít hơn hẳn mọi khi ('+doc_+' so với '+so.so+')';
    }catch(e){loi=e.message}
    if(loi){moi=truoc;console.log('::warning::'+n.ten+': '+loi+'. Giữ '+truoc.length+' mục cũ còn hạn.')}
    ra.nguon[n.ma]=loi?{so:so.so||0,it:/^ít hơn/.test(loi)?(so.it||0)+1:so.it||0,loi,tot:so.tot||null}:{so:doc_,it:0,tot:ra.luc};
    console.log(n.ten,'đọc',doc_,'nhận',moi.length,'bỏ',JSON.stringify(bo));
    let dem=0;for(const e of moi){
      const chan=(c.bo||[]).some(k=>k&&(e.nguon[0][1]===k||tron(e.ten).includes(tron(k))));
      if(chan||!conHan(e))continue;if([...tay,...le,...ra.su_kien].some(b=>trung(e,b)))dem++;else ra.su_kien.push(e)}
    ra.nguon[n.ma].trung=dem}
  ra.su_kien.sort((a,b)=>a.tu<b.tu?-1:a.tu>b.tu?1:a.id<b.id?-1:1);return ra}

// ---- Bảng bài hát: 10 bài có lượt nghe 7 ngày cao nhất trên Spotify Việt Nam, số của Kworb
function docBaiHat(s,bay){
  const d=/Spotify Daily Chart - Vietnam - (\d{4})\/(\d\d)\/(\d\d)/.exec(s);if(!d)throw Error('không thấy ngày của bảng');
  const ngay=d.slice(1).join('-');if(ngay>ngayVN(bay)||ngay<ngayVN(bay-6*NGAY))throw Error('bảng quá cũ: '+ngay);
  const cot=[...(/<thead>([\s\S]*?)<\/thead>/.exec(s)||['',''])[1].matchAll(/<th[^>]*>(.*?)<\/th>/g)].map(m=>m[1]),k=cot.indexOf('7Day');if(k<0)throw Error('bảng đã đổi cột');
  const chu=x=>sach(x.replace(/<[^>]+>/g,''));
  const ds=[...s.matchAll(/<tr><td[\s\S]*?<\/tr>/g)].map(([h])=>{const o=[...h.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m=>m[1]),a=[...(o[2]||'').matchAll(/<a href="[^"]*\/(artist|track)\/[^"]*">([\s\S]*?)<\/a>/g)].map(m=>[m[1],chu(m[2])]);
    const ten=((a.find(x=>x[0]==='track')||[])[1]||'').replace(/\s*[([](?:feat|ft|with)\b[^)\]]*[)\]]/i,''),ai=a.filter(x=>x[0]==='artist').map(x=>x[1]);let ng=ai[0]||'';for(const x of ai.slice(1,3))if((ng+', '+x).length<=40)ng+=', '+x;
    return{ten,ai:ng,luot:+chu(o[k]||'').replace(/,/g,'')}}).filter(x=>x.ten&&x.ten.length<=90&&x.ai&&x.ai.length<=40&&x.luot>0);
  if(ds.length<50)throw Error('bảng chỉ có '+ds.length+' dòng');
  const bang=ds.sort((a,b)=>b.luot-a.luot).slice(0,10);if(bang[9].luot<1000)throw Error('số liệu lạ');return{den_ngay:ngay,bang}}

// ---- Dọn mục đã qua trong su-kien.json: chỉ xóa nguyên dòng của sự kiện đã qua từ hôm kia, không sửa chữ nào khác
function don(s,bay){
  const moc=ngayVN(bay-NGAY),d=JSON.parse(s),con=d.su_kien.filter(e=>e.den>=moc);if(con.length===d.su_kien.length||!con.length)return s;
  const dong=s.split('\n'),id=new Set(d.su_kien.filter(e=>e.den<moc).map(e=>e.id)),la=x=>{try{return JSON.parse(x.replace(/,\s*$/,''))}catch{return null}};
  const giu=dong.filter(x=>{const e=/^\s*\{"id":/.test(x)&&la(x);return!(e&&id.has(e.id))});
  for(let i=giu.length-1;i>=0;i--)if(/^\s*\{"id":/.test(giu[i])){giu[i]=giu[i].replace(/,\s*$/,'');break}
  const moi=giu.join('\n');let k;try{k=JSON.parse(moi)}catch{return s}
  return JSON.stringify(k)===JSON.stringify({...d,su_kien:con})?moi:s}

// ---- Dò link nguồn đã chết (404, 410). Mỗi lượt 30 link, xoay vòng. Hai lượt liền đều chết mới tính
async function doLink(cu,bay){
  const nay=ngayVN(bay),ds=new Map(),lay=(x,t)=>{if(Array.isArray(x)){if(x.length===2&&typeof x[1]==='string'&&/^https:\/\//.test(x[1]))ds.set(x[1],t);else x.forEach(y=>lay(y,t))}else if(x&&typeof x==='object')for(const k in x)lay(x[k],x.ten||t)};
  for(const e of doc('su-kien/su-kien.json').su_kien)if(e.den>=nay)lay(e.nguon,e.ten);lay(doc('xu-huong/xu-huong.json'),'Xu hướng');
  const u=[...ds.keys()].filter(x=>!/facebook|instagram|threads|tiktok/.test(x)),vong=Math.floor(bay/(NGAY/2))*30%Math.max(u.length,1),luot=[...new Set([...Object.keys(cu).filter(x=>ds.has(x)),...u.slice(vong,vong+30),...u.slice(0,Math.max(0,vong+30-u.length))])];
  const ra={};let i=0;
  await Promise.all([1,2,3].map(async()=>{while(i<luot.length){const x=luot[i++];
    try{const r=await fetch(x,{headers:{'User-Agent':UA},redirect:'manual',signal:AbortSignal.timeout(9000)});await r.body?.cancel();if(r.status===404||r.status===410)ra[x]={o:ds.get(x),lan:(cu[x]?.lan||0)+1}}catch{if(cu[x])ra[x]=cu[x]}}}));
  console.log('Đã dò',luot.length,'trên',u.length,'link, nghi hỏng',Object.keys(ra).length);return ra}

// ---- Trang tình trạng cho chủ trang đọc
function tinhTrang(sk,xh,hong,c,bay){
  const dm=x=>x?x.slice(11,16)+' ngày '+ +x.slice(8,10)+'/'+ +x.slice(5,7):'chưa có',sd=doc('su-kien/su-kien.json'),xd=doc('xu-huong/xu-huong.json'),nay=ngayVN(bay),chet=Object.entries(hong).filter(([,x])=>x.lan>1);
  const cu=Math.floor((bay-Date.parse(sd.cap_nhat))/NGAY),cx=Math.floor((bay-Date.parse(xd.cap_nhat))/NGAY),bt=k=>c[k]?'đang bật':'đã tắt';
  return['# Tình trạng tự cập nhật','','Tệp này do máy viết, đừng sửa tay. Lần chạy gần nhất: '+dm(isoVN(bay))+'.','','| Phần | Công tắc | Tình trạng |','|---|---|---|',
    ...NGUON.map(n=>{const x=sk.nguon?.[n.ma]||{};return`| Sự kiện từ ${n.ten} | ${bt('su_kien')} | ${x.loi?'Trục trặc: '+x.loi.replace(/\|/g,'/')+'. Đang giữ mục cũ còn hạn':'Tốt'}, ${(sk.su_kien||[]).filter(e=>e.tu_dong===n.ma).length} mục mới trên trang${x.trung?', '+x.trung+' mục trùng với mục làm tay nên bỏ':''}, lần đọc tốt gần nhất ${dm(x.tot)} |`}),
    `| Bảng bài hát | ${bt('bai_hat')} | ${xh.loi?'Trục trặc: '+xh.loi.replace(/\|/g,'/')+'. Đang giữ bảng cũ':'Tốt'}, số liệu tới ${xh.bai_hat?.den_ngay||'chưa có'} |`,
    `| Tin phim | ${bt('tin_phim')} | ${(xh.tin_phim||[]).length} tin |`,
    `| Dọn sự kiện đã qua | ${bt('don_muc_cu')} | Còn ${sd.su_kien.filter(e=>e.den>=nay).length} sự kiện làm tay chưa qua ngày |`,`| Dò link hỏng | ${bt('kiem_link')} | ${chet.length} link hỏng |`,'',
    '## Cần người hoặc Claude xem','',...(cu>8?[`- Sự kiện làm tay đã ${cu} ngày chưa được rà lại.`]:[]),...(cx>8?[`- Trang Xu hướng đã ${cx} ngày chưa được cập nhật. Các mục quá hạn tự ẩn.`]:[]),...chet.map(([u,x])=>`- Link hỏng ở “${x.o}”: ${u}`),...(cu<=8&&cx<=8&&!chet.length?['- Không có gì.']:[]),''].join('\n')}

async function chay(){
  const bay=Date.now(),c=doc('tu-dong/tu-lay.json'),fSK='su-kien/tu-dong.json',fXH='xu-huong/tu-dong.json',fL='tu-dong/link-hong.json';
  const ghi=(f,x)=>fs.writeFileSync(f,typeof x==='string'?x:JSON.stringify(x,null,1)+'\n');
  if(c.don_muc_cu&&process.argv.includes('--don')){const s=fs.readFileSync('su-kien/su-kien.json','utf8'),m=don(s,bay);if(m!==s){ghi('su-kien/su-kien.json',m);console.log('Đã dọn',JSON.parse(s).su_kien.length-JSON.parse(m).su_kien.length,'sự kiện đã qua')}}
  const cuS=doc(fSK,{}),sk=c.su_kien?await laySuKien(cuS,c,bay):{luc:isoVN(bay),nguon:cuS.nguon||{},su_kien:[]};ghi(fSK,sk);
  const xh=doc(fXH,{});delete xh.loi;
  if(c.bai_hat)try{xh.bai_hat=docBaiHat(await tai('https://kworb.net/spotify/country/vn_daily.html','kworb.net'),bay);console.log('Bài hát tới',xh.bai_hat.den_ngay,xh.bai_hat.bang.map(x=>x.ten).join('; '))}catch(e){xh.loi=e.message;console.log('::warning::Bảng bài hát: '+e.message)}else delete xh.bai_hat;
  xh.luc=isoVN(bay);if(!c.tin_phim)delete xh.tin_phim;ghi(fXH,xh);
  const hong=c.kiem_link?await doLink(doc(fL,{}),bay):{};ghi(fL,hong);
  ghi('tu-dong/TINH-TRANG.md',tinhTrang(sk,xh,hong,c,bay))}
module.exports={doi,don,docBaiHat,laySuKien,trung,noiChon,NGUON,sach,jsonLd};
if(require.main===module)chay().catch(e=>{console.error(e);process.exit(1)});
