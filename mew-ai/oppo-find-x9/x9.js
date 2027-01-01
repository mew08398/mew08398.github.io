'use strict';
(()=>{
 const $=s=>document.querySelector(s), dialog=$('dialog'), body=$('#body');
 const items=x9Lessons;
 const number=i=>String(i+1).padStart(2,'0');
 const key='mew-ai:find-x9:v1';
 const categories=['Tất cả','Ghi nhớ','Công việc','Hình ảnh','Đã lưu'];
 const symbol=(d)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
 const bookmark=symbol('M6 3h12v18l-6-4-6 4z');
 const category=i=>1+Math.floor(i/3);
 const localOnly=()=>$('#storage').textContent='Trình duyệt chặn lưu trữ. Tiến độ chỉ giữ trong lần mở này.';
 let state={},filter=0,index=0;
 try{state=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{localOnly()}
 const progress=items.map(a=>({saved:!!state[a.id]?.saved,done:!!state[a.id]?.done,
   ticks:a.steps.map((_,i)=>!!state[a.id]?.ticks?.[i])}));
 function persist(){
   try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(items.map((a,i)=>[a.id,progress[i]]))));return true}
   catch{localOnly();return false}
 }
 const filters=$('#filters');
 filters.innerHTML=categories.map((c,i)=>'<button data-filter="'+i+'">'+c+'</button>').join('');
 function draw(){
   const n=progress.filter(p=>p.done).length,next=progress.findIndex(p=>!p.done);
   $('#count').textContent=n+' / '+items.length+' bài đã xong';
   $('progress').value=n;
   $('#start').textContent=(n===items.length?'Ôn lại từ bài 01':(n?'Học tiếp bài ':'Bắt đầu bài ')+number(next))+'  →';
   $('#start').dataset.open=Math.max(0,next);
   filters.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',i===filter));
   $('#list').innerHTML=items.map((a,i)=>{
     const p=progress[i],group=category(i);
     if(filter&&filter!==group&&!(filter===4&&p.saved))return '';
     return '<article class="g'+group+'"><div class="line"><span class="icon">'+symbol(a.icon)+'</span><span class="no">BÀI '+number(i)+'</span><button class="save" aria-label="Lưu bài '+number(i)+'" aria-pressed="'+p.saved+'" data-save="'+i+'">'+bookmark+'</button></div>'+
      '<p>'+a.tool+'</p><h3><button data-open="'+i+'">'+a.title+'</button></h3><div class="line meta"><span>'+(p.done?'✓ Đã hoàn thành':a.min+' phút'+(p.ticks.some(Boolean)?' · '+p.ticks.filter(Boolean).length+'/3 bước':''))+'</span><span aria-hidden="true">→</span></div></article>';
   }).join('')||'<p class="empty">Chưa lưu bài nào. Chọn biểu tượng dấu trang ở góc trên của bài để lưu.</p>';
 }
 function openLesson(i){
   index=i;
   const a=items[i],p=progress[i],next=items[i+1];
   $('#serial').textContent='Bài '+number(i)+' / '+items.length+' · '+a.min+' phút';
   body.className='g'+category(i);
   body.innerHTML='<b class="tool">'+a.tool+'</b><h2 id="lessonTitle">'+a.title+'</h2>'+
    (a.sample?'<div class="sample"><b>'+a.caption+'</b><p id="sample">'+a.sample+'</p><button id="copy">Sao chép mẫu</button><span id="message" role="status"></span></div>':'')+
    '<div class="map" aria-label="Chọn bước để xem hướng dẫn">'+a.steps.map(([label],j)=>'<button data-jump="'+j+'">'+label+'</button>').join('')+'</div>'+
    '<h3>Thực hành trên máy</h3>'+a.steps.map(([title,text],j)=>'<label class="step"><input type="checkbox" data-tick="'+j+'" '+(p.ticks[j]?'checked':'')+'><span><b>'+(j+1)+'. '+title+'</b>'+text+'</span></label>').join('')+
    '<div class="result"><b>Tự kiểm tra kết quả</b><p>'+a.check+'</p></div>'+
    '<details><summary>Gặp khó khi thao tác?</summary><p>'+a.tip+'</p></details>'+
    '<details><summary>Thẻ ghi nhớ · '+a.quiz[0]+'</summary><p>'+a.quiz[1]+'</p></details>'+
    '<div class="sources">Hướng dẫn gốc · '+a.refs.map(([label,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join(' · ')+'</div>'+
    '<div class="actions"><button class="how" id="shareLesson">Chia sẻ</button><button id="done" class="dark"></button><button class="how" '+(next?'data-open="'+(i+1)+'"':'data-exit')+'>'+(next?'Bài '+number(i+1)+' →':'Về danh sách')+'</button></div>';
   updateDone();
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;$('#close').focus({preventScroll:true});
   window.mewGA?.open(a.id);
 }
 function updateDone(){
   const on=progress[index].done;
   $('#done').textContent=on?'✓ Đã xong · Hoàn tác':'Đánh dấu hoàn thành';
   $('#done').setAttribute('aria-pressed',on);
 }
 async function copySample(){
   const a=items[index],msg=$('#message');
   try{await navigator.clipboard.writeText(a.sample)}
   catch{
     const selection=getSelection(),r=document.createRange();
     r.selectNodeContents($('#sample'));selection.removeAllRanges();selection.addRange(r);
     try{if(!document.execCommand('copy'))throw Error();selection.removeAllRanges()}
     catch{msg.textContent='Nhấn giữ đoạn mẫu để sao chép.';return}
   }
   msg.textContent='Đã sao chép';
   if(a.prompt)window.mewGA?.copy(a.id,false);
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   const d=b.dataset;
   if(d.open!=null)openLesson(+d.open);
   if(d.filter!=null){filter=+d.filter;draw()}
   if(d.save!=null){
     const i=+d.save,p=progress[i];p.saved=!p.saved;
     if(persist()&&p.saved)window.mewGA?.save(items[i].id);
     draw();($('#list [data-save="'+i+'"]')||$('#filters [aria-pressed="true"]')).focus({preventScroll:true});
   }
   if(d.jump!=null){
     const target=body.querySelectorAll('.step')[+d.jump];
     dialog.scrollTo({top:target.getBoundingClientRect().top-dialog.getBoundingClientRect().top+dialog.scrollTop-72,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
     target.querySelector('input').focus({preventScroll:true});
   }
   if(b.id==='copy')copySample();
   if(b.id==='shareLesson')window.MewTools?.share('/mew-ai/oppo-find-x9/#bai/'+items[index].id);
   if(b.id==='done'){
     const p=progress[index];p.done=!p.done;
     if(p.done){p.ticks.fill(true);body.querySelectorAll('[data-tick]').forEach(el=>el.checked=true)}
     persist();updateDone();draw();
   }
   if(b.id==='close'||d.exit!=null)dialog.close();
 });
 body.addEventListener('change',e=>{
   const el=e.target;
   if(el.dataset.tick==null)return;
   const p=progress[index];p.ticks[+el.dataset.tick]=el.checked;
   if(!el.checked)p.done=false;
   persist();updateDone();draw();
 });
 dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 });
 const route=()=>{
   const n=items.findIndex(a=>location.hash==='#bai/'+a.id);
   if(n>=0)openLesson(n);
 };
 dialog.addEventListener('close',()=>{if(location.hash.startsWith('#bai/'))history.replaceState(null,'',location.pathname+location.search)});
 addEventListener('hashchange',route);
 route();
 $('.how').addEventListener('click',()=>$('#setup').open=true);
 draw();
})();
