'use strict';
const assert=require('node:assert/strict');
const api=require('./ket-noi.js'),{sheetData,pack}=require('./auto.cjs');
(async()=>{
 const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const cfg=await api.create(key,'https://www.meta.ai/share/a/00000000-0000-0000-0000-000000000000','',null);
 const rows=[['Mã','Ngày','Tên sự kiện','Giờ','Địa điểm','Phân loại','Giờ tạm','Ghi chú','Ngày hiển thị','Đến ngày'],
 ['1','2026-01-03','Hội sách mẫu','09:00','Sân trường','FREE','Không','Ghi chú\nthử nghiệm','03/01']];
 const setup=['','Tối 01/01/2026','1','Asia/Ho_Chi_Minh','','','','Mẫu','Tạm dừng'].map(t=>['',t]);
 assert.equal(sheetData(rows,setup),null);
 setup[8][1]='Sẵn sàng';
 const source=sheetData(rows,setup),out=pack(source,cfg,{});
 assert(!JSON.stringify(out).includes('Hội sách'));
 assert.deepEqual(await api.open(key,out),source);
 assert.equal(pack(source,cfg,out),null);
 await assert.rejects(()=>api.open(key,{...out,data:'AA=='}));
 assert.throws(()=>pack({...source,meta:{...source.meta,updatedAt:'31/12/2025'}},cfg,out));
 assert.throws(()=>sheetData(rows.slice(0,1),setup));
 console.log('VIP OK');
})().catch(()=>{console.error('VIP test failed');process.exitCode=1});
