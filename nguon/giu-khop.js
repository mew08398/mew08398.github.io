// Đoạn mã ngắn đặt đầu mọi trang. Máy người xem có thể còn giữ bản HTML cũ khoảng 10 phút sau mỗi lần đăng,
// trong khi các tệp .js đã là bản mới, nên hai bên lệch nhau. Khi mã của trang báo lỗi lúc mới mở, đoạn này tải lại
// HTML mới; nếu bản mới gọi tệp khác bản đang xem thì mở lại trang một lần. Lỗi thật thì không mở lại. README: "Đăng bản mới".
const ma=()=>{let x=0;const h=async e=>{const t=e.target,n=e.filename||t&&t.tagName==='SCRIPT'&&t.src||e.reason&&e.reason.stack||'';
 if(x||!n.includes(location.origin+'/')||performance.now()>3e4)return;x=1;
 try{const k='mo-lai',r=await fetch(location.pathname,{cache:'reload'}),s=await r.text();if(!r.ok||Date.now()-(sessionStorage.getItem(k)||0)<6e5)return;
  if(document.readyState==='loading')await new Promise(o=>addEventListener('DOMContentLoaded',o));
  const c=document.documentElement.outerHTML;if((s.match(/\?v=\w{8}/g)||[]).every(v=>c.includes(v)))return;
  sessionStorage.setItem(k,Date.now());location.reload()}catch{}};
 addEventListener('error',h,true);addEventListener('unhandledrejection',h)};
// Từ 31/12/2026 địa chỉ là mew08398.github.io. Trang chuyển hướng ở địa chỉ cũ gửi kèm dấu Hộ chiếu và ngôn ngữ đã chọn sau dấu ~cu= (phần sau # không gửi lên máy chủ).
// Chỉ nhận từ địa chỉ cũ, nhận một lần, không đè dấu đã có ở đây. nut.js dọn lại dữ liệu khi đọc.
const nhan=()=>{const i=location.hash.indexOf('~cu=');if(i<0)return;const s=location.hash.slice(i+4),g=location.hash.slice(0,i);history.replaceState(null,'',location.pathname+location.search+(g.length>1?g:''));
 try{if(!document.referrer.startsWith('https://meo08398.github.io'))return;const o=JSON.parse(decodeURIComponent(s)),L=localStorage;if(o.nn&&!L.getItem('ngon-ngu'))L.setItem('ngon-ngu',o.nn==='en'?'en':'vi');
  if(!o.hc||L.getItem('ho-chieu-cu'))return;const c=JSON.parse(o.hc),m=JSON.parse(L.getItem('ho-chieu')||'null')||{v:1,dau:[]},co=new Set(m.dau.map(x=>x.k));
  L.setItem('ho-chieu',JSON.stringify({...c,...m,nick:m.nick||c.nick,dau:[...m.dau,...c.dau.filter(x=>x&&!co.has(x.k))]}));L.setItem('ho-chieu-cu','1')}catch{}};
module.exports='<script>'+[nhan,ma].map(f=>'('+f.toString().replace(/\n\s*/g,'')+')()').join(';')+'</script>';
