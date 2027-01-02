// This server-side client accepts only a Google Apps Script deployment.
'use strict';
const assert=require('node:assert/strict');
async function bridge(action){
 const {url,key}=JSON.parse(Buffer.from(process.env.MEW_GOOGLE,'base64'));
 assert(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url));
 assert(typeof key==='string'&&key.length>=48);
 const opt={redirect:'manual',signal:AbortSignal.timeout(28000)};
 let r=await fetch(url,{...opt,method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,action})});
 if(r.status===302||r.status===303){
   const loc=new URL(r.headers.get('location'));
   assert(loc.origin==='https://script.googleusercontent.com'&&!loc.username&&!loc.password);
   r=await fetch(loc,opt);
 }
 assert(r.ok);
 const data=await r.json();
 assert(data.ok===true);
 return data;
}
module.exports=bridge;
if(require.main===module){
 bridge('rank').then(({order})=>{
  assert(Array.isArray(order)&&order.length===4&&new Set(order).size===4&&order.every(g=>['ai','dulich','vanhoa','dilai'].includes(g)));
  require('node:fs').appendFileSync(process.env.GITHUB_OUTPUT,'order='+JSON.stringify(order)+'\n');
  console.log('GA4 · Đã nhận thứ tự từ 28 ngày gần nhất.');
 }).catch(()=>console.warn('::warning::Chưa nhận được thứ tự GA4. Vẫn cập nhật đủ nhóm.'));
}
