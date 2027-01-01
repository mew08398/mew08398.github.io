// Bảo vệ trang: quy tắc an toàn (Content-Security-Policy), chống nhúng (bao-ve.js ở thư mục gốc), dòng bản quyền, dữ liệu nói trang này là bản gốc.
// Trang dựng bằng build.js: ngon-ngu/dich.js và nguon/loi-404.js tự gọi gan(). Trang viết tay (mew-...): chạy "node nguon/bao-ve.js".
// Cách dùng và việc phải làm khi thêm trang hoặc thêm nguồn ngoài: README, phần Bảo vệ trang.
const fs=require('fs'),path=require('path'),ma=(k,s)=>require('crypto').createHash(k).update(s),h=f=>ma('md5',fs.readFileSync(path.join(__dirname,'..',f))).digest('hex').slice(0,8);
const U='https://mew08398.github.io',TEN='Mèo Siêu Quậy';
// Nguồn ngoài mà mã của trang được gọi. Thêm dịch vụ mới thì thêm đúng địa chỉ của nó vào đúng dòng, không dùng dấu * cho cả mạng.
const NGOAI={
 'script-src':['https://www.googletagmanager.com/gtag/'],
 // Danh sách của Google cho Analytics, rồi hai nơi lấy dự báo thời tiết (su-kien/thoi-tiet.js)
 'connect-src':['https://*.google-analytics.com','https://*.analytics.google.com','https://analytics.google.com','https://www.google.com','https://*.googletagmanager.com','https://api.open-meteo.com','https://api.met.no'],
 'img-src':['data:','blob:','https://*.google-analytics.com','https://*.googletagmanager.com']};
const DAU="default-src 'self'; script-src 'self'"; // trang viết tay có quy tắc bắt đầu khác dòng này là quy tắc riêng, chặt hơn: giữ nguyên
// Mã viết thẳng trong trang chỉ chạy khi đúng dấu vân tay, nên mã lạ chèn vào không chạy được
const van=html=>[...new Set([...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>`'sha256-${ma('sha256',m[1].replace(/\r\n?/g,'\n')).digest('base64')}'`))];
const quyTac=(html,ngoai=NGOAI)=>{const n=k=>(ngoai[k]||[]).map(x=>' '+x).join('');
 return`${DAU}${van(html).map(x=>' '+x).join('')}${n('script-src')}; style-src 'self' 'unsafe-inline'; img-src 'self'${n('img-src')}; connect-src 'self'${n('connect-src')}; object-src 'none'; base-uri 'none'; form-action 'self'`};
const CSP=/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/,CHAY=/<script src="\/bao-ve\.js[^>]*><\/script>/;
const nam=()=>new Date(Date.now()+7*36e5).getUTCFullYear();
const quyen=()=>`© 2026–${nam()} ${TEN}`;
// Dòng bản quyền ở chân trang. Ảnh, phông chữ, dữ liệu của người khác giữ giấy phép riêng nên câu này không nhận là của mình
const cau=`<p class="bq">${quyen()}. Xin đừng chép lại nội dung và thiết kế khi chưa được đồng ý. Ảnh và dữ liệu có ghi nguồn thuộc về chủ của chúng.</p>`;
const lay=(re,s)=>(re.exec(s)||[])[1]||'';
const gan=(html,ngoai)=>{
 let r=html.replace(CHAY,'');const c=CSP.exec(r),rieng=c&&!c[1].startsWith(DAU);
 const goc=lay(/<link rel="canonical" href="([^"]*)"/,r),nn=lay(/<html lang="(\w+)"/,r);
 if(goc&&!r.includes('application/ld+json')){const nguoi={'@type':'Person',name:TEN,url:U+'/'};
  r=r.replace('</head>',()=>`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebPage',url:goc,name:lay(/<title>([^<]*)/,r).replace(/&amp;/g,'&'),inLanguage:nn,isPartOf:{'@type':'WebSite',name:TEN,url:U+'/'},publisher:nguoi,copyrightHolder:nguoi,copyrightYear:2026}).replace(/</g,'\\u003c')}</script></head>`)}
 const chay=`<script src="/bao-ve.js?v=${h('bao-ve.js')}"></script>`;
 if(rieng)return r.replace(CSP,x=>x+chay);
 r=r.replace(CSP,'');const q=quyTac(r,ngoai),x=r.replace(/<meta charset="[^"]*">/i,y=>`${y}<meta http-equiv="Content-Security-Policy" content="${q}">${chay}`);
 if(x===r)throw Error('bao-ve: trang thiếu <meta charset>');return x};
