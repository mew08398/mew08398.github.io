// Run only on an ephemeral runner. No member credentials or plaintext files.
'use strict';
const {readFileSync,writeFileSync}=require('node:fs');
const {validate}=require('./sync.cjs');
const {version}=require('./ket-noi.js');
const {createPublicKey,createCipheriv,randomBytes,publicEncrypt,createHmac}=require('node:crypto');
const assert=require('node:assert/strict');
const buf=s=>Buffer.from(s,'base64'),b64=b=>b.toString('base64');
const file='hoi-vien-vip/lich-tu-dong.json';
const label='Sẵn sàng';
function sheetData(rows,controls){
 const c=n=>String(controls[n-1]?.[1]??'');
 if(c(9)!==label)return null;
 assert(rows[0].join('|')==='Mã|Ngày|Tên sự kiện|Giờ|Địa điểm|Phân loại|Giờ tạm|Ghi chú|Ngày hiển thị|Đến ngày');
 const suKien=rows.slice(1).filter(r=>r.some(v=>v!=='')).map(r=>{
   const [id,ngay,tieuDeGoc,gio,diaDiem,flags,temp,ghiChu,ngayHienThi,den]=r;
   assert(/^[1-9]\d{0,7}$/.test(id)&&['Có','Không'].includes(temp));
   return {id:+id,ngay,ngayHienThi,tieuDeGoc,gio,gioTamGiuCho:temp==='Có',diaDiem,
     phanLoai:(flags||'').split('|').map(v=>v.trim()).filter(Boolean),ghiChu:ghiChu||'',...(den?{den}:{})};
 });
 const meta={title:c(8),updatedAt:c(2),timezone:c(4),source:c(6),range:c(5),total:Number(c(3)),afterRange:c(7)};
 const giaiThichKyHieu=controls.slice(13,19).map(([kyHieu,yNghia])=>({kyHieu,yNghia}));
 const obj={meta,giaiThichKyHieu,suKien};
 validate(obj);return obj;
}
async function readSheet(cfg,token){
 if(!cfg.id||!token)return null;
 assert(/^[\w-]{20,}$/.test(cfg.id));
 const q=new URLSearchParams();
 q.append('ranges',"'Sự kiện'!A1:J");q.append('ranges',"'Điều phối'!A1:B19");
 const resp=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+cfg.id+'/values:batchGet?'+q,
  {headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000),redirect:'error'});
 assert(resp.ok);
 const {valueRanges:v}=await resp.json();
 return sheetData(v[0].values,v[1].values);
}
function pack(source,cfg,prior){
 validate(source);
 assert(source.suKien.length<=2000&&JSON.stringify(source).length<2500000);
 const stamp=version(source);
 assert(Number.isFinite(stamp)&&stamp<=Date.now()+86400000);
 assert(buf(cfg.tag).length===32&&buf(cfg.iv).length===12&&buf(cfg.wrapped).length>1000);
 const tag=b64(createHmac('sha256',buf(cfg.tag)).update(JSON.stringify(source)).digest());
 if(tag===prior.tag&&cfg.wrapped===prior.wrapped)return null;
 const baseline=Math.max(cfg.minimum||0,prior.stamp||0);
 assert(stamp>=baseline);
 // Do not silently replace a version with different contents at the same timestamp.
 if(prior.tag&&stamp===prior.stamp&&cfg.wrapped===prior.wrapped)throw Error('version conflict');
 const count=source.suKien.length;
 assert(count>=Math.ceil((prior.count||cfg.count||0)*0.75));
 assert(new Set(source.suKien.map(e=>JSON.stringify([e.ngay,e.tieuDeGoc,e.gio,e.diaDiem]))).size===count);
 const publicKey=createPublicKey({key:buf(cfg.publicKey),type:'spki',format:'der'});
 assert(publicKey.asymmetricKeyType==='rsa'&&publicKey.asymmetricKeyDetails.modulusLength===3072);
 const key=randomBytes(32),iv=randomBytes(12);
 try{
   const cipher=createCipheriv('aes-256-gcm',key,iv);
   cipher.setAAD(Buffer.from('mew:vip:auto:1'));
   const data=Buffer.concat([cipher.update(JSON.stringify(source)),cipher.final(),cipher.getAuthTag()]);
   return {version:1,stamp,count,tag,wrapped:cfg.wrapped,wrapIv:cfg.iv,iv:b64(iv),data:b64(data),
     sealed:b64(publicEncrypt({key:publicKey,oaepHash:'sha256'},key))};
 }finally{key.fill(0)}
}
async function run(){
 const cfg=JSON.parse(buf(process.env.MEW_VIP_SETUP));
 const input=readFileSync(0,'utf8');
 let chosen=null;
 if(process.env.MEW_GOOGLE){
  try{
   const v=await require('../tu-dong/google.cjs')('calendar');
   if(!v.paused)chosen=sheetData(v.rows,v.control);
  }catch{console.warn('::warning::Bảng Google chưa sẵn sàng. Kiểm tra bản Meta riêng.')}
 }
 if(!chosen&&cfg.id&&process.env.SHEETS_TOKEN){
  try{chosen=await readSheet(cfg,process.env.SHEETS_TOKEN)}catch{console.warn('::warning::Chưa đọc được bảng đã duyệt. Kiểm tra nguồn Meta riêng.')}
 }
 if(!chosen){
  const src=JSON.parse(input);
  validate(src);
  chosen=src;
 }
 const prior=JSON.parse(readFileSync(file,'utf8'));
 const payload=pack(chosen,cfg,prior);
 if(payload)writeFileSync(file,JSON.stringify(payload)+'\n');
 console.log(payload?'Đã kiểm tra và mã hóa bản cập nhật.':'Không có thay đổi.');
}
module.exports={sheetData,pack};
if(require.main===module)run().catch(()=>{console.error('::error::Nguồn hoặc cấu hình không hợp lệ, thiếu dữ liệu hoặc cũ hơn. Giữ lịch hiện hành.');process.exitCode=1});
