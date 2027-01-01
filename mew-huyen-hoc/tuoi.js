'use strict';
(()=>{
 const $=id=>document.getElementById(id),tabs=[...document.querySelectorAll('[data-topic]')];
 const yearNow=()=>+Lich.now().iso.slice(0,4);
 const guides=[
  ['Hai tuổi có gì tương đồng?', ['Chồng','Vợ'],[1991,2007],'Thử cùng trả lời câu hỏi này vào cuối tuần. Điều gì mỗi người đang làm khiến người kia thấy được quan tâm?'],
  ['Đối chiếu từng thành viên',['Bố','Mẹ','Con'],[1990,1991,2018],'Mỗi đứa trẻ có nhịp phát triển và sở thích riêng. Hãy để con chọn một hoạt động gia đình rồi cùng tham gia.'],
  ['Xem tuổi con theo năm dự kiến',['Bố','Mẹ','Năm dự kiến'],[1992,1995,yearNow()],'Đây là phần tham khảo về tên năm và ngũ hành. Hãy dựa vào sự sẵn sàng của gia đình và tư vấn y tế khi lập kế hoạch sinh con.'],
  ['Xem năm cưới hỏi',['Chú rể','Cô dâu','Năm cưới'],[1994,1997,yearNow()],'Khi bàn ngày cưới, hai người có thể cùng so lịch gia đình, thời gian chuẩn bị và ngân sách thực tế.'],
  ['Xem tuổi gia chủ',['Gia chủ','Năm làm nhà'],[1988,yearNow()],'Khi chọn thời điểm xây nhà, hãy kiểm tra giấy tờ, thời tiết, ngân sách và điều kiện thi công.'],
  ['So tuổi hai người hợp tác',['Bạn','Đối tác'],[1989,1993],'Hãy làm rõ phần việc, chi phí, quyền quyết định và cách xử lý bất đồng trước khi cùng bắt tay vào việc.']
 ];
 let topic=0;

 function member(label,y){
   const l=Lich.lunar(y,7,1),element=l.nap.split(' ').pop();
   return {label,y,can:(y-4)%10,chi:l.animal,element,name:l.yearName,nap:l.nap};
 }
 const {lead,lines,fix,relation}=Dao;
 // Quan hệ địa chi, Tý = 0. Dùng chung cho điểm theo năm, chi ngày Bát tự, sinh con và hợp tác.
 // Thứ tự xét: lục hợp kèm hình hoặc phá, rồi hợp, rồi xung hại hình, rồi phá hoặc tự hình, còn lại bình hòa.
 const pairKey=(x,y)=>Math.min(x,y)+'-'+Math.max(x,y);
 const HINH=['0-3','2-5','5-8','2-8','1-10','7-10','1-7'],TU_HINH=[4,6,9,11],PHA=['0-9','3-6','5-8','2-11','1-4','7-10'];
 function chiRel(x,y){
   const gap=Math.abs(x-y),sum=(x+y)%12,k=pairKey(x,y);
   const base=gap===0?0:sum===1?1:gap%4===0?2:gap===6?3:sum===7?4:5;
   const hinh=HINH.includes(k),tu=gap===0&&TU_HINH.includes(x),pha=PHA.includes(k),extra=hinh||tu||pha;
   const names=[];
   if(base!==5||!extra)names.push(['Cùng con giáp','Lục hợp','Cùng nhóm tam hợp','Lục xung','Lục hại','Bình hòa theo nhóm đang xét'][base]);
   if(hinh)names.push('tương hình');if(tu)names.push('tự hình');if(pha)names.push('lục phá');
   const z=names.join(', ').replace(/^./,c=>c.toUpperCase());
   const level=base===1&&(hinh||pha)?1:base===1||base===2?2:base===3||base===4||hinh?3:pha||tu?4:5;
   return {base,hinh,tu,pha,extra,z,level,score:[0,1.5,3,0,1,1.5][level]};
 }
 function chiNotes(cr,a,b){
   const out=[];
   if(cr.hinh)out.push('Hai chi thuộc một cặp tương hình. Chữ hình gợi sự cọ xát, dễ khiến hai người góp ý nhau quá thẳng hoặc giữ ý quá lâu. Đây là lời nhắc về cách nói, không phải điềm xấu.');
   if(cr.tu)out.push('Cùng chi '+Lich.chi[a]+' thuộc nhóm tự hình. Hai người dễ giống nhau ở cả điểm mạnh lẫn điểm khó buông, nên đôi khi cùng giữ ý mà không ai nói ra.');
   if(cr.pha)out.push('Hai chi thuộc một cặp lục phá. Chữ phá gợi những dự định dễ bị xáo trộn giữa chừng khi hai người chưa thống nhất thứ tự ưu tiên.');
   if(cr.level===1)out.push('Vì vừa hợp vừa có '+(cr.hinh&&cr.pha?'hình và phá':cr.hinh?'hình':'phá')+', Mew chỉ tính địa chi ở mức trung bình.');
   return out.join(' ');
 }
 function chiFix(cr){
   const out=[];
   if(cr.base===3)out.push('Thống nhất lúc nào cần quyết nhanh và lúc nào cần chờ. Nếu đang nóng, hẹn một giờ cụ thể để bàn lại và giữ đúng hẹn.');
   if(cr.base===4)out.push('Nói thẳng điều mình mong đợi bằng một câu ngắn. Nhờ người kia nói lại bằng lời của họ trước khi cùng quyết.');
   if(cr.hinh)out.push('Góp ý theo cách một lời ghi nhận đi kèm một đề nghị cụ thể. Tránh nhắc chuyện cũ khi đang bàn việc mới.');
   if(cr.tu)out.push('Mỗi tuần, mỗi người nói ra một điều mình đang ngại nhắc. Người kia chỉ nghe hết rồi mới đáp.');
   if(cr.pha)out.push('Cùng ghi vài việc lớn trong năm và thứ tự làm. Khi cần đổi kế hoạch, báo nhau trước rồi mới điều chỉnh.');
   return out.join(' ');
 }
 // Bát tự theo giờ Việt Nam UTC+7, ngày đổi lúc 0 giờ. Trụ năm đổi tại Lập xuân, trụ tháng đổi tại 12 tiết.
 // Kinh độ Mặt Trời tính xấp xỉ theo Meeus, sai lệch thường dưới vài phút. Chỉ tính trên máy, không lưu, không gửi đi.
 const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'],HANH=['Mộc','Hỏa','Thổ','Kim','Thủy'];
 const canHanh=c=>HANH[Math.floor(c/2)],chiHanh=z=>['Thủy','Thổ','Mộc','Mộc','Thổ','Hỏa','Hỏa','Thổ','Kim','Kim','Thổ','Thủy'][z];
 const rad=x=>x*Math.PI/180;
 function sunLon(ms){
   const t=(ms/86400000+2440587.5-2451545+69/86400)/36525;
   const l=280.46646+t*(36000.76983+.0003032*t),g=357.52911+t*(35999.05029-.0001537*t);
   const c=(1.914602-t*(.004817+.000014*t))*Math.sin(rad(g))+(.019993-.000101*t)*Math.sin(rad(2*g))+.000289*Math.sin(rad(3*g));
   return ((l+c-.00569-.00478*Math.sin(rad(125.04-1934.136*t)))%360+360)%360;
 }
 const solarMonth=ms=>Math.floor(((sunLon(ms)-315)%360+360)%360/30); // 0 là tháng Dần, từ Lập xuân
 const pillar=(c,z)=>({c,z,name:CAN[c]+' '+Lich.chi[z]});
 function bazi(iso,time){
   const [y,m,d]=iso.split('-').map(Number),day0=Date.UTC(y,m-1,d)-7*3600000;
   const l=Lich.lunar(y,m,d),[dc,dz]=l.dayName.split(' ');
   const day=pillar(CAN.indexOf(dc),Lich.chi.indexOf(dz));
   const build=mo=>{const Y=y-(m<=2&&mo>=10?1:0),yc=((Y-4)%10+10)%10,yz=((Y-4)%12+12)%12;
     return {year:pillar(yc,yz),month:pillar(((yc%5)*2+2+mo)%10,(mo+2)%12)}};
   const p={day,lunarYear:l.year,known:!!time,alt:null,near:false,late:false};
   if(time){
     const [h,mi]=time.split(':').map(Number),at=day0+(h*60+mi)*60000,hz=Math.floor((h*60+mi+60)/120)%12;
     Object.assign(p,build(solarMonth(at)));
     p.near=solarMonth(at-3600000)!==solarMonth(at+3600000);
     p.late=h>=23;
     p.hour=pillar(((day.c%5)*2+hz)%10,hz);
   }else{
     const s=solarMonth(day0),e=solarMonth(day0+86399000);
     Object.assign(p,build(s));
     if(s!==e)p.alt=build(e);
   }
   return p;
 }
 function baziElements(p){
   const list=[p.day];
   if(p.hour)list.push(p.hour);
   if(!p.alt||p.alt.year.name===p.year.name)list.push(p.year);
   if(!p.alt||p.alt.month.name===p.month.name)list.push(p.month);
   const have=new Set(list.flatMap(x=>[canHanh(x.c),chiHanh(x.z)]));
   return {have,miss:HANH.filter(e=>!have.has(e)),full:!!p.hour&&!p.alt};
 }
 function baziScore(A,B){
   const delta=Math.abs(A.day.c-B.day.c),r=relation(canHanh(A.day.c),canHanh(B.day.c));
   const can=delta===5?4:[1,4].includes(r.d)?3:r.d===0?2:0;
   const cr=chiRel(A.day.z,B.day.z),chi=cr.score===3?4:cr.score===1.5?2:cr.score;
   const ea=baziElements(A),eb=baziElements(B);
   const fill=(x,y)=>x.miss.every(e=>y.have.has(e))?1:0;
   const el=fill(ea,eb)+fill(eb,ea);
   return {delta,r,can,cr,chi,ea,eb,el,total:can+chi+el,canText:delta===5?'Ngũ hợp':r.text};
 }
 const roles=['tình cảm và cách giữ nếp nhà','cách đồng hành cùng con','kế hoạch đón con','lịch cưới và hai bên gia đình','nếp sinh hoạt trong nhà','phân quyền và trách nhiệm'];
 const exercises=[
 ['Khi hai người cùng muốn quyết','Một người chọn phương án, người còn lại nêu điều kiện để thấy yên tâm. Đổi vai ở lần kế tiếp. Với khoản chi chung, thống nhất trước mức nào cần cả hai cùng đồng ý.'],
 ['Khi con phản ứng khác mong đợi','Thay câu “Sao con không chịu nghe?” bằng “Con thấy khó ở bước nào?”. Chọn một giới hạn nhất quán và để con chọn cách thực hiện trong giới hạn đó.'],
 ['Khi người nhà băn khoăn chuyện tuổi','Hỏi xem nỗi lo thật sự là thời gian chăm sóc, chi phí hay thiếu người đỡ đần. Lập lịch chia ca và tìm người hỗ trợ. Không trì hoãn việc chăm sóc sinh sản để chờ một năm được cho là hợp.'],
 ['Khi hai nhà muốn hai ngày khác nhau','Mỗi nhà chọn hai mốc phù hợp, ghi rõ lý do rồi so lịch đi lại. Có thể tổ chức lễ gia đình và tiệc vào hai buổi nếu đôi bên cùng muốn.'],
 ['Khi lịch xây khó đổi','Tách thời điểm chuẩn bị, khởi công và dọn vào ở. Kiểm tra với người phụ trách công trình xem bước nào có thể điều chỉnh mà vẫn giữ an toàn và tiến độ.'],
 ['Khi khác cách điều hành','Chia rõ ai đề xuất, ai duyệt và ai kiểm tra. Làm thử một đầu việc có thời hạn, ghi trước điều kiện dừng và cùng xem lại sau khi hoàn thành.']
 ];
 function read(a,b){
   const delta=Math.abs(a.can-b.can),cr=chiRel(a.chi,b.chi),branch=cr.base,z=cr.z;
   const r=relation(a.element,b.element),hard=r.d===2||r.d===3;
   const stem=['Mộc','Hỏa','Thổ','Kim','Thủy'];
   const can=i=>i.name.split(' ')[0]+' ('+(i.can%2?'âm ':'dương ')+stem[Math.floor(i.can/2)]+')';
   const sr=relation(stem[Math.floor(a.can/2)],stem[Math.floor(b.can/2)]);
   const canText=delta===5?'Ngũ hợp':delta===0?'Cùng thiên can':sr.text;
   const risk=cr.level===3,minor=cr.level===1||cr.level===4;
   const conflict=delta!==5&&[2,3].includes(sr.d);
   return {a,b,r,hard,sr,conflict,branch,cr,z,canText,canPair:can(a)+' và '+can(b),risk,minor,tense:hard||risk||conflict||minor};
 }
 // Quy ước so sánh của Mew. Luôn truyền chồng trước, vợ sau.
 function coupleScore(q){
   const phi=Dao.match(q.a.y,q.b.y);
   const parts=[
    ['Thiên can',q.canText,q.conflict?0:q.canText==='Ngũ hợp'||[1,4].includes(q.sr.d)?2:1,2],
    ['Địa chi',q.z,q.cr.score,3],
    ['Nạp âm',q.r.text,q.hard?0:q.r.d===0?1.5:3,3],
    ['Cung phi',phi.name,phi.good?2:0,2]
   ];
   return {parts,total:parts.reduce((sum,p)=>sum+p[2],0)};
 }
 const fmt=n=>String(n).replace('.',',');
 const scoreRule='<details class="scoreRule"><summary>Cách tính điểm trên thang 10</summary>'+
   '<p>Đây là quy ước riêng của Mew để so sánh năm sinh theo quan niệm dân gian. Điểm số không dự báo hạnh phúc hôn nhân.</p>'+
   '<p><b>Thiên can · 2 điểm</b> cho ngũ hợp hoặc tương sinh, 1 điểm khi cùng hành, 0 khi tương khắc. Ưu tiên ngũ hợp.</p>'+
   '<p><b>Địa chi · 3 điểm</b>, xét theo thứ tự. Lục hợp nhưng kèm hình hoặc phá (Tỵ – Thân, Dần – Hợi) được 1,5. Lục hợp hoặc cùng nhóm tam hợp được 3. Lục xung, lục hại hoặc tương hình được 0. Chỉ lục phá hoặc tự hình được 1. Các trường hợp khác được 1,5. Cặp phạm nhiều mục thì ghi đủ tên và chỉ tính điểm một lần.</p>'+
   '<p>Tương hình gồm Tý – Mão, từng cặp trong Dần – Tỵ – Thân và trong Sửu – Tuất – Mùi. Tự hình là Thìn, Ngọ, Dậu, Hợi gặp chính nó. Lục phá gồm Tý – Dậu, Ngọ – Mão, Thân – Tỵ, Dần – Hợi, Thìn – Sửu, Tuất – Mùi.</p>'+
   '<p><b>Nạp âm · 3 điểm</b> khi tương sinh, 1,5 khi cùng hành và 0 khi tương khắc.</p>'+
   '<p><b>Cung phi · 2 điểm</b> cho Sinh Khí, Thiên Y, Diên Niên hoặc Phục Vị. Bốn quẻ còn lại được 0 điểm.</p></details>';
 function scorePanel(q){
   const {parts,total}=coupleScore(q);
   return '<div class="scorePanel"><div><b>Điểm theo năm</b><strong>'+fmt(total)+'/10</strong></div>'+
    parts.map(([label,why,value,max])=>'<div><span><b>'+label+'</b> · '+why+'</span><b>'+fmt(value)+'/'+max+'</b></div>').join('')+
    scoreRule+'</div>';
 }
 const dmy=iso=>iso.split('-').reverse().join('/');
 const baziRule='<details class="scoreRule"><summary>Cách tính điểm Bát tự</summary>'+
   '<p>Đây là quy ước riêng của Mew, tính tách với điểm theo năm và không cộng chung. Điểm số không dự báo hôn nhân tốt hay xấu.</p>'+
   '<p><b>Can ngày · 4 điểm</b>: ngũ hợp 4, tương sinh 3, cùng hành 2, tương khắc 0. Xét ngũ hợp trước.</p>'+
   '<p><b>Chi ngày (cung phu thê) · 4 điểm</b>: lục hợp hoặc tam hợp 4, lục hợp kèm hình hoặc phá 2, xung, hại hoặc tương hình 0, chỉ lục phá hoặc tự hình 1, còn lại 2. Dùng chung cách xét địa chi với điểm theo năm.</p>'+
   '<p><b>Bổ sung ngũ hành · 2 điểm</b>: đếm hành của can và chi trong các trụ đã lập. Mỗi người được 1 điểm nếu không thiếu hành nào, hoặc người kia có đủ các hành mình thiếu.</p>'+
   '<p><b>Cách lập trụ</b>: giờ Việt Nam (UTC+7), ngày đổi lúc 0 giờ. Trụ năm đổi tại Lập xuân, không theo Tết. Trụ tháng đổi tại 12 tiết, tính xấp xỉ theo kinh độ Mặt Trời. Can giờ tính theo can ngày. Không điều chỉnh theo giờ Mặt Trời thật của nơi sinh.</p></details>';
 function baziPanel(A,B){
   const s=baziScore(A,B),P=[A,B];
   const alt=(p,k)=>p.alt&&p.alt[k].name!==p[k].name?p[k].name+' hoặc '+p.alt[k].name:p[k].name;
   const cells=p=>[['Năm',alt(p,'year')],['Tháng',alt(p,'month')],['Ngày',p.day.name],['Giờ',p.hour?p.hour.name:'Chưa có giờ']]
     .map(([k,v])=>'<span><small>'+k+'</small><b>'+v+'</b></span>').join('');
   const table='<div class="pillars">'+P.map(p=>'<div><b>'+p.label+' · '+dmy(p.iso)+(p.hour?' · '+p.time:'')+'</b><div>'+cells(p)+'</div></div>').join('')+'</div>';
   const parts=[['Can ngày',s.canText,s.can,4],['Chi ngày',s.cr.z,s.chi,4],['Bổ sung ngũ hành',s.el===2?'Hai người đủ hoặc bù được cho nhau':s.el===1?'Một người còn thiếu hành':'Cả hai còn thiếu hành',s.el,2]];
   const panel='<div class="scorePanel"><div><b>Điểm Bát tự</b><strong>'+fmt(s.total)+'/10</strong></div>'+
     parts.map(([label,why,value,max])=>'<div><span><b>'+label+'</b> · '+why+'</span><b>'+fmt(value)+'/'+max+'</b></div>').join('')+baziRule+'</div>';
   const giver=s.r.d===1?A:B,taker=giver===A?B:A;
   const canBody=A.day.name+' và '+B.day.name+'. Can ngày được xem là phần “tôi” của mỗi người. '+
     (s.delta===5?'Hai can ngày thuộc một cặp ngũ hợp, gợi sự dễ hiểu ý nhau trong việc thường ngày.':
      [1,4].includes(s.r.d)?'Can ngày của '+giver.label.toLowerCase()+' ('+canHanh(giver.day.c)+') sinh cho can ngày của '+taker.label.toLowerCase()+' ('+canHanh(taker.day.c)+'). Hình ảnh này gợi sự nâng đỡ, miễn là cả hai cùng ghi nhận công sức của nhau.':
      s.r.d===0?'Hai can ngày cùng hành '+canHanh(A.day.c)+'. Hai người dễ có chung nhịp, nhưng cũng dễ cùng cứng ở một điểm.':
      'Hai can ngày ở thế '+s.r.text.toLowerCase()+'. Ngũ hành gọi đây là sự tiết chế: một bên hay đặt giới hạn cho bên kia.');
   const chiBody=Lich.chi[A.day.z]+' và '+Lich.chi[B.day.z]+'. Chi ngày được gọi là cung phu thê, gợi nếp sống chung hằng ngày. '+
     (s.cr.level===2?'Hai chi ngày ở thế hợp, gợi sự gắn bó trong sinh hoạt thường ngày.':s.cr.level===5?'Hai chi ngày ở mức bình hòa. Sự gắn bó sẽ đến từ thói quen chung mà hai người cùng chọn.':chiNotes(s.cr,A.day.z,B.day.z)||'Cặp này gợi hai nhịp phản ứng khác nhau, là lời nhắc để hiểu nhau hơn, không nói trước chuyện hợp tan.');
   const miss=(p,e,o)=>e.miss.length?p.label+' thiếu hành '+e.miss.join(', ')+(e.miss.every(x=>o.have.has(x))?', '+(p===A?B:A).label.toLowerCase()+' có đủ các hành này':', chưa được bù đủ')+'.':p.label+' có đủ năm hành.';
   const full=s.ea.full&&s.eb.full;
   const elBody=miss(A,s.ea,s.eb)+' '+miss(B,s.eb,s.ea)+' Thiếu một hành chỉ là cách đếm trong lá số, không phải điểm yếu của ai.'+(full?'':' Vì chưa đủ giờ sinh hoặc có trụ chưa chắc, kết quả này chưa đầy đủ.');
   const notes=[];
   for(const p of P){
     if(p.late)notes.push(p.label+' sinh từ 23 giờ. Có phái tính giờ Tý muộn sang ngày hôm sau, khi đó trụ ngày và trụ giờ sẽ khác.');
     if(p.alt)notes.push(p.label+' sinh đúng ngày chuyển tiết mà chưa có giờ sinh, nên '+(p.alt.year.name!==p.year.name?'trụ năm và trụ tháng':'trụ tháng')+' có thể khác. Mew ghi cả hai khả năng và chưa đưa trụ này vào phần ngũ hành.');
     if(p.near)notes.push(p.label+' sinh sát giờ chuyển tiết. Thời điểm tiết ở đây tính xấp xỉ, nên trụ tháng có thể lệch.');
   }
   return '<div class="baziBox"><h3>Xem kỹ hơn theo ngày sinh</h3>'+table+panel+
     lines('Can ngày · '+s.canText,canBody)+(s.can===0?fix('Điều hòa can ngày',Dao.bridge(s.r)):'')+
     lines('Chi ngày · '+s.cr.z,chiBody)+([0,1].includes(s.chi)?fix(s.cr.z,chiFix(s.cr)):'')+
     lines('Bổ sung ngũ hành',elBody)+
     (notes.length?'<ul class="baziNotes">'+notes.map(n=>'<li>'+n+'</li>').join('')+'</ul>':'')+'</div>';
 }
 function birthBox(on){
   let box=$('qBirth');
   if(!box){box=document.createElement('div');box.id='qBirth';$('qInputs').after(box)}
   box.hidden=!on;
   box.innerHTML=on?'<details class="birthMore"><summary>Nhập ngày sinh để xem kỹ hơn</summary>'+
    '<p class="brief">Không bắt buộc. Khi có ngày sinh dương lịch của cả hai người, Mew tự đổi ra năm âm lịch và tính thêm điểm Bát tự. Ngày giờ sinh chỉ được tính trên máy này, không gửi đi và không lưu lại.</p>'+
    guides[0][1].map(who=>'<fieldset data-who><legend>'+who+'</legend><label>Ngày sinh dương lịch<input type="date" min="1900-01-01" max="'+Lich.now().iso+'"></label>'+
     '<label>Giờ sinh, nếu nhớ<input type="time"></label><label class="noTime"><input type="checkbox">Không nhớ giờ</label></fieldset>').join('')+'</details>':'';
   box.oninput=e=>{
     const f=e.target.closest('fieldset');
     if(f&&e.target.type==='checkbox'){const t=f.querySelector('input[type=time]');t.disabled=e.target.checked;if(e.target.checked)t.value=''}
     openedFromList=false;hide();
   };
 }
 function birthRows(){
   const box=$('qBirth');
   if(!box||box.hidden)return [];
   return [...box.querySelectorAll('fieldset')].map(f=>({iso:f.querySelector('input[type=date]').value,time:f.querySelector('input[type=checkbox]').checked?'':f.querySelector('input[type=time]').value}));
 }
 function discuss(q,t){
   const {a,b,r,hard,sr,conflict,branch,z,canText,canPair,risk,tense}=q;
   const group=['Thân – Tý – Thìn','Tỵ – Dậu – Sửu','Dần – Ngọ – Tuất','Hợi – Mão – Mùi'][a.chi%4];
   const cn=Lich.chi[a.chi]+' và '+Lich.chi[b.chi];
   const chiMeaning=[
    'Cùng chi gợi một nhịp quen thuộc. Điểm dễ bỏ qua là tưởng người kia cũng hiểu một lời hẹn giống mình.',
    'Đây là một trong sáu cặp được ghép đôi theo địa chi. Có thể lấy việc cùng làm một việc nhỏ làm điểm tựa trước khi bàn chuyện khó.',
    'Cả hai cùng thuộc bộ '+group+'. Hai chi mới là một phần của bộ ba. Điểm đáng chú ý là khả năng cùng hướng đến một mục tiêu dù cách làm khác nhau.',
    'Hai chi nằm đối diện, cách nhau sáu vị trí. Trong chuyện '+roles[t]+', hãy nhìn xem có lúc nào một bên muốn tiến nhanh trong khi bên kia cần thêm thời gian.',
    'Theo lối ghép chi, một chi xung với chi lục hợp của bên kia. Có thể hiểu như lời nhắc về kỳ vọng chưa nói ra, tuyệt đối không gán ý xấu cho ai.',
    'Cặp này nằm ngoài các nhóm hợp, xung, hại, hình, phá đang xét. Đừng cố suy diễn sự xa cách chỉ vì không thấy chữ “hợp”.'
   ][branch];
   const chiText=(branch===5&&q.cr.extra?'':chiMeaning+' ')+chiNotes(q.cr,a.chi,b.chi);
   const chiHelp=chiFix(q.cr);
   const same=a.nap===b.nap;
   const source=r.d===1?a:b,other=source===a?b:a;
   const flow=r.d===0?(same?'Cùng nạp âm gợi một nền chung. Hãy thử nhìn xem hai người có cùng coi trọng một thói quen nhưng lại diễn đạt khác nhau không.':'Cùng hành nhưng khác hình tượng. Có thể giữ chung mục tiêu trong khi cho mỗi người một cách thực hiện riêng.'):hard?'Chữ “khắc” trong ngũ hành nói đến sự tiết chế. Có thể hình dung một bên tạo lực đẩy, bên kia đặt giới hạn để tránh đi quá xa.':source.label+' mang hành '+source.element+', ở chiều sinh cho hành '+other.element+' của '+other.label.toLowerCase()+'. Đây là chiều của vòng ngũ hành, không đặt nghĩa vụ hy sinh lên bất kỳ ai.';
   const mix=tense&&(branch===1||branch===2||canText==='Ngũ hợp'||!hard);
   return '<article><h3>'+a.label+' &amp; '+b.label+' · '+a.name+' và '+b.name+'</h3>'+
    '<p class="verdict">'+(mix?'Có cả điểm thuận và điểm cần điều hòa. ':tense?'Điểm nên bàn kỹ là '+roles[t]+'. ':'Có thể bắt đầu từ điểm chung về '+roles[t]+'. ')+
    (risk?'Địa chi gặp '+z.toLowerCase()+', còn nạp âm cho thấy '+r.text.replace(/^Cùng/,'cùng')+'.':'Thiên can xét theo '+canText.replace(/^Cùng/,'cùng')+', địa chi xét theo cặp '+cn+'.')+'</p>'+
    lines('Thiên can · '+canText,canPair+'. '+(canText==='Ngũ hợp'?'Hai can cách nhau năm bậc, thuộc một trong năm cặp tương hợp. Không mặc định hai can đã hóa thành hành mới.':conflict?'Ở lớp thiên can có sự tiết chế giữa hai hành. Đây là một phép xét riêng, có thể cho kết quả khác lớp nạp âm.':canText==='Cùng thiên can'?'Hai năm cùng can nên có chung tính âm dương và hành của can.':'Hai can không thuộc ngũ hợp. Ở đây chỉ so hành của từng can.'))+
    (conflict?fix('Điều hòa thiên can',Dao.bridge(sr)):'')+
    lines('Địa chi · '+cn+' · '+z,chiText.trim())+
    (chiHelp?fix(z,chiHelp):'')+
    lines('Nạp âm · '+r.text,a.nap+' ('+Dao.image(a.y)[0].toLowerCase()+') và '+b.nap+' ('+Dao.image(b.y)[0].toLowerCase()+'). '+flow)+
    (hard?fix('Dùng hành trung gian',Dao.bridge(r)):'')+
    (t===0?Dao.couple(a.y,b.y):'')+'</article>';
 }
 function marriage(a,b){
   const keys={
    Kim:['sự rõ ràng','quy ước nào hai người muốn giữ ngay cả khi bận','một lịch chung ghi ngày hẹn và các khoản phải trả'],
    Thủy:['khả năng lắng nghe','điều gì dễ bị hiểu sai khi nhắn tin','một khoảng trò chuyện trực tiếp, không cầm điện thoại'],
    Mộc:['sự trưởng thành','dự định riêng nào mỗi người muốn theo đuổi','một buổi mỗi tuần để mỗi người học hoặc làm việc mình thích'],
    Hỏa:['sự ấm áp','cử chỉ nào đem lại cảm giác được trân trọng','một lời cảm ơn cụ thể ngay khi nhận được sự giúp đỡ'],
    Thổ:['sự ổn định','điều gì khiến mỗi người thấy yên tâm khi về nhà','một bữa cơm cố định để cùng nhìn lại tuần vừa qua']
   };
   const A=keys[a.element],B=keys[b.element],r=relation(a.element,b.element);
   const same=a.element===b.element;
   const text=same?'Cả hai cùng mang hành '+a.element+', thường được liên tưởng với '+A[0]+'. Điều đáng hỏi là '+A[1]+'? Hai câu trả lời có thể khác nhau dù chung một hành.':
    'Nếu mượn hình ảnh của hai hành, phía '+a.label.toLowerCase()+' gợi '+A[0]+', phía '+b.label.toLowerCase()+' gợi '+B[0]+'. Thử hỏi nhau hai điều. Thứ nhất, '+A[1]+'? Thứ hai, '+B[1]+'?';
   const issue=r.d===0?'Dễ mặc định hai người có cùng ưu tiên. Mỗi người thử viết riêng ba khoản quan trọng nhất cho gia đình rồi mới so với nhau.':
    [1,4].includes(r.d)?'Trong hình tượng tương sinh, một bên cho và một bên nhận. Tránh để một người liên tục gánh việc chi trả hoặc chăm sóc. Hãy ghi nhận cả thời gian và công sức.':
    'Khi một người muốn chi ngay còn người kia muốn chờ, hãy cùng xem mục đích khoản chi. Mỗi người nêu một điều kiện để có thể đồng ý.';
   return lines('Tình cảm · Điều mỗi người cần',text)+fix('Tiền bạc và việc nhà',issue)+
    lines('Thử trong 7 ngày','Bắt đầu bằng '+A[2]+(same?'':' và '+B[2])+'. Sau một tuần, mỗi người nói một việc muốn giữ, một việc cần đổi. Nếu chưa đồng thuận, chỉ điều chỉnh một việc rồi thử tiếp.');
 }
 function terms(person,target){
   const age=target.y-person.y+1,rem=age%9;
   const kl=({1:'Thân',3:'Thê',6:'Tử',8:'Lục Súc'})[rem];
   const start=[2,11,8,5][person.chi%4],years3=[0,1,2].map(d=>Lich.chi[(start+d)%12]);
   const tt=years3.indexOf(Lich.chi[target.chi])+1;
   const index=(Math.floor(age/10)+age%10+5)%6;
   const ho=['Nhất Cát','Nhì Nghi','Tam Địa Sát','Tứ Tấn Tài','Ngũ Thọ Tử','Lục Hoang Ốc'][index];
   return {age,rem,kl,tt,years3,ho,bad:[2,4,5].includes(index)};
 }
 function annual(person,target,wedding){
   const {age,rem,kl,tt,years3,ho,bad}=terms(person,target);
   const groom=wedding&&person.label==='Chú rể';
   const reduce=['Dành thời gian rà lại các cam kết trước khi nhận thêm việc. Chọn một người có thể hỗ trợ khi lịch thay đổi.','Giữ một lịch kiểm tra tiến độ đều đặn. Ghi lại mọi thay đổi so với thỏa thuận ban đầu và báo cho các bên liên quan.','Ưu tiên hoàn tất các phần còn dang dở. Hai bên cùng đối chiếu từng khoản đã chi và việc còn thiếu.'];
   return '<article><h3>'+person.label+' · '+age+' tuổi mụ</h3><p>'+target.y+' − '+person.y+' + 1 = '+age+'. Năm xem là '+target.name+'.</p>'+
   (groom?'':lines('Kim Lâu · '+(kl?'Kim Lâu '+kl:'Không phạm'),age+' chia 9 dư '+rem+'. '+(kl?'Số dư thuộc nhóm 1, 3, 6, 8. Tên gọi cổ chỉ một mục trong bảng tra, không dự báo điều xảy ra với người thân.':'Số dư nằm ngoài bốn mốc kiêng theo cách tính này.'))+
   (kl?fix('Kim Lâu',wedding?'Nếu gia đình coi trọng nghi lễ, hãy cùng chọn buổi gặp mặt hai họ để giải tỏa lo lắng. Ngày cưới cần sự đồng thuận của đôi bên. Không cần làm lễ tốn kém.':'Rà lại người phụ trách, nguồn chi và phương án chỗ ở tạm. Nếu gia đình muốn giữ tục, có thể chọn buổi động thổ mang tính tượng trưng phù hợp lịch thi công.'):''))+
   lines('Tam Tai · '+(tt?'Năm thứ '+tt+' trong ba năm':'Ngoài chu kỳ'), 'Tuổi '+Lich.chi[person.chi]+' xét ba năm '+years3.join(' – ')+'. Năm '+Lich.chi[target.chi]+(tt?' nằm trong':' nằm ngoài')+' nhóm này.')+
   (tt?fix('Tam Tai năm '+tt,reduce[tt-1]):'')+
   (wedding?'':lines('Hoang Ốc · '+ho,'Đếm vòng sáu cung từ mốc '+(age-age%10)+' tuổi rồi tiến '+age%10+' bước. '+(bad?'Theo tục làm nhà, đây là một trong ba cung thường được cân nhắc kỹ. Tên cung không dự báo bệnh tật hoặc mất mát.':'Đây là một trong ba cung thường được ưa chọn khi làm nhà.'))+(bad?fix(ho,'Mời người có chuyên môn xem lại bản vẽ, ánh sáng, thông gió và lối thoát. Ghi các điểm cần sửa trước khi chốt thi công. Có thể so thêm năm bên cạnh nếu lịch còn linh hoạt.'):''))
   +'</article>';
 }
 function compare(parents,target,t){
  let rows='';
  for(let y=target.y-1;y<=Math.min(2099,target.y+3);y++){
   if(parents.some(p=>p.y>=y||(t!==2&&y-p.y+1<10)))continue;
   const dest=member('',y);
   const summary=parents.map(p=>{
    if(t===2){const q=read(p,dest);return p.label+' · '+q.z+' · '+q.r.text}
    const {tt,kl,ho}=terms(p,dest),items=[];
    if(kl&&p.label!=='Chú rể')items.push('Kim Lâu '+kl);
    if(tt)items.push('Tam Tai '+tt+'/3');
    if(t===4)items.push(ho);
    return p.label+' · '+(items.join(', ')||'Không vướng mục đang xét');
   }).join('<br>');
   rows+='<button type="button" data-step="'+(y-target.y)+'" aria-pressed="'+(y===target.y)+'"><b>'+y+'<small>'+dest.name+'</small></b><span>'+summary+'</span></button>';
  }
  return '<div class="yearList"><h3>Đối chiếu các năm gần nhau</h3><p>Chạm vào năm để đọc lời luận và cách hóa giải tương ứng.</p>'+rows+'</div>';
 }
 function hide(){ $('qOut').hidden=true;$('qOut').replaceChildren();$('qError').textContent='' }
 function setup(i,prefill=true){
  openedFromList=false;topic=i;hide();
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  const [title,fields,sample]=guides[i];
  $('qTitle').textContent=title;
  const future=i>=2&&i<=4;
  $('qHint').textContent='Nhập năm sinh âm lịch'+(future?' và năm muốn xem theo âm lịch':'')+'. '+(i===1||i===2?'Có thể chỉ nhập bố hoặc mẹ.':i===3?'Kim Lâu tính theo tuổi cô dâu.':'');
  $('qInputs').innerHTML=fields.map((label,j)=>'<label>'+label+'<input type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="'+sample[j]+'" aria-label="'+label+'"><small></small></label>').join('');
  birthBox(i===0);
  $('lookup').value='';$('lookupResult').textContent='';$('convertYear').hidden=true;$('toggleCheck').setAttribute('aria-expanded','false');
  if(i===0&&prefill){inputs().forEach((f,j)=>f.value=sample[j]);refresh()}
 }
 function inputs(){return [...$('qInputs').querySelectorAll('input')]}
 function refresh(){
   hide();
   inputs().forEach(input=>{
     const n=input.value.trim();
     const l=/^\d{4}$/.test(n)&&+n>=1899&&+n<=2099?Lich.lunar(+n,7,1):null;
     input.nextElementSibling.textContent=l?l.yearName+' · '+l.nap:'';
   });
 }
 function show(){
   hide();
   const [,fields,,hint]=guides[topic],arr=inputs().map(f=>f.value.trim());
   const family=topic===1||topic===2,plan=topic>=2&&topic<=4;
   const error=s=>{$('qError').textContent=s};
   const births=topic===0?birthRows():[],birthNotes=[];
   for(let j=0;j<births.length;j++){
     const {iso}=births[j];
     if(!iso)continue;
     if(iso<'1900-01-01'||iso>Lich.now().iso)return error(fields[j]+' · Chọn ngày sinh từ 01/01/1900 đến hôm nay.');
     const l=Lich.lunar(...iso.split('-').map(Number));
     births[j].year=l.year;
     if(arr[j]!==String(l.year)){
       birthNotes.push(fields[j]+' sinh ngày '+dmy(iso)+', thuộc năm âm lịch '+l.year+' ('+l.yearName+')'+(arr[j]?'. Điểm theo năm dùng năm '+l.year+' thay cho năm '+arr[j]+' đã nhập.':'.'));
       arr[j]=String(l.year);inputs()[j].value=arr[j];
     }
   }
   if(birthNotes.length)refresh();
   const people=[];
   for(let j=0;j<arr.length;j++){
     if(family&&j<2&&!arr[j])continue;
     const max=plan&&j===arr.length-1?2099:yearNow();
     if(!/^\d{4}$/.test(arr[j])||+arr[j]<1899||+arr[j]>max)return error(fields[j]+' · Nhập đủ 4 chữ số, từ 1899 đến '+max+'.');
     people.push(member(fields[j],Number(arr[j])));
   }
   if(family&&people.length<2)return error('Hãy nhập năm sinh của bố hoặc mẹ.');
   let target=people.at(-1),parents=people.slice(0,-1);
   if((plan||family)&&parents.some(p=>p.y>=target.y))return error('Năm '+(family?'sinh con':'muốn xem')+' phải sau năm sinh của '+(family?'bố mẹ':'người được xem')+'.');
   if(topic===2)target.label='Con';
   if((topic===3||topic===4)&&parents.some(p=>target.y-p.y+1<10))return error('Kiểm tra năm sinh và năm muốn xem. Tuổi mụ phải từ 10 để tính theo các mốc chẵn chục.');
   let text='',summary='',after='';
   if(topic===3||topic===4){
     const wedding=topic===3;
     const flags=[];
     for(const p of parents){
       const {kl,tt,ho,bad}=terms(p,target);
       if(kl&&p.label!=='Chú rể')flags.push(p.label+' gặp Kim Lâu '+kl);
       if(tt)flags.push(p.label+' ở năm Tam Tai thứ '+tt);
       if(!wedding&&bad)flags.push('Hoang Ốc vào cung '+ho);
     }
     summary=lead(target.name+' · '+(flags.length?'Điểm cần lưu tâm':'Thuận theo các mục đang xét'),(flags.length?flags.join('. ')+'. Những tên này thuộc tục xem năm, không phải điềm báo. ':'Năm này nằm ngoài các mốc kiêng vừa xét. ')+(wedding?'Kim Lâu tính theo cô dâu, Tam Tai xem cho cả hai.':'Ba phép tính xét ba chu kỳ khác nhau, nên kết quả có thể khác nhau.'));
     text=parents.map(p=>annual(p,target,wedding)).join('');
     after=wedding?Dao.couple(parents[0].y,parents[1].y):Dao.house(parents[0].y);
     if(flags.length)after+=fix(...exercises[topic]);
   }else{
     const pairs=family?parents.map(p=>read(p,target)):[read(...people)];
     if(topic===1&&parents.length===2)pairs.push(read(...parents));
     const tension=pairs.some(p=>p.tense);
     const triple=family&&people.length===3&&new Set(people.map(p=>p.chi)).size===3&&people.every(p=>p.chi%4===target.chi%4);
     const brief=pairs.map(q=>q.a.label+' và '+q.b.label.toLowerCase()+' · '+q.z.toLowerCase()+' về địa chi, '+q.r.text.replace(/^Cùng/,'cùng')+' về nạp âm.').join(' ');
     summary=lead(triple?'Đủ bộ tam hợp '+people.map(p=>Lich.chi[p.chi]).join(' – '):['Duyên đôi lứa','Nếp nhà và cách gần con','Đón con năm '+target.name,'','','Cách phối hợp'][topic],brief+' '+(family?'Mỗi quan hệ có nét riêng. Khi hai phía khác nhau, người lớn nên tự thống nhất cách ứng xử, đừng đặt con vào vai hòa giải.':'Nên đọc từng lớp riêng vì can, chi và nạp âm có thể cho những góc nhìn khác nhau.'));
     if(topic===0){
       const ok=births.filter(b=>b.iso);
       const more=ok.length===2?baziPanel(...births.map((b,j)=>({...bazi(b.iso,b.time),iso:b.iso,time:b.time,label:fields[j]}))):
         ok.length===1?'<p class="birthNote">Nhập ngày sinh của cả hai người để xem thêm điểm Bát tự.</p>':'';
       summary=birthNotes.map(n=>'<p class="birthNote">'+n+'</p>').join('')+scorePanel(pairs[0])+more+summary;
     }
     text=pairs.map(q=>discuss(q,topic===1&&q.b.label==='Mẹ'?0:topic)).join('');
     after=topic===0?marriage(...people):tension?fix(...exercises[topic]):lines('Việc có thể thử · '+exercises[topic][0],exercises[topic][1]);
   }
   const out=$('qOut');
   out.innerHTML=(openedFromList?'<a class="backFind" href="#found">← Quay lại danh sách gợi ý</a>':'')+'<h3>'+tabs[topic].textContent.trim()+'</h3><div class="who">'+people.map(p=>'<div><small>'+p.label+' · '+p.y+'</small><b>'+p.name+'</b><span>'+p.nap+'</span></div>').join('')+'</div>'+summary+'<div class="pairs">'+text+'</div>'+after+'<p class="suggest">'+hint+'</p>'+
    (plan?compare(parents,target,topic)+'<div class="compare"><button type="button" data-step="-1" '+(target.y<=Math.max(...parents.map(p=>p.y))+(topic===2?1:9)?'disabled':'')+'>← Năm trước</button><button type="button" data-step="1" '+(target.y>=2099?'disabled':'')+'>Năm sau →</button></div>':'');
   out.hidden=false;out.focus({preventScroll:true});out.scrollIntoView({block:'start'});

 }
 tabs.forEach((b,i)=>b.onclick=()=>{if(i!==topic)setup(i);$('families').scrollIntoView({block:'nearest'})});
 $('qOut').onclick=e=>{const b=e.target.closest('button[data-step]');if(!b)return;const f=inputs().at(-1);f.value=+f.value+Number(b.dataset.step);refresh();show()};
 $('families').onsubmit=e=>{e.preventDefault();show()};
 $('qInputs').oninput=()=>{openedFromList=false;refresh()};
 $('quickDemo').onclick=()=>{openedFromList=false;birthBox(topic===0);inputs().forEach((f,i)=>f.value=guides[topic][2][i]);refresh();show()};
 $('quickClear').onclick=()=>{setup(topic,false);inputs()[0].focus()};
 $('toggleCheck').onclick=()=>{const v=$('convertYear');v.hidden=!v.hidden;$('toggleCheck').setAttribute('aria-expanded',!v.hidden)};
 $('lookup').max=Lich.now().iso;
 $('lookup').oninput=()=>{
   const iso=$('lookup').value;
   if(!iso||iso<'1900-01-01'||iso>Lich.now().iso){$('lookupResult').textContent='Chọn ngày từ 01/01/1900 đến hôm nay.';return}
   const l=Lich.lunar(...iso.split('-').map(Number));
   $('lookupResult').textContent='Âm lịch '+l.day+'/'+l.month+(l.leap?' nhuận':'')+' · '+l.yearName+'. Hãy nhập năm '+l.year+' ở ô phía trên.';
 };
 // Dùng chung tiêu chí với bản luận giải. Thứ tự chỉ là quy ước hiển thị.
 const findModes=[
  ['Tìm tuổi vợ','Năm sinh chồng','','vợ',0],
  ['Tìm tuổi chồng','Năm sinh vợ','','chồng',0],
  ['Chọn năm sinh con','Năm sinh bố','Năm sinh mẹ','con',2],
  ['Chọn năm cưới hỏi','Năm sinh chú rể','Năm sinh cô dâu','lễ cưới',3],
  ['Chọn năm xây nhà','Năm sinh gia chủ','','xây nhà',4],
  ['Tìm tuổi hợp tác','Năm sinh của bạn','','đối tác',5]
 ];
 const lunarNow=()=>Lich.lunar(...Lich.now().iso.split('-').map(Number)).year;
 const adultLimit=()=>lunarNow()-19;
 let mode=0,manualRange=false,openedFromList=false;
 const findingAge=()=>mode<2||mode===5;
 function clearList(){
  $('found').onclick=null;$('found').replaceChildren();$('found').hidden=true;$('findError').textContent='';
  if(openedFromList){openedFromList=false;setup(topic,false)}
 }
 let inAges=true,gapChoice='20';
 const ageOf=y=>lunarNow()+1-y;
 function typedBounds(){
   const a=$('findMin').value.trim(),b=$('findMax').value.trim();
   const useAge=mode<2&&inAges,range=useAge?/^\d{1,3}$/:/^\d{4}$/;
   if(!range.test(a)||!range.test(b))return null;
   return useAge?[ageOf(+b),ageOf(+a)]:[+a,+b];
 }
 function writeBounds(lo,hi){
   const useAge=mode<2&&inAges;
   $('findMin').value=useAge?ageOf(hi):lo;
   $('findMax').value=useAge?ageOf(lo):hi;
 }
 function preview(){
   if(mode>=2)return;
   const range=typedBounds(),last=adultLimit();
   const [lo,hi]=range||[];
   const span=(a,b)=>a===b?a:a+'–'+b;
   document.querySelectorAll('[data-gap]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gap===gapChoice));
   $('agePreview').textContent=range&&lo>=1899&&lo<=hi&&hi<=last?
     span(ageOf(hi),ageOf(lo))+' tuổi mụ · Sinh năm '+span(lo,hi)+' âm lịch':
     (inAges?'Nhập tuổi mụ từ 20 đến '+ageOf(1899):'Nhập năm sinh từ 1899 đến '+last)+'.';
 }
 function rangeLabels(){
   const couple=mode<2,ages=couple&&inAges;
   $('rangeUnits').hidden=$('ageTools').hidden=!couple;
   $('byAge').setAttribute('aria-pressed',ages);
   $('byYear').setAttribute('aria-pressed',!ages);
   $('rangeStart').textContent=ages?'Từ tuổi':findingAge()?'Tìm từ năm sinh':'Từ năm';
   $('rangeEnd').textContent=ages?'Đến tuổi':'Đến năm';
 }
 function switchUnit(ages){
   if(mode>=2||ages===inAges)return;
   const bounds=typedBounds();
   clearList();inAges=ages;rangeLabels();
   if(bounds&&bounds.every(y=>y>=1899&&y<=adultLimit()))writeBounds(...bounds);
   else{$('findMin').value=$('findMax').value='';manualRange=true;gapChoice=''}
   preview();
 }
 function defaults(){
  const age=findingAge(),last=adultLimit(),pivot=+$('findA').value;
  const y=pivot>=1899&&pivot<=last?pivot:Math.min(last,1991);
  if(mode<2){
    const gap=gapChoice==='all'?Infinity:+gapChoice;
    writeBounds(Math.max(1899,y-gap),Math.min(last,y+gap));preview();
  }else writeBounds(age?Math.max(1899,y-20):yearNow(),age?Math.min(last,y+20):Math.min(2099,yearNow()+9));
 }
 function chooseFind(i,values){
  clearList();mode=i;manualRange=false;
  const [,a,b,name]=findModes[i],age=findingAge();
  document.querySelectorAll('[data-find]').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));
  $('findLabel').textContent=a;$('otherLabel').textContent=b;$('otherField').hidden=!b;
  $('findA').value=values?values[0]:(i===1?2007:1991);
  $('findB').value=b?(values?values[1]:2007):'';
  inAges=true;gapChoice='20';rangeLabels();
  $('findHelp').textContent=i<2?'Chọn khoảng tuổi của '+name+' hoặc nhập năm sinh. Tuổi mụ tính bằng '+lunarNow()+' − năm sinh âm lịch + 1. Chỉ gợi ý từ 20 tuổi mụ vì chưa biết ngày sinh cụ thể.':age?'Chọn khoảng năm sinh của '+name+'. Chỉ tìm tuổi người trưởng thành, tối đa năm '+adultLimit()+' vì chưa biết ngày sinh cụ thể.':
   (i===2?'Có thể nhập một hoặc cả hai phụ huynh. ':'')+'Chọn khoảng năm âm lịch cho '+(i===2?'việc đón con':name)+'. Có thể đổi cả hai mốc để xem xa hơn.';
  defaults();
 }
 function evaluateYear(i,vals,y){
  const id=findModes[i][4],candidate=member('',y);
  const args=i===0||i===5?[vals[0],y]:i===1?[y,vals[0]]:i===4?[vals[0],y]:[...vals,y];
  const members=args.map((v,j)=>v?member(guides[id][1][j],+v):null).filter(Boolean);
  const gap=Math.abs(+vals[0]-y);
  if(i<2)return {y,args,candidate,gap,...coupleScore(read(...members))};
  let concerns=0,support=0,notes=[];
  if(i===3||i===4){
   for(const p of members.slice(0,-1)){
    const {age,kl,tt,ho,bad}=terms(p,candidate),info=[];
    if(p.label!=='Chú rể'){
      info.push(kl?'Kim Lâu '+kl:'Không phạm Kim Lâu');
      concerns+=Number(!!kl);
    }
    info.push(tt?'Tam Tai năm '+tt:'Ngoài Tam Tai');
    concerns+=Number(!!tt);
    if(i===4){info.push('Hoang Ốc · '+ho);concerns+=Number(bad)}
    notes.push(p.label+' '+age+' tuổi mụ · '+info.join(' · '));
   }
  }else{
   const dest=members.at(-1);
   for(const person of members.slice(0,-1)){
    const q=read(person,dest);
    concerns+=Number(q.conflict)+Number(q.risk||q.cr.hinh)+Number(q.hard);
    support+=Number(q.canText==='Ngũ hợp'||(!q.conflict&&[1,4].includes(q.sr.d)))+Number([1,2].includes(q.branch))+Number([1,4].includes(q.r.d));
    notes.push((i===2?person.label+' và con · ':'')+'Thiên can · '+q.canText+'. Địa chi · '+q.z+'. Nạp âm · '+q.r.text+'.');
   }
  }
  return {y,args,notes,concerns,support,candidate,gap};
 }
 function spouseResults(rows,base,low,high){
   rows.sort((a,b)=>b.total-a.total||a.gap-b.gap||a.y-b.y);
   const item=({y,candidate,gap,total,parts})=>
     '<button type="button" class="spouseRow" data-suggestion="'+y+'">'+
     '<span class="spouseMain"><b>'+y+' · '+candidate.name+'</b><span>'+ageOf(y)+' tuổi mụ · '+(gap?(y>base?'Kém ':'Hơn ')+gap+' tuổi':'Bằng tuổi')+'</span></span>'+
     '<span class="spouseParts">'+parts.map(([label,,value])=>'<span>'+label+' <b>'+fmt(value)+'</b></span>').join('')+'</span>'+
     '<strong>'+fmt(total)+'/10</strong><span aria-hidden="true" class="spouseArrow">›</span></button>';
   const list=arr=>'<div class="spouseList">'+arr.map(item).join('')+'</div>';
   return '<h3>'+findModes[mode][0]+'</h3><p>'+findModes[mode][1]+' '+base+' · '+rows.length+' năm đối chiếu ('+low+(low===high?'':'–'+high)+').</p>'+
    '<p>Điểm tham khảo từ cao xuống thấp. Khi bằng điểm, ưu tiên gần tuổi hơn rồi đến năm sinh sớm hơn. Chạm vào từng năm để xem luận giải và cách hóa giải.</p>'+
    scoreRule+list(rows.slice(0,5))+(rows.length>5?'<details><summary>Xem thêm '+(rows.length-5)+' năm còn lại</summary>'+list(rows.slice(5))+'</details>':'');
 }
 function otherResults(rows,vals,i,age,low,high){
   rows.sort((a,b)=>a.concerns-b.concerns||b.support-a.support||(age?a.gap-b.gap:0)||a.y-b.y);
   const item=({y,notes,candidate,concerns})=>'<button type="button" data-suggestion="'+y+'"><b>'+y+' · '+candidate.name+'</b><span>'+candidate.nap+'</span><strong class="'+(concerns?'mixed':'')+'">'+(concerns?concerns+' điểm cần lưu ý':'Không vướng mục đang xét')+'</strong>'+
     notes.map(n=>'<span>'+n+'</span>').join('')+'<em>Xem luận giải'+(concerns?' &amp; hóa giải':'')+' →</em></button>';
   const first=rows.slice(0,3),extra=rows.slice(3);
   const rule=i===3?'Tính riêng Tam Tai của từng người và Kim Lâu của cô dâu.':i===4?'Đối chiếu Kim Lâu, Tam Tai và ba cung Hoang Ốc thường kiêng khi làm nhà.':
    'Mỗi quan hệ khắc của thiên can hoặc nạp âm được tính một điểm cần lưu ý. Địa chi gặp lục xung, lục hại hay tương hình cũng tính một điểm, cặp phạm nhiều mục vẫn chỉ tính một lần. '+(i===2?'Đối chiếu riêng với từng phụ huynh rồi cộng số mục. ':'')+'Khi bằng nhau, ưu tiên nhiều mục tương sinh, ngũ hợp, lục hợp, cùng nhóm tam hợp.';
   const names=vals.map((v,j)=>v?findModes[i][j+1].replace('Năm sinh ','').replace('của bạn','người sinh năm')+' '+v:'').filter(Boolean).join(' · ');
   return '<h3>'+findModes[i][0]+'</h3><p>Đã đối chiếu '+rows.length+' năm ('+low+'–'+high+') cho '+names+'. '+(rows[0].concerns?'Tất cả lựa chọn đều có điểm cần lưu ý. Các mục ít vướng hơn được đưa lên trước.':'Ưu tiên các năm không vướng tiêu chí đang xét.')+'</p>'+
    '<div class="matches">'+first.map(item).join('')+'</div>'+
    (extra.length?'<details><summary>Xem thêm '+extra.length+' năm còn lại</summary><div class="matches">'+extra.map(item).join('')+'</div></details>':'')+
    '<details><summary>Vì sao các năm này được gợi ý?</summary><p>Đây là cách sắp xếp của Mew, không phải tỷ lệ thành công. Ưu tiên ít điểm cần lưu ý. '+rule+' Nếu vẫn ngang nhau, xếp theo '+(age?'chênh lệch năm sinh gần nhất rồi năm sinh sớm hơn':'năm gần nhất trong khoảng đã chọn')+'. Nhấn từng năm để xem cách tính và gợi ý ứng xử.</p></details>';
 }
 function search(){
   clearList();
   const i=mode,age=findingAge(),ages=i<2&&inAges;
   const vals=[$('findA').value.trim(),$('findB').value.trim()];
   const error=m=>{$('findError').textContent=m};
   const ok=(v,min,max)=>/^\d{4}$/.test(v)&&+v>=min&&+v<=max;
   const last=adultLimit();
   if(i===2&&!vals.some(Boolean))return error('Hãy nhập năm sinh của ít nhất một phụ huynh.');
   for(const j of (findModes[i][2]?[0,1]:[0])){
    if(i===2&&!vals[j])continue;
    if(!ok(vals[j],1899,last))return error(findModes[i][j+1]+' · Nhập năm từ 1899 đến '+last+'.');
   }
   const min=age?1899:lunarNow(),max=age?last:2099;
   const [low,high]=typedBounds()||[];
   if(!(low>=min&&low<=max&&high>=min&&high<=max))return error(ages?'Nhập đủ hai mốc tuổi mụ từ 20 đến '+ageOf(1899)+'.':'Nhập đủ hai mốc năm từ '+min+' đến '+max+'.');
   if(low>high)return error(ages?'Tuổi bắt đầu phải nhỏ hơn hoặc bằng tuổi kết thúc.':'Năm bắt đầu phải bằng hoặc trước năm kết thúc.');
   const rows=[],out=$('found');
   for(let y=low;y<=high;y++)rows.push(evaluateYear(i,vals,y));
   out.innerHTML=i<2?spouseResults(rows,+vals[0],low,high):otherResults(rows,vals,i,age,low,high);
   out.onclick=e=>{
    const b=e.target.closest('button[data-suggestion]');if(!b)return;
    const row=rows.find(r=>r.y===+b.dataset.suggestion);if(!row)return;
    setup(findModes[i][4],false);
    inputs().forEach((field,j)=>field.value=row.args[j]);refresh();openedFromList=true;show();
   };
   out.hidden=false;out.focus({preventScroll:true});out.scrollIntoView({block:'start'});
 }
 $('findModes').onclick=e=>{const b=e.target.closest('[data-find]');if(!b||+b.dataset.find===mode)return;
   const next=+b.dataset.find;
   const both=n=>n===2||n===3;
   chooseFind(next,both(mode)&&both(next)?[$('findA').value,$('findB').value]:undefined)};
 $('byAge').onclick=()=>switchUnit(true);
 $('byYear').onclick=()=>switchUnit(false);
 $('agePresets').onclick=e=>{
   const b=e.target.closest('[data-gap]');if(!b||mode>=2)return;
   clearList();
   const value=$('findA').value.trim();
   if(b.dataset.gap!=='all'&&(!/^\d{4}$/.test(value)||+value<1899||+value>adultLimit())){
     $('findError').textContent='Hãy nhập năm sinh từ 1899 đến '+adultLimit()+' trước khi chọn khoảng chênh lệch.';$('findA').focus();return;
   }
   manualRange=false;gapChoice=b.dataset.gap;defaults();
 };
 $('findForm').onsubmit=e=>{e.preventDefault();search()};
 $('findForm').oninput=e=>{
   clearList();
   if(e.target===$('findMin')||e.target===$('findMax')){manualRange=true;gapChoice='';preview()}
   if(e.target===$('findA')&&!manualRange&&findingAge()&&e.target.value.length===4)defaults();
 };
 $('findSample').onclick=()=>{chooseFind(mode);search()};
 $('findClear').onclick=()=>{
   clearList();manualRange=false;
   for(const id of ['findA','findB','findMin','findMax'])$(id).value='';
   gapChoice='';manualRange=mode<2;preview();$('findA').focus();
 };
 $('findFromQuick').onclick=()=>{
   const v=inputs().map(f=>f.value.trim());
   if(topic===0)chooseFind(!v[0]&&v[1]?1:0,[v[0]||v[1],'']);
   else chooseFind(topic===1?2:topic,[v[0],topic<=3?v[1]:'']);
 };
 addEventListener('pagehide',()=>chooseFind(0));chooseFind(0);
 addEventListener('pagehide',()=>setup(0));setup(0);
})();
