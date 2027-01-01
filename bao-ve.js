// Chạy đầu tiên ở mọi trang công khai. README: "Bảo vệ trang". Ba việc:
// 1. Trang bị nhúng vào khung của một trang web khác: thay nội dung bằng link về trang thật (chống lừa bấm nhầm và lấy nội dung).
// 2. Bản chép nguyên trang đặt ở tên miền khác: thêm một dòng chỉ về bản gốc. Không đụng tới bản dịch, bản lưu trữ, máy thử.
// 3. ?soi=1: liệt kê thứ bị quy tắc an toàn của trang chặn, để kiểm tra trên trang thật.
(()=>{
const NHA=['mew08398.github.io'],may=location.hostname; // Đổi sang tên miền riêng thì thêm tên miền đó vào đầu danh sách
const goc='https://'+NHA[0],en=document.documentElement.lang==='en',noi=(vi,a)=>en?a:vi;
const el=(t,chu,kieu)=>{const e=document.createElement(t);if(chu)e.textContent=chu;e.style.cssText=kieu||'';return e};
if(NHA.includes(may)&&window.top!==window){
  let cung=false;try{cung=window.top.location.origin===location.origin}catch{}
  if(!cung){
    const h=el('html'),b=el('body','','margin:0;padding:32px 20px;background:#fff;color:#1d2b33;font:17px/1.6 sans-serif;text-align:center');h.lang=en?'en':'vi';
    const a=el('a',noi('Mở trang gốc của Mèo Siêu Quậy','Open the original Mèo Siêu Quậy site'),'display:inline-block;padding:12px 22px;border-radius:50px;background:#c8201a;color:#fff;font-weight:700;text-decoration:none');
    a.href=goc+location.pathname+location.search+location.hash;a.target='_top';
    b.append(el('p',noi('Trang này đang hiện bên trong một trang web khác.','This page is being shown inside another website.')),a,el('p',goc.slice(8),'color:#5b6b73'));
    h.append(el('head'),b);document.documentElement.replaceWith(h);return; // không gọi window.stop(): trình duyệt sẽ không vẽ trang
  }
}
const sau=f=>document.readyState==='loading'?addEventListener('DOMContentLoaded',f):f();
if(/^https?:$/.test(location.protocol)&&!NHA.includes(may)&&/\.[a-z]/i.test(may)&&!/translat|papago|fanyi|(^|\.)(googleusercontent\.com|archive\.\w+|bingj\.com|turbopages\.org|github\.dev|gitpod\.io|meo08398\.github\.io|local|test)$/i.test(may))sau(()=>{
  const p=el('p',noi('Bản gốc của trang này: ','Original of this page: '),'margin:0;padding:8px 14px;background:#fff3cd;color:#3b2f00;font:15px/1.5 sans-serif;text-align:center'),a=el('a',goc.slice(8),'color:#7a1410;text-decoration:underline');
  a.href=goc+(en?'/en/':'/');p.append(a);document.body.prepend(p)});
if(/[?&]soi=1(&|$)/.test(location.search)){
  const ds=el('pre','Đang soi…','margin:0;padding:12px;background:#111;color:#9f9;font:13px/1.5 monospace;white-space:pre-wrap;position:relative;z-index:9999'),loi=[];
  document.addEventListener('securitypolicyviolation',e=>loi.push('CHẶN '+e.effectiveDirective+' '+(e.blockedURI||'')+' '+(e.sourceFile||'')+':'+e.lineNumber));
  sau(()=>{document.body.prepend(ds);setInterval(()=>{const n={};for(const r of performance.getEntriesByType('resource')){const u=new URL(r.name);if(u.origin!==location.origin){const k=u.host+u.pathname;n[k]=(n[k]||0)+1}}
    ds.textContent=(loi.length?loi.join('\n'):'Không có gì bị chặn')+'\nGọi ra ngoài: '+(Object.entries(n).map(x=>x.join(' ×')).join(', ')||'không')},1000)});
}
})();
