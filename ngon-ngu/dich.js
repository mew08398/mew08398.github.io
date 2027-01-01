// Ghi một trang công khai: thêm nút đổi ngôn ngữ, rồi tạo bản tiếng Anh từ chính bản tiếng Việt vừa dựng.
// Mọi tệp build.js gọi ghi('duong-dan/index.html', html) thay cho fs.writeFileSync. Cách dùng: README, phần Tiếng Anh.
// Từ điển: en-trang.js (chữ có sẵn trong trang), en.js (chữ do mã trong trình duyệt tạo), en-le-hoi.js (lễ hội hằng năm).
const fs=require('fs'),path=require('path'),h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const U='https://mew08398.github.io';
// Trang có bản tiếng Anh: đường dẫn tiếng Việt → tiếng Anh. Trang không có ở đây thì người đang xem tiếng Anh được đưa về /en/
const EN={'/':'/en/','/su-kien/':'/en/events/','/cam-nang/':'/en/guide/','/di-lai/':'/en/getting-around/','/ho-chieu/':'/en/passport/'};
// Phần của trang chỉ có tiếng Việt nhưng nội dung đó nằm ở chỗ khác trong bản tiếng Anh
const RIENG={'/xu-huong/#mon':'/en/#an-uong'};
// Trang công khai nào cũng có nút đổi ngôn ngữ; hai trang này chỉ có tiếng Việt
const CHI_VI=['/xu-huong/','/bi-quyet/'];

// ---- Đọc HTML thành cây, chỉ cần đúng với HTML do các tệp build.js tạo (có kiểm tra ghép lại y hệt)
const RONG=new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const doc=s=>{const goc={con:[]},cho=[goc];
 const re=/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<\/([\w-]+)>|<([\w-]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>|[^<]+/g;let m;
 while(m=re.exec(s)){const nay=cho[cho.length-1],x=m[0];
  if(m[1]){if(!nay.ten||nay.ten!==m[1])throw Error('dich: thẻ đóng lệch </'+m[1]+'> sau '+s.slice(Math.max(0,m.index-120),m.index));cho.pop();continue}
  if(m[2]){const n={ten:m[2],tt:m[3],con:[],cha:nay};nay.con.push(n);if(!RONG.has(m[2])&&!m[3].endsWith('/'))cho.push(n);else n.don=true;continue}
  if(x.startsWith('<script')){const g=x.indexOf('>',x.search(/>/));const mo=/^<script((?:"[^"]*"|[^>"])*)>/.exec(x);nay.con.push({ten:'script',tt:mo[1],ma:x.slice(mo[0].length,-9),con:[],cha:nay});continue}
  nay.con.push(x[0]==='<'?{tho:x,cha:nay}:{chu:x,cha:nay})}
 if(cho.length>1)throw Error('dich: thiếu thẻ đóng của '+cho[cho.length-1].ten);return goc};
const viet=n=>n.tho!=null?n.tho:n.chu!=null?n.chu:n.ma!=null?`<script${n.tt}>${n.ma}</script>`:(n.ten?`<${n.ten}${n.tt}>`:'')+n.con.map(viet).join('')+(n.ten&&!n.don?`</${n.ten}>`:'');
const lay=(n,k)=>{const m=new RegExp('(?:^|\\s)'+k+'="([^"]*)"').exec(n.tt||'');return m?m[1]:null};
const dat=(n,k,v)=>{n.tt=lay(n,k)===null?`${n.tt} ${k}="${v}"`:n.tt.replace(new RegExp('((?:^|\\s)'+k+'=")[^"]*"'),(_,a)=>a+v+'"')};
const coChu=n=>n.chu!=null?/\S/.test(n.chu):n.ma!=null||n.tho!=null?false:n.ten==='img'||n.ten==='svg'||n.ten==='input'||n.con.some(coChu);

