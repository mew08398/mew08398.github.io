// Hộ chiếu Sài Gòn: huy chương, con dấu, khung chấm sao và hiệu ứng hoàn thành. Chỉ tải khi người xem đóng dấu hoặc mở trang hộ chiếu.
// Phần đầu (HuyChuong) chạy được trong Node để kiểm tra. Hình vẽ đều tự vẽ theo Mèo Siêu Quậy, không lấy từ trò chơi nào.
(g=>{
const dem=(ds,n)=>ds.filter(x=>x.nhan.includes(n)).length;
// Mỗi huy chương có ba sao, moc là số cần đạt cho từng sao, dieu là điều kiện (Việt, Anh, Anh khi n là 1). Sửa ở đây thì chạy lại node ho-chieu/nguon/build.js
const HC=[
{id:'chan',hinh:'di-bo',ten:['Đôi chân không mỏi','Tireless Paws'],moc:[3,6,9],dieu:['{n} nơi gần trung tâm trong cùng một ngày','{n} places near the centre in one day'],so:ds=>{const n={};for(const x of ds)if(x.nhan.includes('tt'))n[x.ngay]=(n[x.ngay]||0)+1;return Math.max(0,...Object.values(n))}},
{id:'tau',hinh:'metro',ten:['Né kẹt xe','Traffic Dodger'],moc:[1,2,3],dieu:['{n} trong 4 cách đi: metro, buýt sông, xe buýt, xe đạp','{n} of 4 rides: metro, water bus, city bus, shared bike'],so:ds=>dem(ds,'di')},
{id:'an',hinh:'to',ten:['Bụng no lòng vui','Happy Belly'],moc:[1,3,6],dieu:['{n} quán ăn Mèo giới thiệu','{n} food stops from this site','1 food stop from this site'],so:ds=>dem(ds,'an')},
{id:'dem',hinh:'trang',ten:['Cú đêm Sài Gòn','Saigon Night Owl'],moc:[1,3,6],dieu:['{n} chỗ chơi hoặc sự kiện buổi tối','{n} evening spots or events','1 evening spot or event'],so:ds=>dem(ds,'toi')},
{id:'hoi',hinh:'phao',ten:['Chỗ nào vui có mặt','Never Miss a Party'],moc:[1,3,6],dieu:['{n} sự kiện hoặc lễ hội','{n} events or festivals','1 event or festival'],so:ds=>dem(ds,'le')},
{id:'xua',hinh:'dinh',ten:['Nghe chuyện ngày xưa','Old Saigon Stories'],moc:[2,4,7],dieu:['{n} nơi lịch sử, nghệ thuật, chùa, nhà thờ','{n} museums, landmarks, temples or churches'],so:ds=>dem(ds,'vh')},
{id:'xa',hinh:'duong',ten:['Đi xa hơn chút nữa','The Long Way Round'],moc:[1,3,5],dieu:['{n} nơi ngoài trung tâm','{n} places beyond the centre','1 place beyond the centre'],so:ds=>dem(ds,'xa')},
{id:'day',hinh:'sao',ten:['Cuốn hộ chiếu dày','Thick Passport'],moc:[5,15,30],dieu:['{n} dấu trong hộ chiếu','{n} stamps in your passport'],so:ds=>ds.length}];
const tinh=ds=>HC.map(h=>{const so=h.so(ds),sao=h.moc.filter(m=>so>=m).length;return{...h,so,sao,tiep:h.moc[sao]||null}});
const moi=(truoc,sau)=>{const a=tinh(truoc),b=tinh(sau);return b.map((x,i)=>({...x,cu:a[i].sao})).filter(x=>x.sao>x.cu)};
const HuyChuong={HC,tinh,moi};
if(typeof document==='undefined'){module.exports=HuyChuong;return}

const H=g.HoChieu,{t,EN}=H,L=c=>EN?c[1]:c[0],el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
H.yeu=(h,n)=>EN&&n===1&&h.dieu[2]||L(h.dieu).replace('{n}',n);
const it=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const SAO='M12 2.600l2.900 5.900 6.500.900-4.700 4.600 1.100 6.500L12 17.400l-5.800 3.100 1.100-6.500L2.600 9.400l6.500-.900z';
let hinh={};H.noi().then(d=>{hinh=d.hinh}).catch(()=>{});
const net=(k,o='')=>{const h=hinh[k]||hinh.sao||[SAO,''];return`<g ${o}><path d="${h[0]}" fill="currentColor" fill-opacity=".22"/>${h[1]?`<path d="${h[1]}"/>`:''}</g>`};
const saoHang=(n,c='')=>`<span class="hs ${c}" aria-hidden="true">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'co':''}"><path d="${SAO}"/></svg>`).join('')}</span>`;
// Huy chương hình đầu mèo: tai, vòng ngoài đổi màu theo số sao, hình giữa theo chủ đề
const MAU=[['#e6ecee','#b4c1c7','#8797a0'],['#f0b27c','#a85f22','#6d3a10'],['#e3eaee','#8799a4','#3f525d'],['#ffd34f','#d08a00','#6b4300']];
const huyHieu=(k,sao)=>{const[a,b,c]=MAU[sao];return`<svg class="hh" viewBox="0 0 120 128" aria-hidden="true" style="color:${c}"><path d="M38 88 27 124l17-7 11 9 8-28zM82 88l11 36-17-7-11 9-8-28z" fill="${sao?'#c8201a':'#cfd8dc'}" stroke="${b}" stroke-width="2.500" stroke-linejoin="round"/><path d="M27 44 22 9q-.5-5 4-3l27 17zM93 44l5-35q.5-5-4-3L67 23z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/><path d="M31 31l-3-15 13 9zM89 31l3-15-13 9z" fill="${sao?'#f6a6a0':'#d5dde1'}"/><circle cx="60" cy="60" r="41" fill="${a}" stroke="${b}" stroke-width="4"/><circle cx="60" cy="60" r="31" fill="#fff" stroke="${b}" stroke-width="2.500" ${sao?'':'stroke-dasharray="4 5"'}/><g transform="translate(37.200 37.200) scale(1.900)" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round">${net(k)}</g></svg>`};
// Con dấu: màu theo nhóm, có ngày. Dấu vàng là dấu đóng khi đang đứng tại chỗ
const MD={noi:'#1d4e89',an:'#b3261e',sk:'#8a4b00',di:'#0b6b43'};
const ngay=(s,nam)=>{const[y,m,d]=s.split('-').map(Number),T3='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');return EN?d+' '+T3[m-1]+(nam?' '+y:''):d+'/'+m+(nam?'/'+y:'')};
let dso=0;
const conDau=x=>{const id='cd'+ ++dso,m=MD[x.nhom]||MD.noi;return`<svg class="hcd-cd${x.vang?' vang':''}" viewBox="0 0 120 120" aria-hidden="true" style="color:${m}">${x.vang?'<circle cx="60" cy="60" r="57" fill="#ffd34f" stroke="#d08a00" stroke-width="2.500"/>':''}<circle cx="60" cy="60" r="${x.vang?50:54}" fill="${x.vang?'#fff8df':'#fff'}" fill-opacity="${x.vang?1:.65}" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="60" r="${x.vang?45:48}" fill="none" stroke="currentColor" stroke-width="1.500" stroke-dasharray="2 4"/><path id="${id}" d="M${x.vang?26:25} 62a${x.vang?34:35} ${x.vang?34:35} 0 0 1 ${x.vang?68:70} 0" fill="none"/><text class="cd-v" ${x.vang?'style="font-size:9.500px"':''} fill="currentColor" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${x.vang?t('CÓ MẶT TẠI CHỖ','ON THE SPOT'):t('MÈO ĐÃ TỚI','THE CAT WAS HERE')}</textPath></text><g transform="translate(39 38) scale(1.750)" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${net(x.hinh)}</g><text class="cd-n" x="60" y="97" fill="currentColor" text-anchor="middle">${ngay(x.ngay)}</text></svg>`};

