// Kiểm tra di-lai.json rồi tạo di-lai/index.html, ghi ngày vào sitemap.xml. Chạy từ thư mục gốc của kho: node di-lai/nguon/build.js
// Mọi giờ, giá, tuyến nằm ở di-lai/di-lai.json; quãng đi bộ ở nguon/di-bo.json.
const menu=require('../../nguon/menu.js'),khung=require('../../nguon/khung.js'),{D:B,met,phut}=require('../../nguon/toi-do.js');
const fs=require('fs'),d=JSON.parse(fs.readFileSync('di-lai/di-lai.json')),TD=JSON.parse(fs.readFileSync('nguon/toa-do.json')),U='https://mew08398.github.io/di-lai/';
const T='Đi lại ở trung tâm Sài Gòn: metro, xe buýt, buýt sông, đi bộ',MT='Đi metro, xe buýt, buýt sông, xe đạp công cộng và đi bộ ở trung tâm TP Hồ Chí Minh: giá vé, giờ chạy, cách từ sân bay vào, ga gần từng điểm tham quan.';
const h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8),g=f=>'../'+f+'?v='+h(f),s=f=>f+'?v='+h('di-lai/'+f);
const e=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

// --- Kiểm tra dữ liệu
const loi=[],bao=x=>loi.push(x);
if(!/^\d{4}-\d\d-\d\d$/.test(d.soat))bao('soat phải là ngày dạng 2027-01-05');
for(const k of['metro','san_bay','xe_buyt','buyt_song','xe_dap','tra_tien']){const x=d[k];if(!x||!x.ten||!x.tom)bao(k+': thiếu ten hoặc tom');else if(!Array.isArray(x.nguon)||!x.nguon.length||x.nguon.some(n=>n.length!==2||!/^https:\/\//.test(n[1])))bao(k+': cần nguồn [tên, link https]')}
for(const x of[...d.buyt_song.di,...d.buyt_song.cuoi_tuan])if(!/^\d\d:\d\d$/.test(x))bao('buyt_song: giờ dạng 08:30, không phải '+x);
const TU=B.tuyen;if(TU.m.length!==TU.diem.length-1)bao('di-bo.json: tuyen.m phải ít hơn diem một số');
for(const x of TU.diem){if(!d.tuyen.diem[x])bao('tuyen: thiếu lời cho '+x);if(!TD[x])bao('toa-do.json: thiếu '+x)}
for(const[x]of d.toi_noi.them)if(!B.bo[x])bao('di-bo.json: thiếu '+x);
if(loi.length){console.error(loi.join('\n'));process.exit(1)}

// --- Dựng trang
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,ngay=d.soat.split('-').reverse().map(Number).join('/');
const ng=x=>khung.nguon(x.nguon.map(([a,u])=>[e(a),e(u)]));
const y=ds=>`<dl>${ds.map(([a,b])=>`<dt>${e(a)}</dt><dd>${e(b)}</dd>`).join('')}</dl>`;
// Ảnh nền của ảnh chia sẻ (di-lai/chia-se.jpg)
const A1=JSON.parse(fs.readFileSync('nguon/anh.json','utf8'))['bach-dang'],ANH_CR=`Ảnh chia sẻ: <a href="${e(A1.page)}" rel="noopener">${e(A1.tg)}</a>, <a href="${e(A1.lu)}" rel="license noopener">${e(A1.L)}</a>`;
const dau=(x,i)=>`<div class="dl-dau"><i>${menu.hinh(i)}</i><div><h2>${e(x.ten)}</h2><p class="lead">${e(x.tom)}</p></div></div>`;
const NOI=JSON.parse(fs.readFileSync('hoi-meo/du-lieu.json')).dia,tenNoi=Object.fromEntries([...NOI.map(x=>[x.id,x.ten]),...d.toi_noi.them,...TU.diem.map(x=>[x,d.tuyen.diem[x][0]])]);
const duong=(id,them)=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent((tenNoi[id]||id)+', TP Hồ Chí Minh')+(them||'&travelmode=walking');
const trong=new Set(NOI.map(x=>x.id)),lien=(id,chu)=>trong.has(id)?`<a href="../#${id}">${e(chu)}</a>`:e(chu);

// Bản đồ tuyến đi bộ, vẽ từ đường đi thật trong di-bo.json
const veBanDo=()=>{const p=TU.duong,W=560,LE=34,la=p.map(x=>x[0]),lo=p.map(x=>x[1]),a0=Math.min(...la),a1=Math.max(...la),o0=Math.min(...lo),o1=Math.max(...lo),k=(W-2*LE)/(o1-o0),H=Math.round((a1-a0)*k*1.0115+2*LE);
 const X=([a,o])=>[+(LE+(o-o0)*k).toFixed(1),+(LE+(a1-a)*k*1.0115).toFixed(1)];
 const net=p.map((q,i)=>(i?'L':'M')+X(q).join(' ')).join('');
 // Điểm dừng đặt vào chỗ gần nhất trên đường đi, số sau không đè số trước
 const diem=TU.diem.map(id=>X(TD[id]));for(let v=0;v<30;v++)for(let i=0;i<diem.length;i++)for(let j=0;j<i;j++){const dx=diem[i][0]-diem[j][0],dy=diem[i][1]-diem[j][1],l=Math.hypot(dx,dy)||1;if(l<31){const t=(31-l)/2;diem[i][0]+=dx/l*t;diem[i][1]+=dy/l*t;diem[j][0]-=dx/l*t;diem[j][1]-=dy/l*t}}
 const ga=['ga-ben-thanh','ga-nha-hat'].map(x=>X(TD[x]));
 return`<svg class="ban-do" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sơ đồ tuyến đi bộ qua ${TU.diem.length} điểm"><path class="net" d="${net}"/>${ga.map(([x,yy])=>`<g class="ga" transform="translate(${x-13} ${yy-13})"><rect width="26" height="26" rx="7"/><text x="13" y="18.500">M</text></g>`).join('')}${diem.map(([x,yy],i)=>`<g class="so" transform="translate(${x.toFixed(1)} ${yy.toFixed(1)})"><circle r="15"/><text y="5.500">${i+1}</text></g>`).join('')}</svg>`};
const tong=TU.m.reduce((a,b)=>a+b,0),bot=TU.m[1]+TU.m[2]-TU.tat;
const caTuyen='https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+encodeURIComponent(tenNoi[TU.diem[0]]+', TP Hồ Chí Minh')+'&destination='+encodeURIComponent('Ga tàu thủy Bạch Đằng, TP Hồ Chí Minh')+'&waypoints='+encodeURIComponent(TU.diem.slice(1,-1).map(x=>TD[x].join(',')).join('|'));

// Ga metro và các nơi đi bộ được từ ga đó
const quanh=ga=>Object.entries(B.bo).filter(([id,x])=>x[0]===ga&&x[1]<=1700).sort((a,b)=>a[1][1]-b[1][1]);
// Điểm dừng có hướng dẫn lối ra riêng. Không suy đoán cự ly đi bộ.
const haiTieng=f=>'<!--vi-->'+f(0)+'<!--/vi--><!--en '+f(1)+' en-->';
const nghi=d.metro.dung_chan;
for(const n of nghi)if(!d.metro.ga.some(([ga])=>ga===n.ga)||!n.dich||!/^https:\/\//.test(n.nguon)||n.goi_y.length!==2||nghi.filter(x=>x.id===n.id).length!==1)throw Error('Điểm dừng '+n.id);
const loiTat=i=>'<div class="ga-tat"><strong>'+['Ăn uống & vui chơi gần ga','Food & fun near the stations'][i]+'</strong>'+[['saigon-centre','Trung tâm','City centre'],['vincom-landmark','Landmark 81','Landmark 81'],['thao-dien-pearl','Thảo Điền','Thảo Điền'],['vincom-thao-dien','An Phú','An Phú'],['suoi-tien','Suối Tiên','Suối Tiên']].map(a=>'<a href="#'+a[0]+'">'+a[i+1]+'</a>').join('')+'</div>';
function diemNghi(n,i){
 const ten=e(i&&n.ten_en||n.ten),u='https://www.google.com/maps/dir/?api=1&amp;destination='+encodeURIComponent(n.dich)+'&amp;travelmode=walking';
 return '<li id="'+n.id+'" class="ga-nghi"><a class="ga-ten" href="'+u+'" target="_blank" rel="noopener noreferrer">'+ten+' ↗</a><small>'+e(n.nhan[i])+'</small><p>'+e(n.goi_y[i])+'</p><div><a href="'+u+'" target="_blank" rel="noopener noreferrer">'+['Chỉ đường đi bộ','Walking directions'][i]+'</a><a href="'+e(n.nguon)+'" target="_blank" rel="noopener noreferrer">'+['Nguồn','Source'][i]+'</a></div></li>';
}
function tram([t,id]){
 const q=id?quanh(id):[],ds=nghi.filter(n=>n.ga===t);
 const near=q.map(([x,[,m]])=>'<li>'+lien(x,tenNoi[x])+' <span>'+met(m)+'</span></li>').join('');
 const rest=ds.length?haiTieng(i=>ds.map(x=>diemNghi(x,i)).join('')):'';
 return '<li'+(near||rest?' class="chinh"':'')+'><b>'+e(t)+'</b>'+(near||rest?'<ul>'+near+rest+'</ul>':'')+'</li>';
}
const xe=(x,i)=>`<li><b class="so-xe">${e(x.so)}</b><div><h3>${e(x.ten)}</h3>${x.y?y(x.y):`<p>${e(x.di)}</p>${y([['Giờ chạy',x.gio],['Vé',x.gia]])}`}</div></li>`;
const nhay=[['di-bo','Đi bộ','tuyen'],['ghim','Tới từng điểm','toi-noi'],['metro','Metro','metro'],['may-bay','Từ sân bay','san-bay'],['buyt','Xe buýt','xe-buyt'],['tau','Buýt sông','buyt-song'],['xe-dap','Xe đạp','xe-dap'],['the','Trả tiền','tra-tien']];
require('../../ngon-ngu/dich.js').ghi('di-lai/index.html',`<!DOCTYPE html>
<html lang="vi" class="js"><head><meta charset="utf-8"><title>${T}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff"><meta name="description" content="${MT}">
<meta property="og:title" content="${T}"><meta property="og:description" content="${MT}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><link rel="canonical" href="${U}"><meta property="og:url" content="${U}"><meta property="og:image" content="https://mew08398.github.io/di-lai/chia-se.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('dl.css')}">${require('../../nguon/do-luong.js').the}</head><body id="top" class="dl-trang">
<a class="skip" href="#tuyen">Tới tuyến đi bộ</a>
${khung.thanh('di-lai/')}
<div class="bia-dl" role="banner"><div class="in"><div><h1>${e(d.tieu_de)}</h1><p>${e(d.mo_dau)}</p></div><img src="${g('anh/meo-sieu-quay-vua.webp')}" width="480" height="471" alt="Logo Mèo Siêu Quậy: chú mèo nháy mắt, giơ chân vẫy chào"></div>
<div class="in"><ul class="nhay">${nhay.map(([i,a,b])=>`<li><a href="#${b}"><i>${menu.hinh(i)}</i>${a}</a></li>`).join('')}</ul></div></div>
<main>
<section id="tuyen"><div class="in">${dau(d.tuyen,'di-bo')}
<div class="tuyen"><div class="kh-bd">${veBanDo()}<p class="chu-bd"><span><b>M</b> Ga metro</span><span>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></span></p></div>
<div><p class="tong"><b>${met(tong)}</b> đi bộ, chừng ${phut(tong)} phút, chưa tính lúc dừng chơi. Bỏ điểm số 3 thì bớt ${met(bot)}.</p>
<ol class="chang">${TU.diem.map((id,i)=>`<li><b class="stt">${i+1}</b><div><h3>${lien(id,d.tuyen.diem[id][0])}</h3><p>${e(d.tuyen.diem[id][1])}</p>${i<TU.m.length?`<p class="di">${met(TU.m[i])} tới điểm sau, ${phut(TU.m[i])} phút</p>`:''}</div></li>`).join('')}</ol>
<p class="nuts"><a class="nut" href="${caTuyen.replace(/&/g,'&amp;')}" target="_blank" rel="noopener">Mở tuyến trên Google Maps</a></p></div></div></div></section>
<section id="toi-noi" class="xam"><div class="in">${dau(d.toi_noi,'ghim')}
<ul class="toi">${Object.entries(B.bo).sort((a,b)=>a[1][1]-b[1][1]).map(([id,[ga,m]])=>`<li><h3>${lien(id,tenNoi[id])}</h3><p>Ga ${B.ga[ga]}</p><p class="bao-xa"><b>${met(m)}</b> ${phut(m)} phút</p><a class="duong" href="${duong(id).replace(/&/g,'&amp;')}" target="_blank" rel="noopener">Chỉ đường<span class="vh"> tới ${e(tenNoi[id])}</span></a></li>`).join('')}</ul>
<ul class="toi xa">${Object.entries(B.xe).map(([id,[c,p]])=>`<li><h3>${lien(id,tenNoi[id])}</h3><p>${e(c)}</p></li>`).join('')}</ul>
<p class="ghi">Quãng đi bộ đo theo bản đồ OpenStreetMap từ giữa ga, số phút tính 75 m mỗi phút.</p></div></section>
<section id="metro"><div class="in">${dau(d.metro,'metro')}
<p class="bao" data-het="${d.metro.bao.den}">${e(d.metro.bao.chu)} <span class="src">Nguồn: <a href="${e(d.metro.bao.nguon[1])}" target="_blank" rel="noopener">${e(d.metro.bao.nguon[0])}</a></span></p>
${haiTieng(loiTat)}<div class="hai-cot"><ol class="tau">${d.metro.ga.map(tram).join("")}</ol><div>${y(d.metro.y)}${ng(d.metro)}</div></div></div></section>
<section id="san-bay" class="xam"><div class="in">${dau(d.san_bay,'may-bay')}<ul class="xe">${d.san_bay.xe.map(xe).join('')}</ul><p class="ghi">${e(d.san_bay.ghi)}</p>${ng(d.san_bay)}</div></section>
<section id="xe-buyt"><div class="in">${dau(d.xe_buyt,'buyt')}<ul class="xe">${d.xe_buyt.xe.map(xe).join('')}</ul>${ng(d.xe_buyt)}</div></section>
<section id="buyt-song" class="xam"><div class="in">${dau(d.buyt_song,'tau')}
<div class="hai-cot"><div class="gio-tau"><p class="toi-day" id="chuyen-toi" aria-live="polite" hidden></p><h3>Từ Bến Bạch Đằng, mỗi ngày</h3><p class="o-gio">${d.buyt_song.di.map(x=>`<span data-g="${x}">${x.replace(/^0/,'')}</span>`).join('')}</p><h3>Thêm vào thứ Bảy, Chủ nhật, ngày lễ</h3><p class="o-gio" data-ct="1">${d.buyt_song.cuoi_tuan.map(x=>`<span data-g="${x}">${x.replace(/^0/,'')}</span>`).join('')}</p></div><div>${y(d.buyt_song.y)}${ng(d.buyt_song)}</div></div></div></section>
<section id="xe-dap"><div class="in">${dau(d.xe_dap,'xe-dap')}<div class="mot">${y(d.xe_dap.y)}${ng(d.xe_dap)}</div></div></section>
<section id="tra-tien" class="xam"><div class="in">${dau(d.tra_tien,'the')}<div class="mot">${y(d.tra_tien.dong)}${ng(d.tra_tien)}</div></div></section>
<section id="chia-se"><div class="in"><img src="${g('anh/meo-sieu-quay-vua.webp')}" width="480" height="471" alt="" loading="lazy"><div><h2>Đi xa hơn thành phố</h2><p class="lead">Phà sang Vũng Tàu, tàu bay ra Côn Đảo và nên đi tháng mấy.</p><p class="nuts"><a class="nut" href="../#di-lai">Xem cách đi</a></p></div></div></section></main>
${khung.chan('di-lai/',{ghi:`<p>Giờ chạy và giá vé soát lại ngày ${ngay}. Dịp Tết các tuyến có thể đổi giờ.</p>`,anh:`<p>${ANH_CR}</p>`})}
${menu.bang('di-lai/')}
<script src="${s('dl.js')}"></script>${require('../../hoi-meo/nguon/du-lieu.js').the('../')}</body></html>`);
const sm=fs.readFileSync('sitemap.xml','utf8'),dong=`<url><loc>${U}</loc><lastmod>${d.soat}</lastmod></url>`,cu=/<url><loc>https:\/\/mew08398\.github\.io\/di-lai\/<\/loc>.*?<\/url>/;
fs.writeFileSync('sitemap.xml',cu.test(sm)?sm.replace(cu,dong):sm.replace('</urlset>',dong+'\n</urlset>'));
console.log('OK, trang đi lại,',Object.keys(B.bo).length,'nơi có quãng đi bộ');
