// Trang Hộ chiếu Sài Gòn: bản đồ nơi đã đến, huy chương, danh sách dấu, chia sẻ, giữ và khôi phục bản sao. Cần nut.js và dau.js nạp trước.
{
const H=window.HoChieu,{t,EN,el,L}=H,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],giam=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const ten=x=>EN?x.en:x.ten,TC=t('/','/en/'),TSK=t('/su-kien/','/en/events/');
let hinh={},cat={noi:[],an:null,sk:null,di:[]},nhom='noi';
const ic=k=>{const h=hinh[k]||hinh.sao||[H.SAO,''];return`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="to" d="${h[0]}"/>${h[1]?`<path d="${h[1]}"/>`:''}</svg>`};
const KHU={'Trung tâm':'City centre','Chợ Lớn':'Chợ Lớn (Chinatown)','Vùng ven':'Outskirts','Biển đảo':'Coast & islands'};
const sao5=n=>n?`<span class="s5" role="img" aria-label="${n} ${t('trên 5 sao','of 5 stars')}">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'co':''}" aria-hidden="true"><path d="${H.SAO}"/></svg>`).join('')}</span>`:'';

// ---- Nick
const NICK=t([['Mèo','Cáo','Sóc','Gấu','Vịt','Thỏ'],['Cà Phê Sữa','Bánh Mì','Phở Tái','Hủ Tiếu','Chè Ba Màu','Trà Đá','Cơm Tấm','Hẻm Nhỏ']],[['Cat','Fox','Squirrel','Bear','Duck','Rabbit'],['Iced Coffee','Banh Mi','Midnight Pho','Sugarcane','Rush Hour','Sunset','Alley','Water Bus']]);
const xinNick=()=>{const r=a=>a[Math.floor(Math.random()*a.length)];return EN?r(NICK[1])+' '+r(NICK[0]):r(NICK[0])+' '+r(NICK[1])};
const oNick=$('.hc-nick'),nutNick=$('#nick');
const veNick=()=>{const n=H.doc().nick;if(n)$('#nick b').textContent=n;else $('#nick b').textContent=t('Đặt nick của bạn','Pick a nickname')};
nutNick.onclick=()=>{nutNick.hidden=true;const f=el('span','hc-doi-nick'),i=el('input'),x=el('button','',t('Đặt giúp tôi','Surprise me')),ok=el('button','luu',t('Lưu','Save'));i.maxLength=24;i.value=H.doc().nick;i.setAttribute('aria-label',t('Nick, tối đa 24 ký tự','Nickname, up to 24 characters'));i.placeholder=t('Nick, đừng dùng tên thật','Nickname, not your real name');i.autocomplete='off';x.type=ok.type='button';
  x.onclick=()=>{i.value=xinNick()};const xong=luu=>{if(luu)H.ghi({...H.doc(),nick:i.value});f.remove();nutNick.hidden=false;veNick();nutNick.focus()};ok.onclick=()=>xong(1);i.onkeydown=e=>{if(e.key==='Enter')xong(1);if(e.key==='Escape')xong(0)};f.append(i,x,ok);oNick.append(f);i.focus()};

// ---- Bản đồ: dấu đã đóng là hình tròn, nơi chưa đi là chấm nhỏ
const chieu=(o,td)=>{const[a,b,c,d]=o.dataset.v.split(' ').map(Number),h=+o.dataset.h;return[(td[1]-a)/(b-a)*560,(d-td[0])/(d-c)*h,h]};
const trong=(o,td)=>{const[x,y,h]=chieu(o,td);return x>=6&&x<=554&&y>=6&&y<=h-6};
const veBanDo=()=>{const dau=H.doc().dau,co=new Set(dau.map(x=>x.k));
  for(const o of $$('.bd')){const k=o.id.slice(3),g=o.querySelector('.bd-ghim'),h=+o.dataset.h;g.replaceChildren();
    // Mỗi nơi chỉ hiện ở bản đồ hợp nhất: trung tâm không lặp lại nơi xa
    const nhan=[];const dat=(x,co2)=>{if(!x.td)return;let p;if(k==='vung'&&x.k==='con-dao')p=[92,428];else if(!trong(o,x.td))return;else p=chieu(o,x.td).slice(0,2);
      if(k==='tp'&&trong($('#bd-tt'),x.td)&&!co2)return;if(k==='vung'&&trong($('#bd-tp'),x.td)&&!co2)return;
      const gop=co2&&nhan.find(n=>n.co&&Math.hypot(n.p[0]-p[0],n.p[1]-p[1])<(k==='tt'?4:22));if(gop){gop.ds.push(x);return}nhan.push({p,co:co2,ds:[x]})};
    dau.forEach(x=>dat(x,true));[...cat.noi,...(cat.an||[])].filter(x=>!co.has(x.k)).forEach(x=>dat(x,false));
    // Đẩy các dấu gần nhau ra để không đè lên nhau. R tính theo khung 560
    const R=n=>n.co?25:9;for(let v=0;v<60;v++)for(let i=0;i<nhan.length;i++)for(let j=0;j<i;j++){const a=nhan[i],b=nhan[j];let dx=a.p[0]-b.p[0],dy=a.p[1]-b.p[1],l=Math.hypot(dx,dy);const can=R(a)+R(b);if(l>=can)continue;if(l<.5){dx=1;dy=.6;l=1.17}const q=(can-l)/2/l;a.p[0]+=dx*q;a.p[1]+=dy*q;b.p[0]-=dx*q;b.p[1]-=dy*q}
    for(const n of nhan){const x=n.ds[0],b=el(n.co?'button':'span',n.co?'gh '+x.nhom+(n.ds.some(y=>y.vang)?' vang':''):'ch');b.style.left=Math.min(96,Math.max(4,n.p[0]/5.6)).toFixed(2)+'%';b.style.top=Math.min(97,Math.max(3,n.p[1]/h*100)).toFixed(2)+'%';
      if(n.co){b.type='button';b.innerHTML=ic(x.hinh)+(n.ds.length>1?`<i>${n.ds.length}</i>`:'');b.setAttribute('aria-label',n.ds.map(ten).join(', '));b.title=n.ds.map(ten).join(', ');b.onclick=()=>n.ds.length>1?chiO(n.ds.map(y=>y.k)):H.bam(x)}else b.title=ten(x);g.append(b)}}
  for(const k of['tt','tp','vung']){const o=$('#bd-'+k),n=dau.filter(x=>x.td&&(k==='tt'?trong(o,x.td):k==='tp'?trong(o,x.td)&&!trong($('#bd-tt'),x.td):!trong($('#bd-tp'),x.td)&&!trong($('#bd-tt'),x.td))).length,b=$('#tab-'+k);let s=b.querySelector('.n');if(!s){s=el('span','n');b.append(s)}s.textContent=n||'';s.hidden=!n}};
const chonBD=k=>{for(const x of['tt','tp','vung']){$('#bd-'+x).hidden=x!==k;const b=$('#tab-'+x);b.setAttribute('aria-selected',x===k);b.tabIndex=x===k?0:-1}};
['tt','tp','vung'].forEach((k,i,a)=>{const b=$('#tab-'+k);b.onclick=()=>chonBD(k);b.onkeydown=e=>{const v={ArrowRight:1,ArrowLeft:-1}[e.key];if(!v)return;const z=a[(i+v+3)%3];chonBD(z);$('#tab-'+z).focus()}});
// Nhiều dấu cùng một chỗ: đánh dấu các dòng đó trong danh sách
const chiO=ks=>{moDai=true;veDS();const ls=$$('#ds li').filter(l=>ks.includes(l.dataset.k));ls.forEach(l=>{l.classList.add('sang');setTimeout(()=>l.classList.remove('sang'),2500)});ls[0]&&ls[0].scrollIntoView({behavior:giam()?'auto':'smooth',block:'center'})};

// ---- Danh sách dấu, mới nhất trước
let moDai=false;
const veDS=()=>{const dau=[...H.doc().dau].sort((a,b)=>a.ngay<b.ngay?1:a.ngay>b.ngay?-1:b.luc-a.luc),u=$('#ds');$('#ds-trong').hidden=!!dau.length;u.hidden=!dau.length;
  const hien=moDai?dau:dau.slice(0,6);
  u.replaceChildren(...hien.map(x=>{const l=el('li'),b=el('button');l.dataset.k=x.k;b.type='button';b.innerHTML=`<span class="d">${H.conDau(x)}</span>`;const c=el('span','c');c.append(el('b','',ten(x)),el('small','',H.ngay(x.ngay,1)+(x.vang?t(' · có mặt tại chỗ',' · on the spot'):'')));if(x.sao){const s=el('span');s.innerHTML=sao5(x.sao);c.append(s)}if(x.ghi)c.append(el('span','g',x.ghi));b.append(c);b.onclick=()=>H.bam(x);l.append(b);return l}));
  let n=$('#ds-them');if(dau.length>hien.length){if(!n){n=el('button','nut vien');n.id='ds-them';n.type='button';n.onclick=()=>{moDai=true;veDS()};u.after(n)}n.textContent=t('Xem đủ '+dau.length+' dấu','See all '+dau.length+' stamps')}else if(n)n.remove()};

// ---- Huy chương và mốc gần nhất
const veHC=()=>{const ds=H.HuyChuong.tinh(H.doc().dau),dau=H.doc().dau;
  $('#hc').replaceChildren(...ds.map(x=>{const l=el('li',x.sao?'co':'');l.innerHTML=H.huyHieu(x.hinh,x.sao)+H.saoHang(x.sao);const m=x.tiep||x.moc[2],p=Math.min(1,x.so/m);l.append(el('h3','',L(x.ten)),el('p','',H.yeu(x,m)+'.'));
    const v=el('div','hc-vach');v.innerHTML=`<i style="width:${Math.round(p*100)}%"></i>`;l.append(v,el('small','',x.tiep?x.so+'/'+m+(x.sao?t(' cho sao tiếp theo',' to the next star'):''):t('Đủ ba sao!','All three stars!')));
    const vh=el('span','vh',x.sao+t(' trên 3 sao',' of 3 stars'));l.querySelector('h3').after(vh);return l}));
  const so=$$('#dem b'),nSao=ds.reduce((a,x)=>a+x.sao,0);so[0].textContent=dau.length;so[1].textContent=nSao;so[2].textContent=ds.filter(x=>x.sao).length;
  if(dau.length){const g=ds.filter(x=>x.tiep).sort((a,b)=>(a.tiep-a.so)-(b.tiep-b.so)||b.sao-a.sao)[0];if(g){const con=g.tiep-g.so;$('#moc').textContent=t('Còn '+con+' bước nữa là có thêm một sao cho “'+L(g.ten)+'”: cần '+H.yeu(g,g.tiep)+'.',(con===1?'Just one more':'Only '+con+' more')+' for the next star of “'+L(g.ten)+'”: '+H.yeu(g,g.tiep)+'.')}else $('#moc').textContent=t('Bạn đã lấy đủ mọi ngôi sao. Mèo xin ngả mũ!','You’ve won every single star. The cat bows to you!')}
  $('#khoe').hidden=!dau.length};

// ---- Chọn từ danh sách
const lienKet=x=>x.nhom==='di'?t('/di-lai/#','/en/getting-around/#')+({'di-metro':'metro','di-buyt-song':'buyt-song','di-xe-buyt':'xe-buyt','di-xe-dap':'xe-dap'})[x.k]:x.nhom==='an'?TC+'#an-uong':x.nhom==='sk'?TSK+'#sap-toi':x.muc&&!x.coThe?TC+'#buoi-toi':TC+'#'+x.k;
const veChon=()=>{const u=$('#chon-ds');let ds=cat[nhom];if(!ds){u.replaceChildren(el('li','trong',t('Đang tải danh sách...','Loading...')));return}
  if(!ds.length){u.replaceChildren(el('li','trong',nhom==='sk'?t('Chưa có sự kiện nào bắt đầu trong những ngày này.','No events have started in the last few days.'):t('Chưa tải được danh sách. Bạn mở lại trang khi có mạng nhé.','Couldn’t load the list. Please reopen the page when you’re online.')));return}
  u.replaceChildren(...ds.map(x=>{const l=el('li'),i=el('i');i.className='m-'+x.nhom;i.innerHTML=ic(x.hinh);const d=el('div'),a=el('a','',ten(x));a.href=lienKet(x);d.append(a);if(x.noi)d.append(el('small','',t(x.noi,KHU[x.noi]||x.noi)));l.append(i,d,H.nut(x));return l}))};
$$('#chon button').forEach(b=>b.onclick=()=>{nhom=b.dataset.n;$$('#chon button').forEach(x=>x.setAttribute('aria-pressed',x===b));veChon()});
const veGoiY=()=>{const x=['nha-hat','buu-dien','duc-ba'].map(k=>cat.noi.find(y=>y.k===k)).filter(Boolean);$('#goi-y').replaceChildren(...x.map(y=>{const l=el('li'),a=el('a','',ten(y));a.href=lienKet(y);l.append(a,H.nut(y));return l}))};

// ---- Đóng dấu chỗ đang đứng. Tọa độ chỉ nằm trong bộ nhớ của trang trong lúc so, không lưu, không gửi
// Trình duyệt không trả lời gì thì sau 15 giây báo và cho bấm lại; trả lời muộn vẫn dùng (như gan-ban.js)
let viLan=0,viXong=true,viHen=0;
$('#o-day').onclick=e=>{const b=e.currentTarget,p=$('#bao'),u=$('#gan');u.hidden=true;const xong=c=>{b.disabled=false;p.textContent=c},l=++viLan,het=()=>{viXong=true;clearTimeout(viHen)};clearTimeout(viHen);viXong=false;
  if(!navigator.geolocation)return xong(t('Trình duyệt này không xem được vị trí. Bạn chọn từ danh sách bên dưới nhé.','This browser can’t read your location. Please pick from the list below.'));b.disabled=true;p.textContent=t('Đang tìm vị trí...','Finding you...');
  viHen=setTimeout(()=>xong(t('Trình duyệt chưa trả lời. Nếu thấy ô hỏi vị trí, bạn chọn Cho phép. Nếu không thấy, hãy mở trang này bằng Chrome hoặc Safari rồi bấm lại.','Your browser hasn’t answered yet. If it’s asking about your location, tap Allow. If not, open this page in Chrome or Safari and tap again.')),15000);
  navigator.geolocation.getCurrentPosition(async q=>{if(viXong)return;het();await sanSang;const o=[q.coords.latitude,q.coords.longitude],bu=Math.min(q.coords.accuracy||0,200),ds=[...cat.noi,...(cat.an||[]),...(cat.sk||[])].filter(x=>x.td&&(!x.den||x.den>=H.homNay())).map(x=>({x,m:H.cach(o,x.td)})).sort((a,b)=>a.m-b.m),gan=ds.filter(y=>y.m-bu<=H.tam(y.x)).slice(0,6);
    if(!gan.length){const y=ds[0];return xong(y?t('Quanh đây chưa có nơi nào trong danh sách. Gần nhất là ','Nothing on the list right here. The closest is ')+ten(y.x)+t(', cách khoảng ',', about ')+(y.m<950?Math.max(50,Math.round(y.m/50)*50)+' m':(y.m/1000).toLocaleString(EN?'en':'vi',{maximumFractionDigits:y.m<1e4?1:0})+' km')+t('.',' away.'):t('Chưa tải được danh sách nơi.','Couldn’t load the list of places.'))}
    xong(t('Bạn đang ở gần những nơi này. Bấm để lấy dấu vàng:','You’re near these. Tap for a gold stamp:'));u.hidden=false;
    u.replaceChildren(...gan.map(({x})=>{const l=el('li'),n=el('button','',ten(x));n.type='button';n.prepend(el('i'));n.firstChild.innerHTML=ic(x.hinh);n.onclick=()=>{if(H.tim(x.k)){if(H.tim(x.k).ngay===H.homNay())H.doiDau(x.k,{vang:true});H.bam(x)}else H.bam(x,{vang:true})};l.append(n);return l}))},
    e2=>{if(viXong||l!==viLan)return;het();xong(e2.code===1?t('Bạn chưa cho phép xem vị trí. Không sao, bạn chọn từ danh sách bên dưới nhé.','Location access is off. No problem, pick from the list below.'):t('Chưa tìm được vị trí. Bạn thử lại hoặc chọn từ danh sách nhé.','Couldn’t find your location. Try again or pick from the list.'))},{enableHighAccuracy:true,maximumAge:30000,timeout:12000})};

// ---- Khoe hộ chiếu: ảnh vẽ ngay trên máy. Không có cảm nhận, không có ngày giờ
const URLK='https://mew08398.github.io'+t('/ho-chieu/','/en/passport/');
const veAnh=async(c,oNick2,oMap)=>{const W=1080,Hh=1350,g=c.getContext('2d'),dau=H.doc().dau,hc=H.HuyChuong.tinh(dau),F='Fraunces, Georgia, serif',B='"Be Vietnam Pro", system-ui, sans-serif';c.width=W;c.height=Hh;
  try{await Promise.all([document.fonts.load('700 60px Fraunces','Hộ chiếu'),document.fonts.load('700 30px "Be Vietnam Pro"','dấu')])}catch{}
  const P=(d,x,y,s,f,st,lw)=>{g.save();g.translate(x,y);g.scale(s,s);const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p,'evenodd')}if(st){g.strokeStyle=st;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.stroke(p)}g.restore()};
  const chuV=(s,x,y,f,m,al)=>{g.font=f;g.fillStyle=m;g.textAlign=al||'left';g.fillText(s,x,y)},vua=(s,f,co,rong)=>{do{g.font=f.replace('{}',co);co-=2}while(g.measureText(s).width>rong&&co>24);return g.font};
  g.fillStyle='#12385a';g.fillRect(0,0,W,Hh);
  chuV(t('Hộ chiếu Sài Gòn','Saigon Passport'),60,118,'800 74px '+F,'#ffd34f');const nick=oNick2&&H.doc().nick;if(nick)chuV(nick,60,180,vua(nick,'700 {}px '+B,42,640),'#fff');
  // Bản đồ trung tâm
  const o=$('#bd-tt'),mx=60,my=226,mw=590,s=mw/560,mh=o.dataset.h*s;g.save();g.beginPath();g.roundRect?g.roundRect(mx,my,mw,mh,28):g.rect(mx,my,mw,mh);g.fillStyle='#fdf6e3';g.fill();g.clip();g.translate(mx,my);g.scale(s,s);
  for(const[q,m]of[['.cay','#cfe8c4'],['.nho','#f0e3c4'],['.pho','#ecd3a0'],['.nuoc','#9fd3e6']]){const e=o.querySelector(q);if(e){const p=new Path2D(e.getAttribute('d'));g.fillStyle=m;g.fill(p,'evenodd');if(q==='.pho'||q==='.nho'){g.strokeStyle=m;g.lineWidth=3;g.lineJoin='round';g.stroke(p)}}}
  g.restore();
  if(oMap)for(const b of o.querySelectorAll('.gh')){const x=mx+parseFloat(b.style.left)/100*mw,y=my+parseFloat(b.style.top)/100*mh;g.beginPath();g.arc(x,y,21,0,7);g.fillStyle=b.classList.contains('vang')?'#ffd34f':'#fff';g.fill();g.beginPath();g.arc(x,y,17,0,7);g.fillStyle=['noi','an','sk','di'].map(k=>b.classList.contains(k)&&H.MD[k]).find(Boolean)||'#1d4e89';g.fill();P(H.SAO,x-11,y-11.5,.92,'#fff')}
  g.font='400 17px '+B;g.fillStyle='#6b7a80';g.textAlign='left';g.fillText('© OpenStreetMap',mx+16,my+mh-14);
  // Mèo và ba con số
  const im=$('.hc-so img');try{await im.decode()}catch{}g.save();g.translate(860,330);g.rotate(.09);g.drawImage(im,-150,-148,300,295);g.restore();
  const nS=hc.reduce((a,x)=>a+x.sao,0);[[dau.length,t('dấu đã đóng','stamps')],[nS,t('sao trên '+hc.length*3,'of '+hc.length*3+' stars')],[hc.filter(x=>x.sao).length,t('huy chương','medals')]].forEach(([n,c2],i)=>{const y=600+i*132;chuV(String(n),770,y,'800 92px '+F,'#ffd34f','right');chuV(c2,796,y-12,vua(c2,'700 {}px '+B,33,240),'#fff')});
  // Huy chương đã có, tối đa 5
  const co=hc.filter(x=>x.sao).sort((a,b)=>b.sao-a.sao).slice(0,5),MU=['','#f0b27c','#e3eaee','#ffd34f'],y0=1086;co.forEach((x,i)=>{const x0=W/2+(i-(co.length-1)/2)*192;g.beginPath();g.moveTo(x0-46,y0-20);g.lineTo(x0-50,y0-66);g.lineTo(x0-12,y0-44);g.moveTo(x0+46,y0-20);g.lineTo(x0+50,y0-66);g.lineTo(x0+12,y0-44);g.fillStyle=MU[x.sao];g.fill();g.beginPath();g.arc(x0,y0,54,0,7);g.fill();g.beginPath();g.arc(x0,y0,42,0,7);g.fillStyle='#fff';g.fill();const h=hinh[x.hinh]||[H.SAO,''];P(h[0],x0-30,y0-30,2.5,'#12385a33','#12385a',1.6);if(h[1])P(h[1],x0-30,y0-30,2.5,'','#12385a',1.6);for(let j=0;j<3;j++)P(H.SAO,x0-48+j*33,y0+62,1.25,j<x.sao?'#ffc93c':'#0c2944','#3a6c97',.8)});
  chuV('mew08398.github.io'+t('/ho-chieu','/en/passport'),W/2,1292,'700 32px '+B,'#fff','center')};
const moKhoe=()=>{const h=el('dialog','hcd hc-khoe');h.setAttribute('aria-labelledby','kh-ten');const x=el('button','hcd-dong');x.type='button';x.setAttribute('aria-label',t('Đóng','Close'));x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';x.onclick=()=>h.close();
  const c=el('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',t('Ảnh hộ chiếu: số dấu, số sao, huy chương và bản đồ','Passport picture: stamps, stars, medals and map'));const o=(chu,co)=>{const l=el('label','hc-am'),i=el('input');i.type='checkbox';i.checked=co;l.append(i,' '+chu);i.onchange=ve;return[l,i]};
  const ve=()=>veAnh(c,n[1].checked,m[1].checked),n=o(t('Hiện nick','Show my nickname'),true),m=o(t('Hiện nơi đã đến trên bản đồ','Show my places on the map'),true);
  const nd=el('div','hcd-than'),d=el('div','hcd-cuoi'),g=el('button','nut',t('Gửi ảnh','Share picture')),tv=el('button','nut sang',t('Tải ảnh về','Download')),ch=el('button','hcd-xoa',t('Chép lời giới thiệu','Copy a short text')),h2=el('h2','',t('Khoe hộ chiếu','Show off your passport'));h2.id='kh-ten';[g,tv,ch].forEach(b=>b.type='button');
  const loi=()=>{const s=H.doc().dau.length,hc=H.HuyChuong.tinh(H.doc().dau).filter(y=>y.sao).length;return t('Mình đã đóng '+s+' dấu ở Sài Gòn'+(hc?' và có '+hc+' huy chương':'')+' trong hộ chiếu của Mèo Siêu Quậy. Bạn làm một cuốn đi: ','I’ve collected '+s+' Saigon stamp'+(s>1?'s':'')+(hc?' and '+hc+' medal'+(hc>1?'s':''):'')+' with Mèo Siêu Quậy, the Saigon cat. Start yours: ')+URLK};
  const tep=()=>new Promise(r=>c.toBlob(b=>r(b&&new File([b],t('ho-chieu-sai-gon.png','saigon-passport.png'),{type:'image/png'})),'image/png'));
  const tai=(f)=>{const a=el('a'),u=URL.createObjectURL(f);a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};
  let duoc=false;try{duoc=!!navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})}catch{}
  g.hidden=!duoc;if(!duoc)tv.className='nut';g.onclick=async()=>{const f=await tep();if(f)try{await navigator.share({files:[f],text:loi()})}catch{}};tv.onclick=async()=>{const f=await tep();if(f)tai(f)};
  ch.onclick=async()=>{const cu=ch.textContent;try{await navigator.clipboard.writeText(loi());ch.textContent=t('Đã chép','Copied')}catch{ch.textContent=loi()}setTimeout(()=>ch.textContent=cu,3000)};
  d.append(g,tv);nd.append(h2,c,n[0],m[0],el('p','hc-nho',t('Ảnh không có cảm nhận và ngày giờ bạn đi. Ảnh được vẽ trên máy bạn, chỉ đi đâu khi bạn gửi.','Your notes and dates are left out. The picture is made on your device and goes nowhere until you share it.')),d,ch);if(!H.doc().nick)n[0].style.display='none';h.append(x,nd);document.body.append(h);h.addEventListener('close',()=>h.remove());h.addEventListener('click',e=>{if(e.target===h)h.close()});h.showModal();ve()};
$('#khoe').onclick=moKhoe;

// ---- Giữ và khôi phục
const giuBao=(c,hong)=>{const p=$('#giu-bao');p.textContent=c;p.classList.toggle('hong',!!hong)};
$('#luu').onclick=async()=>{const o=H.doc();if(!o.dau.length&&!o.nick)return giuBao(t('Chưa có gì để lưu. Đóng dấu đầu tiên đã nhé.','Nothing to save yet. Get your first stamp first.'));
  const f=new File([JSON.stringify({loai:'ho-chieu-sai-gon',...o})],'ho-chieu-sai-gon-'+H.homNay()+'.json',{type:'application/json'});
  const a=el('a'),u=URL.createObjectURL(f);a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);
  giuBao(t('Đã lưu tệp '+f.name+' vào mục Tải về. Trong tệp có cả nick và cảm nhận, nên chỉ gửi cho chính bạn.','Saved '+f.name+' to your downloads. It includes your nickname and notes, so send it only to yourself.'))};
$('#mo-lai').onclick=()=>$('#tep').click();
$('#tep').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const sai=()=>giuBao(t('Tệp này không phải bản sao hộ chiếu, nên Mèo giữ nguyên hộ chiếu đang có.','That file isn’t a passport copy, so your current passport is unchanged.'),1);
  if(f.size>3e6)return sai();let o;try{o=JSON.parse(await f.text())}catch{return sai()}if(!o||o.loai!=='ho-chieu-sai-gon')return sai();
  const m=H.sach(o),cu=H.doc(),theo=new Map(cu.dau.map(x=>[x.k,x]));let n=0;for(const x of m.dau){const c=theo.get(x.k);if(!c||x.sua>c.sua){theo.set(x.k,x);n++}}
  const ok=H.ghi({...cu,nick:cu.nick||m.nick,dau:[...theo.values()]});giuBao(ok?n?t('Đã khôi phục '+n+' dấu.','Restored '+n+' stamp'+(n>1?'s':'')+'.'):t('Bản sao không có gì mới hơn hộ chiếu đang có.','That copy has nothing newer than your passport.'):t('Đã đọc bản sao, nhưng trình duyệt không cho lưu. Dấu sẽ mất khi bạn đóng trang.','The copy was read, but your browser won’t store it. Stamps vanish when you close the page.'),!ok)};
const am=$('#am');am.checked=H.doc().am;am.onchange=()=>{H.ghi({...H.doc(),am:am.checked});if(am.checked)H.keu(H.THUD)};
const nutXoa=()=>{const p=$('#xoa-cho'),b=el('button','hc-xoa',t('Xóa hết hộ chiếu','Delete my passport'));b.type='button';p.replaceChildren(b);b.onclick=()=>{const n=H.doc().dau.length,c=el('button','nut',t('Xóa hẳn','Delete for good')),k=el('button','nut vien',t('Giữ lại','Keep it'));c.type=k.type='button';k.onclick=()=>{nutXoa();$('#xoa-cho button').focus()};
  c.onclick=()=>{try{localStorage.removeItem('ho-chieu');localStorage.removeItem('ho-chieu-hong')}catch{}H.ghi({dau:[]});try{localStorage.removeItem('ho-chieu')}catch{}am.checked=false;nutXoa();giuBao(t('Đã xóa hộ chiếu khỏi máy này.','Your passport is gone from this device.'))};p.replaceChildren(el('span','',t('Xóa '+n+' dấu, nick và mọi cảm nhận khỏi máy này? Không lấy lại được nếu bạn chưa lưu bản sao.','Delete '+n+' stamp'+(n===1?'':'s')+', your nickname and all notes from this device? There’s no undo unless you saved a copy.')),c,k);k.focus()}};nutXoa();

// ---- Vẽ
const baoLuu=()=>{const h=H.hong(),cu=$('#luu-hong');if(cu)cu.remove();if(h){const p=H.hongLuu();p.id='luu-hong';$('.hc-bia .in').append(p)}};
const ve=()=>{veNick();veHC();veDS();veBanDo();baoLuu();if(am.checked!==H.doc().am)am.checked=H.doc().am};
document.addEventListener('ho-chieu',ve);
try{localStorage.setItem('ho-chieu-thu','1');localStorage.removeItem('ho-chieu-thu')}catch{H.ghi(H.doc())}
const sanSang=(async()=>{
  const d=await H.noi().catch(()=>({noi:[],hinh:{}}));hinh=d.hinh;const the=new Set(['nguyen-hue','rong-vang','skydeck','bui-vien','duong-sach','a-o-show']);d.noi.forEach(x=>x.coThe=!the.has(x.k));cat.noi=d.noi.filter(x=>x.nhom==='noi');cat.di=d.noi.filter(x=>x.nhom==='di');ve();veChon();veGoiY();
  const[a,s,l]=await Promise.all([H.quan().catch(()=>[]),H.suKien().catch(()=>[]),H.leHoi().catch(()=>[])]);cat.an=a;
  // Sự kiện đã bắt đầu, kể cả vừa xong trong 3 ngày qua nếu dữ liệu còn giữ, để về nhà rồi vẫn đóng dấu được
  const moc=H.vn(Date.now()-3*864e5).slice(0,10);cat.sk=[...s,...l].filter(x=>H.daBat(x)&&x.den>=moc&&(!EN||x.coEn)).sort((x,y)=>(y.nhan.includes('tt')-x.nhan.includes('tt'))||y.bd-x.bd);
  veChon();veBanDo()})();
if(window.gtag)gtag('event','select_content',{content_type:'ho-chieu',content_id:'mo'});
}
