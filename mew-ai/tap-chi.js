'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const paths={
mind:'M9 9h6v6H9zM3 3h5v4H3zM16 17h5v4h-5zM4 7v5h5m6 0h5v5M16 3h5v4h-5zM3 17h5v4H3zM15 10l3-3M9 14l-3 3',
stack:'M12 3l10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5',
flip:'M3 9a9 9 0 0 1 15-4l3 4m-6 0h6V3m0 12a9 9 0 0 1-15 4l-3-4m6 0H3v6',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20',
chat:'M21.5 11.5a9.5 9.5 0 0 1-9.5 9.5 11 11 0 0 1-4.3-.9L2 21.5l1.6-5a9.5 9.5 0 1 1 17.9-5ZM8 11.75h.25m3.65 0h.25m3.65 0h.25',
arrow:'M3.5 12h17m-7-7 7 7-7 7', up:'M6 15l6-6 6 6',
search:'M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M17 17l5 5',
bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
trend:'M2 18l7-7 4 4 9-10M15 5h7v7',menu:'M3 6h18M3 12h18M3 18h18',
right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',down:'M6 9l6 6 6-6',x:'M6 6l12 12m0-12L6 18',
compass:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM16.5 7.5l-3 6-6 3 3-6z',
book:'M12 6C8 3.4 5 3.5 2 4.5v15C5 18.5 8 18.5 12 21c4-2.5 7-2.5 10-1.5v-15c-3-1-6-1.1-10 1.5Zm0 0v15',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
wallet:'M20 8V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6m18 6h-5v4h5',
copy:'M6 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2m-5 3h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1Z',
radio:'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14',
check:'M4 12l5 5L20 6',bars:'M4 20V9m8 11V4m8 16v-7',
film:'M3 6h13v12H3zM16 10l6-3v10l-6-3',
megaphone:'M3 9h5l12-5v15L8 14H3zM5 14l2 6h4l-2-5M8 9v5',
calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16'};
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>';
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const all=[...trends,...lessons,...services], find=id=>all.find(a=>a.id===id);
const isLesson=a=>lessons.includes(a), kind=a=>isLesson(a)?'Thực hành':a.source?'Xu hướng':'Kiếm tiền';
const getList=key=>{try{return new Set(JSON.parse(localStorage.getItem('mew-ai:'+key)||'[]').filter(find))}catch{return new Set()}};
const places=[];
const escaped=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
if(location.protocol!=='file:')fetch('../hoi-meo/du-lieu.json').then(r=>r.ok?r.json():null).then(d=>{
 (d?.dia||[]).forEach(p=>{if(/^[a-z0-9-]+$/.test(p.id))places.push([escaped(p.ten),'#'+p.id,[p.khu,...(p.goi||[])].join(' ')])});
 if($('.searchInput'))$('.searchInput').oninput()
}).catch(()=>{});
const saved=getList('saved'), done=getList('done'), panel=$('#panel'), area=$('#panelBody'),note=$('#note');
const writeList=(k,set)=>{try{localStorage.setItem('mew-ai:'+k,JSON.stringify([...set]));return true}catch{return false}};
let currentField='Tất cả',limit=6,expanded=false,first=0,toastTimer,viewer=[],activeTopic=0;
const drafts={}, site='../';
const small=()=>matchMedia('(max-width:700px)').matches;
const artwork={'gemini-live':'flight','thu-nghiem-ai':'watch','copilot-excel':'calc','lich-trinh':'flight','goi-bao-cao':'calc','thu':'watch'};
const img=a=>'<img loading="lazy" src="./assets/print-'+(artwork[a.id]||a.art)+'.webp" alt="">';
const toggle=(s,id)=>s.has(id)?s.delete(id):s.add(id);
function notify(s){clearTimeout(toastTimer);(panel.open?panel:document.body).append(note);note.hidden=false;note.textContent=s;toastTimer=setTimeout(()=>note.hidden=true,2200)}
function mark(a){return '<button class="mark" data-save="'+a.id+'">'+icon('bookmark')+'</button>'}
function sync(){
 $$('[data-save]').forEach(b=>{const a=find(b.dataset.save), on=saved.has(a.id), label=on?'Bỏ lưu':'Lưu bài';
 b.classList.toggle('on',on);b.setAttribute('aria-label',label+' '+a.title);b.setAttribute('aria-pressed',on);b.title=label;
 if(b.matches('.btn,.saveLink'))b.innerHTML=icon('bookmark')+(on?'Đã lưu':'Lưu bài')});
 $('#savedN').hidden=!saved.size;$('#savedN').textContent=saved.size;
 $('#progress').textContent='Đã học '+done.size+'/'+lessons.length+' bài';
}
const title=a=>'<h3><button class="open" data-open="'+a.id+'">'+a.title+'</button></h3>';
const tag=a=>'<span class="tag">'+a.tag+'</span>';
const slides=[
 {id:'tro-ly-ai',title:$('#headline').innerHTML,lead:$('#lead').textContent,alt:$('#heroImage').alt,image:'tieu-diem'},
 {id:'bao-cao',title:'Đối chiếu số liệu<br>trong Excel',lead:'Dùng một bảng tính mẫu để tìm phần chênh lệch, đọc đúng các số âm và đối chiếu tổng doanh thu trong 10 phút.',alt:'Máy tính và biểu đồ cột trên nền xanh.',image:'print-excel'},
 {id:'goi-video',title:'Nhận dựng video<br>cho quán nhỏ',lead:'Từ cảnh quay khách gửi đến video dọc 20 giây. Học cách chốt phạm vi công việc, tính giá và bàn giao bản dựng.',alt:'Máy quay phim trên nền tím.',image:'print-video'}
];
function feature(step){
 first=(first+step+slides.length)%slides.length;
 const slide=slides[first],a=find(slide.id);
 $('#headline').innerHTML=slide.title;
 $('#lead').textContent=slide.lead;
 $('.category').textContent=first===0?a.tag:kind(a);
 $('#heroImage').alt=slide.alt;
 $('#heroImage').src='./assets/'+slide.image+'.webp';
 $('#slideNumber').textContent=(first+1)+' / '+slides.length;
 $('#read').dataset.open=$('#featurePicture').dataset.open=slide.id;
 $('.saveLink').dataset.save=slide.id;sync();
}
let startTouch;
$('#featurePicture').addEventListener('touchstart',e=>{startTouch=e.touches.length===1?e.touches[0]:null},{passive:true});
$('#featurePicture').addEventListener('touchend',e=>{
 if(!startTouch)return;
 const t=e.changedTouches[0],dx=t.clientX-startTouch.clientX,dy=t.clientY-startTouch.clientY;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*2){if(e.cancelable)e.preventDefault();feature(dx<0?1:-1)}
 startTouch=null;
},{passive:false});
const sections={'Tất cả':null,'Công việc':['Văn phòng','Tự động hóa','Quản lý'],'Sáng tạo':['Sáng tạo','Marketing','Bán hàng'],'Học tập':['Học tập'],'Du lịch':['Du lịch']};
let selected='Tất cả';
$('#trendFilters').innerHTML=Object.keys(sections).map(t=>'<button data-filter="'+t+'">'+t+'</button>').join('');
function drawTrends(){
 const order=['gemini-live','doc-bieu-do','flow-video','notebooklm','thu-nghiem-ai','thuong-hieu','tro-ly-ai','anh-san-pham','copilot-excel'];
 const list=trends.slice().sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)).filter(a=>!sections[selected]||sections[selected].includes(a.tag));
 $$('#trendFilters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===selected));
 $('#trendsList').innerHTML=list.slice(0,expanded||selected!=='Tất cả'?list.length:3).map(a=>'<article class="card t-'+a.art+'"><div class="cover">'+img(a)+'</div>'+mark(a)+'<div class="cardBody"><div class="byline">'+tag(a)+'<span>'+a.source[0]+'</span></div>'+title(a)+'<div class="meta">'+icon('calendar')+a.date+'</div></div></article>').join('');
 const btn=$('#expand');btn.hidden=selected!=='Tất cả'||list.length<=3;
 btn.innerHTML=expanded?'Thu gọn'+icon('up'):'Xem tất cả'+icon('arrow');
 btn.setAttribute('aria-expanded',expanded);sync();
}
const fields=['Tất cả',...new Set(lessons.map(a=>a.tag))];
$('#fields').innerHTML=fields.map(s=>'<button class="chip" data-field="'+s+'">'+s+'</button>').join('');
function drawLessons(){
 $$('#fields button').forEach(b=>{let v=b.dataset.field===currentField;b.classList.toggle('active',v);b.setAttribute('aria-pressed',v)});
 let items=lessons.filter(a=>(currentField==='Tất cả'||currentField===a.tag)&&a.min<=Number($('#minutes').value));
 $('#lessonList').innerHTML=items.slice(0,limit).map(a=>'<article class="lesson t-'+a.art+'">'+mark(a)+'<div class="kicker">'+icon(({agent:'copy',video:'film',excel:'bars',shop:'map',learn:'book',marketing:'megaphone'})[a.art])+a.tag+'</div>'+title(a)+'<p>'+a.intro+'</p><div class="meta">'+icon('clock')+a.min+' phút'+(done.has(a.id)?' · '+icon('check')+' Đã học':'')+'</div></article>').join('')||'<div class="empty"><p>Chưa có bài phù hợp với thời lượng này.</p><button class="textBtn" data-action="reset">Xóa bộ lọc</button></div>';
 $('#more').hidden=items.length<=6;$('#more').textContent=limit===6?'Xem thêm '+(items.length-6)+' bài':'Thu gọn';sync();
}
$('#services').innerHTML=services.map(a=>'<article class="offer t-'+a.art+'">'+mark(a)+'<span class="serviceIcon">'+icon(a.icon)+'</span>'+title(a)+'<p>'+a.intro+'</p><div class="meta">Xem hướng dẫn '+icon('arrow')+'</div></article>').join('');
function updatePrice(){
 const vals=['hours','rate','cost'].map(k=>$('#'+k));
 $('#price').textContent=vals.every(i=>i.validity.valid)?Math.round(+vals[0].value*+vals[1].value + +vals[2].value).toLocaleString('vi-VN')+' đ':'Kiểm tra số nhập';
}
$('#calculator').oninput=updatePrice;$('#calculator').onsubmit=e=>e.preventDefault();
$('#minutes').onchange=()=>{limit=6;drawLessons()};
function promptInput(a,location){
 const input=location+'Prompt';
 return '<textarea class="promptText" id="'+input+'" aria-label="Nội dung prompt" spellcheck="false">'+a.prompt+'</textarea><div class="inline"><button class="btn primary" data-copy="'+input+'">'+icon('copy')+'Sao chép prompt</button><button class="textBtn" data-restore="'+input+'" data-id="'+a.id+'">Đặt lại mẫu</button></div><div class="quick"><span>Dán prompt vào</span><a target="_blank" rel="noopener noreferrer" href="https://chatgpt.com/">ChatGPT</a><a target="_blank" rel="noopener noreferrer" href="https://gemini.google.com/">Gemini</a><a target="_blank" rel="noopener noreferrer" href="https://claude.ai/">Claude</a><a target="_blank" rel="noopener noreferrer" href="https://copilot.microsoft.com/">Copilot</a></div>';
}
$('#promptTopics').innerHTML=topics.map((t,i)=>'<button data-topic="'+i+'">'+t[1]+'</button>').join('');
function drawPrompt(i){
 if($('#boxPrompt'))drafts[activeTopic]=$('#boxPrompt').value;
 activeTopic=i;const a=find(topics[i][0]);
 $$('[data-topic]').forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',j===i)});
 $('#promptBox').innerHTML='<h3>'+topics[i][1]+'</h3>'+promptInput(a,'box')+'<button class="textBtn" data-open="'+a.id+'">Xem bài hướng dẫn</button>';
 if(drafts[i]!==undefined)$('#boxPrompt').value=drafts[i];
}
const row=a=>'<button class="row" data-open="'+a.id+'">'+img(a)+'<span><b>'+a.title+'</b><small>'+kind(a)+' · '+a.tag+(a.min?' · '+a.min+' phút':'')+'</small></span></button>';
const tripLink=d=>'<a class="row" href="'+site+d[1]+'">'+icon('map')+'<span><b>'+d[0]+'</b><small>Du lịch cùng Mèo</small></span></a>';
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
function search(q,ask){
 const tip=window.MewTools?.suggest(q);
 if(tip&&!tip.url.startsWith('/mew-ai/#')){
   return '<a class="row" href="'+tip.url+'">'+icon('map')+'<span><b>'+tip.title+'</b><small>'+tip.hint+'</small></span></a>';
 }
 const key=norm(q), terms=key.split(' ').filter(t=>t.length>=2&&!['minh','toi','muon','cach','lam','cho','voi','gi','nao','nha','the','giup','meo','cua','co','theo','can','dung','trong','va','mot','hay','ai'].includes(t));
 if(!key||!terms.length)return (ask?lessons.slice(0,3):trends.slice(0,3)).map(row).join('');
 const match=(s,t)=>(' '+norm(s)+' ').includes(' '+t+' ');
 const score=(a,b)=>terms.reduce((n,t)=>n+(match(a,t)?4:match(b,t)?1:0),0)+(norm(a).includes(key)?10:0);
 const hits=all.map(a=>[score([a.title,a.tag,kind(a),a.source?.[0],topics.find(t=>t[0]===a.id)?.[1]].join(' '),a.intro+' '+a.prompt),row(a)]);
 destinations.forEach(d=>hits.push([score('Du lịch '+d[0],d[2]),tripLink(d)]));
 places.forEach(d=>{const rank=score(d[0],d[2]);if(rank>=4)hits.push([rank+1,tripLink(d)])});
 const best=Math.max(0,...hits.map(h=>h[0]));
 const cutoff=best>=12?6:best>=4?3:1;
 const sorted=hits.filter(h=>h[0]>=cutoff).sort((a,b)=>b[0]-a[0]);
 if(!sorted.length)return '<div class="empty"><p>Mèo chưa tìm thấy bài phù hợp. Thử “Excel”, “video” hoặc “du lịch” nhé.</p></div>';
 return (ask?'<p class="small">Mèo gợi ý bạn bắt đầu từ những bài này.</p>':'')+sorted.slice(0,ask?5:sorted.length).map(h=>h[1]).join('');
}
const related={
 'gemini-live':'lich-trinh','doc-bieu-do':'bao-cao','flow-video':'video-ngan','tro-ly-ai':'bien-ban',
 'notebooklm':'on-thi','thu-nghiem-ai':'phan-hoi','thuong-hieu':'goi-noi-dung','anh-san-pham':'poster','copilot-excel':'goi-bao-cao',
 'video-ngan':'goi-video','bao-cao':'goi-bao-cao','tin-nhan':'goi-noi-dung','poster':'goi-noi-dung','bien-ban':'thu','lich-trinh':'gemini-live','on-thi':'notebooklm','phan-hoi':'thu-nghiem-ai','thu':'tin-nhan','goi-bao-cao':'bao-cao','goi-noi-dung':'thuong-hieu','goi-video':'video-ngan'
};
function diagram(a){
 const charts={
 'doc-bieu-do':['Tỷ lệ đơn đúng hẹn',100,['Tháng 10',80,'80%'],['Tháng 11',88,'88%']],
 'gemini-live':['Tổng tiền có 20 kg hành lý',1500,['Vé A',1430,'1.430.000 đ'],['Vé B',1350,'1.350.000 đ']],
 'thu-nghiem-ai':['Thời gian hoàn thành',45,['Cách cũ',45,'45 phút'],['Dùng AI',35,'35 phút']],
 'bao-cao':['Doanh thu lũy kế',80,['Hôm qua',70,'70 triệu'],['Hôm nay',79,'79 triệu']],
 'copilot-excel':['Tỷ lệ hoàn thành kế hoạch',100,['A',90,'90%'],['B',50,'50%'],['Cả nhóm',190/3,'63,33%']],
 'goi-bao-cao':['Doanh thu sau khi hủy đơn',340,['Ban đầu',340,'340.000 đ'],['Còn lại',240,'240.000 đ']]
 };
 const timelines={
 'video-ngan':[[3,'Bẻ bánh'],[12,'Làm nhân'],[10,'Lên đĩa'],[5,'Đặt món']],
 'flow-video':[[4,'Mở cửa'],[6,'Rót cà phê'],[5,'Bên cửa sổ']],
 'lich-trinh':[[35,'Đi lại'],[50,'Tham quan'],[20,'Cà phê'],[15,'Dự phòng']]
 };
 if(charts[a.id]){
  const [name,max,...data]=charts[a.id];
  return '<figure class="bars"><figcaption>'+name+' · Ví dụ</figcaption>'+data.map(([x,y,z])=>'<div><span>'+x+'</span><span class="rail"><i style="width:'+100*y/max+'%"></i></span><strong>'+z+'</strong></div>').join('')+'</figure>';
 }
 if(timelines[a.id]){
  const data=timelines[a.id],unit=a.id==='lich-trinh'?' phút':' giây';
  return '<figure class="bars"><figcaption>Phân bổ thời gian · '+data.reduce((sum,v)=>sum+v[0],0)+unit+'</figcaption><div class="stripe">'+data.map(([n],i)=>'<span class="branch'+i+'" style="flex:'+n+'"></span>').join('')+'</div><div class="key">'+data.map(([n,label],i)=>'<span class="branch'+i+'">'+label+' · '+n+unit+'</span>').join('')+'</div></figure>';
 }
 return '';
}
function article(a){
 const more=find(related[a.id]);
 const follow=a.source?'Nguồn '+a.source[0]+' · '+a.date:isLesson(a)?'Thực hành trong '+a.min+' phút':'Gợi ý dịch vụ';
 return '<article class="detail t-'+a.art+'">'+tag(a)+'<h2 id="dlgTitle">'+a.title+'</h2><div class="meta">'+follow+'</div>'+studyTabs()+'<div class="prose"><div class="storyArt">'+img(a)+'</div><p>'+a.intro+'</p><h3>'+(a.source?'Thử áp dụng':isLesson(a)?'Các bước thực hành':'Từ bài mẫu đến bàn giao')+'</h3><ol>'+a.steps.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+diagram(a)+'<p class="example"><b>Ví dụ</b><br>'+a.example+'</p></div><h3>Prompt dùng thử</h3><p class="copyIntro">Thử với dữ liệu mẫu rồi thay bằng tình huống của bạn. Nhớ ẩn thông tin cá nhân và dữ liệu nội bộ.</p>'+promptInput(a,'view')+
 (a.source?'<a class="ref" href="'+a.source[1]+'" target="_blank" rel="noopener">Đọc nguồn từ '+a.source[0]+'</a>':'')+
 (a.source2?'<a class="ref" href="'+a.source2[1]+'" target="_blank" rel="noopener">Chi tiết về '+a.source2[0]+'</a>':'')+
 (a.id==='lich-trinh'||a.id==='gemini-live'?'<a class="ref" href="'+site+'#tuyen">Xem tuyến đi bộ trên trang du lịch</a>':'')+
 (['goi-bao-cao','goi-video','goi-noi-dung','bao-cao'].includes(a.id)?'<a class="ref" href="/mew-gia-dinh/#thu">So thu nhập sau chi phí mỗi giờ →</a>':'')+
 '<div class="inline"><button class="btn outline" data-save="'+a.id+'"></button>'+(isLesson(a)?'<button class="btn outline" data-done="'+a.id+'" aria-pressed="'+done.has(a.id)+'">'+icon('check')+(done.has(a.id)?'Đã học xong':'Đánh dấu đã học')+'</button>':'')+'<button class="textBtn" data-action="share">Chép liên kết</button><button class="textBtn" data-action="social">Chia sẻ</button></div>'+(more?'<h3>Thử làm tiếp</h3>'+row(more):'')+'</article>';
}
function openPanel(type,value='',push=true){
 if(push){
 if(panel.open&&viewer.length){
  const prev=viewer.at(-1);prev.y=panel.scrollTop;
  if($('#viewPrompt'))prev.draft=$('#viewPrompt').value;
 }
 if(viewer.length>=16)viewer.shift();
 viewer.push({type,value,y:0});
 }
 const heading=t=>'<h2 id="dlgTitle">'+t+'</h2>';
 let label='Mew AI',html='';
 if(type==='article'){
 const a=find(value);if(!a)return;label=kind(a);html=article(a);
 }else if(type==='search'||type==='ask'){
 const ask=type==='ask';label=ask?'Hỏi Mèo':'Tra cứu';
 html=(ask?'<img class="guide" width="68" height="68" src="./assets/mew.webp?v=2" alt="Mew AI">':'')+heading(ask?'Bạn đang muốn làm gì?':'Tìm kiếm trên Mew AI')+
 (ask?'<p class="copyIntro">Tìm bài học, địa điểm, tài chính, gia đình và lịch âm theo từ khóa. Bạn có thể gõ tiếng Việt không dấu.</p>':'')+
 '<input class="searchInput" type="search" aria-label="Từ khóa" placeholder="Thử tìm Excel, video, đi Sài Gòn…" maxlength="160"><div class="chips">'+['Báo cáo Excel','Kiếm tiền','Video','Du lịch'].map(s=>'<button class="chip" data-query="'+s+'">'+s+'</button>').join('')+'</div><div id="matches" aria-live="polite"></div>';
 }else if(type==='progress'||type==='saved'){
 const learn=type==='progress',items=learn?lessons.filter(a=>done.has(a.id)):[...saved].reverse().map(find);
 html=heading(learn?'Bài đã học ('+items.length+'/'+lessons.length+')':'Bài đã lưu ('+items.length+')')+'<p class="copyIntro">Danh sách chỉ lưu trên trình duyệt này.</p>'+
 (items.length?items.map(row).join(''):'<div class="empty"><p>'+(learn?'Đánh dấu đã học ở cuối mỗi bài thực hành.':'Nhấn biểu tượng dấu trang để giữ lại bài yêu thích.')+'</p></div>')+
 (learn&&done.size<lessons.length?'<h3>Học tiếp</h3>'+row(lessons.find(a=>!done.has(a.id))):!items.length?row(trends[0]):'');
 }else if(type==='about'){
 html='<div class="about"><img src="./assets/mew.webp?v=2" alt="">'+heading('Về Mew AI')+'<p>Mew AI là góc học và thực hành AI của Mèo Siêu Quậy. Các bài xu hướng có ngày công bố hoặc cập nhật theo nguồn được dẫn trong bài. Bài thực hành do Mew AI biên soạn với tình huống minh họa.</p><p>Chọn liên kết của từng nhà phát triển để đọc tin mới. Công cụ có thể yêu cầu tài khoản hoặc gói trả phí. Hãy kiểm tra kết quả trước khi sử dụng cho công việc.</p><p>Mục Hỏi Mèo gợi ý theo từ khóa trong kho bài và danh sách điểm đến. Bài đã lưu, tiến độ học và thẻ cần ôn được giữ trong trình duyệt của bạn. Trang không gửi câu hỏi và nội dung bạn nhập vào prompt cho dịch vụ AI. Các ví dụ giá chỉ để tập tính chi phí.</p><p>Hình minh họa được tạo bằng AI. <a href="'+site+'">Ghé trang du lịch của Mèo</a></p></div>';
 }else if(type==='travel'){
 html=heading('Du lịch cùng Mèo')+'<a class="row" href="'+site+'"><img src="./assets/mew.webp?v=2" alt=""><b>Trang chủ Mèo Siêu Quậy</b></a>'+destinations.map(tripLink).join('');
 }
 $('#goBack').hidden=viewer.length<=1;$('#panelKind').textContent=label;area.innerHTML=html;
 if(type==='article'){
 lessonStudy=viewer.at(-1).study??=makeState(value,'read');
 renderStudy(lessonStudy);
 }
 if($('#viewPrompt')&&viewer.at(-1)?.draft!==undefined)$('#viewPrompt').value=viewer.at(-1).draft;
 if(!panel.open)panel.showModal();panel.scrollTop=viewer.at(-1)?.y||0;sync();
 if(type==='article'&&push)window.mewGA?.open(value);
 const input=$('.searchInput');
 if(input){input.value=value;input.oninput=()=>{viewer.at(-1).value=input.value;$('#matches').innerHTML=search(input.value,type==='ask')};input.oninput();input.focus({preventScroll:true})}
 else{$('[data-action="close"]').focus({preventScroll:true})}
}
panel.addEventListener('close',()=>{viewer=[];note.hidden=true;document.body.append(note);if(location.hash.startsWith('#bai/'))history.replaceState(null,'',location.pathname+location.search+'#xu-huong')});
panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
async function copy(text,el){
 try{await navigator.clipboard.writeText(text);notify(el?'Đã sao chép prompt':'Đã chép liên kết');return true}
 catch{
  const box=el||document.createElement('textarea');
  if(!el){area.append(box);box.value=text}
  box.focus();box.select();
  try{if(document.execCommand('copy')){notify('Đã sao chép');if(!el)box.remove();return true}}catch{}
  notify('Chọn Sao chép để lấy nội dung đã bôi đen.');return false;
 }
}
function menu(show){$('#nav').classList.toggle('show',show);const b=$('.menu');b.setAttribute('aria-expanded',show);b.setAttribute('aria-label',show?'Đóng trình đơn':'Mở trình đơn');b.innerHTML=icon(show?'x':'menu')}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a'), d=b?.dataset;
 if(d?.action==='menu'){menu(!$('#nav').classList.contains('show'));return}
 if($('#nav').classList.contains('show'))menu(false);
 if(!b)return;
 if(d.save){
 toggle(saved,d.save);const ok=writeList('saved',saved);sync();notify((saved.has(d.save)?'Đã lưu bài':'Đã bỏ lưu')+(ok?'':' trong phiên này'));
 if(ok&&saved.has(d.save))window.mewGA?.save(d.save);
 return;
 }
 if(d.done){
 toggle(done,d.done);const ok=writeList('done',done);b.setAttribute('aria-pressed',done.has(d.done));b.innerHTML=icon('check')+(done.has(d.done)?'Đã học xong':'Đánh dấu đã học');drawLessons();notify(ok?'Đã cập nhật tiến độ':'Tiến độ chỉ lưu trong phiên này');return;
 }
 if(studyAction(b,d))return;
 if(d.open){openPanel('article',d.open);return}
 if(d.filter){selected=d.filter;expanded=false;drawTrends();return}
 if(d.field){currentField=d.field;limit=6;drawLessons();return}
 if(d.topic!==undefined){drawPrompt(Number(d.topic));if(small())$('#promptBox').scrollIntoView({block:'nearest'});return}
 if(d.copy){
  const box=document.getElementById(d.copy);
  if(!box.value.trim())return notify('Nhập prompt trước khi sao chép.');
  // Giữ mã bài trước khi đợi clipboard, kể cả khi người đọc đổi mẫu ngay sau đó.
  const inLibrary=d.copy==='boxPrompt';
  const id=inLibrary?topics[activeTopic][0]:viewer.at(-1)?.value;
  copy(box.value,box).then(ok=>{if(ok)window.mewGA?.copy(id,inLibrary)});
  return;
 }
 if(d.restore){document.getElementById(d.restore).value=find(d.id).prompt;notify('Đã khôi phục mẫu');return}
 if(d.query){$('.searchInput').value=d.query;$('.searchInput').oninput();return}
 switch(d.action){
 case 'next':case 'prev':feature(d.action==='next'?1:-1);break;
 case 'expand':expanded=!expanded;drawTrends();break;
 case 'reset':currentField='Tất cả';$('#minutes').value='999';limit=6;drawLessons();break;
 case 'more':limit=limit===6?lessons.length:6;drawLessons();if(limit===6)$('#ung-dung').scrollIntoView();break;
 case 'social':window.MewTools?.share('/mew-ai/#bai/'+viewer.at(-1).value);break;
 case 'share':copy(location.origin+location.pathname+'#bai/'+viewer.at(-1).value);break;
 case 'back':{viewer.pop();const v=viewer.at(-1);if(v)openPanel(v.type,v.value,false);break}
 case 'close':panel.close();break;
 case 'search':case 'about':case 'saved':case 'ask':case 'progress':case 'travel':openPanel(d.action);break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!panel.open)menu(false);
 if(e.key==='/'&&!document.querySelector('#mw-sheet[open]')&&!panel.open&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();openPanel('search')}
});
function activeLink(){
 let id='trang-chu';for(const sec of $$('main>section'))if(sec.getBoundingClientRect().top<=115)id=sec.id;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)id='kho-prompt';
 $$('#nav a').forEach(a=>{let on=a.hash==='#'+id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
function loadRoute(){if(location.hash.startsWith('#bai/')){const article=find(location.hash.slice(5));if(article)openPanel('article',article.id)}}
addEventListener('hashchange',loadRoute);addEventListener('scroll',activeLink,{passive:true});
addEventListener('resize',activeLink);
const promptSearch=$('#findPrompt');
promptSearch.placeholder='Tìm trong '+topics.length+' mẫu';
const noResult=document.createElement('p');noResult.className='small';noResult.textContent='Không có mẫu phù hợp. Hãy thử từ khác.';noResult.hidden=true;
$('#promptTopics').append(noResult);
promptSearch.addEventListener('input',()=>{
 const terms=norm(promptSearch.value).split(' ').filter(Boolean);
 const choices=$$('[data-topic]');
 choices.forEach((b,i)=>{
 const a=find(topics[i][0]),key=norm([topics[i][1],a.title,a.tag,kind(a),a.prompt].join(' '));
 b.hidden=!terms.every(t=>key.includes(t));
 });
 const next=choices.find(b=>!b.hidden);
 noResult.hidden=!!next;
 $('#promptBox').hidden=!next;
 if(next&&choices[activeTopic].hidden)drawPrompt(Number(next.dataset.topic));
 $('#promptTopics').scrollTop=0;
});

startStudy();drawTrends();drawLessons();drawPrompt(0);updatePrice();activeLink();loadRoute();

