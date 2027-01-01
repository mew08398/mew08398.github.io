'use strict';
(()=>{
 // Trang đo riêng không nhận dữ liệu biểu mẫu, ảnh hay lựa chọn cá nhân.
 const page=new Map([
  ['#gia-dinh',['mew-gia-dinh','Mew Gia Đình']],
  ['#huyen-hoc',['mew-huyen-hoc','Mew Huyền Học']]
 ]).get(location.hash);
 if(!page||window.top===window||navigator.webdriver||!window.khoiTaoMewGA)return;
 try{
  if(localStorage.getItem('khong-dem'))return;
  const [path,title]=page;
  window.khoiTaoMewGA((id,options)=>{
    const fixed={page_title:title,page_location:location.origin+'/'+path+'/',page_referrer:'',content_group:path};
    gtag('config',id,{...options,...fixed,send_page_view:false});
    gtag('event','page_view',{...fixed,send_to:id});
  });
 }catch{}
})();
