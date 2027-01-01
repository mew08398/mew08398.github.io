'use strict';
(()=>{
const $=id=>document.getElementById(id),{pad,dateString,now,lunar,chi}=Lich;
const short=d=>d.split('-').reverse().join('/'),first='1900-01-01',last='2099-12-31';
const dateOf=iso=>new Date(iso+'T00:00:00Z');
const move=(s,n)=>dateString(new Date(+dateOf(s)+86400000*n));
const get=s=>lunar(...s.split('-').map(Number));
const formatHour=h=>pad(h.from)+'h–'+pad(h.to)+'h';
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
let mode='birth',points=[],picture=null,version=0,tone=0;
const canvas=$('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
const clearResult=()=>{$('out').hidden=true;$('out').replaceChildren();$('error').textContent=''};
function resetPhoto(){
 version++;picture?.close?.();picture=null;points=[];canvas.width=canvas.height=1;
 $('camera').value=$('file').value='';$('studio').hidden=true;$('shape').selectedIndex=0;clearResult();
}
function choose(m){
 if(m===mode)return;
 resetPhoto();mode=m;buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));
 $('birth').hidden=m!=='birth';$('photos').hidden=m==='birth';if(m==='birth')return;
 const palm=mode==='palm';
 $('photoTitle').textContent=palm?'Xem đường chỉ tay':'Tướng số qua chân dung';
 $('photoDesc').textContent=palm?'Chụp lòng bàn tay mở dưới ánh sáng đều. Chọn một đường rồi chạm ba điểm trên ảnh hoặc tự chọn dáng đường.':'Chụp chân dung rồi chọn vầng trán, ánh mắt hoặc nụ cười. Mew ghép chủ đề với sắc màu của cả ảnh để gợi chuyện, không suy đoán con người qua đường nét.';
 $('camera').setAttribute('capture',palm?'environment':'user');
 $('focusLabel').textContent=palm?'Chọn đường chỉ tay':'Chọn nét muốn tìm hiểu';
 $('focus').replaceChildren();(palm?Mew.palm:Mew.face).forEach(([name],i)=>$('focus').add(new Option(name,i)));
 $('palmTools').hidden=!palm;canvas.className=palm?'touch':'';cue();
}
buttons.forEach(b=>b.onclick=()=>choose(b.dataset.mode));
function result(data){
 const el=$('out');
 el.innerHTML='<div class="over">✦ &nbsp; GÓC CHIÊM NGHIỆM &nbsp; ✦</div><h2>'+data.title+'</h2><p>'+data.subtitle+'</p>'+
 '<div class="stats">'+data.stats.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>'+
 data.deep+'<div class="cards">'+data.parts.map((p,i)=>'<article><h3><span>✧</span> '+Mew.subjects[i]+'</h3><p>'+p+'</p></article>').join('')+'</div>'+
 '<p class="basis">'+data.basis+'</p><p class="fine">Xem vui để tự suy ngẫm. Không dùng kết quả để chẩn đoán bệnh hay quyết định đầu tư.</p><button id="reset" class="secondary">Xóa dữ liệu &amp; xem lại</button>';
 el.hidden=false;$('error').textContent='';el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
 $('reset').onclick=()=>{resetPhoto();$('birth').reset();$('xem').scrollIntoView()};
}
$('out').onclick=e=>{
 const b=e.target.closest('[data-box]');if(!b)return;
 document.querySelectorAll('[data-box]').forEach(item=>item.setAttribute('aria-pressed',item===b));
 document.querySelectorAll('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==b.dataset.box);
 $('palaceText').focus({preventScroll:true});$('palaceText').scrollIntoView({block:'start'});
};
$('birth').oninput=clearResult;
$('birth').onsubmit=e=>{
 e.preventDefault();clearResult();
 const [d,m,y]=['dd','mm','yyyy'].map(id=>$(id).value.trim());
 const s=y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<first||s>now().iso||!Number.isFinite(+dateOf(s))||Lich.dateString(dateOf(s))!==s){
  $('error').textContent='Hãy nhập ngày có thật từ 01/01/1900 đến hôm nay, với năm đủ 4 chữ số.';return}
 result(Mew.birth(s,$('bornAt').value,now().iso));
};
$('example').onclick=()=>{$('dd').value='14';$('mm').value='09';$('yyyy').value='1992';$('bornAt').value='5';$('birth').requestSubmit()};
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
function paint(){
 if(!picture)return;
 ctx.drawImage(picture,0,0,canvas.width,canvas.height);
 if(!points.length)return;
 const w=canvas.width;
 ctx.lineWidth=w/110;ctx.strokeStyle='#352655';ctx.fillStyle='#ffe293';
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 ctx.lineWidth=w/220;ctx.strokeStyle='#ffe293';ctx.stroke();
 points.forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,w/55,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#352655';ctx.stroke()});
}
function cue(){
 clearResult();points=[];$('shape').selectedIndex=0;paint();
 const i=+$('focus').value;
 $('cue').textContent=mode==='palm'?'Tìm '+Mew.palm[i][1]+'. Chạm lần lượt vào điểm đầu, điểm giữa rồi điểm cuối của đường.':'Chủ đề gợi mở về '+Mew.face[i][1]+'. Tông màu ảnh có thể thay đổi theo ánh sáng và phông nền.';
 $('marks').textContent='Đã chọn 0/3 điểm';
}
$('focus').onchange=$('undo').onclick=cue;
$('shape').onchange=()=>{clearResult();points=[];paint();$('marks').textContent=$('shape').selectedIndex?'Đã chọn dáng thủ công':'Đã chọn 0/3 điểm'};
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
  canvas.width=Math.round(pic.width*ratio);canvas.height=Math.round(pic.height*ratio);picture=pic;paint();tone=palette();$('studio').hidden=false;cue();$('studio').scrollIntoView({block:'nearest'});
 }catch{if(token===version){resetPhoto();$('error').textContent='Không đọc được ảnh. Hãy dùng ảnh JPEG hoặc PNG rõ nét, không quá dài hoặc quá lớn.'}}
};
canvas.onclick=e=>{
 if(!picture||mode!=='palm')return;
 clearResult();if(points.length===3)points=[];$('shape').selectedIndex=0;
 const r=canvas.getBoundingClientRect();points.push([(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]);
 paint();$('marks').textContent='Đã chọn '+points.length+'/3 điểm';
};
$('interpret').onclick=()=>{
 if(!picture)return;
 let j=0;
 if(mode==='palm'){
  j=$('shape').selectedIndex-1;
  if(j<0){
   if(points.length!==3){$('error').textContent='Chọn đủ 3 điểm hoặc chọn dáng đường bằng tay.';return}
   const [[x,y],[u,v],[a,b]]=points,dx=a-x,dy=b-y,dist=dx*dx+dy*dy,t=((u-x)*dx+(v-y)*dy)/dist;
   if(dist<(.08*Math.min(canvas.width,canvas.height))**2||t<=.05||t>=.95){$('error').textContent='Chạm “Đánh dấu lại”. Chọn hai đầu cách nhau xa hơn và đặt điểm thứ hai ở giữa đường.';return}
   const curve=Math.abs(dx*(v-y)-dy*(u-x))/dist;j=curve<.065?0:curve<.19?1:2;
  }
 }
 result(Mew.photo(mode==='palm',+$('focus').value,j,tone));
};
addEventListener('pagehide',()=>{resetPhoto();$('birth').reset()});
})();
