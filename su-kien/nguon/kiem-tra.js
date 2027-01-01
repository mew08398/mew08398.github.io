// Kiểm tra su-kien.json trước khi đăng: node su-kien/nguon/kiem-tra.js   (thoát mã 1 nếu có lỗi)
const TT=require('../thoi-tiet.js'),fs=require('fs'),loi=[],bao=x=>loi.push(x);
const d=JSON.parse(fs.readFileSync('su-kien/su-kien.json')),anh=[...Object.keys(JSON.parse(fs.readFileSync('nguon/anh.json'))),'phao-hoa','lang-ong','phap-hoa'];
const L=['le-hoi','am-nhac','san-khau','ra-mat','phim','trien-lam','gia-dinh','the-thao','am-thuc','mua-sam','ton-giao'],K=['trung-tam','lan-can','xa'];
const TRUONG=['id','ten','loai','khu','tu','den','het','gio','dia_diem','ban_do','gia','mien_phi','noi_bat','anh','mo_ta','nguon','trang_thai','nhan_hang','chua_ro_den','chua_ro_noi','nghe_si','chuong_trinh','gan','cho','en'];
const NN=require('../../ngon-ngu/en.js'),an=[];
const ngay=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
if(isNaN(Date.parse(d.cap_nhat))||!/\+07:00$/.test(d.cap_nhat))bao('cap_nhat phải là giờ Việt Nam, dạng 2027-01-05T06:00:00+07:00');
if(!Array.isArray(d.su_kien)||!d.su_kien.length)bao('danh sách trống');
// Gần bạn lúc này: mỗi nơi tổ chức cần có tọa độ trong su-kien/noi.json (hoặc null khi thật sự không tìm được)
const GB=require('../../gan-ban.js'),NOI=JSON.parse(fs.readFileSync('su-kien/noi.json'));const id=new Set(),ten=new Set();
for(const e of d.su_kien||[]){const t=e.id||e.ten;
 for(const k of['id','ten','loai','khu','tu','den','dia_diem','mo_ta'])if(!e[k]||typeof e[k]!=='string')bao(t+': thiếu '+k);
 for(const k in e)if(!TRUONG.includes(k))bao(t+': trường lạ '+k);
 if(id.has(e.id))bao(t+': trùng id');id.add(e.id);
 const n=(e.ten+e.tu).toLowerCase();if(ten.has(n))bao(t+': trùng tên và ngày');ten.add(n);
 if(!L.includes(e.loai))bao(t+': loai sai');if(!K.includes(e.khu))bao(t+': khu sai');
 if('gan'in e&&(e.gan!==true||e.khu!=='lan-can'))bao(t+': gan chỉ ghi true cho sự kiện lan-can cách Nhà hát Thành phố không quá 2 km; trung-tam tự có sao');
 if(e.cho&&!['trong-nha','ngoai-troi'].includes(e.cho))bao(t+': cho chỉ nhận trong-nha hoặc ngoai-troi');
 if(!TT.noiCua(e))bao(t+': chưa biết xem thời tiết ở đâu, dia_diem của sự kiện xa phải có Vũng Tàu, Bình Dương, Cần Giờ hoặc Côn Đảo');
 if(!ngay(e.tu)||!ngay(e.den)||e.den<e.tu)bao(t+': ngày sai');
 if(e.het&&isNaN(Date.parse(e.het)))bao(t+': het sai');
 if(e.anh&&!anh.includes(e.anh))bao(t+': không có ảnh '+e.anh);
 if(e.trang_thai&&!['huy','doi'].includes(e.trang_thai))bao(t+': trang_thai sai');
 if(!Array.isArray(e.nguon)||!e.nguon.length||e.nguon.some(x=>x.length!==2||!/^https:\/\//.test(x[1])))bao(t+': cần nguồn [tên, link https]');
 if(/<|>/.test(JSON.stringify(e)))bao(t+': không dùng thẻ HTML');
 for(const k of['nghe_si','chuong_trinh'])if(e[k]&&(!Array.isArray(e[k])||!e[k].length||e[k].some(x=>typeof x!=='string'||!x.trim()||x.length>(k==='nghe_si'?45:90))))bao(t+': '+k+' phải là mảng dòng ngắn');
 if(e.nghe_si&&new Set(e.nghe_si).size<e.nghe_si.length)bao(t+': nghe_si trùng tên');
 if(e.gio&&!/\d:\d\d|chưa công bố|ngoài trời/.test(e.gio))bao(t+': gio phải có giờ cụ thể, hoặc ghi rõ ban tổ chức chưa công bố giờ');
 // Tiếng Anh: thiếu thì sự kiện không hiện ở bản tiếng Anh, chỉ cảnh báo chứ không chặn
 if(e.en&&(typeof e.en!=='object'||Object.keys(e.en).some(k=>!['ten','mo_ta','gio','gia','dia_diem','chuong_trinh'].includes(k))))bao(t+': en chỉ gồm ten, mo_ta và tùy chọn gio, gia, dia_diem, chuong_trinh, hoặc ghi false');
 else{const th=NN.THIEU(e);if(e.en!==false&&th.length)an.push('  - '+t+': thiếu '+th.join(', '))}
 if(e.khu!=='xa'&&!e.chua_ro_noi&&GB.timNoi(NOI,e)===undefined)bao(t+': thêm tọa độ của "'+e.dia_diem.split(',')[0]+'" vào su-kien/noi.json, xem README phần Gần bạn lúc này');
 if((e.mo_ta||'').length>330)bao(t+': mo_ta quá dài');}
// Lễ hội hằng năm và chữ do mã tạo ra cũng cần tiếng Anh
{const co=require('../../ngon-ngu/en-le-hoi.js');for(const l of require('../le-hoi.js'))if(!co[l.id])an.push('  - lễ hội '+l.id+': thêm vào ngon-ngu/en-le-hoi.js');
 for(const t of['.','su-kien','xu-huong','di-lai','hoi-meo','cam-nang'].filter(t=>fs.existsSync(t)))for(const f of fs.readdirSync(t).filter(x=>x.endsWith('.js')&&x!=='tra-loi-en.js'))for(const m of fs.readFileSync(t+'/'+f,'utf8').matchAll(/\bT\('((?:[^'\\]|\\.)*)'/g))if(NN.chu[m[1]]===undefined)an.push('  - '+t+'/'+f+': chữ “'+m[1]+'” thêm vào ngon-ngu/en.js')}
// Phần cài như app và xem khi mất mạng: chỉ nhắc, không chặn việc cập nhật sự kiện
{const l=require('../../nguon/kiem-tra-app.js')();if(l.length)console.warn('CẢNH BÁO, phần xem khi mất mạng (README, “Cài như app và xem khi mất mạng”):\n'+l.map(x=>'  - '+x).join('\n'))}
// Mọi trang công khai phải có quy tắc an toàn đúng với mã trong trang (README, phần Bảo vệ trang)
for(const x of require('../../nguon/bao-ve.js').kiem())bao('bảo vệ trang: '+x+'. Dựng lại trang hoặc chạy node nguon/bao-ve.js');
if(loi.length){console.error(loi.join('\n'));process.exit(1)}if(an.length)console.warn('CẢNH BÁO: '+an.length+' mục chưa có tiếng Anh, đang bị ẩn ở bản tiếng Anh:\n'+an.join('\n'));
console.log('OK,',d.su_kien.length,'sự kiện,',d.su_kien.filter(e=>!NN.THIEU(e).length).length,'có tiếng Anh');
