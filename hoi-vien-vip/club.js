'use strict';
(()=>{
const $=id=>document.getElementById(id),enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true}),box='mew:vip:events:1';
const from64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function to64(x){let s='';for(let i=0;i<x.length;i+=8192)s+=String.fromCharCode(...x.subarray(i,i+8192));return btoa(s)}
async function derive(pass,salt){
 const root=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:from64(salt),iterations:750000},root,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function read(key,x,purpose){
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(x.iv),additionalData:enc.encode(purpose)},key,from64(x.data));
 return JSON.parse(dec.decode(data));
}
async function seal(key,x){
 const iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(box)},key,enc.encode(JSON.stringify(x)));
 return JSON.stringify({iv:to64(iv),data:to64(new Uint8Array(data))});
}
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').trim();
const localDay=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);
function parse(s){
 const lines=s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const name=lines.find(x=>/^(?:tên sự kiện|sự kiện|tên|event)\s*[:\-]/i.test(x))||lines[0]||'';
 const where=lines.find(x=>/^(địa điểm|địa chỉ|tại|location|nơi tổ chức|📍)\s*/i.test(x))||'';
 const dates=[...s.matchAll(/\b(?:(20\d\d)-(\d{2})-(\d{2})|(\d{1,2})[./-](\d{1,2})[./-](20\d\d))\b/g)].map(m=>{
  const d=[m[1]||m[6],(m[2]||m[5]).padStart(2,'0'),(m[3]||m[4]).padStart(2,'0')].join('-');
  return Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)?d:'';
 });
 const hr=s.match(/\b([01]?\d|2[0-3])\s*(?::|h|giờ)\s*([0-5]\d)?(?!\d)/i);
 return {title:name.replace(/^(?:tên sự kiện|sự kiện|tên|event)\s*[:\-]\s*/i,'').slice(0,180),place:where.replace(/^(địa điểm|địa chỉ|tại|location|nơi tổ chức|📍)\s*[:\-]?\s*/i,'').slice(0,300),start:dates[0]||'',end:dates[1]&&dates[1]>dates[0]&&/(?:đến|tới|[-–—])\s*(?:ngày\s*)?\d{1,2}[./-]/i.test(s.replace(/\d{1,2}[./-]\d{1,2}[./-]20\d\d/,' '))?dates[1]:'',time:hr?hr[1].padStart(2,'0')+':'+(hr[2]||'00'):''};
}
const el=(tag,t='',cl='')=>{const n=document.createElement(tag);n.textContent=t;if(cl)n.className=cl;return n};
const btn=(s,f)=>{const b=el('button',s);b.type='button';b.onclick=f;return b};
const ext=(text,url)=>{const a=el('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
const vn=d=>d?d.split('-').reverse().join('/'):'Chờ xác nhận ngày';
const noteTag=s=>/\b(?:note tam|check sau|can kiem tra)\b/.test(norm(s));
const flagged=e=>e.pending||noteTag(e.ten)||noteTag(e.mo_ta);
const hold=(e,h)=>/gio tam|tam giu cho|chua (?:phai |co )?gio chinh thuc|du kien|gio ket thuc tam/.test(norm(h))||
 (flagged(e)&&/^\s*12[:h]00\s*[-–—]\s*22[:h]00/.test(h));
const midnight=d=>Date.parse(d+'T00:00:00+07:00');
function clockRange(h){
 const value=norm(h).replace(/(?:\s+hang ngay|,\s*(?:nghi |khai mac |nhan khach ).*)$/,'').split(/\s+va\s+/).pop();
 const m=value.match(/^(?:tu\s+)?([01]?\d|2[0-3])[:h]([0-5]\d)?\s*(?:[-–—]|den|toi)\s*([01]?\d|2[0-3])[:h]([0-5]\d)?(?:\s*(?:sang|toi|\(\d\d?\/\d\d?\)))?$/);
 return m?[+m[1]*60+Number(m[2]||0),+m[3]*60+Number(m[4]||0)]:null;
}
function deadline(e){
 if(e.het&&Number.isFinite(Date.parse(e.het)))return Date.parse(e.het);
 const d=e.den||e.tu;
 if(!d)return Infinity;
 const start=midnight(d),h=e.gio||'',range=!hold(e,h)&&clockRange(h);
 if(range){
  const [a,b]=range;
  return start+(a>b&&d===e.tu?86400000:0)+b*60000;
 }
 const end=!hold(e,h)&&norm(h).match(/^(?:ket thuc(?: luc)?|den|toi)\s+([01]?\d|2[0-3])[:h]([0-5]\d)?$/);
 return end?start+(+end[1]*60+Number(end[2]||0))*60000:start+86400000;
}
const ended=e=>Date.now()>=deadline(e);
function statusText(e){
 if(!e.tu)return 'Chờ xác nhận ngày';
 if(e.tu>localDay())return vn(e.tu);
 const t=starts(e);
 if(t!==null&&Date.now()<midnight(e.tu)+t*60000)return 'Sắp diễn ra';
 if(e.tu===localDay()&&t===null)return 'Hôm nay';
 return 'Đang diễn ra';
}
// Public entries use the website's classifications. Older personal entries
// can still be filtered without rewriting the encrypted calendar.
async function openCalendar(key,v){
 if(v.version!==2)throw Error('version');
 if(v.empty===true&&!v.data)return null;
 const source=await read(key,v,'mew:vip:feed:2');
 if(!Array.isArray(source.suKien)||source.suKien.length!==source.meta.total)throw Error('count');
 return source;
}
function sourceEvent(row,id){
 const ten=row.tieuDeGoc,tu=row.ngay||'',dia_diem=row.diaDiem||'',flags=(row.phanLoai||[]).join(' · '),hours=row.gio||'';
 const labels=norm(flags+' '+ten);
 const flagged=noteTag(labels)||noteTag(row.ghiChu);
 const temporary=row.gioTamGiuCho||/gio tam|giu cho|chua (?:phai |co )?gio chinh thuc|du kien/.test(norm(hours))||
   (flagged&&/^\s*12[:h]00\s*[-–—]\s*22[:h]00/.test(hours));
 const partial=/gio ket thuc tam/.test(norm(hours));
 const gio=temporary?'':partial?(hours.match(/^\d{1,2}:\d\d/)?.[0]||''):hours;
 let den=row.den||row.ngayKetThuc||row.ngayDen||tu;
 const next=tu&&new Date(Date.parse(tu)+86400000).toISOString().slice(0,10);
 if(next&&gio.includes('('+vn(next).slice(0,5)+')')&&den===tu)den=next;
 const pending=!tu||flagged||temporary||partial||!gio||!dia_diem;
 const ticket=/\bcan ve\b/.test(labels),free=!ticket&&/\b(?:free|mien phi)\b/.test(labels);
 const extra=Object.entries(row).filter(([k])=>!['id','tieuDeGoc','ngay','ngayHienThi','den','ngayKetThuc','ngayDen','gio','gioTamGiuCho','diaDiem','phanLoai','ghiChu'].includes(k))
  .map(([k,v])=>k+' · '+(typeof v==='string'?v:JSON.stringify(v)));
 const mo_ta=[row.ngayHienThi,flags,temporary&&hours&&'Giờ tạm hoặc chưa chính thức · '+hours,partial&&'Giờ kết thúc tạm · '+hours,
   /\bvip\b/.test(labels)&&'VIP đánh dấu sự kiện đông người hoặc ở trung tâm. Ký hiệu này không xác nhận hạng vé.',
   row.ghiChu,...extra].filter(Boolean).join('\n');
 return {id,ten,tu,den,gio,dia_diem,pending,mo_ta,region:areaKey(row.diaGioiCu||row.tinhCu||row.region),synced:true,mien_phi:free,gia:priceField(row)||(ticket?'Cần vé':''),khu:row.khu||''};
}
// Filter eligibility and actual admission terms are intentionally separate.
// A ticket requirement, registration or invitation is not itself a price.
function priceField(e){
 for(const v of [e.giaVe,e.gia_ve,e.ticketPrice,e.ticket_price,e.gia,e.price]){
  if((typeof v==='number'||typeof v==='string')&&String(v).trim())return String(v).trim();
 }
 return '';
}
const amountPattern=/(?:^|[^\d.,])([1-9]\d*(?:[., ]\d{3})*(?:[.,]\d{1,2})?\s*(?:trieu|nghin|ngan|tr|k|vnd|vndong|dong|d|₫|usd|\$)(?![a-z0-9])|(?:usd|vnd|\$|₫)\s*[1-9]\d*(?:[., ]\d{3})*)/i;
const optionalCost=/\b(?:qua tang|tang qua|tri gia|giam gia|ma giam|voucher|uu dai|hoa don|don hang|mua hang|mua san|mua san pham|chi tieu|tien coc|dat coc|giu xe|gui xe|nuoc uong|do uong|an uong|tro choi|dich vu|giai thuong|luu niem|combo do|phi ship|banh|di lai)\b/;
const priceCue=/\b(?:gia ve|ve vao (?:cong|cua)|ve cong|ve tham (?:du|quan|gia)|phi (?:vao (?:cua|cong)|tham (?:du|gia|quan)|dang ky)|gia vao (?:cong|cua)|ve (?:nguoi lon|tre em|vip|thuong|early bird|hang|khu|ban|xem|ngoi)|ban ve|mua ve|ticket(?: price)?|admission|ve)\b/;
const noSale=/\b(?:(?:khong|ko|k) (?:co |mo |duoc )?ban ve|ve (?:vao (?:cua|cong) )?(?:khong|ko|k) (?:duoc |mo )?ban|chi (?:phat |co |dung )?ve (?:moi|tang))\b/;
const notForSale=e=>noSale.test(norm([e.ten,priceField(e),e.mo_ta].join('\n')));
function publicPrice(e){
 const field=priceField(e),text=norm(field);
 // A face value printed on an invitation is not a sale price.
 if(notForSale(e))return '';
 if(text&&!optionalCost.test(text.slice(0,amountPattern.exec(text)?.index))){
  if(amountPattern.test(text)||/^(?:tu\s+)?[1-9]\d*(?:[., ]\d{3})*(?:\s*[-–—]\s*\d[\d., ]*)?$/.test(text))return field;
 }
 // Match amounts near admission terms, not dates, order totals or gift values.
 for(const line of norm([e.ten,e.mo_ta].filter(Boolean).join('\n')).split(/[\n;!?]|\.(?=\s|$)/)){
  const cue=/\b(?:gia ve|phi vao (?:cua|cong)|phi tham (?:du|gia)|gia vao (?:cong|cua))\b/.exec(line)||priceCue.exec(line);
  const raw=cue?line.slice(cue.index):line.trim();
  if(!cue&&!/^(?:gia\s*[:·]|(?:tang lau|tang tret|hang ghe)\s)/.test(raw))continue;
  const m=amountPattern.exec(raw);
  if(m&&m.index<100){
   const before=raw.slice(0,m.index);
   if(optionalCost.test(before)||/\b(?:doi ve|nhan ve|ve moi|ve mien phi|ve 0d|ve vao (?:cua|cong) mien phi|chua (?:ro|cong bo)|chua co gia)\b/.test(before))continue;
   if(/(?:hoa don|don hang|tang|nhan|doi)\s*(?:\d+\s*)?$/.test(line.slice(0,cue?.index||0))&&/^ve\b/.test(raw))continue;
   if(/^ve\b/.test(raw)&&!/^ve\s*(?:[:·–—-]|[1-9]|tu\b|gia\b|chi\b|co gia|vao\b|cong\b|tham\b|ban\b|xem\b|ngoi\b|hang\b|khu\b|vip\b|thuong\b|nguoi lon\b|tre em\b|early bird\b|1zone\b|tai\b|tren\b)/.test(raw))continue;
   return 'Có công bố giá vé · Xem chi tiết';
  }
  if(/^(?:gia ve|ve|phi vao (?:cua|cong)|phi tham (?:gia|du)|gia)\s*[:·]?\s*(?:tu\s+)?[1-9]\d{3,}(?:\s|$)|^(?:gia ve|ve|phi vao (?:cua|cong)|gia)\s*[:·]?\s*(?:tu\s+)?[1-9]\d{0,2}(?:[., ]\d{3})+(?:\s|$)/.test(raw))return 'Có công bố giá vé · Xem chi tiết';
 }
 return '';
}
function isFree(e){return !publicPrice(e)}
function admissionLabel(e){
 const price=publicPrice(e);
 if(price)return price;
 const field=priceField(e),info=norm([field,e.ten,e.mo_ta].filter(Boolean).join('\n'));
 if(notForSale(e))return 'Miễn phí · Vé không bán, xem điều kiện nhận vé';
 if(/\b(?:doi ve|doi diem|nhan ve|ve doi)\b/.test(info)&&!e.mien_phi&&/\b(?:doi diem|hoa don|doi ve|ve doi)\b/.test(info))return 'Vé đổi · Xem điều kiện nhận vé';
 if(/\b(?:chua thay|chua co|chua ro) (?:mo ban ve|dang ky)|\bkha nang (?:gala )?moi khach\b/.test(info))return 'Chưa xác nhận cách vào cửa';
 if(/\b(?:ve moi|ve tang)\b/.test(info)&&!/\b(?:chua ro|chua chac|hay ve moi)\b/.test(info))return 'Miễn phí · Cần vé mời hoặc vé tặng';
 if(/\b(?:chi danh cho khach moi|chi danh cho khach co thu moi|su kien rieng tu|private show|private event|chi co thu moi)\b/.test(info))return 'Khách mời · Chưa công bố giá vé';
 if(/\bgia ve (?:lien he|hoi truc tiep)\b/.test(info))return 'Liên hệ đơn vị tổ chức để hỏi giá vé';
 if(/\bthu moi\b/.test(info)&&!/\b(?:chua ro|chua chac)\b/.test(info))return 'Vé mời · Chưa công bố giá';
 if(/\b(?:can ve|can mua ve|ban ve|ve ban)\b/.test(info))return 'Cần vé · Chưa công bố giá';
 if(e.mien_phi===true||(!/\b(?:khong mien phi|khong free)\b/.test(info)&&e.mien_phi!==false&&(/\b(?:mien ve cong|ve cong mien phi|vao (?:cong|cua) (?:tu do|mien phi)|free entry)\b/.test(info)||/^(?:free\b(?! (?:wifi|gift|parking|drink))|mien phi\b|0\s*(?:d|vnd|₫|dong)?$)/m.test(info)))){
  if(field&&/mien ve cong/.test(norm(field)))return field;
  return /\b(?:can|phai) dang ky\b/.test(info)?'Miễn phí · Cần đăng ký':'Miễn phí';
 }
 if(/\bdang ky\b/.test(info))return 'Có đăng ký · Chưa công bố giá vé';
 return 'Chưa công bố giá vé';
}
function isCentral(e){
 if(e.khu||(!e.own&&!e.synced))return e.khu==='trung-tam';
 const s=norm(e.dia_diem);
 if(/\b(?:quan|q)\.?\s*0?1\b/.test(s))return true;
 if(/\b(?:quan|q)\.?\s*\d+\b|\b(?:thu thiem|an khanh|vung tau|ha noi|da nang)\b/.test(s))return false;
 return /\b(?:phuong (?:sai gon|ben thanh|cau ong lanh|tan dinh)|nha hat thanh pho|pho di bo nguyen hue|nguyen hue|cho ben thanh|nha hat ben thanh|phong tra ben thanh|ga (?:metro )?ben thanh|ben bach dang|cong truong lam son|dinh doc lap|thao cam vien|union square|duong sach nguyen van binh|san van dong hoa lu|renaissance riverside sai gon)\b/.test(s);
}
function overnight(e){
 const range=clockRange(e.gio||'');
 return !!range&&range[0]>range[1]&&(!e.den||e.den===e.tu||midnight(e.den)-midnight(e.tu)===86400000);
}
function oneDay(e){
 if(!e.tu||e.den&&e.den!==e.tu&&!overnight(e))return false;
 // Some imported calendars store just a visit day for a longer festival.
 if((e.own||e.synced)&&e.mo_ta){
  const ranges=norm(e.mo_ta).matchAll(/\b(\d{1,2})(?:\/(\d{1,2})(?:\/(20\d{2}))?)?\s*[–—-]\s*(\d{1,2})\/(\d{1,2})\/(20\d{2})\b/g);
  for(const [,a,b,c,x,y,z] of ranges){
   const start=Date.UTC(+(c||z),+(b||y)-1,+a),end=Date.UTC(+z,+y-1,+x),day=Date.parse(e.tu);
   if(start<end&&day>=start&&day<=end)return false;
  }
 }
 return true;
}
// Administrative units in Decision 19/2025/QĐ-TTg, grouped by pre-merger territory.
const regions=[['hcm','TP.HCM cũ'],['vt','Vũng Tàu cũ'],['bd','Bình Dương cũ'],['unknown','Chưa rõ khu vực']];
const wards={"hcm":["phường tân định","phường sài gòn","phường bến thành","phường cầu ông lãnh","phường an phú đông","phường thới an","phường tân thới hiệp","phường trung mỹ tây","phường đông hưng thuận","phường linh xuân","phường tam bình","phường hiệp bình","phường thủ đức","phường long bình","phường tăng nhơn phú","phường phước long","phường long phước","phường long trường","phường an nhơn","phường an hội đông","phường an hội tây","phường gò vấp","phường hạnh thông","phường thông tây hội","phường bình lợi trung","phường bình quới","phường bình thạnh","phường gia định","phường thạnh mỹ tây","phường tân sơn nhất","phường tân sơn hòa","phường bảy hiền","phường tân hòa","phường tân bình","phường tân sơn","phường tây thạnh","phường tân sơn nhì","phường phú thọ hòa","phường phú thạnh","phường tân phú","phường đức nhuận","phường cầu kiệu","phường phú nhuận","phường an khánh","phường bình trưng","phường cát lái","phường xuân hòa","phường nhiêu lộc","phường bàn cờ","phường hòa hưng","phường diên hồng","phường vườn lài","phường hòa bình","phường phú thọ","phường bình thới","phường minh phụng","phường xóm chiếu","phường khánh hội","phường vĩnh hội","phường chợ quán","phường an đông","phường chợ lớn","phường phú lâm","phường bình phú","phường bình tây","phường bình tiên","phường chánh hưng","phường bình đông","phường phú định","phường bình hưng hòa","phường bình tân","phường bình trị đông","phường tân tạo","phường an lạc","phường tân hưng","phường tân thuận","phường phú thuận","phường tân mỹ","xã tân an hội","xã an nhơn tây","xã nhuận đức","xã thái mỹ","xã phú hòa đông","xã bình mỹ","xã củ chi","xã hóc môn","xã đông thạnh","xã xuân thới sơn","xã bà điểm","xã tân nhựt","xã vĩnh lộc","xã tân vĩnh lộc","xã bình lợi","xã bình hưng","xã hưng long","xã bình chánh","xã nhà bè","xã hiệp phước","xã cần giờ","xã bình khánh","xã an thới đông","xã thạnh an"],"vt":["phường vũng tàu","phường tam thắng","phường rạch dừa","phường phước thắng","phường bà rịa","phường long hương","phường tam long","phường phú mỹ","phường tân hải","phường tân phước","phường tân thành","xã long sơn","xã ngãi giao","xã xuân sơn","xã bình giã","xã châu đức","xã kim long","xã nghĩa thành","xã hồ tràm","xã xuyên mộc","xã bàu lâm","xã hòa hội","xã hòa hiệp","xã bình châu","xã long điền","xã long hải","xã đất đỏ","xã phước hải","xã châu pha","đặc khu côn đảo"],"bd":["phường thủ dầu một","phường phú lợi","phường bình dương","phường phú an","phường chánh hiệp","phường bến cát","phường chánh phú hòa","phường long nguyên","phường tây nam","phường thới hòa","phường hòa lợi","phường tân uyên","phường tân khánh","phường vĩnh tân","phường bình cơ","phường tân hiệp","phường dĩ an","phường tân đông hiệp","phường đông hòa","phường lái thiêu","phường thuận giao","phường an phú","phường thuận an","phường bình hòa","xã dầu tiếng","xã minh thạnh","xã long hòa","xã thanh an","xã trừ văn thố","xã bàu bàng","xã phú giáo","xã phước thành","xã an long","xã phước hòa","xã bắc tân uyên","xã thường tân"]};
const wardNames=new Map(),plainNames=new Map();
for(const [key,names] of Object.entries(wards))for(const name of names){
 wardNames.set(name,key);
 const simple=norm(name);plainNames.set(simple,plainNames.has(simple)?'unknown':key);
}
const areaKey=v=>{
 const k=norm(v).replace(/[._-]/g,' ').replace(/\s+/g,' ').replace(/ cu$/,'');
 if(/^(hcm|tp hcm|tphcm|tp ho chi minh|ho chi minh|sai gon)$/.test(k))return 'hcm';
 if(/^(vt|brvt|ba ria vung tau|vung tau)$/.test(k))return 'vt';
 if(/^(bd|binh duong)$/.test(k))return 'bd';
 return k==='unknown'?'unknown':'';
};
function region(e){
 const area=areaKey(e.region);if(area)return area;
 const address=String(e.dia_diem||'').normalize('NFC').toLowerCase().replace(/\bp\.\s*/g,'phường ').replace(/\bx\.\s*/g,'xã ');
 const s=norm(address);
 if(/\b(?:ba ria|vung tau|brvt|con dao|xuyen moc|long dien|chau duc|ho tram|dat do|bai sau|bai truoc|thap tam thang)\b/.test(s))return 'vt';
 if(/\b(?:binh duong|thu dau mot|di an|ben cat|tan uyen|dau tieng|bau bang|phu giao|lai thieu|khu du lich dai nam)\b/.test(s))return 'bd';
 if(/\b(?:(?:quan|q)\.?\s*0?(?:[1-9]|1[0-2])|thu duc|binh thanh|go vap|binh tan|hoc mon|cu chi|nha be|can gio|binh chanh|thu thiem|quan tan phu|quan tan binh|phu nhuan|tp\.?\s*hcm cu|tp ho chi minh cu)\b/.test(s))return 'hcm';
 for(const part of address.split(/[,;·\n]/)){
  const ward=part.trim().replace(/^.*?\s(?=(?:phường|xã|đặc khu|phuong|xa|dac khu) )/,'').replace(/\s+(?:tp\.?\s*hcm|thành phố hồ chí minh)$/,'').trim();
  const key=wardNames.get(ward)||plainNames.get(norm(ward));if(key)return key;
 }
 if(/\bthuan an\b/.test(s))return 'bd';
 if(isCentral(e)||/\b(?:secc|sc vivocity|thiso mall sala|gigamall|nha hat hoa binh|aeon (?:mall )?tan phu|aeon (?:mall )?binh tan|go! an lac|dam sen|phu my hung|an khanh|thao dien|san van dong thong nhat|sala an khanh)\b/.test(s))return 'hcm';
 if(/\b(?:vincom plaza quang trung|nha thi dau tan binh|parc mall|nha hat kich 5b|nha thieu nhi tp\.?\s*hcm|cong vien gia dinh)\b/.test(s))return 'hcm';
 const title=norm(e.ten);
 if(/\b(?:vung tau|ba ria|con dao)\b/.test(title))return 'vt';
 if(/\b(?:binh duong|thu dau mot)\b/.test(title)||/Dĩ An/i.test(e.ten))return 'bd';
 return 'unknown';
}
const areaLabel=e=>regions.find(([id])=>id===region(e))[1];
const facets=[['free','Miễn phí',isFree],['day','Chỉ 1 ngày',oneDay],['center','Trung tâm',isCentral]];
// localDay gives the Vietnam calendar date. Use UTC arithmetic on that date
// so the viewer's device time zone cannot shift the Sunday boundary.
const periods=[['today','Hôm nay'],['three','Trong 3 ngày tới'],['week','Tuần này']];
function periodEnds(today){
 const start=Date.parse(today);
 const plus=n=>new Date(start+n*86400000).toISOString().slice(0,10);
 return {today,three:plus(2),week:plus((7-new Date(start).getUTCDay())%7)};
}
function makeFacets(prefix,anchor,update){
 const root=el('div','','facet-box'),top=el('div','','facet-top'),row=el('div','','facets'),active=new Set();
 row.setAttribute('role','group');row.setAttribute('aria-label','Lọc sự kiện theo nhiều tiêu chí');
 const heading=el('b');
 heading.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg> Lọc sự kiện';
 const collapse=btn('Thu gọn',()=>{
  const folded=collapse.getAttribute('aria-expanded')==='true';
  collapse.setAttribute('aria-expanded',String(!folded));
  root.className=folded?'facet-box folded':'facet-box';
  collapse.textContent=folded?'Mở bộ lọc':'Thu gọn';
 });
 collapse.setAttribute('aria-expanded','true');
 const recap=el('small','','filter-recap');
 const clear=btn('Bỏ lọc',()=>{reset();update()});clear.id=prefix+'-clear';
 top.append(heading,collapse,clear);root.append(top,recap);
 let period='';
 if(prefix==='quick'&&new URLSearchParams(location.search).get('loc')==='3ngay'){
  period='three';active.add('free');active.add('day');collapse.click();
 }
 const timeRow=el('div','','facets dates'),dateInfo=el('small','','date-info');
 timeRow.setAttribute('role','group');timeRow.setAttribute('aria-label','Thời gian');
 dateInfo.setAttribute('role','status');dateInfo.id=prefix+'-range';
 const timeButtons=periods.map(([key,name])=>{
  const b=btn(name,()=>{period=period===key?'':key;update()});
  b.id=prefix+'-'+key;timeRow.append(b);return b;
 });
 const buttons=facets.map(([key,name])=>{
  const b=btn(name,()=>{if(active.has(key))active.delete(key);else active.add(key);update()});
  b.id=prefix+'-'+key;b.setAttribute('aria-label',name);row.append(b);return b;
 });
 const areas=el('div','','facets geography'),pickedAreas=new Set();
 areas.setAttribute('role','group');areas.setAttribute('aria-label','Lọc theo địa giới cũ');
 const choices=regions.map(([key,name])=>{
  const b=btn(name,()=>{if(pickedAreas.has(key))pickedAreas.delete(key);else pickedAreas.add(key);update()});
  b.id=prefix+'-'+key;areas.append(b);return b;
 });
 const priceHint=el('small','“Miễn phí” gồm cả vé không bán và sự kiện chưa công bố giá vé. Xem điều kiện nhận vé trước khi đi.','date-info');
 priceHint.id=prefix+'-price-info';priceHint.hidden=true;
 root.append(timeRow,dateInfo,row,priceHint,el('b','Địa giới cũ','geo-title'),areas,el('small','Có thể chọn nhiều vùng. Vũng Tàu cũ gồm cả tỉnh Bà Rịa – Vũng Tàu trước sáp nhập. Trung tâm là khu Quận 1 cũ.'));
 anchor.before(root);
 const dayHint=el('small','“Chỉ 1 ngày” gồm cả buổi diễn liền mạch qua nửa đêm.','date-info');
 dayHint.hidden=true;row.after(dayHint);
 function reset(){period='';active.clear();pickedAreas.clear()}
 function paint(b,name,on,count){
  b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',name+', '+count+' sự kiện');
  b.replaceChildren(el('span',(on?'✓ ':'')+name),el('b',String(count)));
 }
 function apply(items){
  const flags=items.map(item=>facets.map(([,,test])=>test(item))),keys=items.map(region);
  const matches=(v,skip)=>facets.every(([key],j)=>j===skip||!active.has(key)||v[j]);
  const selected=i=>!pickedAreas.size||pickedAreas.has(keys[i]);
  const today=localDay(),ends=periodEnds(today);
  // The calendar and import preview have already excluded expired events.
  // Multi-day entries that started earlier are still in the selected period.
  const inRange=(i,key=period)=>!key||Boolean(items[i].tu&&items[i].tu<=ends[key]);
  priceHint.hidden=!active.has('free');
  dayHint.hidden=!active.has('day');
  recap.textContent=[...periods.filter(([k])=>period===k),...facets.filter(([k])=>active.has(k)),...regions.filter(([k])=>pickedAreas.has(k))].map(([,v])=>v).join(' · ')||'Tất cả sự kiện';
  clear.disabled=!active.size&&!pickedAreas.size&&!period;
  timeButtons.forEach((b,i)=>{
   const [key,name]=periods[i];
   paint(b,name,period===key,flags.filter((v,j)=>selected(j)&&matches(v)&&inRange(j,key)).length);
  });
  dateInfo.hidden=!period;
  if(period){
   const last=ends[period],unknown=items.filter((e,j)=>!e.tu&&selected(j)&&matches(flags[j])).length;
   const range=today===last?'Hôm nay, '+vn(today):'Từ '+vn(today)+' đến hết '+vn(last);
   dateInfo.textContent=range+(unknown?' · Có '+unknown+' mục chưa rõ ngày. Bấm lại nút thời gian để xem.':'');
  }else dateInfo.textContent='';
  buttons.forEach((b,i)=>{
   const [key,name]=facets[i];
   paint(b,name,active.has(key),flags.filter((v,j)=>selected(j)&&inRange(j)&&v[i]&&matches(v,i)).length);
  });
  choices.forEach((b,i)=>{
   const [key,name]=regions[i];
   paint(b,name,pickedAreas.has(key),flags.filter((v,j)=>keys[j]===key&&inRange(j)&&matches(v)).length);
  });
  return items.filter((_,i)=>selected(i)&&inRange(i)&&matches(flags[i]));
 }
 return {jump:()=>root.scrollIntoView({block:'start'}),apply,reset,has:key=>active.has(key),singleArea:()=>pickedAreas.size===1};
}
// Read only a start from the time field. Never substitute a placeholder, doors
// time, date or an end time for a start. Unknown times follow the timed entries.
function starts(e){
 const raw=norm(e.gio);
 if(!raw||/^(?:den|toi|ket thuc|be mac|truyen hinh|dong cua)\b/.test(raw))return null;
 const h=raw.split(/,\s*(?:du kien den|mo cua|nhan khach|nghi)\b/)[0];
 if(hold(e,h))return null;
 const m=h.match(/\b([01]?\d|2[0-3])(?:[:h]([0-5]\d)|h\b)/);
 if(!m)return null;
 return +m[1]*60+Number(m[2]||0);
}
function chronological(a,b){
 return (a.tu||'9999').localeCompare(b.tu||'9999')||
  (starts(a)??Infinity)-(starts(b)??Infinity)||a.ten.localeCompare(b.ten,'vi');
}
function dayTitle(d){
 if(!d)return 'Chờ xác nhận ngày';
 const weekday=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][new Date(d).getUTCDay()];
 return (d===localDay()?'Hôm nay':weekday)+' · '+vn(d);
}
const timeOf=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const publicRoutes=[
 [/\b(?:ky tuc xa|ktx) khu a\b.*(?:dai hoc quoc gia|dhqg)/,'Metro 1 + buýt 33, 53','Xuống ga Đại học Quốc gia, qua cầu vượt đến trạm trước Khu du lịch Suối Tiên. Tra tuyến 33 hoặc 53 đến trạm Ký túc xá Khu A.','Ký túc xá Khu A Đại học Quốc gia TP.HCM','https://mia.vn/cam-nang-du-lich/check-in-gan-ga-metro-dai-hoc-quoc-gia-17545','Ga Metro Đại học Quốc gia, TP.HCM'],
 [/\b(?:cong vien (?:bo song sai gon|sang tao)|creative park)\b.*(?:an khanh|thu thiem|ba son)/,'Metro 1 · Ba Son','Đến ga Ba Son ở phía trung tâm. Công viên ở bờ Thủ Thiêm, cần đi thêm một chặng qua sông. Kiểm tra lối vào dịp tổ chức sự kiện.','','https://hello.hochiminhcity.gov.vn/vi/discover/cau-ba-son','Ga Metro Ba Son, TP.HCM'],
 [/\bnha thi dau (?:tdtt )?phu tho\b/,'Buýt 08, 38, 59','Xem các trạm gần cổng Lữ Gia. Đối chiếu cổng được ghi trên vé.'],
 [/\bcong vien gia dinh\b/,'Buýt 03, 55, 59','Tra trạm Cuối Công viên Gia Định. Kiểm tra lối vào gần sân khấu trước khi xuống.'],
 [/\bsc vivo\s*city\b/,'Buýt 34, 102','Từ Bến xe buýt Sài Gòn, xem tuyến 34 hoặc 102. Xuống trạm Sky Garden rồi đi bộ đến SC VivoCity.','SC VivoCity, 1058 Nguyễn Văn Linh, TP.HCM','https://scvivocity.com.vn/lien-he/'],
 [/\bthiso mall sala\b/,'Buýt D4','Từ Bến xe buýt Sài Gòn, đi D4 hướng Vinhomes Grand Park. Xuống ở Khu đô thị Sala, xem lối đi bộ tới trung tâm thương mại.','Thiso Mall Sala, TP.HCM','https://vinbus.vn/vi/gioi-thieu/mang-luoi-tuyen'],
 [/\b(?:le cafe des stagiaires|8-10 duong so 54,? (?:an khanh|thao dien))\b/,'Metro 1 · Thảo Điền','Đi Metro số 1 đến ga Thảo Điền, sau đó đi bộ đến đường số 54.','Le Café des Stagiaires, 8-10 Đường số 54, TP.HCM','https://cityguide.vn/en/ho-chi-minh/places/le-cafe-des-stagiaires'],
 [/\b(?:tam thang|cong vien thuy van)\b.*\bvung tau\b/,'Buýt 172 + nối chuyến','Từ Bến xe buýt Sài Gòn ở đường Lê Lai, đi tuyến 172 đến Bến xe Vũng Tàu. Tra thêm chặng từ bến xe ra Bãi Sau, đường Thùy Vân. Kiểm tra trước chuyến về trong ngày.','','https://ttbc-hcm.gov.vn/cong-bo-gia-ve-xe-buyt-tu-ben-thanh-di-binh-duong-ba-ria-vung-tau-1019846.html','Bến xe Vũng Tàu'],
 [/\bvincom plaza quang trung\b/,'Buýt 18, 24','Xem trạm gần Vincom Plaza trên đường Quang Trung, Gò Vấp. Có thể đi tuyến 18 hoặc 24.','Vincom Plaza Quang Trung, Gò Vấp, TP.HCM'],
 [/\bsecc\b|trung tam hoi cho va trien lam sai gon/,'Buýt 34, 68, 102','Tra tuyến 34, 68 hoặc 102 và chọn điểm xuống gần SECC trên đường Nguyễn Văn Linh.','SECC, 799 Nguyễn Văn Linh, TP.HCM','https://secc.com.vn/how-to-get-here'],
 [/\bvinhomes grand park\b/,'Buýt D4','Đi D4 từ Bến xe buýt Sài Gòn đến Vinhomes Grand Park. Tra thêm lối đi tới cổng tổ chức sự kiện.','','https://vinbus.vn/vi/gioi-thieu/mang-luoi-tuyen'],
 [/\baeon (?:mall )?tan phu\b/,'Buýt 16, 32, 69','Xem các tuyến 16, 32 và 69 gần AEON Tân Phú. Đối chiếu cổng vào trên thông báo sự kiện.','AEON Mall Tân Phú Celadon, 30 Tân Thắng, TP.HCM'],
 [/\bgiga\s*mall\b/,'Buýt 08, 50, 93','Tra tuyến 08, 50 hoặc 93 và kiểm tra chiều xuống ở trạm Gigamall Thủ Đức.','Gigamall, Phạm Văn Đồng, Thủ Đức, TP.HCM'],
 [/\bnha hat hoa binh\b/,'Buýt 07, 54','Tra trạm Nhà hát Hòa Bình trên đường Ba Tháng Hai cho tuyến 07 hoặc 54.','Nhà hát Hòa Bình, 240 đường Ba Tháng Hai, TP.HCM','https://xe-buyt.com/97-nha-hat-hoa-binh'],
 [/\bcong vien nuoc dam sen\b/,'Buýt 23, 62, 69','Tra tuyến 23, 62 hoặc 69. Chọn điểm xuống gần cổng công viên nước.'],
 [/\bcong vien trung tam thanh pho moi\b.*binh duong/,'Buýt 171 + nối chuyến','Từ Bến Thành, xem tuyến 171 hướng Bến xe Phú Chánh. Tra chặng từ Trung tâm hành chính Bình Dương cũ tới công viên.','','https://ttbc-hcm.gov.vn/cong-bo-gia-ve-xe-buyt-tu-ben-thanh-di-binh-duong-ba-ria-vung-tau-1019846.html','Trung tâm hành chính tỉnh Bình Dương']
];
function transit(e){
 if(isCentral(e))return null;
 const raw=String(e.dia_diem||'').split(/\s+·\s+/)[0].trim(),s=norm(raw);
 if(!s||/chua (?:ro|co|cong bo|xac dinh)|dang cap nhat|^tba\b/.test(s)||/^(?:(?:tp\.?\s*)?(?:hcm|ho chi minh)|sai gon|binh duong|vung tau|quan \d+)$/.test(s))return null;
 const [_,chip,tip,place,source,via]=publicRoutes.find(([re])=>re.test(s))||[];
 const city=region(e)==='hcm'&&!/ho chi minh|hcm|sai gon/.test(s)?', TP.HCM':'';
 return {chip:chip||'Tra Metro, buýt',tip:tip||'Chọn điểm xuất phát và đặt giờ đến trên Google Maps để xem tuyến buýt hoặc Metro phù hợp.',place:place||raw+city,source,via};
}
function directions(place,origin=''){
 return 'https://www.google.com/maps/dir/?api=1&travelmode=transit&destination='+encodeURIComponent(place)+(origin?'&origin='+encodeURIComponent(origin):'');
}
function addTravel(body,e,route){
 if(!route)return;
 const {tip,place,source,via}=route,box=el('div','','route-info');
 box.append(el('b',route.chip),el('p',tip));
 const t=starts(e),range=clockRange(e.gio||'');
 if(t!==null&&t<300)box.append(el('p','Giờ bắt đầu rất sớm. Kiểm tra chuyến đầu hoặc cân nhắc đến từ tối hôm trước.','route-alert'));
 else if(overnight(e)||(range&&range[1]>=1260)||(t!==null&&t>=1200))box.append(el('p','Kiểm tra chuyến cuối và chuẩn bị phương án về muộn.','route-alert'));
 box.append(ext('Từ vị trí của bạn ↗',directions(place)),ext('Từ Bến Thành ↗',directions(place,'Ga Metro Bến Thành, TP.HCM')));
 if(via)box.append(ext('Chặng cuối ↗',directions(place,via)));
 if(source)box.append(ext('Nguồn tham khảo ↗',source));
 body.append(box);
}

function filter(data,mode,term,saved){
 const key=norm(term),today=localDay();
 return data.filter(e=>e.trang_thai!=='huy'&&e.ten&&(e.tu||flagged(e))&&!ended(e)&&
 (!key||norm([e.ten,e.dia_diem,e.mo_ta,e.nghe_si?.join?.(' '),e.gio,areaLabel(e)].join(' ')).includes(key))&&
 (mode==='all'||mode==='next'||(mode==='today'&&e.tu&&e.tu<=today)||(mode==='pending'&&flagged(e))||(mode==='official'&&e.synced)||(mode==='private'&&e.own)||(mode==='mine'&&saved.includes(e.id))))
 .sort(chronological);
}
let onBatchLink,refreshClock,clockTimer;
let session=0,timer,expire,privateMode=false;
window.addEventListener("hashchange",()=>onBatchLink?.());
function reset(){
 window.MewEventImport?.clear(privateMode);
 refreshClock=null;clearTimeout(clockTimer);onBatchLink=null;session++;clearTimeout(timer);privateMode=false;
 $('room').replaceChildren();$('room').hidden=true;$('gate').hidden=false;
 $('password').value='';$('password').type='password';$('reveal').textContent='Hiện';$('reveal').setAttribute('aria-pressed','false');
 $('error').textContent='';$('unlock').disabled=false;
}
function lock(){reset();window.scrollTo(0,0)}
function touch(){
 if(!privateMode)return;
 if(Date.now()>=expire){lock();return}
 clearTimeout(timer);expire=Date.now()+900000;timer=setTimeout(lock,900000);
}
for(const e of ['pointerdown','keydown','scroll'])document.addEventListener(e,touch,{passive:true});
document.addEventListener('visibilitychange',()=>{if(privateMode&&Date.now()>=expire)lock();else if(!document.hidden)refreshClock?.()});
window.addEventListener('pagehide',()=>{window.MewEventImport?.clear(true);reset()});
if(location.hash==='#nhap-lo'){
 $('draft-info').textContent='Mở khóa để nhập danh sách sự kiện từ Meta AI.';$('draft-info').hidden=false;
}
$('reveal').onclick=()=>{const b=$('password'),show=b.type==='password';b.type=show?'text':'password';$('reveal').textContent=show?'Ẩn':'Hiện';$('reveal').setAttribute('aria-pressed',String(show))};
$('login').onsubmit=async ev=>{
 ev.preventDefault();if($('unlock').disabled)return;
 const cur=++session;
 $('unlock').disabled=true;$('error').textContent='Đang kiểm tra…';
 let error='Chưa tải được dữ liệu. Hãy kiểm tra kết nối rồi mở lại.';
 try{
  if(!window.crypto?.subtle){error='Cần mở bằng HTTPS trên trình duyệt hỗ trợ Web Crypto.';throw Error()}
  const resp=await fetch('./vault.json',{cache:'no-store'});if(!resp.ok)throw Error();
  const v=await resp.json();if(cur!==session)return;
  const key=await derive($('password').value,v.salt);
  error='Không mở được. Kiểm tra mật khẩu rồi thử lại.';
  const content=await read(key,v,'mew:vip:content:1');
  if(cur!==session)return;
  $('password').value='';
  let record={items:[],pins:[],checks:{}},raw=null,blocked=false;
  try{raw=localStorage.getItem(box);if(raw)record=await read(key,JSON.parse(raw),box)}
  catch{blocked=true}
  if(cur!==session)return;
  error='Không khởi tạo được trang. Hãy tải lại.';
  $('room').innerHTML=content.markup;
  $('gate').hidden=true;$('room').hidden=false;privateMode=true;expire=Date.now()+900000;touch();
  init(content,key,record,raw,blocked,cur);
 }catch{if(session===cur){reset();$('error').textContent=error}}
};
function init(content,key,r,prev,blocked,cur){
 const alive=()=>session===cur;
 let official=[],feed=[],limit=9,picked='',editing='',busy=false,fetchNo=0;
 const notice=s=>{if(alive())$('notice').textContent=s};
 const all=()=>[...official,...r.items,...feed];
 const syncInfo=el('p','','hint');syncInfo.id='sync-info';syncInfo.setAttribute('role','status');
 $('fresh').after(syncInfo);
 $('scope').replaceChildren(...[['next','Đang và sắp diễn ra'],['mine','Lịch của tôi'],['private','Đã nhập tay'],['official','Lịch đồng bộ']].map(([v,t])=>new Option(t,v)));
 $('scope').value='next';
 let currentSource;
 async function syncCalendar(seq){
  try{
   const api=window.MewVipAuto;
   const loadJSON=async path=>{
    const res=await fetch(path,{cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(8000)});
    if(!res.ok)throw Error();
    return res.json();
   };
   const [old,extra]=await Promise.allSettled([
     loadJSON('./lich-meta.json').then(v=>openCalendar(key,v)),
     api?loadJSON('./lich-tu-dong.json').then(v=>v.empty===true?null:api.open(key,v)):null
   ]);
   let source=old.value;
   if(extra.value&&(!source||api.version(extra.value)>=api.version(source)))source=extra.value;
   if(!source&&old.status==='rejected')throw Error();
   if(!source&&extra.status==='rejected')throw Error();
   if(currentSource&&api&&(!source||api.version(source)<api.version(currentSource)))source=currentSource;
   if(!alive()||seq!==fetchNo)return;
   currentSource=source||null;
   if(!source){sourcePanel.open=true;syncInfo.textContent='Lịch đồng bộ đang chờ lần cập nhật đầu tiên.';return}
   const seen=new Map();
   const rows=await Promise.all(source.suKien.map(async row=>{
    const tag=JSON.stringify([row.ngay,row.tieuDeGoc]);
    const num=seen.get(tag)||0;seen.set(tag,num+1);
    const id=await crypto.subtle.digest('SHA-256',enc.encode(tag+'#'+num));
    return sourceEvent(row,'official-'+to64(new Uint8Array(id)));
   }));
   if(!alive()||seq!==fetchNo)return;
   official=rows;
   syncInfo.textContent='Đồng bộ '+rows.length+' mục · '+source.meta.updatedAt;
   if(extra.status==='rejected'||old.status==='rejected')syncInfo.textContent+=' · Một nguồn chưa tải được.';
   list();
  }catch{
   if(alive()&&seq===fetchNo)sourcePanel.open=true;
   if(alive()&&seq===fetchNo)syncInfo.textContent='Chưa tải được lịch đồng bộ.'+(official.length?' Vẫn hiển thị bản trước.':'')+' Bấm Cập nhật để thử lại.';
  }
 }
 const isPinned=e=>r.pins.includes(e.id);
 const pages={calendar:'Sự kiện VIP',planner:'Kế hoạch',guide:'Sổ tay',ads:'Đo quảng cáo'};
 for(const [id,label] of Object.entries(pages))$('tabs').append(btn(label,()=>page(id)));
 function page(id){
  for(const k of [...Object.keys(pages),'editor','bulk'])$(k).hidden=k!==id;
  [...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(Object.keys(pages)[i]===id)));
  if(id==='planner')plan();
  if(id==='calendar')list();
  $('room').scrollIntoView({block:'start'});
 }
 $('lock').onclick=lock;
 async function save(mut,after){
  if(busy||!alive())return;
  if(blocked){notice('Không thể đọc kho cục bộ. Để tránh mất lịch, trang tạm khóa thao tác ghi.');return}
  busy=true;
  try{
   const copy=JSON.parse(JSON.stringify(r));mut(copy);
   const serialized=await seal(key,copy);if(!alive())return;
   if(localStorage.getItem(box)!==prev){notice('Lịch đã thay đổi ở thẻ khác. Khóa và mở lại để đọc bản mới.');return}
   localStorage.setItem(box,serialized);prev=serialized;r=copy;notice('');after();
  }catch{notice('Không lưu được trên máy. Kiểm tra dung lượng và quyền lưu của trình duyệt.')}
  finally{busy=false}
 }
 const sourcePanel=el('details','','agenda-source');
 $('fresh').before(sourcePanel);
 sourcePanel.append(el('summary','Nguồn và cập nhật'),$('fresh'),syncInfo);
 window.MewVipAuto?.setup(key,sourcePanel,alive,()=>currentSource);
 const quick=makeFacets('quick',sourcePanel,()=>{limit=9;list()});
 const expanded=new Set();
 function list(){
  const data=quick.apply(filter(all(),$('scope').value,$('filter').value,r.pins));
  const groups=new Map();
  for(const e of data)groups.set(e.tu,(groups.get(e.tu)||0)+1);
  $('count').textContent=data.length?data.length+' sự kiện · '+data.filter(e=>e.synced).length+' đồng bộ · '+data.filter(e=>e.own).length+' nhập tay':'Không có sự kiện phù hợp. Thử đổi bộ lọc hoặc dán sự kiện mới.';
  const listNode=$('list');listNode.replaceChildren();
  // Don't split a calendar day across consecutive pages.
  let end=Math.min(data.length,limit);
  while(end<data.length&&data[end].tu===data[end-1].tu)end++;
  let previous=null;
  for(const e of data.slice(0,end)){
   if(previous!==e.tu){
    const heading=el('h2','','agenda-day');
    const title=e.tu&&e.tu<localDay()?'Đang diễn ra từ '+vn(e.tu):dayTitle(e.tu);
    heading.append(el('span',title),el('span',String(groups.get(e.tu))+' sự kiện'));
    listNode.append(heading);previous=e.tu;
   }
   const card=el('article','','agenda-event'),body=el('details'),summary=el('summary'),content=el('div','','agenda-body');
   const price=admissionLabel(e),tag=flagged(e)?'Cần kiểm tra':'',t=starts(e),range=clockRange(e.gio||'');
   const clock=el('span','','agenda-clock'),main=el('span','','agenda-main');
   const approx=/khoang|uoc tinh/.test(norm(e.gio));
   clock.append(el('b',t===null?'Chờ giờ':(approx?'≈':'')+timeOf(t)));
   if(t!==null&&range&&range[0]===t&&!hold(e,e.gio))clock.append(el('span',timeOf(range[1])+(overnight(e)?' +1':'')));
   if(e.den&&e.tu!==e.den&&!overnight(e))clock.append(el('span','đến '+vn(e.den).slice(0,5)));
   if(e.tu&&e.tu<=localDay()&&statusText(e)==='Đang diễn ra')clock.append(el('span','Đang diễn ra','live'));
   const original=e.ten;
   let shortName=original.replace(/^👌\s*/u,'').replace(/^(VIP\s+)?\[(?:CHECK SAU|NOTE TẠM)[^\]]*\]\s*/i,'$1');
   if(quick.has('free'))shortName=shortName.replace(/^FREE\s+/i,'');
   shortName=shortName.trim()||original;
   main.append(el('strong',shortName,'agenda-title'),el('span',e.dia_diem||'Chờ địa điểm','agenda-venue'));
   summary.append(clock,main,el('span','','agenda-toggle'));
   summary.setAttribute('title','Mở hoặc thu gọn chi tiết');
   const tags=el('div','','agenda-tags'),route=transit(e);
   if(route){
    const link=ext(route.chip+' ↗',directions(route.place));
    link.setAttribute('aria-label',route.chip+' · Tra đường đến '+route.place);
    tags.append(link);
   }
   if(tag&&price!=='Chưa xác nhận cách vào cửa')tags.append(el('span',tag,'caution'));
   if(!quick.has('free')||price!=='Miễn phí')tags.append(el('span',price,price==='Miễn phí'?'':'caution'));
   if(!quick.singleArea()&&(!isCentral(e)||region(e)!=='hcm')&&(!route||region(e)!=='hcm'))tags.append(el('span',areaLabel(e)));
   if(!quick.has('center')&&isCentral(e))tags.append(el('span','Trung tâm'));
   if(!quick.has('day')&&oneDay(e))tags.append(el('span',overnight(e)?'Qua đêm':'1 ngày'));
   const source=e.synced?'Đồng bộ':e.meta?'Meta AI':e.own?'Nhập tay':'Mèo Siêu Quậy';
   const fullTime=hold(e,e.gio||'')||!e.gio?'Chưa chốt giờ':e.gio;
   const dates=vn(e.tu)+(e.den&&e.den!==e.tu?' – '+vn(e.den):'');
   content.append(el('small',[source,areaLabel(e),statusText(e)].filter(v=>v!==vn(e.tu)).join(' · ')));
   if(shortName!==original)content.append(el('b',original));
   content.append(el('p',dates+' · '+fullTime,'date'),el('p',e.dia_diem||'Chờ xác nhận địa điểm'),el('p',price));
   addTravel(content,e,route);
   content.append(el('p',e.mo_ta||'Chưa có mô tả.','notes'));
   if(Array.isArray(e.chuong_trinh))for(const line of e.chuong_trinh)content.append(el('p',line,'notes'));
   if(!e.own&&!e.synced)for(const [name,u] of e.nguon||[])if(/^https:\/\//i.test(u))content.append(ext(name+' ↗',u),' ');
   if(e.ban_do||e.dia_diem)content.append(ext('Bản đồ ↗','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.ban_do||route?.place||e.dia_diem)));
   const tools=el('div','','actions');
   const pin=btn(isPinned(e)?'✓ Đã lưu':'＋ Lưu lịch',()=>save(x=>{x.pins=isPinned(e)?x.pins.filter(j=>j!==e.id):[...x.pins,e.id]},()=>list()));
   pin.setAttribute('aria-pressed',String(isPinned(e)));
   tools.append(pin,btn('Lên kế hoạch',()=>{picked=e.id;page('planner')}));
   if(e.own)tools.append(btn('Sửa',()=>edit(e)),btn('Xóa',()=>{
    if(!confirm('Xóa sự kiện và danh sách việc riêng của sự kiện này?'))return;
    save(x=>{x.items=x.items.filter(j=>j.id!==e.id);x.pins=x.pins.filter(j=>j!==e.id);delete x.checks[e.id]},()=>{if(picked===e.id)picked='';list()});
   }));
   if(isPinned(e))clock.append(el('span','✓ Đã lưu','saved'));
   content.append(tools);body.append(summary,content);
   body.open=expanded.has(e.id);
   body.ontoggle=()=>{if(!body.isConnected)return;if(body.open)expanded.add(e.id);else expanded.delete(e.id)};
   card.append(body,tags);listNode.append(card);
  }
  $('more').hidden=end===data.length;
  if(end<data.length)$('more').textContent='Xem tiếp · '+(data.length-end)+' sự kiện';
  $('more').onclick=()=>{limit=end+9;list()};
 }
 async function load(){
  const seq=++fetchNo;const synced=syncCalendar(seq);$('fresh').textContent='Đang lấy lịch từ Mèo Siêu Quậy…';
  try{
   const resp=await fetch('/su-kien/su-kien.json',{cache:'no-cache'});if(!resp.ok)throw Error();
   const a=await resp.json();if(!alive()||seq!==fetchNo)return;
   feed=a.su_kien.filter(e=>e.trang_thai!=='huy').map(e=>({...e,own:false}));
   $('fresh').textContent='Lịch web cập nhật '+vn(a.cap_nhat.slice(0,10));
  }catch{if(!alive()||seq!==fetchNo)return;sourcePanel.open=true;$('fresh').textContent='Chưa lấy được lịch mới. Vẫn xem được lịch riêng. Bấm Cập nhật để thử lại.'}
  list();
  if(seq===1&&new URLSearchParams(location.search).get('loc')==='3ngay'){
   await synced;
   if(alive()&&fetchNo===seq&&!$('calendar').hidden&&$('editor').hidden&&!$('filter').value&&$('scope').value==='next'&&quick.has('day')&&quick.has('free'))quick.jump();
  }
 }
 $('filter').oninput=$('scope').onchange=()=>{limit=9;list()};$('sync').onclick=load;
 const fields=el('div','','pair');
 function classifier(id,title,yes,no){
  const label=el('label',title),sel=el('select');sel.id=id;
  sel.append(new Option('Tự nhận diện',''),new Option(yes,'yes'),new Option(no,'no'));
  label.append(sel);fields.append(label);
 }
 classifier('ticket-type','Vé vào cửa','Miễn phí','Cần vé hoặc chưa rõ');
 const priceLabel=el('label','Giá vé công bố (nếu có)'),priceInput=el('input');
 priceInput.id='ticket-price';priceInput.maxLength=180;priceInput.placeholder='Ví dụ 150.000đ hoặc để trống';
 priceLabel.append(priceInput);fields.append(priceLabel);
 classifier('area-type','Khu vực','Trung tâm (Quận 1 cũ)','Ngoài trung tâm hoặc chưa rõ');
 const labelRegion=el('label','Địa giới cũ'),area=el('select');area.id='old-region';
 area.append(new Option('Tự nhận diện',''),...regions.map(([k,n])=>new Option(n,k)));
 labelRegion.append(area);fields.append(labelRegion);
 $('start').required=false;
 $('parse').before(fields);
 function edit(e,auto=false){
  notice('');
  $('editform').reset();editing=e?.id||'';$('invalid').textContent='';
  area.value=e?.region||'';$('review-later').checked=!!e?.pending;
  priceInput.value=priceField(e||{});
  $('ticket-type').value=typeof e?.mien_phi==='boolean'?(e.mien_phi?'yes':'no'):'';
  $('area-type').value=e?.khu?(e.khu==='trung-tam'?'yes':'no'):'';
  $('edTitle').textContent=editing?'Sửa sự kiện':'Dán sự kiện';
  if(e)for(const [id,v] of Object.entries({title:e.ten,raw:e.mo_ta,start:e.tu,end:e.den!==e.tu?e.den:'',time:e.gio,place:e.dia_diem}))$(id).value=v||'';
  page('editor');if(!auto)$('raw').focus({preventScroll:true});
 }
 $('add').onclick=()=>edit();$('cancel').onclick=()=>page('calendar');
 function applyDraft(item,open){
  if(open){
   if(!$('editor').hidden&&['title','raw','start','end','time','place'].some(k=>$(k).value)&&!confirm('Thay nội dung đang nhập bằng bản nháp mới?'))return;
   edit(null,true);
  }
  if(item.blank)return;
  if(item.bad){$('invalid').textContent='Link chưa đầy đủ. Dán phần chữ Meta AI trả về hoặc điền thông tin bằng tay.';return}
  $('raw').value=item.raw;
  for(const [k,v] of Object.entries(item.fields))$(k).value=v;
  $('invalid').textContent=item.incomplete?'Ngày hoặc giờ chưa rõ. Kiểm tra và bổ sung trước khi lưu.':'';
  notice('Đã điền bản nháp. Kiểm tra rồi bấm Lưu sự kiện.');
 }
 function fill(force){
  if(asBatch())return;
  const item=window.MewEventImport?.extract($('raw').value);
  if(item){
   if(editing&&!force){$('invalid').textContent='Bấm Đọc lại từ nội dung để thay thông tin hiện có.';return}
   applyDraft(item,false);return;
  }
  $('invalid').textContent='';
  const a=parse($('raw').value);
  const range=$('raw').value.match(/\b(?:[01]?\d|2[0-3])[:h][0-5]\d\s*[-–—]\s*(?:[01]?\d|2[0-3])[:h][0-5]\d\b/);
  if(range)a.time=range[0];
  if(noteTag($('raw').value)){
   $('review-later').checked=true;
   if(hold({pending:true},a.time))a.time='';
  }
  for(const [k,v] of Object.entries(a))if(force||!$(k).value)$(k).value=v;
 }
 $('raw').oninput=e=>{if(e.inputType==='insertFromPaste'||(!editing&&e.data?.length>8))fill(false)};
 $('parse').onclick=()=>fill(true);
 $('editform').onsubmit=e=>{
  e.preventDefault();if(asBatch())return;
  if($('raw').value.length>15000){$('invalid').textContent='Mỗi sự kiện tối đa 15.000 ký tự.';return}
  const val=k=>$(k).value.trim(),id=editing||'vip-'+crypto.randomUUID();
  const current=r.items.find(x=>x.id===id);
  const item={id,own:true,meta:!!current?.meta,pending:$('review-later').checked,ten:val('title'),tu:val('start'),den:val('end')||val('start'),gio:val('time'),dia_diem:val('place'),mo_ta:val('raw')};
  item.region=area.value;
  if(noteTag(item.ten)||noteTag(item.mo_ta))item.pending=true;
  if(item.pending&&(/^12[:h]00\s*[-–—]\s*22[:h]00/.test(item.gio)||(/^12:00$/.test(item.gio)&&/12[:h]00\s*[-–—]\s*22[:h]00/.test(item.mo_ta))))item.gio='';
  if(val('ticket-price'))item.gia=val('ticket-price');
  if(val('ticket-type'))item.mien_phi=val('ticket-type')==='yes';
  if(val('area-type'))item.khu=val('area-type')==='yes'?'trung-tam':'khac';
  if(!item.tu&&!item.pending){$('invalid').textContent='Nhập ngày hoặc chọn Cần kiểm tra lại nếu chưa có lịch chính thức.';return}
  if(!item.ten||item.den<item.tu){$('invalid').textContent='Kiểm tra tên và ngày kết thúc. Ngày cuối phải từ ngày bắt đầu trở đi.';return}
  if(all().some(x=>x.id!==id&&norm(x.ten)===norm(item.ten)&&x.tu===item.tu)&&!confirm('Đã có sự kiện cùng tên và ngày. Lưu thêm bản riêng?'))return;
  save(x=>{x.items=[item,...x.items.filter(j=>j.id!==id)];if(!x.pins.includes(id))x.pins.push(id)},()=>{picked=id;$('filter').value='';$('scope').value='private';quick.reset();limit=9;page('calendar');notice(ended(item)?'Đã lưu. Sự kiện đã kết thúc nên được ẩn.':'Đã lưu trên trình duyệt này.')});
 };
 const stages=['Trước','Trong','Sau'];
 function plan(){
  const sel=$('choice');sel.replaceChildren();
  const options=filter(all(),'all','',r.pins).sort((a,b)=>Number(isPinned(b))-Number(isPinned(a)));
  for(const e of options)sel.append(new Option(vn(e.tu)+' · '+e.ten,e.id));
  if(!options.length)sel.append(new Option('Kế hoạch chung','general'));
  if(options.some(e=>e.id===picked))sel.value=picked;
  picked=sel.value;renderChecks();draft(0);
 }
 $('choice').onchange=()=>{picked=$('choice').value;renderChecks();draft(0)};
 function renderChecks(){
  const done=r.checks[picked]||[];$('checks').replaceChildren();
  $('progress').textContent='Đã xong '+done.length+'/'+content.checks.length+' việc';
  content.checks.forEach((line,i)=>{
   const b=el('input'),label=el('label');b.type='checkbox';b.checked=done.includes(i);
   b.onchange=()=>{const id=picked,checked=b.checked;b.checked=!checked;
    save(x=>{x.checks[id]=checked?[...done,i]:done.filter(j=>j!==i)},renderChecks)};
   label.append(b,el('span',line));$('checks').append(label);
  });
 }
 function draft(i){
  const e=all().find(x=>x.id===picked)||{},t=e.ten||'[tên sự kiện]',loc=e.dia_diem||'[địa điểm]',date=e.tu?vn(e.tu):'[ngày]';
  $('draft').value=[
   'Đi '+t+' lần đầu nên vào cổng nào?\n📍 '+loc+' · '+date+' · '+(e.gio||'[giờ]')+'\nMình dự định đi [phương tiện]. Bạn muốn mình kiểm tra đường đi hay chỗ ăn gần nhất?\nNguồn lịch: [nguồn]',
   'Mình vừa đến '+t+'. Lúc [giờ thực tế], cổng [tên] mất [số phút] để vào. Nếu đi cùng gia đình, bạn có thể nghỉ tại [điểm đã kiểm tra]. Bạn muốn xem khu nào tiếp theo?',
   'Sau một buổi tại '+t+', đây là ba điều mình muốn biết trước khi đi.\n1. [Giờ đến]\n2. [Khoản chi thực tế]\n3. [Cách về]\nBạn sẽ chọn trải nghiệm nào?'
  ][i];
  [...$('stages').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 }
 stages.forEach((s,i)=>$('stages').append(btn(s,()=>draft(i))));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').value);notice('Đã sao chép bản nháp.')}catch{if(alive()){$('draft').select();notice('Đã chọn bản nháp. Dùng lệnh sao chép của máy.')}}};
 function story(i){
  const [tag,title,lead,parts,links=[]]=content.guides[i],out=$('story');
  out.replaceChildren(el('div',tag,'kicker'),el('h2',title),el('p',lead,'lede'));
  for(const [h,p] of parts)out.append(el('h3',h),el('p',p));
  if(links.length){out.append(el('h3','Đọc thêm'));for(const [l,u] of links)out.append(ext(l+' ↗',u),el('br'))}
  if(i<content.guides.length-1)out.append(btn('Bài tiếp theo →',()=>{story(i+1);out.scrollIntoView()}));
  [...$('topics').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 }
 content.guides.forEach(([tag],i)=>$('topics').append(btn(tag,()=>{story(i);$('story').scrollIntoView()})));story(0);
 const cash=v=>Math.round(v).toLocaleString('vi-VN')+'đ';
 function calc(){
  const scores=['A','B'].map(n=>{
   const [spend,clicks,conversions]=[0,1,2].map(i=>$(n+i).valueAsNumber);
   const valid=[spend,clicks,conversions].every(x=>Number.isSafeInteger(x)&&x>=0)&&spend>0;
   const rate=valid&&conversions>0?spend/conversions:null;
   $('res'+n).textContent=valid?'Chi phí mỗi nhấp '+(clicks?cash(spend/clicks):'—')+' · Mỗi kết quả '+(rate===null?'—':cash(rate)):'Nhập số nguyên hợp lệ và mức chi lớn hơn 0.';
   return rate;
  });
  $('adResult').textContent=scores.includes(null)?'Cần có chi phí và ít nhất một kết quả của mỗi mẫu để so sánh.':scores[0]===scores[1]?'Hai mẫu có cùng chi phí mỗi kết quả.':'Mẫu '+(scores[0]<scores[1]?'A':'B')+' có chi phí mỗi kết quả thấp hơn. Kiểm tra chất lượng và số lượng kết quả trước khi tăng ngân sách.';
 }
 for(const n of ['A','B']){
  const box=el('div','','paper');box.append(el('h3','Mẫu '+n));
  ['Đã chi (đồng)','Lượt nhấp','Số kết quả'].forEach((t,i)=>{const l=el('label',t),input=el('input');input.type='number';input.id=n+i;input.min=0;input.oninput=calc;l.append(input);box.append(l)});
  const out=el('p');out.id='res'+n;box.append(out);$('variants').append(box);
 }
 $('example').onclick=()=>{[200000,100,4,200000,60,6].forEach((x,i)=>$((i<3?'A':'B')+i%3).value=x);calc()};
 $('example').click();
 $('scope').append(new Option('Cần kiểm tra','pending'));
 const reviewLabel=el('label','','later'),review=el('input');
 review.id='review-later';review.type='checkbox';reviewLabel.append(review,'Cần kiểm tra lại');$('parse').before(reviewLabel);
 // Deliberately read only pasted text. A share page is not a data endpoint.
 const bulk=el('section','','paper');bulk.id='bulk';bulk.hidden=true;
 bulk.innerHTML=`<div class="kicker">META AI · LỊCH RIÊNG</div><h2>Nhập nhiều sự kiện</h2>
 <p>Ở trang Meta AI, bấm <b>Copy toàn bộ JSON</b>, rồi dán vào đây. Nếu nút sao chép không hoạt động, mở mục dữ liệu JSON cuối trang để chọn và sao chép thủ công.</p>
 <label>Dữ liệu sự kiện<textarea id="batch-input" rows="4" spellcheck="false" autocomplete="off" placeholder="Dán danh sách JSON từ Meta AI…"></textarea></label>
 <div class="actions"><button type="button" id="batch-paste" class="primary">Dán từ bộ nhớ tạm</button><button type="button" id="batch-back">Hủy</button></div>
 <p class="hint">Chỉ lưu trên trình duyệt này. Nhãn miễn phí và vé theo lịch gốc. Hãy kiểm tra với ban tổ chức trước khi đi.</p>
 <p id="batch-msg" role="status"></p>
 <div id="batch-review" hidden><div class="actions" id="batch-choices"><button id="batch-safe">Chỉ chọn mục không gắn cờ</button><button id="batch-all">Chọn tất cả</button><button id="batch-none">Bỏ chọn</button></div>
 <p class="hint">Giờ giữ chỗ sẽ để trống. Đã chọn cả mục ghi chú tạm để bạn xem đầy đủ. Bấm tên để chọn từng mục.</p>
 <div id="batch-list"></div><div class="actions batch-submit"><button id="batch-save" class="primary"></button></div></div>`;
 $('editor').before(bulk);
 const entry=btn('Nhập nhiều sự kiện',()=>openBulk(''));entry.id='multi';
 $('add').before(entry);
 const input=$('batch-input'),message=$('batch-msg'),saveBatch=$('batch-save');
 const clean=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ').trim():'';
 const signature=e=>e.tu+'|'+norm(e.ten).replace(/^(?:(?:👌|free|vip|can ve|\[(?:check sau(?: gio)?|note tam)\])\s+)+/u,'').replace(/\s+/g,' ');
 const batchFilter=makeFacets('preview',$('batch-choices'),filterPreview);
 const visibleCount=el('small');visibleCount.setAttribute('role','status');$('batch-list').before(visibleCount);
 let candidates=[];
 function filterPreview(){
  const visible=new Set(batchFilter.apply(candidates.map(c=>c.item).filter(e=>!ended(e))));
  for(const c of candidates)c.card.hidden=!visible.has(c.item);
  visibleCount.textContent=visible.size?'Hiện '+visible.size+'/'+candidates.length+' mục. Chỉ lưu các mục đang hiện và được chọn.':'Không có mục phù hợp. Bấm Bỏ lọc để xem lại.';
  $('batch-all').textContent=visible.size===candidates.length?'Chọn tất cả':'Chọn các mục đang hiện';
  tally();
 }
 function convert(row){
  if(!row||typeof row!=='object')return;
  const tu=clean(row.ngay),ten=clean(row.tieuDeGoc||row.ten).replace(/^👌\s*/u,'');
  if(!ten||ten.length>180||(!tu&&!noteTag([ten,row.phanLoai,row.ghiChu,row.ghichu].join(' '))))return;
  if(tu&&(!/^20\d\d-\d\d-\d\d$/.test(tu)||!Number.isFinite(Date.parse(tu))||new Date(tu).toISOString().slice(0,10)!==tu))return;
  const dia_diem=clean(row.diaDiem||row.noi),note=clean(row.ghiChu||row.ghichu);
  if(dia_diem.length>300||note.length>14000)return;
  const flags=(Array.isArray(row.phanLoai)?row.phanLoai:[row.phanLoai]).map(clean).filter(Boolean).join(' · ');
  if(flags.length>180)return;
  const hours=clean(row.gio),flagged=noteTag(flags+' '+ten+' '+note);
  const tentative=row.gioTamGiuCho===true||/gio tam|giu cho|chua (?:phai |co )?gio chinh thuc|du kien/.test(norm(hours))||(flagged&&/^12:00\s*[-–—]\s*22:00/.test(hours));
  const match=hours.match(/^((?:[01]?\d|2[0-3]):[0-5]\d)(?:\s*[-–—]\s*((?:[01]?\d|2[0-3]):[0-5]\d))?(?:\s*\((\d\d\/\d\d|giờ kết thúc tạm)\))?$/i);
  const partial=match&&/giờ kết thúc tạm/i.test(hours);
  const gio=tentative||!match?'':partial?match[1]:hours;
  const pending=flagged||!gio||!!partial||!dia_diem||/chua ro|chua xac dinh/.test(norm(dia_diem));
  let den=tu;
  if(tu&&gio&&match[3]&&!partial){
   const tomorrow=new Date(Date.parse(tu)+86400000).toISOString().slice(0,10);
   if(vn(tomorrow).slice(0,5)===match[3])den=tomorrow;
  }
  const mo_ta=['Lịch Meta AI · Chưa đối chiếu với ban tổ chức',pending&&'Cần kiểm tra',flags,!gio&&'Chưa rõ giờ chính thức',partial&&'Chưa rõ giờ kết thúc',note].filter(Boolean).join('\n');
  const end=clean(row.den||row.ngayKetThuc||row.ngayDen);
  if(end){
   if(!/^20\d\d-\d\d-\d\d$/.test(end)||end<tu||!Number.isFinite(Date.parse(end))||new Date(end).toISOString().slice(0,10)!==end)return;
   if(end>den)den=end;
  }
  const item={ten,tu,den,gio,dia_diem,mo_ta,own:true,pending,region:areaKey(row.diaGioiCu||row.tinhCu||row.region),meta:true};
  if(priceField(row))item.gia=priceField(row);
  const free=row.mienPhi??row.mien_phi;
  if(typeof free==='boolean')item.mien_phi=free;
  else if(/\bcan ve\b/.test(norm(flags)))item.mien_phi=false;
  else if(/\b(?:free|mien phi)\b/.test(norm(flags)))item.mien_phi=true;
  const area=norm(row.khu||row.khuVuc).replace(/\s+/g,'-');
  if(['trung-tam','lan-can','xa'].includes(area))item.khu=area;
  return item;
 }
 function clearReview(){
  batchFilter.reset();candidates=[];$('batch-list').replaceChildren();$('batch-review').hidden=true;message.textContent='';
 }
 function openBulk(value){
  notice('');page('bulk');input.value=value;renderBatch();
 }
 function tally(){
  const n=candidates.filter(c=>!c.card.hidden&&c.tick.checked).length;
  saveBatch.textContent='Lưu '+n+' sự kiện vào lịch riêng';saveBatch.disabled=!n||blocked;
 }
 function renderBatch(){
  clearReview();
  let s=input.value.trim();
  if(!s)return;
  if(s.length>500000){message.textContent='Danh sách quá dài. Hãy chia thành các phần nhỏ hơn.';return}
  if(/^https?:\/\//i.test(s)){message.textContent='Đây là link chia sẻ. Mở link, bấm Copy toàn bộ JSON rồi dán dữ liệu vào đây.';return}
  let payload;
  try{payload=JSON.parse(s.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''))}
  catch{message.textContent='Chưa đọc được JSON. Sao chép lại toàn bộ dữ liệu, gồm cả dấu ngoặc đầu và cuối.';return}
  const rows=Array.isArray(payload)?payload:payload?.suKien;
  if(!Array.isArray(rows)||!rows.length||rows.length>200){message.textContent='Cần danh sách suKien có từ 1 đến 200 mục.';return}
  if(payload.meta?.total!=null&&Number(payload.meta.total)!==rows.length){message.textContent='Số mục khác tổng ghi trên lịch. Sao chép lại toàn bộ JSON để tránh thiếu mục.';return}
  const seen=new Set(all().map(signature));let invalid=0,dup=0,expired=0;
  for(const row of rows){
   const item=convert(row);
   if(!item){invalid++;continue}
   if(ended(item)){expired++;continue}
   const key=signature(item);
   if(seen.has(key)){dup++;continue}
   seen.add(key);
   const card=el('div','','batch-item'),label=el('label'),tick=el('input');
   tick.type='checkbox';tick.checked=true;tick.onchange=tally;
   label.append(tick,el('span',item.ten));
   const date=el('div',vn(item.tu)+(item.den!==item.tu?' – '+vn(item.den):'')+' · '+(item.gio||'Chưa rõ giờ')+(item.pending?' · Cần kiểm tra':''),item.pending?'date':'hint');
   const more=el('details');more.append(el('summary','Ghi chú'),el('p',item.mo_ta,'notes'));
   card.append(date,label,el('small',(item.dia_diem||'Chưa rõ địa điểm')+' · '+areaLabel(item)),el('small',admissionLabel(item)),more);
   $('batch-list').append(card);candidates.push({item,tick,card});
  }
  message.textContent=[rows.length+' mục',candidates.length+' mục mới',candidates.filter(c=>c.item.pending).length+' cần kiểm tra',expired&&expired+' đã qua (ẩn)',dup&&dup+' trùng tên và ngày',invalid&&invalid+' lỗi tên, ngày hoặc độ dài'].filter(Boolean).join(' · ');
  $('batch-review').hidden=!candidates.length;filterPreview();
 }
 input.oninput=renderBatch;
 $('batch-paste').onclick=async()=>{
  const initial=input.value;
  try{
   const text=await navigator.clipboard.readText();if(!alive()||bulk.hidden||input.value!==initial)return;
   if(!text.trim())throw Error();
   input.value=text;renderBatch();
  }catch{if(alive()&&!bulk.hidden){input.focus();message.textContent='Nhấn giữ ô dữ liệu rồi chọn Dán.'}}
 };
 $('batch-back').onclick=()=>{input.value='';clearReview();page('calendar')};
 for(const mode of ['safe','all','none'])$('batch-'+mode).onclick=()=>{
  for(const {item,tick,card} of candidates)if(!card.hidden)tick.checked=mode==='all'||(mode==='safe'&&!item.pending);
  tally();
 };
 saveBatch.onclick=async()=>{
  if(!alive()||busy)return;
  const seen=new Set(all().map(signature));
  const rows=candidates.filter(c=>!c.card.hidden&&c.tick.checked&&!ended(c.item)&&!seen.has(signature(c.item))).map(c=>({...c.item,id:'vip-'+crypto.randomUUID()}));
  if(!rows.length){renderBatch();return}
  saveBatch.disabled=true;
  await save(x=>{x.items.unshift(...rows);x.pins.push(...rows.map(e=>e.id))},()=>{
   input.value='';clearReview();$('filter').value='';$('scope').value='private';quick.reset();limit=9;page('calendar');
   notice('Đã lưu '+rows.length+' sự kiện trên máy này. '+rows.filter(x=>x.pending).length+' mục cần kiểm tra.');
  });
  if(alive()&&!bulk.hidden){tally();message.textContent=$('notice').textContent;message.scrollIntoView({block:'center'})}
 };
 $('raw').maxLength=500000;
 if(location.hash==='#nhap-lo')$('draft-info').hidden=true;
 const many=btn('Nhập danh sách JSON',()=>openBulk(''));
 $('editform').before(many);
 function asBatch(){
  const s=$('raw').value.trim();
  if(!/^(?:```(?:json)?\s*)?(?:\{\s*"|\[\s*\{)|^https:\/\/(?:www\.)?meta\.ai\/share\//i.test(s))return false;
  if(editing){$('invalid').textContent='Dùng Nhập nhiều sự kiện từ lịch để giữ nguyên mục đang sửa.';return true}
  $('raw').value='';openBulk(s);return true;
 }
 function batchLink(){
  if(location.hash!=='#nhap-lo')return;
  history.replaceState(history.state,'',location.pathname+location.search);
  openBulk('');
 }
 onBatchLink=batchLink;
 // Refresh only at day/time boundaries so expanded notes stay open while reading.
 let lastDay=localDay(),lastTick=Date.now();
 refreshClock=()=>{
  if(!alive())return;
  clearTimeout(clockTimer);
  const now=Date.now(),today=localDay();
  const relevant=[...all(),...candidates.map(c=>c.item)];
  const limits=relevant.flatMap(e=>{
   const h=starts(e);
   return [deadline(e),h!==null&&e.tu?midnight(e.tu)+h*60000:Infinity];
  });
  if(today!==lastDay||limits.some(t=>t>lastTick&&t<=now)){
   list();if(candidates.length)filterPreview();
   if(!$('planner').hidden)plan();
  }
  lastDay=today;lastTick=now;
  clockTimer=setTimeout(refreshClock,60050-now%60000);
 };
 page('calendar');load();batchLink();refreshClock();
 window.MewEventImport?.connect(item=>applyDraft(item,true));
 if(blocked)notice('Trình duyệt chặn lưu hoặc lịch cũ không đọc được. Trang sẽ giữ nguyên dữ liệu cũ.');
}
})();