// ---- Âm thanh, mặc định tắt. Tự tạo bằng trình duyệt, không có tệp âm thanh nào
let ac=null;
const keu=(ds)=>{if(!H.doc().am)return;try{ac=ac||new(g.AudioContext||g.webkitAudioContext)();ac.resume();const n0=ac.currentTime+.02;
  for(const[f,sau,dai,kieu,to]of ds){const o=ac.createOscillator(),v=ac.createGain();o.type=kieu||'triangle';o.frequency.setValueAtTime(f,n0+sau);if(kieu==='sine')o.frequency.exponentialRampToValueAtTime(f/3,n0+sau+dai);v.gain.setValueAtTime(0,n0+sau);v.gain.linearRampToValueAtTime(to||.16,n0+sau+.012);v.gain.exponentialRampToValueAtTime(.001,n0+sau+dai);o.connect(v).connect(ac.destination);o.start(n0+sau);o.stop(n0+sau+dai+.05)}}catch{}};
const THUD=[[190,.24,.2,'sine',.35],[880,.36,.16],[1175,.44,.22]],LEN=n=>[523,659,784].slice(0,n).map((f,i)=>[f*1.5,.35+i*.38,.35]).concat([[1568,.35+n*.38,.6]]);
// Sao bắn ra quanh một điểm, bằng CSS nên nhẹ
const no=(cho,n,xa)=>{if(it())return;const k=el('div','no');k.setAttribute('aria-hidden','true');const mau=['#ffc93c','#c8201a','#ff8f6b','#2f9e6e','#3b82c4'];
  for(let i=0;i<n;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),a=i/n*6.283+Math.random()*.5,r=xa*(.6+Math.random()*.6);s.setAttribute('viewBox','0 0 24 24');s.innerHTML=i%3?`<path d="${SAO}"/>`:'<path d="M12 21c-4 0-7-2-7-5 0-2.500 3-6 7-6s7 3.500 7 6c0 3-3 5-7 5zM5 11a2.300 2.900 0 1 1 .1 0zM19 11a2.300 2.900 0 1 1 .1 0zM9.300 7a2.200 2.900 0 1 1 .1 0zM14.700 7a2.200 2.900 0 1 1 .1 0z"/>';
    s.style.cssText=`--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r-20).toFixed(0)}px;--q:${(Math.random()*360-180).toFixed(0)}deg;--c:${mau[i%5]};--s:${(14+Math.random()*16).toFixed(0)}px;animation-delay:${(Math.random()*.12).toFixed(2)}s`;k.append(s)}
  cho.append(k);setTimeout(()=>k.remove(),1500)};

