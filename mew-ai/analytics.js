'use strict';
(()=>{
  if(!window.khoiTaoMewGA || window.mewGA)return;

  // Chỉ tra mã bài công khai. Không đọc ô prompt, từ khóa hay dữ liệu đã lưu.
  const catalog=new Map();
  const isX9=typeof x9Lessons!=='undefined';
  for(const [items,type] of isX9?[[x9Lessons,'lesson']]:[[lessons,'lesson'],[trends,'trend'],[services,'service']]){
    for(const {id} of items)catalog.set(id,type);
  }

  try{
    window.khoiTaoMewGA((measurementId,options)=>{
      const referrer=document.referrer ? new URL(document.referrer) : null;
      const page={
        page_location:isX9?'https://mew08398.github.io/mew-ai/oppo-find-x9/':'https://mew08398.github.io/mew-ai/',
        page_title:isX9?'AI trên OPPO Find X9 · Mew AI':'Mew AI – Xu hướng, kỹ năng và ứng dụng AI',
        page_referrer:referrer && /^https?:$/.test(referrer.protocol) ? referrer.origin+'/' : '',
        content_group:'mew-ai'
      };

      // Chỉ dùng nguồn đã biết và mã bài có sẵn. Không chuyển chuỗi truy vấn cho GA.
      const sources={fb:'facebook',zl:'zalo',tt:'tiktok',yt:'youtube',ig:'instagram',th:'threads'};
      const url=new URL(location.href);
      const campaign=(url.searchParams.get('b')||'').toLowerCase();
      const code=campaign.split('-')[0];
      if(Object.hasOwn(sources,code)){
        const slug=campaign.slice(code.length+1);
        options.campaign_source=sources[code];
        options.campaign_medium='social';
        options.campaign_name=code+'-'+(catalog.has(slug)?slug:'mew-ai');
      }
      // Trang định tuyến bằng hash. Bỏ tham số trước khi thẻ tải và khi chép liên kết.
      if(url.search)history.replaceState(history.state,'',url.pathname+url.hash);

      const send=(name,params={})=>{
        try{window.gtag('event',name,{send_to:measurementId,...page,...params})}catch{}
      };
      window.gtag('config',measurementId,{...options,...page,send_page_view:false});
      send('page_view');

      function record(name,id,extra){
        const type=catalog.get(id);
        if(type)send(name,{content_id:id,content_type:type,...extra});
      }
      window.mewGA=Object.freeze({
        open:id=>record('lesson_open',id),
        save:id=>record('article_save',id),
        copy:(id,inLibrary)=>record('prompt_copy',id,{copy_source:inLibrary?'library':'article'})
      });
    });
  }catch{
    // Đọc bài và sao chép vẫn hoạt động nếu Analytics bị chặn.
  }
})();
