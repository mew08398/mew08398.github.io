'use strict';
(()=>{
const $=id=>document.getElementById(id),{pad,dateString,now,lunar,chi}=Lich;
const short=d=>d.split('-').reverse().join('/'),first='1900-01-01',last='2099-12-31';
const dateOf=iso=>new Date(iso+'T00:00:00Z');
const move=(s,n)=>dateString(new Date(+dateOf(s)+86400000*n));
const get=s=>lunar(...s.split('-').map(Number));
const formatHour=h=>pad(h.from)+'h–'+pad(h.to)+'h';
const sampleBirth={date:'1992-01-17',time:'11:00'};
const hourIndexAt=time=>time===''?'':String(Math.floor((Number(time.slice(0,2))+1)/2)%12);
const weekdays='Chủ nhật|Thứ hai|Thứ ba|Thứ tư|Thứ năm|Thứ sáu|Thứ bảy'.split('|');
let clock=now(),selected=clock.iso,good=true,follow=true;
function render(){
 NepNha.sync(selected);
 const l=get(selected),[y,m,d]=selected.split('-'),isToday=selected===clock.iso;
 $('before').disabled=selected===first;$('after').disabled=selected===last;
 $('clock').textContent=clock.time;
 $('dateInfo').innerHTML='<div class="dates"><div><small>DƯƠNG LỊCH</small><strong>'+d+'</strong><span>'+weekdays[dateOf(selected).getUTCDay()]+' · '+m+'/'+y+'</span></div><div><small>ÂM LỊCH</small><strong>'+pad(l.day)+'</strong><span>Tháng '+l.month+(l.leap?' nhuận':'')+' · '+l.yearName+'</span></div></div>'+
 '<div class="stamp '+(l.good?'bright':'dim')+'">✦ &nbsp;'+(l.good?'Ngày hoàng đạo':'Ngày hắc đạo')+' · '+l.spirit+'</div>'+
 '<p class="can">Ngày <b>'+l.dayName+'</b> · Tháng <b>'+l.monthName+'</b> · Năm <b>'+l.yearName+'</b></p>';
 const hourIndex=Math.floor((clock.hour+1)/2)%12;
 const current=clock.hour===23?get(move(clock.iso,1)).hours[0]:get(clock.iso).hours[hourIndex];
 $('present').textContent=isToday?'Giờ '+current.name+' · '+(current.good?'Hoàng đạo':'Hắc đạo'):short(selected);
 $('lucky').setAttribute('aria-pressed',good);$('unlucky').setAttribute('aria-pressed',!good);
 $('hours').className=good?'bright':'dim';
 $('hours').innerHTML=l.hours.filter(h=>h.good===good).map(h=>{
    const active=(clock.hour===23?move(clock.iso,1):clock.iso)===selected&&h.name===current.name;
    return '<div'+(active?' class="activeHour" aria-current="time"':'')+'><b>'+h.name+'</b><span>'+formatHour(h)+'</span></div>';
 }).join('');
}
NepNha.select=select;
function select(s,live=false){if(s<first||s>last)return;selected=s;follow=live;render()}
$('before').onclick=()=>select(move(selected,-1));$('after').onclick=()=>select(move(selected,1));
$('today').onclick=()=>select(now().iso,true);
$('lucky').onclick=()=>{good=true;render()};$('unlucky').onclick=()=>{good=false;render()};
function tick(){const next=now();if(next.time!==clock.time||next.iso!==clock.iso){clock=next;if(follow)selected=clock.iso;render()}}
setInterval(tick,15000);document.addEventListener('visibilitychange',tick);
const dialog=document.querySelector('dialog');
for(let m=1;m<=12;m++)$('month').add(new Option('Tháng '+m,m));
for(let y=1900;y<=2099;y++)$('year').add(new Option(y,y));
function grid(){
 const y=+$('year').value,m=+$('month').value;
 $('prevM').disabled=y===1900&&m===1;$('nextM').disabled=y===2099&&m===12;
 let html='T2 T3 T4 T5 T6 T7 CN'.split(' ').map(t=>'<b>'+t+'</b>').join('');
 const blank=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7;
 html+='<span></span>'.repeat(blank);
 for(let d=1;d<=new Date(Date.UTC(y,m,0)).getUTCDate();d++){
  const s=y+'-'+pad(m)+'-'+pad(d),l=get(s);
  html+='<button data-date="'+s+'" class="'+(l.good?'ok':'bad')+(s===clock.iso?' today':'')+'" aria-pressed="'+(s===selected)+'" aria-label="'+short(s)+', âm '+l.day+'/'+l.month+(l.leap?' nhuận':'')+', '+(l.good?'hoàng đạo':'hắc đạo')+'">'+d+'<small>'+l.day+(l.day===1||d===1?'/'+l.month+(l.leap?'N':''):'')+'</small></button>';
 }
 $('grid').innerHTML=html;
}
function shift(n){const d=new Date(Date.UTC(+$('year').value,+$('month').value-1+n,1));$('year').value=d.getUTCFullYear();$('month').value=d.getUTCMonth()+1;grid()}
$('browse').onclick=()=>{const [y,m]=selected.split('-');$('year').value=y;$('month').value=+m;grid();dialog.showModal()};
$('close').onclick=()=>dialog.close();$('month').onchange=$('year').onchange=grid;
$('prevM').onclick=()=>shift(-1);$('nextM').onclick=()=>shift(1);
$('grid').onclick=e=>{const b=e.target.closest('button');if(b){select(b.dataset.date);dialog.close()}};
$('now').onclick=()=>{select(now().iso,true);dialog.close()};
render();
get(selected).hours.forEach((h,i)=>$('bornAt').add(new Option(h.name+' · '+formatHour(h),i)));
const buttons=[...document.querySelectorAll('[data-mode]')];
let mode='birth',picture=null,version=0,tone=0;
const canvas=$('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
const clearResult=()=>{$('out').hidden=true;$('out').replaceChildren();$('error').textContent=''};
function resetPhoto(){
 version++;picture?.close?.();picture=null;canvas.width=canvas.height=1;
 $('camera').value=$('file').value='';$('studio').hidden=true;clearResult();
}
// Mỗi mẫu gồm ba chỉ số theo thứ tự Tâm đạo, Trí đạo, Sinh đạo.
// Cùng một bộ nét cho hình chọn nhanh, hình chỉnh tay và kết quả.
const samples=[
 [[0,0,0],'Hai nét thẳng'],[[1,1,1],'Cong nhẹ'],[[2,2,2],'Cong rõ'],
 [[2,0,1],'Tâm đạo cong'],[[0,2,1],'Trí đạo dốc'],[[1,0,2],'Sinh đạo rộng']
];
const strokes=[
 ['M69 99 L145 95','M63 88 Q98 109 144 95','M57 71 Q78 116 144 95'],
 ['M47 109 L140 113','M47 109 Q98 110 137 132','M47 109 Q100 113 124 155'],
 ['M46 115 Q72 139 66 180','M46 115 Q94 130 86 185','M46 115 C91 121 116 157 99 188']
];
function hand(lines){
 return '<svg class="handDrawing" viewBox="0 0 164 208" aria-hidden="true" focusable="false">'+
 '<path fill="#fff0da" stroke="#946349" stroke-width="2" stroke-linejoin="round" d="M65 202 C64 181 42 179 30 151 L7 112 C-1 96 14 91 25 104 L40 120 Q45 124 43 108 L36 34 C34 16 53 14 56 31 L64 75 Q66 79 67 74 L65 16 C65 1 85 0 86 16 L90 72 Q92 77 94 72 L98 26 C99 10 119 13 118 30 L116 81 Q118 85 120 80 L129 50 C133 36 150 39 148 55 L148 108 C148 152 136 165 128 180 Q123 189 125 202 Q96 208 65 202Z"/>'+
 '<path fill="#eab68a" opacity=".35" d="M8 102Q8 103 33 137 Q52 172 75 180 L75 202L66 201C64 181 42 179 30 151L8 112Q5 105 8 102M146 82Q145 142 119 172L113 203L124 201Q123 189 127 180C136 165 148 152 147 107Z"/>'+
 '<g fill="none" stroke-linecap="round"><path stroke="#d09878" stroke-width="1.6" d="M45 52l9-1m19-9h9m19 8 9 1m23 17 8 1M23 121l6-4M71 191q22 5 44 0"/>'+
 lines.map((n,i)=>'<path class="stroke'+i+'" stroke-width="5.2" d="'+strokes[i][n]+'"/>').join('')+'</g></svg>';
}
let handLines=[1,1,1];
const palmBox=$('palm'),gallery=$('palmGallery'),editor=$('palmEdit'),reading=$('palmReading');
function palmView(view,focus=true){
 const title=$('palmTitle');
 title.textContent=view===gallery?'Chọn mẫu chỉ tay':view===editor?'Ghép 3 đường chỉ tay':'Lời luận chỉ tay';
 for(const panel of [gallery,editor,reading])panel.hidden=panel!==view;
 if(view!==reading)reading.replaceChildren();
 if(focus){title.focus({preventScroll:true});palmBox.scrollIntoView({block:'start'})}
}
function startHand(focus=false){
 handLines=[1,1,1];
 palmView(gallery,focus);
}
$('flipHand').onclick=()=>{
 const flipped=palmBox.classList.toggle('mirror');
 $('flipHand').setAttribute('aria-pressed',String(flipped));
};
function describeHand(lines){
 return lines.map((n,i)=>Mew.palm[i][0]+' '+Mew.shapes[i][n].toLowerCase()).join(', ');
}
function showHand(){
 const data=Mew.palmReport(handLines);
 const match=samples.findIndex(([values])=>values.every((x,i)=>x===handLines[i]));
 reading.innerHTML='<div class="handSummary">'+hand(handLines)+'<div><small>'+
  (match<0?'MẪU TỰ GHÉP':'MẪU 0'+(match+1))+' · XEM VUI</small><h4>'+data.title+'</h4><p>'+data.summary+'</p></div></div>'+
  '<div class="palmActions"><button type="button" class="secondary" id="otherHand">← Chọn mẫu khác</button><button type="button" class="link" id="editHand">Chỉnh từng đường</button></div>'+
  '<div class="handNotes">'+data.sections.join('')+'</div>'+data.more+
  '<button type="button" class="link" id="againHand">↑ Xem lại 6 mẫu</button>';
 $('otherHand').onclick=$('againHand').onclick=()=>startHand(true);
 $('editHand').onclick=editHand;
 palmView(reading);
}
function refreshHand(){
 $('handPreview').innerHTML=hand(handLines);
 for(const b of $('lineOptions').querySelectorAll('button')){
  b.setAttribute('aria-pressed',String(handLines[+b.dataset.line]===+b.dataset.shape));
 }
}
function editHand(){refreshHand();palmView(editor)}
function buildHands(){
 $('palmOptions').innerHTML=samples.map(([lines,label],i)=>
  '<button type="button" data-sample="'+i+'" aria-label="Mẫu '+(i+1)+', '+describeHand(lines)+'"><span>0'+(i+1)+'</span>'+hand(lines)+'<strong>'+label+'</strong></button>').join('');
 $('palmOptions').onclick=e=>{
  const b=e.target.closest('button[data-sample]');
  if(!b)return;
  handLines=samples[+b.dataset.sample][0].slice();
  showHand();
 };
 $('lineOptions').innerHTML=Mew.palm.map(([name,where],i)=>
  '<div role="group" aria-label="'+name+'"><b class="ink'+i+'">'+name+'</b> <small>'+where+'</small><div>'+
  Mew.shapes[i].map((shape,n)=>'<button type="button" data-line="'+i+'" data-shape="'+n+'">'+shape+'</button>').join('')+'</div></div>').join('');
 $('lineOptions').onclick=e=>{
  const b=e.target.closest('button[data-line]');
  if(!b)return;
  handLines[+b.dataset.line]=+b.dataset.shape;refreshHand();
 };
 $('composeHand').onclick=editHand;
 $('showHand').onclick=showHand;
 $('cancelHand').onclick=()=>startHand(true);
}
buildHands();
function choose(m){
 if(m===mode)return;
 resetPhoto();mode=m;buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));
 $('birth').hidden=m!=='birth';$('photos').hidden=m!=='face';
 palmBox.hidden=m!=='palm';$('photoPrivacy').hidden=m==='palm';
 if(m==='palm'){startHand();return}
 if(m==='birth')return;
 $('photoTitle').textContent='Tướng số qua chân dung';
 $('photoDesc').textContent='Chụp chân dung rồi chọn vầng trán, ánh mắt hoặc nụ cười. Mew ghép chủ đề với sắc màu của cả ảnh để gợi chuyện, không suy đoán con người qua đường nét.';
 $('camera').setAttribute('capture','user');
 $('focusLabel').textContent='Chọn nét muốn tìm hiểu';
 $('focus').replaceChildren();Mew.face.forEach(([name],i)=>$('focus').add(new Option(name,i)));
 cue();
}
buttons.forEach(b=>b.onclick=()=>choose(b.dataset.mode));
function palmLink(){if(globalThis.location?.hash==='#chi-tay')choose('palm')}
addEventListener('hashchange',palmLink);palmLink();
document.querySelector('a[href="#chi-tay"]').onclick=()=>choose('palm');
function result(data){
 const el=$('out');
 el.innerHTML='<div class="over">✦ &nbsp; GÓC CHIÊM NGHIỆM &nbsp; ✦</div><h2>'+data.title+'</h2><p>'+data.subtitle+'</p>'+
 '<div class="stats">'+data.stats.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>'+
 data.deep+(data.parts.length?'<div class="cards">'+data.parts.map((p,i)=>'<article><h3><span>✧</span> '+Mew.subjects[i]+'</h3><p>'+p+'</p></article>').join('')+'</div>':'')+
 '<p class="basis">'+data.basis+'</p><p class="fine">Xem vui để tự suy ngẫm. Không dùng kết quả để chẩn đoán bệnh hay quyết định đầu tư.</p><button id="reset" class="secondary">Xóa dữ liệu &amp; xem lại</button>';
 el.hidden=false;$('error').textContent='';el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
 $('reset').onclick=()=>{resetPhoto();$('birth').reset();$('xem').scrollIntoView()};
}
$('birth').oninput=clearResult;
$('birth').onsubmit=e=>{e.preventDefault();showBirth()};
function showBirth(viewYear){
 clearResult();
 const [d,m,y]=['dd','mm','yyyy'].map(id=>$(id).value.trim());
 const s=y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<first||s>now().iso||!Number.isFinite(+dateOf(s))||Lich.dateString(dateOf(s))!==s){
  $('error').textContent='Hãy nhập ngày có thật từ 01/01/1900 đến hôm nay, với năm đủ 4 chữ số.';return}
 result(Mew.birth(s,$('bornAt').value,now().iso));
 BanSo.mount($('out'),s,$('bornAt').value,$('tvSex').value,viewYear);
}
function openBirth(iso,time,year,sample){
 choose('birth');
 const [y,m,d]=iso.split('-');
 $('dd').value=d;$('mm').value=m;$('yyyy').value=y;
 $('bornAt').value=hourIndexAt(time);
 $('tvSex').value=sample?'m':'';
 showBirth(year);
}
$('example').onclick=()=>openBirth(sampleBirth.date,sampleBirth.time,undefined,true);
$('snap').onclick=()=>$('camera').click();$('pick').onclick=()=>$('file').click();
$('clearImg').onclick=resetPhoto;
function palette(){
 const {width:w,height:h}=canvas,px=ctx.getImageData(0,0,w,h).data;
 // Màu nổi bật trong khung hình. Không phát hiện hay đo khuôn mặt.
 const votes=[0,0,0,0,0];
 for(let i=0;i<px.length;i+=4*13){
  const r=px[i],g=px[i+1],b=px[i+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b);
  if(px[i+3]<80)continue;
  const n=hi-lo<24?(hi<105?2:0):g===hi?1:b===hi?2:(g-lo)<.36*(hi-lo)?3:4;
  votes[n]+=1+(hi-lo)/80;
 }
 return votes.indexOf(Math.max(...votes));
}
function cue(){
 clearResult();
 const i=+$('focus').value;
 $('cue').textContent='Chủ đề gợi mở về '+Mew.face[i][1]+'. Tông màu ảnh có thể thay đổi theo ánh sáng và phông nền.';
}
$('focus').onchange=cue;
$('file').onchange=$('camera').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 resetPhoto();const token=version;
 if(f.size>20*1024*1024||!/^image\/(jpeg|png|webp|avif|heic|heif|bmp|gif)$/i.test(f.type)){
  $('error').textContent='Hãy dùng ảnh JPEG, PNG hoặc WebP không quá 20 MB.';return}
 $('error').textContent='Đang mở ảnh trên máy…';
 try{
  let pic;
  if(typeof createImageBitmap==='function')pic=await createImageBitmap(f,{imageOrientation:'from-image'});
  else{const url=URL.createObjectURL(f);try{pic=new Image();pic.src=url;await pic.decode()}finally{URL.revokeObjectURL(url)}}
  if(version!==token){pic.close?.();return}
  if(pic.width<40||pic.height<40||pic.width*pic.height>80000000||Math.max(pic.width/pic.height,pic.height/pic.width)>4){pic.close?.();throw Error()}
  const ratio=Math.min(1,1000/Math.max(pic.width,pic.height));
  canvas.width=Math.round(pic.width*ratio);canvas.height=Math.round(pic.height*ratio);picture=pic;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(pic,0,0,canvas.width,canvas.height);
  $('studio').hidden=false;
  tone=palette();cue();$('studio').scrollIntoView({block:'nearest'});
 }catch{if(token===version){resetPhoto();$('error').textContent='Không đọc được ảnh. Hãy dùng ảnh JPEG hoặc PNG rõ nét, không quá dài hoặc quá lớn.'}}
};
$('interpret').onclick=()=>{
 if(picture&&mode==='face')result(Mew.photo(+$('focus').value,tone));
};
// Tìm mùng một kế tiếp bằng cách tiến 30 ngày rồi lùi về đầu tháng.
// Một tháng âm lịch có 29 hoặc 30 ngày, bao gồm cả tháng nhuận.
function monthsOf(y){
 const date=new Date(Date.UTC(y,0,20));
 const read=()=>lunar(date.getUTCFullYear(),date.getUTCMonth()+1,date.getUTCDate());
 const advance=n=>date.setUTCDate(date.getUTCDate()+n);
 advance(1-read().day);
 const months=[];
 for(let i=0;i<17;i++){
  const l=read();
  if(l.year>y)break;
  if(l.year===y)months.push({...l,start:dateString(date)});
  advance(30);
  advance(1-read().day);
  if(l.year===y)months.at(-1).end=move(dateString(date),-1);
 }
 return months;
}
const monthlyNotes=[
 [
  'Giữ một khoảng nghỉ sau những ngày bận rộn.',
  'Kiểm tra các khoản tự động gia hạn trước khi trả phí.',
  'Nếu tin nhắn dễ gây hiểu lầm, hãy hẹn nói chuyện trực tiếp.',
  'Thống nhất lịch thăm hỏi trước khi nhận thêm lời mời.',
  'Dành một buổi cho hoạt động ngoài trời bạn yêu thích.',
  'Trước khi mua món đồ lớn, tính cả chi phí sử dụng về sau.',
  'Đừng vội suy đoán khi người kia trả lời chậm.',
  'Hỏi người thân xem việc nhà nào cần được chia sẻ.',
  'Để ý những hôm làm việc muộn khiến bạn bỏ mất giờ nghỉ.',
  'Đọc kỹ điều khoản và ngày đến hạn trước khi ký cam kết.',
  'Nói rõ điều bạn mong đợi thay vì chờ người khác tự hiểu.',
  'Chọn một buổi cả nhà có thể trò chuyện mà không bị điện thoại làm phiền.'
 ],[
  'Sắp xếp giờ vui chơi xen kẽ thời gian học.',
  'Phân biệt món đồ đang cần với món chỉ muốn thử.',
  'Nếu bạn bè hiểu lầm, hãy kể lại sự việc bằng lời của mình.',
  'Thống nhất với người thân một việc nhà vừa sức.',
  'Tìm trò vận động bạn thích để chơi cùng bạn bè.',
  'Hỏi người lớn trước khi mua hàng trong trò chơi.',
  'Tôn trọng khi một người bạn nói rằng họ cần yên tĩnh.',
  'Kể cho gia đình nghe điều khiến bạn băn khoăn ở trường.',
  'Để dành thời gian thư giãn sau một ngày bận rộn.',
  'Đặt một mục tiêu tiết kiệm nhỏ và ghi lại tiến độ.',
  'Nếu bị trêu chọc, hãy tìm một người lớn mà bạn tin cậy.',
  'Rủ người thân cùng thực hiện một sở thích của bạn.'
 ],[
  'Để ý dấu hiệu bé đã mệt khi đi chơi xa.',
  'Xem lại đồ dùng còn phù hợp trước khi mua thêm cho bé.',
  'Dành thời gian đáp lại âm thanh và cử chỉ của bé.',
  'Thống nhất người trông bé trước các buổi gặp mặt.',
  'Chọn hoạt động vui chơi phù hợp với khả năng của bé.',
  'Dự trù những vật dụng cần thay khi bé lớn hơn.',
  'Để bé làm quen dần với người và nơi mới.',
  'Chia sẻ lịch sinh hoạt của bé với người chăm sóc.',
  'Chừa khoảng yên tĩnh sau các hoạt động đông người.',
  'Rà lại các khoản chi lặp lại cho đồ dùng của bé.',
  'Chú ý khi bé quay mặt đi hoặc muốn nghỉ chơi.',
  'Luân phiên trò chuyện, đọc sách hoặc hát cho bé nghe.'
 ]
];
function renderYear(y,a,best,groups){
 const months=monthsOf(y),l=months[0],band=a<6?2:a<18?1:0;
 const note=band?best[band===2?3:4]:Dao.image(y)[1];
 $('ageReflection').innerHTML='<b>'+l.yearName+' '+y+' · '+l.nap+'</b><p>'+note+'</p>'+
  '<p class="ageFocus">Điểm nổi bật · '+best[0]+(band?'':' — '+best[5])+'</p>';
 const leap=months.find(m=>m.leap);
 $('monthHeading').textContent='Lưu ý '+months.length+' tháng âm lịch'+(leap?' · Nhuận tháng '+leap.month:'');
 $('yearRange').textContent=short(l.start)+' – '+short(months.at(-1).end)+' · Giờ Việt Nam'+(y>2099?' · Lịch xa, ngày và tháng nhuận là ước tính':'');
 const list=months.map(m=>{
  const k=(m.month-1+l.animal+a%4)%12;
  const subject=m.leap?'Nhìn lại':groups[k%4][0];
  const advice=m.leap?(band?'Cùng gia đình xem lại lịch học, chơi và nghỉ trong tháng vừa qua.':'Dành thời gian hoàn tất việc còn dở trước khi nhận thêm việc mới.'):monthlyNotes[band][k];
  const label=m.month===1?'Giêng':m.month===12?'Chạp':m.month;
  return '<li><b>Tháng '+label+(m.leap?' nhuận':'')+' · '+m.monthName+'</b><small>Từ '+short(m.start)+'</small><p><strong>'+subject+'</strong> · '+advice+'</p></li>';
 });
 $('firstMonths').innerHTML=list.slice(0,3).join('');
 $('laterMonths').innerHTML=list.slice(3).join('');
 $('moreMonths').textContent='Xem '+(months.length-3)+' tháng còn lại';
}
// Điểm giải trí do Mew thiết kế. Mỗi cột có hai chu kỳ để chuyển tiếp êm giữa các tuổi.
function setupAge(){
 const age=$('ageSlide'),year=$('ageYear'),minus=$('ageMinus'),plus=$('agePlus');
 const groups=[
  ['Sức khỏe',12,31,'Cùng bé chơi một trò vận động yêu thích.','Chọn một hoạt động ngoài trời mà bạn thấy vui.','Tuần này, hoạt động nào giúp bạn cảm thấy thư thái nhất?'],
  ['Tài chính',17,29,'Cùng bé chơi trò đổi món ở cửa hàng tưởng tượng.','Bạn muốn để dành tiền cho món đồ nhỏ nào?','Khoản chi nào gần đây mang lại cho bạn nhiều niềm vui nhất?'],
  ['Tình cảm',9,23,'Hãy đáp lại nụ cười hoặc tiếng gọi của bé.','Nói một lời cảm ơn với người bạn quý mến.','Có ai mà bạn muốn chủ động hỏi thăm hôm nay?'],
  ['Gia đình',15,37,'Dành vài phút cùng bé nghe một câu chuyện.','Kể cho người thân một điều vui trong ngày.','Kỷ niệm gia đình nào bạn muốn cùng người thân ôn lại?']
 ];
 const bars=$('ageBars');
 bars.innerHTML=groups.map(([name],i)=>'<div class="ageCol"><strong></strong><svg viewBox="0 0 50 100" preserveAspectRatio="none" aria-hidden="true"><rect width="50" height="100" rx="5" fill="#ffffff12"/><rect class="ageFill" width="50" rx="5"/></svg><b>'+name+'</b></div>').join('');
 const cols=[...bars.children];
 const born=$('ageDate'),time=$('ageTime'),today=$('ageToday'),chart=$('ageChartLink');
 const current=get(now().iso).year;
 born.max=now().iso;
 let base,example,offset=1;
 const target=()=>base+Number(age.value)-offset;
 function setYear(y){
  age.value=String(Math.min(120,Math.max(offset,y-base+offset)));
 }
 function setBase(y){
  base=y;year.value=String(y);setYear(current);
  $('monthDetail').open=false;
 }
 function units(n){
  const y=target();
  offset=n;
  age.min=String(n);
  $('ageMu').setAttribute('aria-pressed',String(n===1));
  $('ageZero').setAttribute('aria-pressed',String(n===0));
  $('ageLower').textContent=String(n);
  setYear(y);draw();
 }
 const wave=(x,period)=>Math.sin(2*Math.PI*x/period);
 function draw(){
  const y=target(),a=y-base;
  const name=lunar(y,7,1).yearName;
  const valid=year.value===String(base);
  const label=(a+offset)+(offset?' tuổi mụ':' tuổi');
  $('ageError').textContent=!valid?'Nhập năm âm lịch từ 1899 đến '+current+'. Đang dùng năm '+base+'.':
   (example?'Mẫu · ':'Sinh năm ')+lunar(base,7,1).yearName+' '+base+(example?' · '+short(born.value)+' · '+time.value+' (giờ '+chi[+hourIndexAt(time.value)]+')':'');
  $('ageDisplay').textContent=label;
  $('ageCaption').textContent=name+' '+y;
  age.setAttribute('aria-valuetext',label+', năm '+name+' '+y);
  minus.disabled=a===0;plus.disabled=Number(age.value)===120;
  today.disabled=!valid||current-base+offset>120;
  const scores=groups.map(([,fast,slow],i)=>{
   const t=a+(base-1900)*(i+2)+i*7;
   const points=Math.round(71+17*wave(t,fast)+11*wave(t+4,slow));
   const col=cols[i],fill=col.querySelector('.ageFill');
   fill.setAttribute('y',100-points);fill.setAttribute('height',points);
   const num=(points/10).toFixed(1).replace('.',',');
   col.querySelector('strong').textContent=num;
   col.setAttribute('role','img');
   col.setAttribute('aria-label',groups[i][0]+' '+num+' trên 10');
   return points;
  });
  const best=groups[scores.indexOf(Math.max(...scores))];
  renderYear(y,a,best,groups);
 }
 function updateBirth(){
  chart.disabled=true;
  const info=$('ageDateInfo');
  if(!born.value||born.value<first||born.value>born.max){
   info.textContent='Chọn ngày từ 01/01/1900 đến hôm nay. Biểu đồ vẫn dùng năm '+base+'.';
   draw();return;
  }
  const d=get(born.value),h=hourIndexAt(time.value);
  if(d.year!==base||year.value!==String(base))setBase(d.year);
  const text=short(born.value)+' → '+pad(d.day)+'/'+pad(d.month)+(d.leap?' nhuận':'')+' năm '+d.yearName+' ('+d.year+')';
  if(h===''){
   info.textContent=text+'. Chọn giờ để lập lá số.';
  }else{
   const slot=d.hours[+h],destiny=TuVi.chart(d,+h);
   info.textContent=text+' · Giờ '+slot.name+' ('+formatHour(slot)+') · Mệnh tại '+chi[destiny.menh]+', Thân tại '+chi[destiny.than]+'.';
   chart.disabled=false;
  }
  draw();
 }
 function reset(){
  example=true;born.value=sampleBirth.date;time.value=sampleBirth.time;
  setBase(get(born.value).year);units(1);updateBirth();
 }
 minus.onclick=()=>{age.stepDown();draw()};
 plus.onclick=()=>{age.stepUp();draw()};
 today.onclick=()=>{setYear(current);draw()};
 $('ageMu').onclick=()=>units(1);
 $('ageZero').onclick=()=>units(0);
 age.oninput=draw;
 year.oninput=()=>{
  example=false;born.value='';time.value='';chart.disabled=true;$('ageDateInfo').textContent='';
  if(/^\d{4}$/.test(year.value)&&+year.value>=1899&&+year.value<=current)setBase(+year.value);
  draw();
 };
 born.onchange=time.onchange=()=>{example=false;updateBirth()};
 chart.onclick=()=>{
  updateBirth();
  if(!chart.disabled)openBirth(born.value,time.value,target(),example);
 };
 $('resetAge').onclick=reset;
 addEventListener('pagehide',reset);
 reset();
}
setupAge();
addEventListener('pagehide',()=>{resetPhoto();startHand();$('birth').reset()});
})();
