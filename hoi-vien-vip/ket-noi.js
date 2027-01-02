// Optional, independent feed. Only the already-unlocked member page can open it.
'use strict';
(()=>{
 const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
 const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const b64=x=>btoa(String.fromCharCode(...new Uint8Array(x)));
 const rsa={name:'RSA-OAEP',hash:'SHA-256'};
 const iv=()=>crypto.getRandomValues(new Uint8Array(12));
 const aes=(id,salt)=>({name:'AES-GCM',iv:salt,additionalData:enc.encode(id)});
 const meta=/^https:\/\/www\.meta\.ai\/share\/a\/[a-f0-9-]{32,40}\/?$/i;
 function version(s){
   const v=s?.meta?.updatedAt||'';
   const m=v.match(/(\d{1,2})\/(\d{1,2})\/(20\d\d)/);
   const day=m?[m[3],m[2].padStart(2,'0'),m[1].padStart(2,'0')].join('-'):v.match(/20\d\d-\d\d-\d\d/)?.[0];
   const t=v.match(/\b([01]?\d|2[0-3])[:h]([0-5]\d)/);
   const hour=t? +t[1]:/tối/i.test(v)?18:/chiều/i.test(v)?13:/trưa/i.test(v)?11:/sáng/i.test(v)?6:0;
   return day?Date.parse(day+'T00:00:00+07:00')+(hour*60+Number(t?.[2]||0))*60000:NaN;
 }
 async function create(key,url,sheet,base){
   if(!meta.test(url))throw Error('link');
   let id='';
   if(sheet){
     const match=sheet.match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]{20,})(?:\/|$)/);
     if(!match)throw Error('sheet');
     id=match[1];
   }
   const pair=await crypto.subtle.generateKey({...rsa,modulusLength:3072,publicExponent:new Uint8Array([1,0,1])},true,['encrypt','decrypt']);
   const pk=new Uint8Array(await crypto.subtle.exportKey('pkcs8',pair.privateKey));
   const salt=iv();
   try{
     const wrapped=await crypto.subtle.encrypt(aes('mew:vip:recipient:1',salt),key,pk);
     return {url,id,minimum:version(base)||0,count:base?.suKien?.length||0,
       publicKey:b64(await crypto.subtle.exportKey('spki',pair.publicKey)),
       iv:b64(salt),wrapped:b64(wrapped),tag:b64(crypto.getRandomValues(new Uint8Array(32)))};
   }finally{pk.fill(0)}
 }
 async function open(key,v){
   if(v.version!==1||!v.wrapped||!v.data)throw Error('format');
   const bytes=new Uint8Array(await crypto.subtle.decrypt(aes('mew:vip:recipient:1',bin(v.wrapIv)),key,bin(v.wrapped)));
   try{
     const pk=await crypto.subtle.importKey('pkcs8',bytes,rsa,false,['unwrapKey']);
     const once=await crypto.subtle.unwrapKey('raw',bin(v.sealed),pk,{name:rsa.name},{name:'AES-GCM'},false,['decrypt']);
     const data=await crypto.subtle.decrypt(aes('mew:vip:auto:1',bin(v.iv)),once,bin(v.data));
     const x=JSON.parse(dec.decode(data));
     if(!x?.suKien?.length||x.suKien.length!==x.meta.total||!Number.isFinite(version(x)))throw Error('source');
     return x;
   }finally{bytes.fill(0)}
 }
 function setup(key,panel,alive,current){
   if(location.hash!=='#ket-noi')return;
   const area=document.createElement('details');area.open=true;
   area.innerHTML='<summary>Kết nối lịch tự động</summary><p>Chỉ dành cho chủ web. Dán liên kết ứng dụng Meta AI. Có thể thêm Google Sheet riêng sau khi cấp quyền đọc.</p>'+
     '<label>Link Meta AI<input type="url" autocomplete="off" placeholder="https://www.meta.ai/share/a/…"></label>'+
     '<label>Google Sheet (tùy chọn)<input type="url" autocomplete="off" placeholder="https://docs.google.com/spreadsheets/…"></label>'+
     '<button class="primary" type="button">Tạo mã kết nối</button><p role="status"></p>'+
     '<div hidden><label>Mã dành riêng cho GitHub Secrets<textarea rows="3" readonly spellcheck="false"></textarea></label>'+
     '<button type="button">Sao chép mã</button> <a target="_blank" rel="noopener noreferrer" href="https://github.com/mew08398/mew08398.github.io/settings/secrets/actions/new">Mở GitHub Secrets</a>'+
     '<p>Đặt tên MEW_VIP_SETUP, dán mã vào ô Secret rồi lưu. Mã chứa đường dẫn riêng và khóa đã bọc. Không chia sẻ mã hoặc dán vào kho mã nguồn.</p></div>';
   const [url,sheet]=area.querySelectorAll('input'),[go,copy]=area.querySelectorAll('button');
   const msg=area.querySelector('[role=status]'),result=area.querySelector('div'),out=area.querySelector('textarea');
   go.onclick=async()=>{
     const src=current();
     if(src===undefined){msg.textContent='Hãy tải xong lịch đồng bộ trước khi tạo mã.';return}
     go.disabled=true;result.hidden=true;out.value='';msg.textContent='Đang tạo mã trên máy này…';
     try{
       const config=await create(key,url.value.trim(),sheet.value.trim(),src);
       if(!alive())return;
       out.value=b64(enc.encode(JSON.stringify(config)));result.hidden=false;
       msg.textContent='Đã tạo mã. Mật khẩu hội viên không nằm trong mã.';
     }catch{msg.textContent='Kiểm tra lại hai đường dẫn hoặc dùng trình duyệt có Web Crypto.'}
     finally{go.disabled=false}
   };
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.value);msg.textContent='Đã sao chép. Lưu mã trong GitHub Secrets.'}catch{out.select();msg.textContent='Hãy sao chép phần mã đang chọn.'}};
   panel.before(area);
 }
 const api={open,create,version,setup};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else window.MewVipAuto=api;
})();
