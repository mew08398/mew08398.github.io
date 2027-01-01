// Dùng chung cho trang và hộp đọc bài. Giữ thao tác cuộn gốc của trình duyệt.
(()=>{
 const modal=document.querySelector('dialog');
 const rail=document.createElement('div');
 rail.className='scroll-rail';
 rail.setAttribute('role','group');
 rail.setAttribute('aria-label','Cuộn nhanh');
 const controls=['Lên đầu','Xuống cuối'].map((name,i)=>{
   const b=document.createElement('button');
   b.type='button';
   b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M6 13l6-6 6 6M12 7v14"/></svg>';
   b.onclick=()=>{
     const target=modal?.open?modal:window;
     target.scrollTo({top:i?(modal?.open?modal:document.scrollingElement).scrollHeight:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   };
   rail.append(b);
   return {name,b};
 });
 function update(){
   const inside=modal?.open, mobile=matchMedia('(max-width:850px)').matches;
   const bar=modal?.querySelector('.bar,.modalTop');
   const container=inside?(mobile&&bar?bar:modal):document.body;
   if(rail.parentNode!==container){if(container===bar)bar.insertBefore(rail,bar.lastElementChild);else container.append(rail)}
   const el=inside?modal:document.scrollingElement;
   const distance=el.scrollHeight-el.clientHeight;
   if(rail.hidden!==(distance<=4))rail.hidden=distance<=4;
   controls.forEach(({name,b},i)=>{
     const title=name+(inside?' bài':' trang');
     if(b.title!==title){b.title=title;b.setAttribute('aria-label',title)}
     b.disabled=i?el.scrollTop>=distance-2:el.scrollTop<=2;
   });
 }
 let frame;
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 modal?.addEventListener('scroll',schedule,{passive:true});
 if(modal)new MutationObserver(schedule).observe(modal,{attributes:true,attributeFilter:['open','hidden'],subtree:true,childList:true});
 const observer=new ResizeObserver(schedule);
 [document.body,modal,document.querySelector('#body,#panelBody')].forEach(el=>el&&observer.observe(el));
 update();
})();