// ---- Khung sau khi đóng dấu
const DONG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',NOP=t('Nơi này thế nào? Chỉ mình bạn đọc được.','How was it? Only you can read this.');
const CHU_SAO=t(['Chưa chấm','Không hợp mình','Tạm được','Vui','Rất đáng đi','Mê luôn'],['Not rated','Not for me','Okay','Good fun','Well worth it','Loved it']);
const SO_NGAY=x=>Math.round((Date.parse(H.homNay())-Date.parse(x.ngay))/864e5);
const hongLuu=()=>{const h=H.hong();return h?el('p','hcd-hong',h==='day'?t('Trình duyệt hết chỗ lưu, nên dấu này sẽ mất khi bạn đóng trang. Vào hộ chiếu rồi lưu một bản sao nhé.','Your browser is out of storage, so this stamp will vanish when you close the page. Open your passport and save a copy.'):t('Trình duyệt đang chặn lưu dữ liệu, có thể do chế độ ẩn danh. Dấu này sẽ mất khi bạn đóng trang.','Your browser is blocking storage, perhaps in private mode. This stamp will vanish when you close the page.')):null};
// Đánh giá công khai nằm ở Google Maps: tra đúng nơi trong danh sách của trang, sự kiện và nơi chưa khớp thì không có link.
// Chặn lượt bấm ở đây để mã đo lượt xem không biết người xem đã tới đâu
const gmCua=async k=>{const x=(k.startsWith('an-')?await H.quan():(await H.noi()).noi).find(y=>y.k===k),g=x&&x.gm;return Array.isArray(g)&&/^ChIJ[\w-]{23}$/.test(g[0])?g:null};
const linkGM=k=>{const p=el('p','hcd-gm');p.hidden=true;gmCua(k).then(g=>{if(!g)return;const a=el('a','',t('Đọc và viết đánh giá trên Google Maps','Read and write reviews on Google Maps'));a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(g[1])+'&query_place_id='+g[0];a.target='_blank';a.rel='noopener noreferrer';a.onclick=a.onauxclick=e=>e.stopPropagation();
  p.append(el('span','',t('Sao và cảm nhận ở trên chỉ nằm trên máy bạn. Muốn chia sẻ với mọi người?','Your stars and note above stay on this device. Want to share with everyone?')),a,el('span','',t('Mở “'+g[1]+'”. Bài viết ở đó công khai, cần đăng nhập Google.','Opens “'+g[1]+'”. Reviews there are public and need a Google account.')));p.hidden=false}).catch(()=>{});return p};
