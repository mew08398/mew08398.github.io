// Phần Hỏi Mèo dùng khi tạo trang. nguon/build.js gọi hàm này để ghi hoi-meo/du-lieu.json từ chính nội dung trang du lịch,
// nên sửa giờ, giá vé trong nguon/build.js rồi chạy lại là Mèo trả lời theo bản mới.
const fs=require('fs'),h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
// Tên gọi khác mà người xem hay gõ. Dấu ! đứng trước: chỉ nhận khi gõ có dấu, vì bỏ dấu dễ lẫn sang từ khác
const goi={
'dinh-doc-lap':['dinh độc lập','dinh thống nhất','hội trường thống nhất'],
'chung-tich':['chứng tích','chứng tích chiến tranh','bảo tàng chiến tranh'],
'duc-ba':['đức bà','nhà thờ đức bà'],
'buu-dien':['bưu điện'],
'ben-thanh':['bến thành','chợ bến thành'],
'nha-hat':['nhà hát thành phố','nhà hát lớn','nhà hát','nguyễn huệ','phố đi bộ'],
'my-thuat':['mỹ thuật','bảo tàng mỹ thuật'],
'thao-cam-vien':['thảo cầm viên','sở thú','vườn thú','bảo tàng lịch sử'],
'ngoc-hoang':['ngọc hoàng','phước hải tự'],
'tan-dinh':['tân định','nhà thờ hồng','nhà thờ màu hồng'],
'bach-dang':['bạch đằng','buýt sông','bus sông','xe buýt sông','water bus','waterbus','saigon waterbus'],
'landmark-81':['landmark','landmark 81','tòa nhà cao nhất'],
'thien-hau':['thiên hậu','chùa bà thiên hậu','chùa bà chợ lớn'],
'binh-tay':['bình tây','chợ bình tây','chợ lớn'],
'cu-chi':['củ chi','địa đạo'],
'can-gio':['cần giờ','đảo khỉ','rừng ngập mặn','rừng sác'],
'thu-dau-mot':['thủ dầu một','chùa bà bình dương'],
'vung-tau':['vũng tàu','bãi sau','bãi trước','bạch dinh'],
'con-dao':['côn đảo','đầm trầu','hàng dương']};
const sach=s=>s.replace(/<[^>]+>/g,'').trim();
module.exports=({areas,to,sum,thich,short,trips,M,html,gan})=>{
 const dia=areas.flatMap(a=>a[3].map(([id,ten,mo_ta,dc,gio,ve])=>{
  if(!goi[id])throw Error('hoi-meo: thiếu tên gọi cho '+id);
  return{id,ten,khu:short[a[0]],kv:a[0],...(gan.includes(id)?{gan:true}:{}),tom:sum[id],mo_ta,dc,gio,ve,goi:goi[id],duong:M+encodeURIComponent((to[id]||ten+', '+dc)+', TP Hồ Chí Minh')}}));
 const dl=html.split('<section id="di-lai"')[1].split('</section>')[0];
 const di_lai=[...dl.matchAll(/<div><h3>(.*?)<\/h3><p>(.*?)<\/p>(?:<p class="src">Nguồn: <a href="(.*?)"[^>]*>(.*?)<\/a>)?/g)].map(x=>({ten:sach(x[1]),chu:sach(x[2]),nguon:x[3]?[x[4],x[3]]:null}));
 if(di_lai.length<4)throw Error('hoi-meo: không đọc được phần Đi lại');
 fs.writeFileSync('hoi-meo/du-lieu.json',JSON.stringify({dia,thich:thich.map(([id,ten,ds])=>({id,ten,ds})),lich_trinh:trips.map(([ten,phu,buoc])=>({ten,phu,buoc:buoc.map(b=>[b[0],b[1]])})),di_lai}));
 ghiEn({dia,thich,trips,di_lai});
};
// Bản tiếng Anh: hoi-meo/du-lieu-en.json, lấy lời dịch từ ngon-ngu/ và cam-nang/cam-nang.json. Chỗ thiếu lời dịch thì bỏ mục đó
const goiEn={'dinh-doc-lap':['independence palace','reunification palace','palace','dinh doc lap'],'chung-tich':['war remnants','war museum','remnants museum','chung tich'],'duc-ba':['notre dame','cathedral','duc ba'],'buu-dien':['post office','buu dien'],'ben-thanh':['ben thanh'],'nha-hat':['opera house','opera','nguyen hue','walking street','nha hat'],'my-thuat':['fine arts','art museum','my thuat'],'thao-cam-vien':['zoo','museum of history','history museum','botanical'],'ngoc-hoang':['jade emperor','ngoc hoang'],'tan-dinh':['tan dinh','pink church'],'bach-dang':['bach dang','riverside','wharf'],'landmark-81':['landmark'],'thien-hau':['thien hau'],'binh-tay':['binh tay','chinatown','cho lon'],'cu-chi':['cu chi','tunnels','tunnel'],'can-gio':['can gio','monkey island','mangrove','mangroves'],'thu-dau-mot':['thu dau mot','binh duong'],'vung-tau':['vung tau'],'con-dao':['con dao']};
const ghiEn=({dia,thich,trips,di_lai})=>{
 const D=require('../../ngon-ngu/dich.js');if(!require('../../ngon-ngu/en-trang.js').san)return;
 const tra=D.tuDien(),du=(o,ks)=>{const r={...o};for(const k of ks){r[k]=tra(o[k]);if(r[k]===null)return null}return r};
 const j=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):null,L=j('di-lai/di-lai.json'),C=j('cam-nang/cam-nang.json');
 const xe=L?[['metro','metro'],['san_bay','san-bay'],['xe_buyt','xe-buyt'],['buyt_song','buyt-song'],['xe_dap','xe-dap'],['tra_tien','tra-tien']].map(([k,id])=>{const x=L[k],y=(x.y||x.dong||[]).map(([a,b])=>[tra(a),tra(b)]).filter(z=>z[0]&&z[1]);return{id,ten:tra(x.ten),tom:tra(x.tom),y,xe:(x.xe||[]).map(b=>[b.so,tra(b.ten)]).filter(b=>b[1])}}).filter(x=>x.ten&&x.tom):[];
 fs.writeFileSync('hoi-meo/du-lieu-en.json',JSON.stringify({dia:dia.map(p=>du(p,['ten','khu','tom','mo_ta','dc','gio','ve'])).filter(Boolean).map(p=>({...p,goi:goiEn[p.id]||[]})),
  thich:thich.map(([id,,ds])=>({id,ds})),
  lich_trinh:trips.map(([t,p,b])=>({ten:tra(t),phu:tra(p),buoc:b.map(x=>[tra(x[0])||x[0],tra(x[1])])})).filter(t=>t.ten&&t.phu&&t.buoc.every(b=>b[1])),
  mua:tra(di_lai[3].chu),xe,meo:C?C.muc.map(m=>({id:m.id,ten:m.ten[1],tom:m.tom[1],the:m.the.map(t=>[t[0][1],t[1][1],t[5]])})):[],so:C?C.so.map(x=>[x[0],x[1][1]]):[],tro_giup:C?C.tro_giup[1]:''}));
};
// Thẻ nhúng vào cuối trang. goc: đường dẫn từ trang đó về thư mục gốc ('' hoặc '../')
module.exports.the=goc=>`<link rel="stylesheet" href="${goc}hoi-meo/hoi.css?v=${h('hoi-meo/hoi.css')}"><script src="${goc}hoi-meo/hoi.js?v=${h('hoi-meo/hoi.js')}" data-goc="${goc}" data-v="${h('hoi-meo/tra-loi.js').slice(0,4)+h('hoi-meo/tra-loi-en.js').slice(0,4)}" defer></script>`;
