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
let mode='birth',picture=null,version=0,tone=0;
const canvas=$('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
const clearResult=()=>{$('out').hidden=true;$('out').replaceChildren();$('error').textContent=''};
function resetPhoto(){
 version++;picture?.close?.();picture=null;canvas.width=canvas.height=1;
 $('camera').value=$('file').value='';$('studio').hidden=true;$('palmKey').replaceChildren();$('palmStatus').textContent='';clearResult();
}
function choose(m){
 if(m===mode)return;
 resetPhoto();mode=m;buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));
 $('birth').hidden=m!=='birth';$('photos').hidden=m==='birth';if(m==='birth')return;
 const palm=mode==='palm';
 $('photoTitle').textContent=palm?'Xem đường chỉ tay':'Tướng số qua chân dung';
 $('photoDesc').textContent=palm?'Chụp là xem ngay. Đặt lòng bàn tay ở giữa, gần kín chiều ngang ảnh, cổ tay bên dưới và ngón tay hướng lên. Dùng ánh sáng đều để nét tay hiện rõ.':'Chụp chân dung rồi chọn vầng trán, ánh mắt hoặc nụ cười. Mew ghép chủ đề với sắc màu của cả ảnh để gợi chuyện, không suy đoán con người qua đường nét.';
 $('camera').setAttribute('capture',palm?'environment':'user');
 $('faceControls').hidden=palm;$('palmAuto').hidden=!palm;
 if(palm)return;
 $('focusLabel').textContent='Chọn nét muốn tìm hiểu';
 $('focus').replaceChildren();Mew.face.forEach(([name],i)=>$('focus').add(new Option(name,i)));
 cue();
}
buttons.forEach(b=>b.onclick=()=>choose(b.dataset.mode));
function palmLink(){if(globalThis.location?.hash==='#chi-tay')choose('palm')}
addEventListener('hashchange',palmLink);palmLink();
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
$('birth').onsubmit=e=>{
 e.preventDefault();clearResult();
 const [d,m,y]=['dd','mm','yyyy'].map(id=>$(id).value.trim());
 const s=y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<first||s>now().iso||!Number.isFinite(+dateOf(s))||Lich.dateString(dateOf(s))!==s){
  $('error').textContent='Hãy nhập ngày có thật từ 01/01/1900 đến hôm nay, với năm đủ 4 chữ số.';return}
 result(Mew.birth(s,$('bornAt').value,now().iso));
 BanSo.mount($('out'),s,$('bornAt').value,$('tvSex').value);
};
$('example').onclick=()=>{$('dd').value='18';$('mm').value='10';$('yyyy').value='1973';$('bornAt').value='2';$('tvSex').value='m';$('birth').requestSubmit()};
$('snap').onclick=$('retake').onclick=()=>$('camera').click();$('pick').onclick=()=>$('file').click();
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
// Ước lượng vệt tối trong vùng lòng bàn tay đặt giữa ảnh, không xác định danh tính.
function palmTraces({data},w,h){
 const side=Math.min(w,h),n=180,step=side/n,ox=(w-side)/2,oy=(h-side)/2;
 if(side<180||data.length!==4*w*h)return [];
 const grey=new Float32Array(n*n);
 let light=0,usable=0,noise=0,edges=0;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const left=Math.floor(ox+x*step),top=Math.floor(oy+y*step);
   const right=Math.floor(ox+(x+1)*step),bottom=Math.floor(oy+(y+1)*step);
   let sum=0;
   for(let j=top;j<bottom;j++)for(let i=left;i<right;i++){
     const k=4*(j*w+i);
     if(data[k+3]>200)sum+=.299*data[k]+.587*data[k+1]+.114*data[k+2];
   }
   const k=x+y*n,v=grey[k]=sum/((right-left)*(bottom-top));
   if(x>42&&x<138&&y>42&&y<138){
     light+=v;usable+=v>22&&v<246?1:0;
     noise+=Math.abs(v-grey[k-1]-grey[k-n]+grey[k-n-1]);
     edges+=Math.abs(v-grey[k-1])+Math.abs(v-grey[k-n]);
   }
 }
 const area=95*95;
 if(usable<.72*area||light/area<34||light/area>237||edges/area>42||noise/area>14)return [];
 // Tìm nét tối hơn cả hai bên ở hai độ rộng khác nhau.
 const threshold=Math.max(4,noise/area*1.7);
 function valleys(stride){
   const scores=new Float32Array(n*n);
   for(let y=6;y<n-6;y++)for(let x=6;x<n-6;x++){
     const k=x+y*n;
     let best=0;
     for(const r of [2,4]){
       const a=(grey[k-r*stride]+grey[k-(r+1)*stride])/2-grey[k];
       const b=(grey[k+r*stride]+grey[k+(r+1)*stride])/2-grey[k];
       best=Math.max(best,Math.min(a,b));
     }
     scores[k]=best<threshold?0:Math.min(24,best);
   }
   return scores;
 }
 const across=valleys(n),down=valleys(1);
 // Nối các vệt liên tục bằng cung parabol. Chỉ giữ cung có nét ở cả ba đoạn.
 function trace(vertical,start,end,low,high){
   const signal=vertical?down:across;
   let best=null,record=0;
   for(let mid=low;mid<=high;mid+=2)for(let slope=-28;slope<=28;slope+=4)for(let bend=-22;bend<=22;bend+=2){
     if(mid-bend-Math.abs(slope)<17||mid-bend+Math.abs(slope)>163)continue;
     let sum=0,hits=0,run=0,maxMiss=0;
     for(let j=0;j<30;j++){
       const u=j/29,t=u*2-1;
       const a=Math.round(start+(end-start)*u),b=Math.round(mid+slope*t-bend*t*t);
       const k=vertical?b+a*n:a+b*n,d=vertical?1:n;
       const score=Math.max(signal[k],.88*signal[k-d],.88*signal[k+d],.65*signal[k-2*d],.65*signal[k+2*d]);
       sum+=score;
       if(score>=threshold*.8){hits++;run=0}else{run++;maxMiss=Math.max(maxMiss,run)}
     }
     if(hits<18||maxMiss>7||sum<165)continue;
     const score=sum+hits*5-maxMiss*3-Math.abs(bend)*.4;
     if(score<=record)continue;
     record=score;
     const path=Array.from({length:30},(_,j)=>{
       const t=2*j/29-1,a=start+(end-start)*j/29,b=mid+slope*t-bend*t*t;
       return [ox+(vertical?b:a)*step,oy+(vertical?a:b)*step];
     });
     const curve=Math.abs(bend)/Math.hypot(end-start,2*slope);
     best={mid,path,score,shape:curve<.065?0:curve<.19?1:2};
   }
   return best;
 }
 const top=trace(false,45,135,43,78),middle=trace(false,45,135,82,113);
 const life=trace(true,77,148,49,131);
 const lines=[top,middle,life];
 if(top&&middle&&(middle.mid-top.mid<15||top.path.filter((p,i)=>p[1]+7*step>=middle.path[i][1]).length>=10)){
   lines[top.score>=middle.score?1:0]=null;
 }
 return lines;
}
function markTraces(lines){
 const colors=['#ffe086','#93ffdf','#efc5ff'],side=Math.min(canvas.width,canvas.height);
 lines.forEach((line,i)=>{
   if(!line)return;
   ctx.beginPath();
   line.path.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));
   ctx.lineWidth=side/110;ctx.strokeStyle='#291a42';ctx.stroke();
   ctx.lineWidth=side/180;ctx.strokeStyle=colors[i];ctx.stroke();
 });
}
function readPalm(){
 const lines=palmTraces(ctx.getImageData(0,0,canvas.width,canvas.height),canvas.width,canvas.height);
 const total=lines.filter(Boolean).length;
 $('palmStatus').textContent=total?'Các nét ước lượng trên ảnh':'Chưa thấy nếp tay đủ rõ';
 $('palmKey').innerHTML=Mew.palm.map(([name],i)=>'<span class="trace'+i+'">'+name+' · '+(lines[i]?['Gần thẳng','Cong nhẹ','Cong rõ'][lines[i].shape]:'Chưa rõ')+'</span>').join('');
 if(!total){
   $('error').textContent='Hãy chụp gần hơn để lòng bàn tay nằm giữa và gần kín chiều ngang ảnh. Đặt cổ tay bên dưới, hướng các ngón lên trên, giữ máy ổn định và tránh bóng đổ.';
   $('studio').scrollIntoView({block:'start'});return;
 }
 markTraces(lines);
 result(Mew.palmReport(lines));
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
  if(mode==='palm'){
    $('error').textContent='Đang dò nét trên máy…';
    await new Promise(resolve=>setTimeout(resolve,20));
    if(version!==token)return;
    readPalm();return;
  }
  tone=palette();cue();$('studio').scrollIntoView({block:'nearest'});
 }catch{if(token===version){resetPhoto();$('error').textContent='Không đọc được ảnh. Hãy dùng ảnh JPEG hoặc PNG rõ nét, không quá dài hoặc quá lớn.'}}
};
$('interpret').onclick=()=>{
 if(picture&&mode==='face')result(Mew.photo(+$('focus').value,tone));
};
addEventListener('pagehide',()=>{resetPhoto();$('birth').reset()});
})();