// ---- Kiểm tra mọi trang công khai. Trả về danh sách lỗi
const MIEN=['nguon/anh-chia-se.html']; // khuôn vẽ ảnh, không ai mở
const trang=()=>{const ra=[],di=d=>{for(const f of fs.readdirSync(d||'.',{withFileTypes:true})){const p=d?d+'/'+f.name:f.name;if(f.name[0]==='.'||f.name==='node_modules')continue;if(f.isDirectory())di(p);else if(f.name.endsWith('.html')&&!/^google\w+\.html$/.test(f.name)&&!MIEN.includes(p))ra.push(p)}};di('');return ra};
const kiem=()=>{const loi=[];for(const f of trang()){const s=fs.readFileSync(f,'utf8'),c=CSP.exec(s),bao=x=>loi.push(f+': '+x);
  if(!c){bao('chưa có quy tắc an toàn');continue}
  const thieu=van(s).filter(x=>!c[1].includes(x));if(thieu.length)bao('mã viết trong trang đã đổi sau khi dựng, trình duyệt sẽ không chạy '+thieu.length+' đoạn');
  if(s.indexOf(c[0])>s.search(/<script|<link|<style/)) bao('quy tắc an toàn phải đứng trước mọi <script>, <link>, <style>');
  for(const m of s.matchAll(/<script[^>]*\bsrc="(?:https?:)?\/\/([^"]+)"/g))if(!c[1].includes(m[1].split('/')[0]))bao('gọi mã từ '+m[1]+' nhưng quy tắc không cho');
  if(/<[^>]+\son\w+="/.test(s.replace(/<script[\s\S]*?<\/script>/g,'')))bao('có mã trong thuộc tính on...="", sẽ không chạy. Dùng addEventListener');
  if(f==='nguon/luot-xem.html')continue;
  if(!CHAY.test(s))bao('chưa có bao-ve.js, web khác nhúng được');
  if(/<footer/.test(s)&&!/© 2026/.test(s))bao('chân trang thiếu dòng bản quyền: '+quyen());
  if(!/noindex/.test(s)&&!new RegExp('rel="canonical" href="'+U+'/').test(s))bao('thiếu <link rel="canonical"> về địa chỉ thật')}
 return loi};
module.exports={gan,cau,kiem,quyTac,quyen};
if(require.main===module){
 // Trang viết tay là trang không do build.js nào tạo ra
 const DUNG=['index.html','404.html','mat-mang.html','bao-cao/','su-kien/','xu-huong/','bi-quyet/','di-lai/','cam-nang/','ho-chieu/','en/'];
 for(const f of trang())if(!DUNG.some(d=>f===d||d.endsWith('/')&&f.startsWith(d))){const s=fs.readFileSync(f,'utf8');
  let r=s.replace(/© 2026–\d{4} /g,quyen().replace(TEN,''));r=gan(r);if(f==='nguon/luot-xem.html')r=r.replace(CHAY,'');if(r!==s){fs.writeFileSync(f,r);console.log('Đã cập nhật',f)}}
 const loi=kiem();if(loi.length){console.error('LỖI bảo vệ trang (README, phần Bảo vệ trang):\n'+loi.join('\n'));process.exit(1)}console.log('OK,',trang().length,'trang được bảo vệ')}
