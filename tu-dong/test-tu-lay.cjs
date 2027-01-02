// Thử quy tắc của tu-lay.cjs với dữ liệu mẫu, không ra mạng: node tu-dong/test-tu-lay.cjs
const a=require('assert'),T=require('./tu-lay.cjs'),fs=require('fs'),NOI=JSON.parse(fs.readFileSync('su-kien/noi.json'));
const bay=Date.parse('2027-01-02T12:00:00+07:00'),[tp,lmx]=T.NGUON,U='https://hello.hochiminhcity.gov.vn/vi/events/0f9c1049-ae86-468b-b088-95894b63ae5e',L='https://sukien.lmx.vn/su-kien/thu-abc';
const mau={'@type':'Event',name:'Triển lãm ảnh Sài Gòn xưa',startDate:'2027-01-10T09:00:00+07:00',endDate:'2027-01-10T17:00:00+07:00',eventStatus:'https://schema.org/EventScheduled',isAccessibleForFree:true,location:{name:'Galerie Quynh',address:{streetAddress:'118 Nguyễn Văn Thủ, Đa Kao, Quận 1, TP.HCM'}}};
const d=(x,n=lmx,cu=[])=>T.doi({...mau,...x},n===lmx?L:U,n,bay,NOI,cu),noi=(name,streetAddress=name)=>({location:{name,address:{streetAddress}}});
const e=d({});a.equal(e.khu,'trung-tam');a.equal(e.gio,'09:00–17:00');a.equal(e.mien_phi,true);a.equal(e.tu,'2027-01-10');a.ok(e.het&&!/Hồ Chí Minh|HCM/.test(e.dia_diem));
for(const[ten,x]of Object.entries({'bán vé':{isAccessibleForFree:undefined},'có giá':{offers:{price:'50000'}},'hủy':{eventStatus:'https://schema.org/EventCancelled'},'đã qua':{startDate:'2026-12-01',endDate:'2026-12-31T20:00:00+07:00'},'việc làm':{name:'Triển lãm và ngày hội việc làm'},'đoàn phim':{name:'Lễ hội giao lưu đoàn phim Em'},'Hà Nội':noi('Trung tâm Triển lãm','45 Tràng Tiền, Hà Nội'),'nơi chung chung':noi('TP.HCM'),'xa trung tâm':noi('Nhà văn hóa','12 Lê Văn Khương, phường Hiệp Bình, TP.HCM'),'mã lạ':{name:'Triển lãm <script>alert(1)</script>'},'ngày sai':{startDate:'sắp tới'},'không rõ loại':{name:'UBI Talk thảo luận'}}))a.equal(typeof d(x),'string',ten);
a.equal(d({name:'Hội chợ hoa xuân',...noi('Quảng trường Khánh Hội, phường Vĩnh Hội, Thành phố Hồ Chí Minh'),startDate:'2027-01-23T01:00:00+00:00',endDate:'2027-02-04T15:00:00+00:00'},tp).khu,'lan-can');
a.equal(typeof d({name:'Tuần lễ ẩm thực',...noi('Công viên Thùy Vân, phường Vũng Tàu, Thành phố Hồ Chí Minh')},tp),'string');
a.equal(d({startDate:'2027-01-10T20:00:00+07:00',endDate:'2027-01-11T01:00:00+07:00'}).den,'2027-01-10');
// Mục làm tay thắng khi trùng
a.ok(T.trung(e,{ten:'Triển lãm “Sài Gòn xưa” qua ảnh',dia_diem:'Nơi khác',tu:'2027-01-09',den:'2027-01-12',nguon:[]}));a.ok(!T.trung(e,{ten:'Đêm nhạc Trịnh',dia_diem:'Nhà hát Bến Thành',tu:'2027-01-10',den:'2027-01-10',nguon:[]}));
// Dọn: chỉ mất đúng dòng đã qua
const s='{\n"cap_nhat":"x",\n"su_kien":[\n{"id":"a","den":"2026-12-30"},\n{"id":"b","den":"2027-01-05"},\n{"id":"c","den":"2026-12-31"}\n]\n}\n';a.equal(T.don(s,bay),'{\n"cap_nhat":"x",\n"su_kien":[\n{"id":"b","den":"2027-01-05"}\n]\n}\n');
const that=fs.readFileSync('su-kien/su-kien.json','utf8');a.ok(JSON.parse(T.don(that,Date.now())).su_kien.length>0);
// Bảng bài hát
const hang=i=>`<tr><td>${i}</td><td>=</td><td class="text"><div><a href="../artist/x.html">Ca sĩ ${i}</a> - <a href="../track/y.html">Bài &amp; ${i}</a> (w/ <a href="../artist/z.html">Khách</a>)</div></td><td>1</td><td>1</td><td></td><td>5</td><td>0</td><td>${(9e4-i*100).toLocaleString('en-US')}</td><td>0</td><td>9</td></tr>`;
const bang=`<span>Spotify Daily Chart - Vietnam - 2027/01/01</span><thead><tr>${['Pos','P+','Artist and Title','Days','Pk','(x?)','Streams','Streams+','7Day','7Day+','Total'].map(x=>`<th>${x}</th>`).join('')}</tr></thead>${Array.from({length:60},(_,i)=>hang(i+1)).join('')}`;
const b=T.docBaiHat(bang,bay);a.equal(b.bang.length,10);a.deepEqual(b.bang[0],{ten:'Bài & 1',ai:'Ca sĩ 1, Khách',luot:89900});a.throws(()=>T.docBaiHat(bang.replace('2027/01/01','2026/12/01'),bay));a.throws(()=>T.docBaiHat('<html>',bay));
// Nguồn hỏng hoặc trống thì giữ mục cũ còn hạn
const in_=console.log;console.log=()=>{};
(async()=>{const cu={nguon:{lmx:{so:20,it:0}},su_kien:[{...e,ten:'Triển lãm thử nghiệm riêng',dia_diem:'Nơi thử, Quận 1'},{...e,id:'q',den:'2026-12-01',tu:'2026-12-01'}]};
  for(const lay of[async()=>{throw Error('mã 503')},async()=>'<html></html>']){const r=await T.laySuKien(cu,{},bay,lay,0);a.equal(r.su_kien.length,1);a.ok(r.nguon.lmx.loi)}
  const r=await T.laySuKien(cu,{bo:['thử nghiệm riêng']},bay,async()=>{throw Error('x')},0);a.equal(r.su_kien.length,0);
  console.log=in_;console.log('OK, quy tắc tự lấy')})().catch(e=>{console.error(e);process.exit(1)});
