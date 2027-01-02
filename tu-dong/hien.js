// Chỉ gắn thêm thẻ đọc báo. Không sửa các bảng xếp hạng, bài học hay lịch đã duyệt.
(async()=>{
'use strict';
const config={
 '/':['#tuyen','Tin Sài Gòn','saigon'],
 '/mew-ai/':['#xu-huong','Tin AI','ai'],
 '/xu-huong/':['#tin','Văn hóa và giải trí','vanhoa'],
 '/su-kien/':['#sap-toi','Sài Gòn trên báo','saigon'],
 '/cam-nang/':['#san-bay','Tin du lịch','dulich'],
 '/di-lai/':['#metro','Giao thông TP.HCM','dilai']
};
const row=config[location.pathname.replace(/index\.html$/,'')];
if(!row||document.getElementById('mew-ban-tin'))return;
const [anchor,label,key]=row;
const before=document.querySelector(anchor);
if(!before)return;
const sources=new Map([['vnexpress.net','VnExpress'],['tuoitre.vn','Tuổi Trẻ']]);
const el=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n};
const box=el('aside');box.id='mew-ban-tin';box.setAttribute('aria-label',label);
const now=Date.now();
const seen=new Set(),items=[];
try {
 const res=await fetch('/tin-mew.json',{cache:'no-cache',credentials:'omit',signal:AbortSignal.timeout(7000)});
 if(!res.ok)return;
 const news=(await res.json())[key];
 if(!Array.isArray(news))return;
 for(const item of news.slice(0,6)){
  try{
   const {ten,luc,url}=item,u=new URL(url),source=sources.get(u.host);
   const time=Date.parse(luc),age=now-time;
   if(!source||u.protocol!=='https:'||u.username||u.password||u.search||u.hash||seen.has(u.href)||
      !Number.isFinite(age)||age<0||age>=7*86400000||typeof ten!=='string'||!ten.trim()||ten.length>165||
      /18\+|countdown|pháo hoa|miễn vé|miễn phí vé|cấm đường|phân luồng|hôm nay|ngày mai|tối nay/i.test(ten))continue;
   seen.add(u.href);
   const a=el('a'),date=new Date(time+7*3600000).toISOString().slice(0,10).split('-');
   a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';
   const stamp=el('time',source+' · '+date[2]+'/'+date[1]);
   stamp.dateTime=luc;
   a.append(stamp,el('span',ten));items.push(a);
  }catch{}
 }
}catch{return}
if(!items.length||!before.isConnected)return;
const bar=el('div'),list=el('div');
bar.className='mb-heading';list.className='mb-items';list.id='mew-doc-them';
bar.append(el('strong',label));
list.append(...items);
if(items.length>3){
 const button=el('button');button.type='button';button.setAttribute('aria-controls',list.id);
 const toggle=open=>{
   items.slice(3).forEach(a=>a.hidden=!open);
   button.textContent=open?'Thu gọn':'Xem thêm '+(items.length-3)+' tin';
   button.setAttribute('aria-expanded',String(open));
 };
 toggle(false);button.onclick=()=>toggle(button.getAttribute('aria-expanded')!=='true');
 bar.append(button);
}
box.append(bar,list);
const css=el('link');css.rel='stylesheet';css.href='/tu-dong/hien.css';
css.onload=()=>{if(before.isConnected&&!document.getElementById(box.id))before.after(box)};
document.head.append(css);
})();