// ---- Từ điển
const DAU=/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const tuDien=()=>{for(const f of['./en-trang.js','./en.js'])delete require.cache[require.resolve(f)];const A=require('./en-trang.js'),N=require('./en.js');
 const D={...N.chu,...A.chu,...A.them(fs)};
 return s=>{const t=s.trim();if(!t||!/\p{L}/u.test(t))return s;
  let r=D[t];
  if(r===undefined){const so=[],k=t.replace(/\d+(?:[.,]\d+)*/g,x=>(so.push(x),'#'));r=D[k];if(r!==undefined)r=r.replace(/#/g,()=>so.shift())}
  if(r===undefined)for(const[re,ra]of A.mau){const m=re.exec(t);if(m){r=typeof ra==='function'?ra(m,x=>D[x]):t.replace(re,ra);if(r!==undefined)break}}
  if(r===undefined&&A.giu.has(t))r=t;
  return r===undefined?null:s.replace(t,()=>r)}};

// ---- Dịch
const dichTrang=(html,duong,nn)=>{
 const thieu=[],an=[],tra=tuDien(),goc=doc(html),chen=[];
 // Khối chỉ có ở bản tiếng Anh: <!--en ... en-->, viết sẵn bằng tiếng Anh. Khối chỉ có ở bản tiếng Việt: <!--vi-->...<!--/vi-->
 const bo=n=>{const c=n.cha;if(!c)return;const i=c.con.indexOf(n);if(i<0)return;c.con.splice(i,1);
  // Dọn khung rỗng, và nhóm chỉ còn mỗi tiêu đề
  if(c.ten&&!['main','body','head','html','section'].includes(c.ten)){const that=c.con.filter(x=>x.ten||coChu(x));if(!c.con.some(coChu)||c.ten!=='div'&&!that.length||that.length&&that.every(x=>/^h[1-6]$/.test(x.ten||'')))bo(c)}
  else if(c.ten==='section'&&!c.con.some(coChu))bo(c)};
 const khoi=(n,ds)=>{for(let x=n;x&&x.ten;x=x.cha)if(ds.includes(x.ten))return x;return n};
 const sua=u=>{ // địa chỉ trong thuộc tính: trả về địa chỉ mới, '' nếu trang đó không có tiếng Anh
  if(!u||u[0]==='#'||/^(https?:|mailto:|tel:|data:)/.test(u))return u;
  const x=new URL(u,U+duong),p=x.pathname.replace(/index\.html$/,'');
  if(/\.\w+$/.test(p))return p+x.search;
  if(p===duong&&x.hash&&!x.search)return x.hash;
  return RIENG[p+x.hash]||(EN[p]&&(p===duong||fs.existsSync('.'+p+'index.html')||p==='/cam-nang/')?EN[p]+x.search+x.hash:'')};
 const di=n=>{
  if(n.chu!=null){const a=n.cha;if(!/\p{L}/u.test(n.chu)){if(lay(a,'data-g')===null)n.chu=require('./en.js').doi(n.chu);return}
   if(a.ten==='a'&&/commons\.wikimedia|creativecommons/.test(lay(a,'href')||''))return;
   // Tên nguồn trong dòng nguồn (nguon/khung.js): dịch bằng cùng bảng với “Nguồn: ...”
   if(a.ten==='a'&&lay(a,'class')!=='gm'&&/\b(src|cr)\b/.test(lay(a.cha,'class')||'')){n.chu=tra('Nguồn: '+n.chu.replace(/&amp;/g,'&')).replace('Source: ','').replace(/&(?!\w+;)/g,'&amp;');return}
   const r=tra(n.chu.replace(/&amp;/g,'&'));if(r===null){thieu.push(n.chu.trim());const k=khoi(a,['li','button','a','dt','dd','p','h3','summary','article','option']);an.push(k)}else n.chu=r.replace(/&(?!\w+;)/g,'&amp;');return}
  if(n.tho!=null)return;
  if(n.ma!=null){const s=lay(n,'src');if(s!==null){const r=sua(s);dat(n,'src',r);if(lay(n,'data-goc')!==null)dat(n,'data-goc','/');return}
   if(!n.ma.includes('gtag('))n.ma=n.ma.replace(/"(?:[^"\\]|\\.)*"/g,q=>{let v;try{v=JSON.parse(q)}catch{return q}if(/^[\w./-]+\.(webp|jpg|png)\?v=\w+$/.test(v))return JSON.stringify(sua(v));if(!DAU.test(v))return q;const m=/^(<em class="sao">.*<\/svg>)(.*)(<\/em>)$/.exec(v);const r=m?m[1]+tra(m[2])+m[3]:tra(v);if(r===null){thieu.push(v);return q}return JSON.stringify(r)});return}
  for(const k of['alt','aria-label','title','placeholder']){const v=lay(n,k);if(v&&/\p{L}/u.test(v)){const r=tra(v);if(r===null)thieu.push(k+': '+v);else dat(n,k,r)}}
  if(n.ten==='meta'&&/name="(description|claude:search)"|property="og:(title|description)"/.test(n.tt)){const r=tra(lay(n,'content'));if(r===null)thieu.push('meta: '+lay(n,'content'));else dat(n,'content',r)}
  if(n.ten==='html')n.tt=n.tt.replace('lang="vi"','lang="en"');
  if(n.ten==='img'||n.ten==='link'&&lay(n,'rel')!=='canonical'){for(const k of['src','href'])if(lay(n,k)!==null)dat(n,k,sua(lay(n,k)));const ss=lay(n,'srcset');if(ss)dat(n,'srcset',ss.split(/,\s*/).map(x=>{const[a,...b]=x.split(' ');return[sua(a),...b].join(' ')}).join(', '))}
  if(n.ten==='a'){const u=lay(n,'href');if(u!==null){const r=sua(u.replace(/&amp;/g,'&'));if(r===''){an.push(khoi(n,['li']));return}dat(n,'href',r.replace(/&(?!amp;)/g,'&amp;'))}}
  [...n.con].forEach(di)};
 // Tách các khối riêng của từng ngôn ngữ trước khi dịch
 const tach=n=>{let boVi=false;n.con=(n.con||[]).filter(x=>{if(x.tho==='<!--vi-->'){boVi=true;return false}if(x.tho==='<!--/vi-->'){boVi=false;return false}return!boVi});
  n.con.forEach(x=>{if(x.tho&&x.tho.startsWith('<!--en')){chen.push(x.tho.slice(6,-5));x.tho=`<!--chen${chen.length-1}-->`}else if(x.con)tach(x)})};
 tach(goc);di(goc);
 an.forEach(n=>{if(n.ten==='article')throw Error('dich: địa điểm thiếu bản tiếng Anh, số đếm trên trang sẽ sai: '+thieu.slice(-3).join(' | '));
  const c=n.cha;if(n.ten==='dd'){const i=c.con.indexOf(n);if(c.con[i-1]?.ten==='dt')c.con.splice(i-1,1)}bo(n)});
 let r=viet(goc).replace(/<!--chen(\d+)-->/g,(_,i)=>chen[+i]);
 // Địa chỉ gốc, chia sẻ, dữ liệu cho máy tìm kiếm
 const vi=U+duong,en=U+EN[duong];
 r=r.replace(/(<link rel="canonical" href=")[^"]*/,(_,a)=>a+en).replace(/(<meta property="og:url" content=")[^"]*/,(_,a)=>a+en).replace('content="vi_VN"','content="en_US"').replace(/(<meta property="og:image" content=")[^"]*/,(_,a)=>a+U+en+'chia-se.jpg')
  .split('u='+encodeURIComponent(vi)+'"').join('u='+encodeURIComponent(en)+'"').replace(/"inLanguage":"vi"/g,'"inLanguage":"en"').replace(/("@type":"WebSite"[^}]*"url":")[^"]*/,(_,a)=>a+en).replace(/hl=vi"/g,'hl=en"');
 return{html:r,thieu:[...new Set(thieu)]}};

// ---- Nút đổi ngôn ngữ và phần đầu trang
const CAU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.500 9.500h17M3.500 14.500h17M12 3c2.600 2.600 3.600 5.600 3.600 9s-1 6.400-3.600 9c-2.600-2.600-3.600-5.600-3.600-9s1-6.400 3.600-9z"/></svg>';
const nut=(ma,href,lop='')=>ma==='en'?`<a class="nn${lop}" href="${href}" hreflang="en" lang="en" data-nn="en" aria-label="Read this site in English">${CAU}<span>English</span></a>`:`<a class="nn${lop}" href="${href}" hreflang="vi" lang="vi" data-nn="vi" aria-label="Xem trang bằng tiếng Việt">${CAU}<span>Tiếng Việt</span></a>`;
// Ngày sinh của trang ở chân trang, và lời chúc sinh nhật, năm mới (mung.js)
const chan=(html,ma)=>{
 const sinh=/SINH='(\d{4})-(\d\d)-(\d\d)'/.exec(fs.readFileSync('mung.js','utf8')),THANG='January February March April May June July August September October November December'.split(' ');
 const cau=ma==='en'?`This site was born on ${+sinh[3]} ${THANG[sinh[2]-1]} ${sinh[1]}.`:`Trang ra đời ngày ${+sinh[3]}/${+sinh[2]}/${sinh[1]}.`;
 const e=html.replace(/(<footer>[\s\S]*?<h2>[^<]*<\/h2>)/,(_,x)=>x+`<p class="sinh">${cau}</p>`);if(e===html)throw Error('dich: trang thiếu chân trang');
 return e.replace(/(<meta name="viewport"[^>]*>)/,(_,x)=>x+require('../nguon/giu-khop.js')).replace('</body>',()=>`<script src="/mung.js?v=${h('mung.js')}" defer></script></body>`)};
const SAN=()=>require('./en-trang.js').san;
const gan=(html,duong,ma)=>{
 if(!SAN())return chan(html,ma);
 const coEn=EN[duong],kia=coEn||'/en/',ds=coEn?`<link rel="alternate" hreflang="vi" href="${U+duong}"><link rel="alternate" hreflang="en" href="${U+coEn}"><link rel="alternate" hreflang="x-default" href="${U+coEn}">`:'';
 const dau=ds+`<link rel="manifest" href="${ma==='en'?'/en':''}/manifest.webmanifest">`+(ma==='en'?`<script src="/ngon-ngu/en.js?v=${h('ngon-ngu/en.js')}"></script>`:'')+`<script src="/ngon-ngu/nn.js?v=${h('ngon-ngu/nn.js')}" data-kia="${kia}"${coEn?'':' data-chi-vi="1"'}></script>`;
 const di=ma==='en'?nut('vi',duong):nut('en',kia);
 html=html.replace(/(<meta name="viewport"[^>]*>)/,(_,a)=>a+dau);
 if(!html.includes('/ngon-ngu/nn.js'))throw Error('dich: '+duong+' thiếu thẻ viewport để gắn phần ngôn ngữ');
 // Trên thanh chính: ngay trước nút Menu. Trong bảng Menu: cạnh tiêu đề
 const a=html.replace(/(<button type="button" class="mn-mo"[^>]*>[\s\S]*?<\/button>)/,(_,x)=>di+x);if(a===html)throw Error('dich: '+duong+' không thấy nút Menu');
 const b=a.replace(/(<h2 id="mn-ten">[^<]*<\/h2>)/,(_,x)=>x+di.replace('class="nn"','class="nn nn-lon"'));if(b===a)throw Error('dich: '+duong+' không thấy bảng Menu');
 // Trên điện thoại thanh chính nằm dưới đáy, nên đầu trang có thêm một thanh mỏng: tên trang và nút đổi ngôn ngữ
 let c=b.replace(/(<a class="skip"[^>]*>[^<]*<\/a>)/,(_,x)=>x+`<div class="dau-dt" role="navigation" aria-label="Mèo Siêu Quậy"><a class="ten" href="${ma==='en'?'/en/':'/'}"><img src="/anh/meo-sieu-quay-nho.webp?v=${h('anh/meo-sieu-quay-nho.webp')}" width="160" height="157" alt=""><span>Mèo Siêu Quậy</span></a>${di}</div>`);if(c===b)throw Error('dich: '+duong+' thiếu link .skip');
 return chan(c,ma)};
// Quy tắc an toàn, chống nhúng: gắn sau cùng vì cần dấu vân tay của mã trong trang (README, phần Bảo vệ trang)
const baoVe=require('../nguon/bao-ve.js').gan;
const ghi=(tep,html)=>{
 const duong='/'+tep.replace(/index\.html$/,''),g=viet(doc(html));
 if(g!==html)throw Error('dich: đọc '+tep+' không khớp, xem lại HTML');
 fs.writeFileSync(tep,baoVe(gan(html.replace(/<!--en[\s\S]*?en-->/g,'').replace(/<!--\/?vi-->/g,''),duong,'vi')));
 if(!EN[duong]||!SAN())return;
 const r=dichTrang(html,duong),ra=EN[duong].slice(1)+'index.html';
 fs.mkdirSync(path.dirname(ra),{recursive:true});
 let x=gan(r.html,duong,'en');
 if(x.includes('/su-kien/le-hoi.js'))x=x.replace(/(<script src="\/su-kien\/le-hoi\.js[^>]*><\/script>)/,(_,a)=>a+`<script src="/ngon-ngu/en-le-hoi.js?v=${h('ngon-ngu/en-le-hoi.js')}"></script>`);
 // Ghi trang tiếng Anh vào sitemap.xml, cùng ngày với trang tiếng Việt
 {const sm=fs.readFileSync('sitemap.xml','utf8'),tim=u=>new RegExp('<url><loc>'+(U+u).replace(/[.]/g,'\\.')+'</loc>(.*?)</url>\\n?'),goc=tim(duong).exec(sm);
  if(goc){const dong=`<url><loc>${U+EN[duong]}</loc>${goc[1]}</url>\n`,co=tim(EN[duong]);fs.writeFileSync('sitemap.xml',co.test(sm)?sm.replace(co,dong):sm.replace('</urlset>',dong+'</urlset>'))}}
 if(!fs.existsSync('hoi-meo/tra-loi-en.js'))x=x.replace(/<link[^>]*hoi-meo\/hoi\.css[^>]*>|<script[^>]*hoi-meo\/hoi\.js[^>]*><\/script>/g,'');
 fs.writeFileSync(ra,baoVe(x));
 if(r.thieu.length)console.warn(`\nCẢNH BÁO: ${ra} đang ẩn ${r.thieu.length} chỗ chưa có tiếng Anh. Thêm vào ngon-ngu/en-trang.js (chữ của trang) hoặc trường en của mục đó:\n`+r.thieu.map(t=>'  - '+t).join('\n'));
};
module.exports={ghi,tuDien,EN,U,DAU,doc,viet};