let hop=null,dangMo=null,luuCuoi=null;
const khung=()=>{if(hop)return hop;hop=el('dialog','hcd');hop.id='hc-khung';hop.setAttribute('aria-labelledby','hcd-ten');document.body.append(hop);
  hop.addEventListener('click',e=>{if(e.target===hop)hop.close()});hop.addEventListener('close',()=>{luuCuoi&&luuCuoi();luuCuoi=null;const f=dangMo;dangMo=null;hop.replaceChildren();if(f&&f.isConnected)f.focus({preventScroll:true})});return hop};
const nutDong=()=>{const b=el('button','hcd-dong');b.type='button';b.setAttribute('aria-label',t('Đóng','Close'));b.innerHTML=DONG;b.onclick=()=>hop.close();return b};
const trangHC=EN?'/en/passport/':'/ho-chieu/',oHoChieu=location.pathname===trangHC;
// Thẻ của một dấu. dong: vừa đóng xong nên có hiệu ứng
const the=(k,dong)=>{const x=H.tim(k);if(!x){hop.close();return}
  const san=el('div','hcd-san'+(dong&&!it()?' hcd-moi':'')),d=el('div','hcd-dau');d.innerHTML=conDau(x);const meo=el('img','hcd-meo');meo.src=H.goc+'/anh/meo-sieu-quay.webp';meo.width=720;meo.height=707;meo.alt='';
  const n=H.doc().dau.length,h=el('h2','',L([x.ten,x.en]));h.id='hcd-ten';h.tabIndex=-1;
  san.append(d,meo,el('p','hcd-loi',dong?n===1?t('Dấu đầu tiên của bạn!','Your very first stamp!'):t('Đóng dấu xong! Dấu thứ '+n+'.','Stamped! That makes '+n+'.'):t('Bạn đã tới đây ngày ','You were here on ')+ngay(x.ngay,1)),h);
  const than=el('div','hcd-than'),bao=hongLuu();if(bao)than.append(bao);
  // Chấm sao
  const ks=el('div','hcd-sao'),chuS=el('span','hcd-chu',CHU_SAO[x.sao]);ks.setAttribute('role','radiogroup');ks.setAttribute('aria-label',t('Chấm sao','Your rating'));
  const veSao=()=>{const s=H.tim(k).sao;[...ks.querySelectorAll('button')].forEach((b,i)=>{b.classList.toggle('co',i<s);b.setAttribute('aria-checked',i+1===s);b.tabIndex=i+1===(s||1)?0:-1});chuS.textContent=CHU_SAO[s]};
  for(let i=1;i<=5;i++){const b=el('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',i+' '+t('sao, ','stars, ')+CHU_SAO[i]);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SAO}"/></svg>`;
    b.onclick=()=>{H.doiDau(k,{sao:H.tim(k).sao===i?0:i});veSao()};b.onkeydown=e=>{const v={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!v)return;e.preventDefault();const z=Math.min(5,Math.max(1,(H.tim(k).sao||0)+v));H.doiDau(k,{sao:z});veSao();ks.children[z-1].focus()};ks.append(b)}
  ks.append(chuS);
  // Cảm nhận: tự lưu khi gõ
  const nl=el('label','hcd-ghi'),ta=el('textarea');ta.rows=2;ta.maxLength=600;ta.value=x.ghi;ta.placeholder=NOP;nl.append(el('span','',t('Cảm nhận','Your note')),ta);let hen=0;const luu=()=>{clearTimeout(hen);const y=H.tim(k);if(y&&y.ghi!==ta.value.trim())H.doiDau(k,{ghi:ta.value})};ta.oninput=()=>{clearTimeout(hen);hen=setTimeout(luu,500)};ta.onblur=luu;
  luuCuoi=luu;
  // Ngày đi, sửa được khi đóng dấu trễ
  const ng=el('label','hcd-ngay'),ni=el('input');ni.type='date';ni.value=x.ngay;ni.max=H.homNay();ni.min='2020-01-01';ni.onchange=()=>{if(!ni.value||ni.value>H.homNay()){ni.value=H.tim(k).ngay;return}H.doiDau(k,{ngay:ni.value,...(ni.value!==x.ngay?{vang:false}:{})});d.innerHTML=conDau(H.tim(k))};ng.append(el('span','',t('Ngày đi','Date')),ni);
  than.append(ks,nl,ng,linkGM(k));
  // Dấu vàng: chỉ hỏi vị trí khi bấm, so trên máy, không lưu tọa độ
  if(x.td&&!x.vang&&SO_NGAY(x)===0){const v=el('div','hcd-vang'),b=el('button','',t('Tôi đang ở đây, đổi lấy dấu vàng','I’m here now, make it gold'));b.type='button';const p=el('p','',t('Máy bạn so vị trí một lần rồi quên ngay, không gửi đi đâu.','Your phone checks your location once, then forgets it. Nothing is sent.'));p.setAttribute('aria-live','polite');
    // Trình duyệt không trả lời gì thì sau 15 giây báo và cho bấm lại; trả lời muộn vẫn dùng (như gan-ban.js)
    let lan=0,roi=true,hen=0;
    b.onclick=()=>{b.disabled=true;clearTimeout(hen);roi=false;const l=++lan,het=()=>{roi=true;clearTimeout(hen)},xong=c=>{b.disabled=false;p.textContent=c},thuong=t(' Dấu thường vẫn được tính.',' Your regular stamp still counts.');
      if(!navigator.geolocation)return xong(t('Trình duyệt này không xem được vị trí.','This browser can’t read your location.')+thuong);p.textContent=t('Đang tìm vị trí...','Finding you...');
      hen=setTimeout(()=>xong(t('Trình duyệt chưa trả lời. Nếu thấy ô hỏi vị trí, bạn chọn Cho phép. Nếu không thấy, hãy mở trang này bằng Chrome hoặc Safari rồi bấm lại.','Your browser hasn’t answered yet. If it’s asking about your location, tap Allow. If not, open this page in Chrome or Safari and tap again.')+thuong),15000);
      navigator.geolocation.getCurrentPosition(q=>{if(roi)return;het();const c=H.cach([q.coords.latitude,q.coords.longitude],x.td),ngoai=c-Math.min(q.coords.accuracy||0,200);
        if(ngoai<=H.tam(x)){H.doiDau(k,{vang:true});if(!hop.open||!v.isConnected)return;v.replaceChildren(el('p','hcd-duoc',t('Có mặt tại chỗ, dấu của bạn thành dấu vàng!','You’re on the spot, so your stamp is gold!')));d.innerHTML=conDau(H.tim(k));d.classList.remove('lai');void d.offsetWidth;d.classList.add('lai');no(d,14,130);keu(THUD)}
        else xong(t('Bạn đang cách nơi này khoảng ','You are about ')+(c<950?Math.max(50,Math.round(c/50)*50)+' m':(c/1000).toLocaleString(EN?'en':'vi',{maximumFractionDigits:c<1e4?1:0})+' km')+t('.',' away.')+thuong)},
        e=>{if(roi||l!==lan)return;het();xong((e.code===1?t('Bạn chưa cho phép xem vị trí.','Location access is off.'):t('Chưa tìm được vị trí.','Couldn’t find your location.'))+thuong)},{enableHighAccuracy:true,maximumAge:30000,timeout:12000})};
    v.append(b,p);than.append(v)}
  const cuoi=el('div','hcd-cuoi'),ok=el('button','nut',t('Xong','Done'));ok.type='button';ok.onclick=()=>hop.close();cuoi.append(ok);
  if(!oHoChieu){const a=el('a','nut sang',t('Xem hộ chiếu','See my passport'));a.href=trangHC;a.onclick=luu;cuoi.append(a)}
  const xoa=el('button','hcd-xoa',t('Bỏ dấu này','Remove this stamp'));xoa.type='button';xoa.onclick=()=>{luu();luuCuoi=null;const cu=H.tim(k);H.boDau(k);
    const p=el('div','hcd-bo'),lai=el('button','nut',t('Lấy lại dấu','Put it back')),thoi=el('button','nut sang',t('Đóng','Close'));lai.type=thoi.type='button';lai.onclick=()=>{const o=H.doc();o.dau.push(cu);H.ghi(o);the(k)};thoi.onclick=()=>hop.close();const g2=el('div','hcd-cuoi');g2.append(lai,thoi);p.append(el('h2','',t('Đã bỏ dấu','Stamp removed')),el('p','',L([cu.ten,cu.en])+(cu.ghi?t(', cùng cảm nhận bạn đã viết.',', along with your note.'):'')),g2);hop.replaceChildren(nutDong(),p);lai.focus()};
  than.append(cuoi,xoa);hop.replaceChildren(nutDong(),san,than);hop.scrollTop=0;h.focus({preventScroll:true});
  if(dong){keu(THUD);setTimeout(()=>{if(san.isConnected)no(d,n%5===0?26:16,n%5===0?190:150)},it()?0:330)}};
