'use strict';
(()=>{
 // Trang đo riêng không nhận dữ liệu biểu mẫu, ảnh hay lựa chọn cá nhân.
 const page=new Map([
  ['#vip',['hoi-vien-vip','Hội viên VIP']],
  ['#ky-nang',['mew-ky-nang','Mew Kỹ Năng']],
  ['#gia-dinh',['mew-gia-dinh','Mew Gia Đình']],
  ['#huyen-hoc',['mew-huyen-hoc','Mew Huyền Học']]
 ]).get(location.hash);
 if(!page||window.top===window||navigator.webdriver||!window.khoiTaoMewGA)return;
 try{
  // Web khác nhúng trang đếm này thì không đếm (đọc địa chỉ của họ sẽ báo lỗi và dừng ở đây)
  if(window.parent.location.origin!==location.origin)return;
  if(localStorage.getItem('khong-dem'))return;
  const [path,title]=page;
  window.khoiTaoMewGA((id,options)=>{
    const fixed={page_title:title,page_location:location.origin+'/'+path+'/',page_referrer:'',content_group:path};
    gtag('config',id,{...options,...fixed,send_page_view:false});
    gtag('event','page_view',{...fixed,send_to:id});
    const allowed=new Set(['save','copy','share-device','facebook','zalo-web',...(path==='mew-gia-dinh'?
      ['finance-nghe','finance-thu','finance-chi','finance-tietkiem','finance-dautu']:path==='mew-huyen-hoc'?['customs','calendar-tool','calendar-month']:[])]);
    window.addEventListener?.('message',e=>{
      if(e.origin!==location.origin||e.source!==window.parent||!allowed.has(e.data?.mew))return;
      gtag('event','select_content',{...fixed,send_to:id,content_type:'mew',content_id:e.data.mew});
    });
  });
 }catch{}
})();
