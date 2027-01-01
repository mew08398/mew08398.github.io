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
function openBirth(iso,time,year,sex){
 choose('birth');
 const [y,m,d]=iso.split('-');
 $('dd').value=d;$('mm').value=m;$('yyyy').value=y;
 $('bornAt').value=hourIndexAt(time);
 $('tvSex').value=sex;
 showBirth(year);
}
$('example').onclick=()=>openBirth(sampleBirth.date,sampleBirth.time,undefined,'m');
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
// Mỗi chủ đề có hai nhóm việc riêng, lần lượt là phát huy và hóa giải.
const dayIdeas=[
 [
  [
   "Chọn một khoảng nghỉ hôm nay để ra ngoài đi dạo theo nhịp bạn thấy thoải mái.",
   "Đặt điện thoại xuống trong bữa ăn tiếp theo và để ý hương vị từng món.",
   "Ghi lại lúc bạn thấy tỉnh táo nhất hôm nay để dành khung giờ đó cho việc cần tập trung.",
   "Dành mười phút cuối ngày cho một việc thư giãn mà bạn thích.",
   "Chọn một bài nhạc yêu thích và vận động nhẹ theo khả năng của bạn.",
   "Hẹn một người bạn cùng đi dạo hoặc trò chuyện ngoài trời.",
   "Nghĩ sẵn một bữa ăn bạn thích và chuẩn bị nguyên liệu cho ngày mai."
  ],
  [
   "Khi xong việc đang làm, rời màn hình vài phút và nhìn ra xa.",
   "Để sẵn một cốc nước trên bàn trước khi bắt đầu công việc.",
   "Chọn giờ kết thúc công việc tối nay và đặt một lời nhắc trên điện thoại.",
   "Dọn bớt đồ trên bàn để có chỗ ngồi và thay đổi tư thế thoải mái.",
   "Dành một khoảng trống giữa hai cuộc hẹn để nghỉ và không phải vội vàng.",
   "Tắt thông báo của một ứng dụng hay làm gián đoạn giờ nghỉ.",
   "Nếu lịch hôm nay đã kín, chọn một việc có thể lùi để giữ được giờ nghỉ."
  ]
 ],
 [
  [
   "Mở lịch sử giao dịch và ghi lại ba khoản chi gần nhất.",
   "Xem lại một khoản chi định kỳ và ghi điều bạn nhận được từ khoản đó.",
   "Viết ra một mục tiêu tiết kiệm nhỏ và số tiền còn thiếu.",
   "So sánh hai phương án di chuyển cho chuyến đi tới, tính cả thời gian và chi phí.",
   "Ghi chi phí ăn uống hôm nay để cuối tuần đối chiếu với dự tính ban đầu.",
   "Tìm một khoản phát sinh gần đây và thêm nó vào bảng chi tiêu tháng.",
   "Trước cuộc hẹn sắp tới, dự tính khoản chi mà bạn thấy thoải mái.",
   "Xem lại lần mua gần nhất khiến bạn hài lòng và ghi lý do món đó đáng tiền."
  ],
  [
   "Kiểm tra ngày gia hạn của một ứng dụng trả phí bạn ít sử dụng.",
   "Ghi tổng giá, gồm cả phí giao hàng, của một món đang định mua.",
   "Chọn một hóa đơn sắp đến hạn và đặt lời nhắc trước ngày thanh toán.",
   "Kiểm tra một hóa đơn mua sắm gần đây xem số lượng và giá có đúng không.",
   "Chọn một món trong giỏ hàng và tự hỏi bạn sẽ dùng nó vào lúc nào.",
   "Lưu lại ảnh hóa đơn và thời hạn bảo hành của một món đồ mới mua.",
   "Nếu nhận đề nghị chuyển tiền gấp, gọi lại qua số quen để xác nhận người nhờ.",
   "Rà lại giỏ hàng và bỏ những món thêm vào chỉ để đủ điều kiện giảm giá."
  ]
 ],
 [
  [
   "Nhắn cho người bạn quý một lời cảm ơn về việc cụ thể họ từng làm.",
   "Hỏi thăm một người lâu rồi bạn chưa gặp bằng một kỷ niệm cả hai cùng nhớ.",
   "Mời người bạn muốn gặp đi cà phê, gợi ý một khung giờ và để họ chọn.",
   "Gửi một lời khen chân thành về nỗ lực mà bạn nhận thấy ở người khác.",
   "Nhớ lại một sở thích của người bạn quý và hỏi gần đây họ còn theo đuổi không.",
   "Nói rõ một điều bạn mong đợi trong lần gặp tới bằng một câu ngắn.",
   "Chia sẻ một bức ảnh hoặc câu chuyện vui khiến bạn nhớ đến ai đó.",
   "Hỏi một người bạn đang bận xem có việc nhỏ nào bạn có thể giúp.",
   "Gửi một lời chúc cho người đang chuẩn bị làm việc quan trọng."
  ],
  [
   "Khi ai đó kể chuyện khó, hỏi xem họ muốn được lắng nghe hay cùng tìm giải pháp.",
   "Nếu có hiểu lầm, hỏi lại điều người kia muốn nói trước khi phản hồi.",
   "Trong cuộc trò chuyện tiếp theo, để người kia kể hết rồi mới chia sẻ chuyện của mình.",
   "Dành một lúc viết ra điều khiến bạn thấy được tôn trọng trong một mối quan hệ.",
   "Nếu cần từ chối một lời mời, trả lời sớm và nói rõ khi nào bạn có thể gặp.",
   "Chọn một cuộc hẹn đã hứa và chủ động xác nhận lại với người kia.",
   "Nếu đang giận, viết nháp tin nhắn rồi đọc lại khi bình tĩnh.",
   "Khi chờ hồi âm, cho người kia thời gian trả lời trước khi nhắn thêm.",
   "Thay một lời trách bằng câu nói rõ mình cần gì và hỏi người kia có thể giúp không."
  ]
 ],
 [
  [
   "Hỏi một người thân hôm nay có việc gì khiến họ vui nhất.",
   "Chủ động nhận một việc nhà thường do người khác làm.",
   "Gửi một tấm ảnh cũ vào nhóm gia đình và hỏi mọi người còn nhớ dịp đó không.",
   "Hẹn một cuộc gọi ngắn với người thân đang ở xa.",
   "Cùng cả nhà thống nhất một món cho bữa ăn kế tiếp.",
   "Hỏi người lớn trong nhà về một kỷ niệm thời thơ ấu của họ.",
   "Nhắn cảm ơn người vẫn âm thầm lo một việc thường ngày trong nhà.",
   "Lưu lại một công thức món ăn hoặc một câu chuyện riêng của gia đình.",
   "Cùng người thân chọn một hoạt động có thể làm tại nhà tối nay.",
   "Kể cho gia đình nghe một chuyện thú vị bạn vừa học được.",
   "Rủ cả nhà dành một buổi tối cho hoạt động mà người ít được chọn nhất yêu thích."
  ],
  [
   "Chọn một góc sinh hoạt chung và dành ít phút sắp xếp lại.",
   "Rà lịch tuần tới với người thân để tránh trùng giờ đón đưa hoặc thăm hỏi.",
   "Dành ít phút trò chuyện với người thân và để điện thoại sang một bên.",
   "Hỏi cả nhà xem ai cần được san sẻ việc gì vào cuối tuần.",
   "Chọn một dịp sắp tới của gia đình và đặt lời nhắc để chuẩn bị từ sớm.",
   "Kiểm tra một vật dụng chung xem có cần sửa hoặc thay mới không.",
   "Khi hai người cùng bận, thống nhất việc nào cần làm ngay và việc nào để sau.",
   "Trước khi hứa thay người thân, hỏi xem họ có muốn nhận lời không.",
   "Nếu có việc chưa ai nhận, ghi rõ ai làm và lúc nào cả nhà cùng xem lại.",
   "Nếu lời góp ý khiến người nhà chạnh lòng, hỏi xem họ đã nghe câu đó thế nào.",
   "Nhắn lại giờ và địa điểm gặp mặt trong nhóm nhà để tránh người đến sớm, người đến muộn."
  ]
 ]
];
const dayIcons=[
 'M2 12h5l3-8 4 16 3-8h5',
 'M19 8V4L5 6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16V8H5m16 5h-6v3h6',
 'M12 21 4 13C-2 7 6 0 12 7 18 0 26 7 20 13Z',
 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z'
];
// Cùng quy ước can và chi với phần so tuổi. Chỉ coi là cùng nhóm tam hợp khi có hai chi.
function compareDay(name,dayName){
 const [a,x]=name.split(' '),[b,y]=dayName.split(' ');
 const left=chi.indexOf(x),right=chi.indexOf(y),gap=Math.abs(left-right),sum=(left+right)%12;
 const type=gap===0?0:sum===1?1:gap%4===0?2:gap===6?3:sum===7?4:5;
 const branches=['trùng chi với','lục hợp với','cùng nhóm tam hợp với','lục xung với','lục hại với','bình hòa với'];
 const stems='Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
 const elements=['Mộc','Hỏa','Thổ','Kim','Thủy'];
 const p=stems.indexOf(a),q=stems.indexOf(b),pair=Math.abs(p-q)===5;
 const r=Dao.relation(elements[Math.floor(p/2)],elements[Math.floor(q/2)]);
 const can=pair?'Hai can '+a+' và '+b+' thuộc cặp ngũ hợp':p===q?'Hai bên cùng can '+a:'Xét hai can '+a+' và '+b+', '+r.text;
 return {text:'Ngày '+y+' '+branches[type]+' tuổi '+x+'. '+can+'.',
  branch:[0,1,1,-1,-1,0][type],stem:pair?1:[0,1,-1,-1,1][r.d]};
}
const wrapChi=i=>(i%12+12)%12;
// Lưu nguyệt cách A. Tiểu hạn lấy trực tiếp từ cùng lá số dùng ở bảng 12 cung.
function transit(chart,l,iso){
 const jan=chart.small-(chart.l.month-1)+chart.h;
 let month=jan+l.month-1,step=l.day-1;
 if(l.leap){
  if(l.day<16)step+=get(move(iso,-l.day)).day;
  else{month++;step=l.day-16}
 }
 const cell=chart.cells[wrapChi(month+step)];
 const opposite=chart.cells[wrapChi(cell.k+6)];
 const stars=cell.main.length?cell.main:opposite.main;
 return {cell,stars,borrow:!cell.main.length,month:wrapChi(month),opposite};
}
// Hai lời gợi ý đi cùng biểu tượng chính tinh trong TuVi.stars, theo thứ tự của lá số.
const starPractice=[
 ['Đứng ra chốt một việc đang chờ người điều phối.','Tránh ôm hết việc. Giao một phần rõ ràng và hẹn lúc cùng xem lại.'],
 ['Chuẩn bị hai cách xử lý cho việc còn vướng.','Nếu cứ đổi ý, chốt hai tiêu chí rồi chọn một bước có thể thử ngay.'],
 ['Nói rõ điều bạn muốn cùng mọi người hoàn thành.','Trước khi nhận giúp ai, dành riêng một khoảng nghỉ cho mình.'],
 ['Đặt một mốc cụ thể để biết hôm nay đã tiến được bao xa.','Khi xem kết quả, nhớ ghi nhận cả công sức của người cùng làm.'],
 ['Mở đầu chuyện khó bằng một điều bạn thật lòng trân trọng.','Để tránh ấm ức, nói nhẹ nhàng một điều bạn muốn thay đổi.'],
 ['Nói rõ giới hạn của mình trước khi nhận lời.','Nếu đôi bên quá cứng nhắc, giữ mục tiêu chung và thử đổi cách làm.'],
 ['Kiểm lại thứ mình đã có trước khi tìm thêm nguồn lực.','Khi thói quen cũ gây bất tiện, thử một thay đổi nhỏ trong hôm nay.'],
 ['Để ý người đang cần được hỏi thăm và dành thời gian lắng nghe.','Khi thấy mình đang đoán ý, hỏi một câu nhẹ nhàng để kiểm chứng.'],
 ['Kết nối hai người có chung sở thích nếu cả hai cùng muốn.','Hoàn tất một việc còn dang dở trước khi nhận lời hẹn mới.'],
 ['Dùng một câu hỏi để làm rõ điều cả hai còn hiểu khác nhau.','Khi sắp tranh hơn thua, nhắc lại điều đã đồng ý rồi mới nói điều còn vướng.'],
 ['Chia phần việc theo khả năng và thời gian của từng người.','Nếu bị kẹt ở giữa, mời hai bên trao đổi trực tiếp thay vì nhắn hộ.'],
 ['Chia sẻ một kinh nghiệm có thể giúp người khác đỡ mất công.','Trước khi góp ý, hỏi người kia muốn nghe giải pháp hay chỉ cần được lắng nghe.'],
 ['Quyết dứt khoát một việc nhỏ đã có đủ thông tin.','Nếu bị giục, kiểm tra điều khó sửa nhất trước khi trả lời.'],
 ['Thử bỏ một bước thừa trong công việc hằng ngày.','Để tránh xáo trộn, giữ phần đang chạy tốt và chỉ thử đổi một việc.']
];
// Việc trọng tâm áp dụng trực tiếp cách ứng xử của sao. Mỗi cặp gồm phát huy và hóa giải.
const practiceByTopic=[
 [ // Thu xếp
  ['Chọn một quãng nghỉ trong lịch hôm nay và dành riêng cho việc đi dạo.','Nhìn lịch tối nay và dời một việc phụ nếu nó lấn vào giờ nghỉ.'],
  ['Chia khoản chi cho một dự định sắp tới thành phần cần có và phần tùy chọn.','Trước khi chốt đơn, cộng cả phí phát sinh và so lại với mức đã định.'],
  ['Gợi ý hai giờ gặp cụ thể, để người ấy chọn lúc thoải mái nhất.','Nếu cả hai đều bận, cùng chốt một lần gọi ngắn thay vì cố xếp một buổi dài.'],
  ['Rủ cả nhà chia việc cho bữa cơm tới, để mỗi người tự chọn một phần.','Ghi lại ai đã nhận việc gì và hỏi xem có ai đang phải gánh hai phần.']
 ],[ // Thử cách mới
  ['Thử một cách nghỉ mới trong ít phút, rồi xem cách nào khiến bạn dễ chịu hơn.','Nếu lịch tập mới quá dày, giữ một hoạt động nhẹ quen thuộc và bớt phần chưa cần.'],
  ['So hai cách thực hiện một dự định và ghi rõ mỗi cách tốn bao nhiêu.','Với món đồ lạ đang muốn mua, thử mượn hoặc dùng thử trước khi quyết định.'],
  ['Rủ người ấy thử một hoạt động mới và hỏi họ thích điều gì ở ý tưởng đó.','Nếu đã đổi kế hoạch vài lần, hỏi người ấy muốn giữ phần nào của cuộc hẹn ban đầu.'],
  ['Thử đổi một việc nhà với người thân để hiểu phần việc của nhau.','Trước khi đổi nếp sinh hoạt chung, thống nhất thử trong một buổi rồi cùng góp ý.']
 ],[ // Diễn đạt và lắng nghe
  ['Nói với người cùng làm lúc bạn muốn nghỉ để cả hai chủ động sắp xếp.','Nếu có người nhờ đúng lúc nghỉ, nói rõ khi nào bạn có thể quay lại giúp.'],
  ['Hỏi rõ giá đã gồm những gì trước khi so sánh hai lựa chọn.','Với khoản chi chung, nhắc lại bằng tin nhắn tổng tiền và phần mỗi người đã đồng ý.'],
  ['Thử hỏi “Điều gì trong chuyện này quan trọng nhất với cậu?” rồi để người ấy kể hết.','Nếu tin nhắn dễ gây hiểu lầm, hỏi “Ý cậu là… đúng không?” trước khi đáp lại.'],
  ['Hỏi cả nhà “Có việc gì mình cùng làm thì sẽ nhẹ hơn không?” và nhận một phần.','Khi khác ý, nhắc lại một điểm cả nhà đã thống nhất rồi mới bàn phần còn vướng.']
 ],[ // Quan tâm
  ['Rủ một người bạn cùng đi bộ một đoạn vừa sức và trò chuyện.','Sau khi lo việc cho người khác, dành một khoảng yên tĩnh cho mình.'],
  ['Chọn một khoản nhỏ từng giúp cuộc sống dễ chịu hơn và ghi lý do đáng giữ.','Trước khi mua quà, hỏi người nhận đang cần gì để tránh mua theo suy đoán.'],
  ['Nhắc lại một chi tiết nhỏ người ấy từng kể và hỏi thăm chuyện đó bây giờ.','Trước khi khuyên, hỏi “Cậu muốn mình góp ý hay chỉ ngồi nghe thôi?”'],
  ['Hỏi một người thân hôm nay họ muốn được đỡ đần việc gì.','Đừng tự đoán người nhà cần gì. Hỏi họ có muốn bạn giúp trước khi làm thay.']
 ],[ // Giới hạn
  ['Chọn giờ kết thúc công việc và báo trước để bảo vệ khoảng nghỉ tối nay.','Khi lịch đã kín, từ chối một việc phụ thay vì cắt ngắn giờ nghỉ.'],
  ['Đặt mức chi thoải mái cho cuộc hẹn tới rồi chọn hoạt động vừa mức đó.','Nếu bị giục mua vì sắp hết ưu đãi, lưu lại thông tin và kiểm tra kỹ điều kiện.'],
  ['Nói rõ điều bạn thấy thoải mái trong buổi hẹn và mời người kia chia sẻ mong muốn.','Nếu chưa muốn nhận lời, nói “Cho mình nghĩ thêm một chút nhé” thay vì hứa vội.'],
  ['Chủ động nhận phần việc vừa sức và nói rõ bạn có thể làm đến đâu.','Khi được nhờ quyết định hộ, hỏi lại người liên quan trước khi nhận lời.']
 ]
];
const starStyle=[0,1,2,0,3,4,0,3,1,2,0,3,4,1];
function readDay(iso,birth,base,hour,sex){
 const l=get(iso),born=birth?get(birth):null,year=born||lunar(base,7,1);
 const age=l.year-base,profile=compareDay(year.yearName,l.dayName);
 const chart=born&&hour!==''?BanSo.build(born,+hour,sex,l.year):null;
 const at=chart&&chart.small!==null?transit(chart,l,iso):null;
 const positive=profile.branch>0||profile.stem>0,care=profile.branch<0||profile.stem<0;
 const tone=positive&&care?'Có thuận, có điều cần giữ':care?'Chậm một nhịp':positive?'Chủ động kết nối':'Giữ nhịp ổn định';
 const result={title:'Tuổi '+year.yearName+' · '+tone,detail:profile.text,
  plus:positive?'Rủ một người cùng làm việc mà hai bên đã sẵn lòng.':'Hoàn thành một việc nhỏ đã có đủ điều kiện.',
  guard:care?'Nếu có ý kiến trái chiều, hỏi lại điều chưa rõ trước khi hứa.':'Chừa một khoảng trống trong lịch để xử lý việc phát sinh.'};
 let focus=-1;
 if(at){
  const {cell,stars,borrow,month,opposite}=at;
  const names=stars.map(s=>s.name).join(' và ');
  result.path='Tiểu hạn tại '+chi[chart.small]+' → lưu nguyệt tại '+chi[month]+' → lưu nhật tại '+cell.branch+'.';
  result.detail+=' Lưu nhật vào cung '+cell.title+(borrow?', mượn '+names+' ở cung '+opposite.title+' đối diện.':', có '+names+'.');
  const themes=['Sức khỏe','Tài chính','Tình cảm','Gia đình'];
  if(stars.length){
   result.plus=starPractice[stars[0].id][0];
   result.guard=starPractice[stars.at(-1).id][1];
  }
  // Mew quy 12 cung về bốn chủ đề sinh hoạt. Đây là quy ước biên tập.
  focus=[0,3,3,3,1,2,2,0,1,3,2,3][cell.idx];
  result.path+=' Mew chọn '+themes[focus].toLowerCase()+' làm trọng tâm từ cung '+cell.title+'.';
 }else{
  result.path='Đang luận Can Chi theo tuổi. Chọn đủ ngày, giờ sinh và Nam hoặc Nữ để xem cung lưu nhật.';
  if(born){
   const other=compareDay(born.dayName,l.dayName);
   result.detail+=' So với ngày sinh '+born.dayName+', '+other.text.replace('Ngày ','ngày ').replace(' tuổi ',' chi ');
   if(other.branch<0)result.guard='Khi lịch thay đổi, xác nhận lại với người liên quan trước khi đi.';
   if(other.branch>0)result.plus='Nhờ một người bạn tin cậy góp thêm một góc nhìn.';
  }
 }
 if(age<18){
  [result.plus,result.guard]=age<6?
   ['Cùng bé chơi một trò quen thuộc và để bé chọn lúc nghỉ.','Khi bé không còn hào hứng, chuyển sang một hoạt động yên tĩnh.']:
   ['Kể với người thân một điều bạn đã cố gắng hôm nay.','Khi gặp chuyện khó xử, nhờ một người lớn đáng tin cùng tìm cách.'];
 }
 const baseMode=profile.branch||profile.stem||(l.good?1:-1);
 const epoch=s=>Date.parse(s+'T00:00:00Z')/86400000;
 const day=epoch(iso),birthDay=birth?epoch(birth):base,h=hour===''?12:+hour;
 const sources=[7,8,10,2];
 result.actions=dayIdeas.map((bank,i)=>{
  const target=chart?wrapChi(chart.menh+sources[i]):null;
  const gap=at?wrapChi(at.cell.k-target):null;
  const linked=gap===0||gap===4||gap===8;
  const review=gap===6;
  // Chọn hướng hành động, không tính điểm may rủi.
  const protect=review||(!linked&&baseMode<0);
  const heading=protect?'Hóa giải':'Tăng cát';
  const reason=review?'cung đối diện':linked?(gap?'cùng nhóm tam hợp':'trùng cung lưu nhật'):
   profile.branch?'theo chi ngày và tuổi':profile.stem?'theo can ngày và tuổi':l.good?'ngày hoàng đạo':'ngày hắc đạo';
  const basis=at?chart.cells[target].title+' tại '+chi[target]+' · '+reason:reason;
  // Chỉ luân phiên giữa các việc cùng chủ đề và cùng hướng hành động.
  const seq=day+birthDay*(i*2+1)+h*(i+1)+(sex==='f'?1:0);
  const pick=n=>((seq%n)+n)%n;
  let text;
  if(age<18){
   const notes=monthlyNotes[age<6?2:1];
   const mode=(age<6?[[1,0],[1,0],[0,2],[2,0]]:[[1,2],[2,1],[1,0],[2,1]])[i];
   text=notes[i+4*mode[+protect]];
  }else{
   const choices=bank[+protect];
   text=choices[pick(choices.length)];
   if(i===focus&&at.stars.length){
    const star=protect?at.stars.at(-1):at.stars[0];
    text=practiceByTopic[starStyle[star.id]][i][+protect];
   }
  }
  return {heading,basis,text,priority:i===focus};
 });
 return result;
}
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
 return months;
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
 let current=get(now().iso).year;
 born.max=now().iso;
 let base,example,offset=1;
 const target=()=>base+Number(age.value)-offset;
 function setYear(y){
  age.value=String(Math.min(120,Math.max(offset,y-base+offset)));
 }
 function setBase(y){
  actionDay='';base=y;year.value=String(y);setYear(current);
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
 // Người xem có thể chuyển ngày qua Tết. Biểu đồ luôn đi cùng năm âm lịch.
 const sex=$('ageSex'),picker=$('actionDate'),tasks=$('dayActions'),done=new Map();
 let actionDay='',dayKey='',lastToday=now().iso;
 tasks.innerHTML=groups.map(([name],i)=>
  '<label><b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+dayIcons[i]+'"/></svg>'+name+'</b>'+
  '<input type="checkbox" autocomplete="off" id="dayCheck'+i+'"><small id="dayMode'+i+'"></small><span id="dayText'+i+'"></span></label>').join('');
 const marks=groups.map((_,i)=>$('dayCheck'+i));
 const refreshProgress=()=>{
  const count=marks.filter(box=>box.checked).length;
  $('dayProgress').textContent=count===4?'Đã hoàn thành 4/4':'Đã làm '+count+'/4';
 };
 for(const box of marks)box.onchange=()=>{
  const state=marks.map(b=>b.checked);
  if(state.some(Boolean))done.set(dayKey,state);else done.delete(dayKey);
  refreshProgress();
 };
 function daily(y,months){
  const isoNow=now().iso;
  const validDate=born.value>=first&&born.value<=born.max&&get(born.value).year===base;
  const birth=validDate?born.value:'';
  const hour=birth?hourIndexAt(time.value):'';
  const min=birth||monthsOf(base)[0].start;
  const max=monthsOf(base+120-offset).at(-1).end;
  picker.min=min;picker.max=max;
  if(!actionDay||actionDay<months[0].start||actionDay>months.at(-1).end){
   actionDay=y===current?isoNow:months[0].start;
  }
  if(actionDay<min)actionDay=min;
  if(actionDay>max)actionDay=max;
  picker.value=actionDay;
  $('dayPrev').disabled=actionDay===min;
  $('dayNext').disabled=actionDay===max;
  $('dayNow').disabled=actionDay===isoNow||isoNow>max||isoNow<min;
  const l=get(actionDay);
  const dayName=actionDay===isoNow?'Hôm nay':weekdays[dateOf(actionDay).getUTCDay()];
  $('dayLabel').textContent=dayName+' · '+short(actionDay)+' · '+l.dayName+' · '+pad(l.day)+'/'+pad(l.month)+(l.leap?' nhuận':'')+' âm lịch';
  const profile=birth?short(birth)+(hour===''?' · Chưa chọn giờ sinh':' · '+time.value+' (giờ '+chi[+hour]+')'):'Năm sinh âm lịch '+base+' · Chưa có ngày, giờ sinh';
  $('dayBasis').textContent=(example?'Mẫu · ':'')+profile+(birth&&sex.value?(sex.value==='m'?' · Nam':' · Nữ'):'')+(y-base<6?' · Dành cho người chăm sóc':'');
  const sexKey=birth&&hour!==''?sex.value:'';
  dayKey=[base,birth,hour,sexKey,actionDay].join('/');
  const state=done.get(dayKey)||[];
  const reading=readDay(actionDay,birth,base,hour,sexKey);
  $('dayTitle').textContent=reading.title;
  $('dayInterpret').textContent=reading.detail;
  $('dayBoost').textContent=reading.plus;
  $('dayEase').textContent=reading.guard;
  $('dayPath').textContent=reading.path;
  $('dayRules').textContent=sexKey?reading.actions.map((a,i)=>groups[i][0]+' · '+a.basis+'.').join(' '):'Bốn gợi ý dựa trên '+reading.actions[0].basis+'.';
  $('dayPathHint').hidden=!!sexKey;
  marks.forEach((box,i)=>{
   box.checked=!!state[i];
   const a=reading.actions[i];
   $('dayMode'+i).textContent=a.heading+(a.priority?' · Trọng tâm hôm nay':'');
   $('dayText'+i).textContent=a.text;
  });
  refreshProgress();
 }
 function goDay(iso){
  if(!iso||iso<picker.min||iso>picker.max){
   picker.value=actionDay;
   $('dayLabel').textContent='Chọn ngày từ '+short(picker.min)+' đến '+short(picker.max)+'.';
   return;
  }
  const to=get(iso).year;
  if(to!==target())$('monthDetail').open=false;
  actionDay=iso;setYear(to);draw();
 }
 picker.onchange=()=>goDay(picker.value);
 $('dayPrev').onclick=()=>goDay(move(actionDay,-1));
 $('dayNext').onclick=()=>goDay(move(actionDay,1));
 $('dayNow').onclick=()=>goDay(now().iso);
 $('dayProfile').onclick=()=>{
  const settings=$('ageSettings');
  settings.open=true;
  born.focus({preventScroll:true});
  settings.scrollIntoView({block:'center'});
 };
 // Giữ ngày đã chọn thủ công, còn chế độ hôm nay chuyển ngày theo UTC+7.
 function rollover(){
  const iso=now().iso;
  if(iso===lastToday)return;
  const live=actionDay===lastToday;
  lastToday=iso;born.max=iso;current=get(iso).year;
  if(live){actionDay=iso;setYear(current)}
  draw();
 }
 document.addEventListener('visibilitychange',rollover);
 setInterval(rollover,30000);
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
  const months=renderYear(y,a,best,groups);
  daily(y,months);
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
  actionDay='';done.clear();
  example=true;sex.value='m';born.value=sampleBirth.date;time.value=sampleBirth.time;
  setBase(get(born.value).year);units(1);updateBirth();
 }
 minus.onclick=()=>{age.stepDown();draw()};
 plus.onclick=()=>{age.stepUp();draw()};
 today.onclick=()=>goDay(now().iso);
 $('ageMu').onclick=()=>units(1);
 $('ageZero').onclick=()=>units(0);
 age.oninput=draw;
 year.oninput=()=>{
  example=false;born.value='';chart.disabled=true;$('ageDateInfo').textContent='';
  if(/^\d{4}$/.test(year.value)&&+year.value>=1899&&+year.value<=current)setBase(+year.value);
  draw();
 };
 sex.onchange=born.onchange=time.onchange=()=>{example=false;updateBirth()};
 chart.onclick=()=>{
  updateBirth();
  if(!chart.disabled)openBirth(born.value,time.value,target(),sex.value);
 };
 $('resetAge').onclick=reset;
 addEventListener('pagehide',reset);
 reset();
}
setupAge();
addEventListener('pagehide',()=>{resetPhoto();startHand();$('birth').reset()});
})();
