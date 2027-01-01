'use strict';
const NepNha=(()=>{
 const $=id=>document.getElementById(id);
 const tet=['Bảo tàng Lịch sử Quốc gia · Tết Việt','https://baotanglichsu.vn/vi/Articles/3096/68456/tet-viet.html'];
 const sources=[
 ['VietnamPlus · Các nghi lễ dịp Tết','https://mega.vietnamplus.vn/mot-so-nghi-le-trong-dip-tet-co-truyen-5550.html'],
 ['VietnamPlus · Rằm tháng Giêng','https://www.vietnamplus.vn/video-cung-ram-thang-gieng-vao-thoi-diem-nao-la-tot-nhat-post553386.amp'],
 ['VietnamPlus · Lễ Vu Lan','https://www.vietnamplus.vn/phong-tuc-cung-ram-thang-7-le-vu-lan-nhu-the-nao-post970286.vnp'],
 ['Tạp chí Khoa học Đại học Đồng Tháp · Tục tảo mộ, tr. 101','https://dthujs.vn/index.php/sshvi/article/download/226/186#page=8'],
 ['Bảo tàng Lịch sử Quốc gia · Lễ nghi Tết ở Huế','https://baotanglichsu.vn/VI/Articles/3096/69606/le-nghi-tet-o-hue.html']
 ];
 const ancestors='Kính thưa ông bà, tổ tiên nội ngoại hai bên.';
 const entries=[
 ['Mùng một','Ngày đầu tháng âm lịch',l=>l.day===1,'Buổi sáng, chẳng hạn 7–9 giờ, hoặc trước bữa cơm đầu tháng.','Dành ít phút mở đầu tháng mới, nhắc nhau một điều cả nhà muốn cùng thực hiện.','Nước sạch, hoa quả theo mùa. Có thể thêm món quen của gia đình.',
 ['Lau gọn mặt bàn thờ, thay nước và bày hoa quả.','Mời người nhà cùng đứng trang nghiêm. Nếu có thắp hương, đặt chắc chắn trong bát hương.','Thưa ngày tháng, tưởng nhớ gia tiên rồi chia lộc khi kết thúc lễ.'],
 ancestors,'Nhân ngày đầu tháng, chúng con kính dâng chút lễ thanh sạch, cúi nhớ công ơn sinh thành, dưỡng dục. Xin cho cả nhà biết giữ lời ngay, làm việc thiện và hòa thuận với nhau. Chúng con nguyện khởi đầu tháng mới bằng một việc lành.',sources[0]],
 ['Ngày rằm','Ngày 15 âm lịch hằng tháng',l=>l.day===15,'Có thể chọn sáng 7–9 giờ hoặc chiều 17–19 giờ ngày 15, khi có người trông hương.','Một dịp giữa tháng để con cháu tưởng nhớ người đi trước và cùng nhìn lại việc đã làm.','Một chén nước, hoa tươi, trái cây. Nếu nhà có lệ dâng cơm, chuẩn bị vừa đủ.',
 ['Dọn nơi thờ tự và thay nước.','Bày lễ ngay ngắn, thắp hương nếu thuận tiện rồi thưa tên và ngày âm.','Kính mời ông bà chứng lòng thành. Sau lễ, hạ lễ và cùng dùng trong nhà.'],
 ancestors,'Hôm nay ngày vọng, gia đình chúng con sửa lễ dâng lên trước án. Kính mời ông bà về chứng giám tấm lòng con cháu. Xin cho chúng con biết sửa điều chưa phải, biết nhường nhịn và giữ trọn tình thân.',sources[0]],
 ['Ông Công ông Táo','23 tháng Chạp',l=>l.month===12&&l.day===23,'Buổi sáng ngày 23, ví dụ 8–10 giờ nếu tiện.','Tiễn Táo quân và nhìn lại một năm quanh căn bếp gia đình.','Trà nước, hoa quả và bữa cơm tùy điều kiện. Lễ vật mỗi miền có thể khác.',
 ['Dọn bếp và nơi hành lễ theo nếp nhà.','Bày lễ, kính cáo Táo quân và bày tỏ lòng biết ơn.','Thu dọn sau lễ. Nếu có thả cá, thả nhẹ ở nơi cho phép và mang túi về.'],
 'Kính thưa chư vị Táo quân coi sóc bếp nhà.','Hôm nay ngày hai mươi ba tháng Chạp, gia đình chúng con kính dâng lễ mọn, thành tâm tiễn chư vị về trời. Cảm tạ một năm bếp ấm, cơm lành. Chúng con xin cùng nhau giữ ngôi nhà sạch sẽ, giữ lời nói ôn hòa, gìn giữ tình thân.',tet],
 ['Tất niên','Ngày cuối tháng Chạp', (l,next)=>next.month===1&&next.day===1&&!next.leap,'Cuối chiều, khoảng 16–18 giờ trước bữa cơm sum họp. Nhà bận có thể chọn ngày sớm hơn.','Khép lại năm cũ và mời ông bà cùng về đón Tết. Tháng Chạp có thể chỉ có 29 ngày.','Mâm cơm gia đình, nước trà, hoa quả. Có thể chọn bánh chưng, bánh tét hoặc món quê nhà.',
 ['Cùng dọn nhà, sửa soạn bàn thờ và chuẩn bị bữa cơm.','Đại diện gia đình kính cáo cuối năm và mời gia tiên.','Sau lễ, cả nhà dùng cơm, kể lại một kỷ niệm đáng nhớ trong năm.'],
 ancestors,'Năm cũ sắp qua, chúng con sum họp dưới mái nhà này, kính dâng mâm cơm tất niên. Kính mời ông bà, cha mẹ và người thân đã khuất về hưởng Tết cùng con cháu. Chúng con xin ghi nhớ cội nguồn, thương yêu và đùm bọc nhau.',sources[4]],
 ['Giao thừa','Đêm cuối năm sang mùng một Tết',l=>l.day===1&&l.month===1,'Chuẩn bị từ tối hôm trước. Mốc hiển thị là 0 giờ mở đầu ngày mùng một.','Lễ chuyển năm. Mẫu dưới dùng để thưa với gia tiên trong nhà.','Nước, hoa quả, bánh hoặc mâm lễ nhỏ tùy tục gia đình.',
 ['Sắp lễ trước thời khắc chuyển năm.','Nhà có lệ lễ ngoài trời thì thực hiện theo điều kiện nơi ở, sau đó vào thưa gia tiên.','Kính cáo năm mới, chúc Tết người lớn và trông hương đèn đến khi tắt.'],
 ancestors,'Giờ phút giao thừa đã tới, năm cũ qua đi, năm mới mở ra. Chúng con thành kính dâng lễ đầu xuân, tưởng nhớ công đức ông bà. Nguyện sang năm mới cả nhà giữ lòng nhân hậu, làm ăn ngay thẳng, trên dưới thuận hòa.',tet],
 ['Tết Nguyên đán','Mùng một tháng Giêng',l=>l.month===1&&l.day===1,'Sáng mùng một, chẳng hạn 7–9 giờ trước khi đi chúc Tết.','Mở đầu năm mới bằng lễ gia tiên và lời mừng tuổi.','Trà nước, hoa, mâm quả, món Tết của gia đình.',
 ['Thay nước, chỉnh lại mâm quả, bày món đầu năm.','Cả nhà cùng kính lễ, người đại diện đọc lời mời gia tiên.','Con cháu chúc Tết người lớn. Mùng hai, mùng ba có thể thăm họ hàng theo lệ nhà.'],
 ancestors,'Nhân sáng đầu xuân, con cháu chúng con tề tựu, kính dâng hương hoa và lễ vật. Kính mời tổ tiên về sum vầy, chứng cho lòng hiếu kính. Chúng con nguyện gìn giữ nếp tốt của gia đình, chăm lo người già và dìu dắt con trẻ.',tet],
 ['Rằm tháng Giêng','Tết Nguyên tiêu · 15 tháng Giêng',l=>l.month===1&&l.day===15,'Thường làm vào buổi sáng chính rằm. Có thể chọn 8–10 giờ.','Rằm đầu tiên của năm âm lịch, dịp cầu an và hướng đến việc lành.','Hoa, trà, quả, mâm cơm tùy nhà. Nếu gia đình thờ Phật, chuẩn bị lễ chay riêng.',
 ['Dọn nơi hành lễ. Nhà có bàn thờ Phật có thể lễ Phật trước theo nghi thức quen dùng.','Dâng lễ gia tiên và đọc lời khấn tại bàn thờ gia đình.','Cùng chọn một việc thiện vừa sức để thực hiện trong tháng.'],
 ancestors,'Nhân rằm đầu năm, chúng con thành tâm dâng lễ, kính nhớ các bậc sinh thành. Xin cho người đi xa và người ở nhà luôn biết quan tâm đến nhau. Nguyện mỗi người biết làm một việc có ích, giữ lòng bình an và sống có nghĩa tình.',sources[1]],
 ['Rằm tháng Bảy','Vu Lan · 15 tháng Bảy',l=>l.month===7&&l.day===15,'Ví dụ 9–11 giờ cho lễ gia tiên tại nhà. Có nơi làm sớm hơn chính rằm.','Dịp báo hiếu, tưởng nhớ cha mẹ và tổ tiên. Lễ thí thực, nếu có, là nghi thức riêng.','Hoa quả, nước và món ăn gợi nhớ người thân. Lễ Phật dùng đồ chay.',
 ['Hỏi người lớn trong nhà về lịch cúng của gia đình.','Nếu có thờ Phật, lễ Phật trước. Sau đó kính cáo thần linh theo lệ nhà rồi dâng cơm gia tiên.','Kết thúc lễ, dành thời gian thăm hỏi hoặc giúp cha mẹ một việc cụ thể.'],
 ancestors,'Nhân mùa Vu Lan báo hiếu, chúng con kính nhớ công lao sinh thành dưỡng dục của nhiều thế hệ. Lễ tuy đơn sơ, lòng thành kính dâng lên ông bà, cha mẹ đã khuất. Chúng con nguyện chăm lo người còn sống, giữ gìn tình nghĩa anh em và sẻ chia với người khó khăn.',sources[2]],
 ['Tảo mộ','Chạp mả cuối năm hoặc dịp Thanh minh',null,'Nên đi ban ngày, ví dụ 7–10 giờ, theo thời tiết và giờ mở cửa nghĩa trang.','Một số nhà đi trong tháng Chạp, một số vào tiết Thanh minh khoảng đầu tháng 4 dương lịch. Không có ngày âm cố định cho mọi nhà.','Nước, khăn, chổi nhỏ, găng tay, túi đựng rác và hoa. Mang lễ đơn giản theo nội quy nơi đến.',
 ['Chọn ngày cùng người thân, xác nhận vị trí phần mộ. Nếu nhà có lệ, thưa với ban quản lý hoặc kính cáo thần linh sở tại trước khi vào lễ.','Nhẹ tay nhổ cỏ, lau bia, dọn quanh mộ. Không tự ý thay đổi kết cấu phần mộ.','Đặt hoa, gọi đúng vai vế người đã khuất, đọc lời tưởng niệm. Thu hết rác và kiểm tra tàn hương trước khi rời đi.'],
 'Kính thưa [vai vế, tên người thân] đang an nghỉ nơi đây.','Hôm nay con cháu về thăm, xin được sửa sang phần mộ, dâng hoa và nước sạch để tỏ lòng tưởng nhớ. Chúng con biết ơn những điều người đã dành cho gia đình. Nguyện giữ gìn tình thân, dạy con cháu nhớ nguồn và thường về thăm viếng.',sources[3]]
 ];
 const shift=(iso,n)=>Lich.dateString(new Date(Date.parse(iso)+n*86400000));
 const lunar=s=>Lich.lunar(...s.split('-').map(Number));
 let ref='',dates=[],index=1;
 function sync(iso){
   if(ref===iso)return;
   ref=iso;dates=entries.map(()=>null);
   let l=lunar(iso);
   for(let n=0;n<=390;n++){
     const s=shift(iso,n);if(s>'2099-12-31')break;
     const next=lunar(shift(s,1));
     entries.forEach((e,i)=>{if(!dates[i]&&e[2]&&(i<2||!l.leap)&&e[2](l,next))dates[i]=s});
     if(dates.slice(0,-1).every(Boolean))break;
     l=next;
   }
   dates[8]=iso;
   const order=[5,6,7,2,3,0,1,4].filter(i=>dates[i]).sort((a,b)=>dates[a].localeCompare(dates[b]));
   const near=order[0];
   $('upcoming').textContent=near===undefined?'Tra phong tục theo dịp':(dates[near]===ref?'Đúng ngày · ':'Sắp tới · ')+entries[near][0]+' · '+dates[near].split('-').reverse().join('/');
   $('upcoming').onclick=()=>open(near??1);
   if(near!==undefined&&dates[near]===iso)index=near;
   render();
 }
 function open(i){index=i;render();$('riteBody').hidden=false;$('riteBody').scrollIntoView({block:'nearest'})}
 function render(){
   const [name,when,rule,time,why,offer,steps,salute,prayer,src]=entries[index];
   const date=dates[index],l=date?lunar(date):null;
   const on=l?'ngày '+l.day+' tháng '+l.month+(l.leap?' nhuận':'')+' năm '+l.yearName:'ngày … tháng … năm …';
   $('riteTabs').innerHTML=entries.map(([t],i)=>'<button type="button" data-rite="'+i+'" aria-pressed="'+(i===index)+'">'+t+'</button>').join('');
   $('riteBody').innerHTML='<div class="ritehead"><div><h3>'+name+'</h3><p>'+when+'</p></div>'+(date?'<button id="seeDate" class="secondary">'+(rule?'Xem lịch ':'Ngày đang chọn ')+date.split('-').reverse().join('/')+' ↗</button>':'<small>Ngoài phạm vi lịch</small>')+'</div>'+
    '<p>'+why+'</p><div class="riteCols"><div>'+Dao.lines('Giờ gợi ý',time)+Dao.lines('Sắm lễ',offer)+'<b>Trình tự thực hiện</b><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></div>'+
    '<div class="prayer"><b>Văn khấn gợi ý · '+(index===2?'Táo quân':index===8?'Tại mộ':'Gia tiên')+'</b><p>'+salute+'</p><p>Hôm nay, '+on+', con là [họ tên], cùng gia đình thành tâm kính lễ.</p><p>'+prayer+'</p><p>Chúng con xin kính lễ.</p><button class="link" id="largeText" aria-pressed="false">Phóng to bài khấn</button></div></div>'+
    '<p class="fine">Mew soạn lời khấn và gợi ý giờ để tiện sắp xếp. Có thể đổi xưng hô, giờ và lễ vật theo nếp nhà. '+(rule?'Ngày gần nhất tính từ ngày đang chọn trên lịch.':'Bài khấn dùng ngày đang chọn trên lịch. Hãy chọn đúng ngày đi thăm mộ.')+' Nếu dùng hương, đèn, hãy trông coi và để xa vật dễ cháy.</p>'+
    '<p class="sources"><a href="'+src[1]+'" target="_blank" rel="noopener noreferrer">'+src[0]+' ↗</a> · <a href="https://hocvienpccc.bocongan.gov.vn/blog/thanh-pho-ho-chi-minh-khuyen-cao-cac-bien-phap-an-toan-pccc-khi-dot-nhang-den-vang-ma_6491" target="_blank" rel="noopener noreferrer">Lưu ý phòng cháy ↗</a></p>';
   if(date)$('seeDate').onclick=()=>{NepNha.select(date);$('lich').scrollIntoView()};
   $('largeText').onclick=e=>{const b=e.currentTarget,on=b.parentElement.classList.toggle('large');b.setAttribute('aria-pressed',on);b.textContent=on?'Thu nhỏ bài khấn':'Phóng to bài khấn';b.parentElement.scrollIntoView({block:'start'})};
 }
 $('riteTabs').onclick=e=>{const b=e.target.closest('button');if(b)open(+b.dataset.rite)};
 return {sync};
})();