// Màn lên sao: huy chương hiện ra, từng sao nảy vào, mèo reo
const thang=(ds,k)=>{const[x,...con]=ds,m=el('div','hcd-thang'+(it()?' yen':'')),tia=el('div','tia');tia.setAttribute('aria-hidden','true');
  const o=el('div','hcd-hh');o.innerHTML=huyHieu(x.hinh,x.sao);const s=el('div','hcd-ba');s.innerHTML=[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=x.sao?i<=x.cu?'co cu':'co':''}" style="--i:${i-x.cu}"><path d="${SAO}"/></svg>`).join('');s.setAttribute('role','img');s.setAttribute('aria-label',x.sao+t(' trên 3 sao',' of 3 stars'));
  const h=el('h2','',L(x.ten));h.id='hcd-ten';h.tabIndex=-1;const meo=el('img','hcd-meo');meo.src=H.goc+'/anh/meo-sieu-quay.webp';meo.width=720;meo.height=707;meo.alt='';
  const b=el('button','nut vang',con.length?t('Còn nữa nè','There’s more'):t('Tiếp tục','Continue'));b.type='button';b.onclick=()=>con.length?thang(con,k):the(k,false);
  m.append(tia,s,o,meo,el('p','hcd-loi',x.cu?t('Thêm sao mới!','Another star!'):t('Huy chương mới!','New medal!')),h,el('p','',H.yeu(x,x.moc[x.sao-1])+'.'));
  if(x.tiep)m.append(el('p','hcd-tiep',t('Sao tiếp theo: ','Next star: ')+H.yeu(x,x.tiep)));m.append(b);hop.replaceChildren(nutDong(),m);hop.scrollTop=0;h.focus({preventScroll:true});
  keu(LEN(x.sao-x.cu));for(let i=x.cu+1;i<=x.sao;i++)setTimeout(()=>{if(m.isConnected)no(s.children[i-1],i===3?22:10,i===3?170:90)},350+(i-x.cu)*380)};
// truoc: danh sách dấu trước khi đóng; null là mở dấu cũ để sửa
const hien=(k,truoc)=>{const h=khung();dangMo=dangMo||document.activeElement;if(!h.open)h.showModal();the(k,!!truoc);if(!truoc)return;
  const m=moi(truoc,H.doc().dau);if(m.length){const san=h.querySelector('.hcd-san');const di=()=>{if(san.isConnected&&h.open)thang(m,k)};const hen=setTimeout(di,it()?0:1500);san.addEventListener('click',()=>{clearTimeout(hen);di()},{once:true});h.classList.add('cho');setTimeout(()=>h.classList.remove('cho'),1500)}};
const cach=(a,b)=>Math.hypot((a[0]-b[0])*110600,(a[1]-b[1])*109350); // mét
const tam=x=>({'thao-cam-vien':450,'cu-chi':1800,'can-gio':3000,'vung-tau':9000,'con-dao':12000})[x.k]||300; // mét: nơi rộng thì vòng rộng hơn
Object.assign(H,{hien,HuyChuong,huyHieu,saoHang,conDau,ngay,cach,tam,SAO,MD,no,keu,net:()=>hinh,el,L,CHU_SAO,hongLuu,THUD});
})(globalThis);
