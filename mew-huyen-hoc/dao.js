'use strict';
const Dao=(()=>{
 const elements=['Kim','Thủy','Mộc','Hỏa','Thổ'];
 const lines=(title,body)=>'<div class="reason"><b>'+title+'</b><p>'+body+'</p></div>';
 const fix=(title,body)=>'<div class="remedy"><b>✦ Cách hóa giải · '+title+'</b><p>'+body+'</p></div>';
 const lead=(title,body)=>'<div class="lead"><h3>'+title+'</h3><p>'+body+'</p></div>';
 const nap=[
 ['Vàng trong biển','Có những giá trị chỉ lộ ra sau khi chịu khó tìm sâu. Chọn một kỹ năng ít người biết ở bạn và thử đưa nó vào một việc chung.'],
 ['Lửa trong lò','Ngọn lửa có khuôn mới đủ sức rèn vật. Dành một khoảng giờ cố định cho điều bạn muốn làm đến nơi đến chốn.'],
 ['Rừng cây lớn','Rừng vững nhờ nhiều tầng cây. Khi tính chuyện dài, hãy tìm cả người đi trước lẫn người có góc nhìn khác mình.'],
 ['Đất ven đường','Con đường nối những nơi xa nhau. Khi làm chỗ dựa cho nhiều người, nhớ dành một lối riêng cho kế hoạch của mình.'],
 ['Kim loại ở lưỡi kiếm','Lưỡi kiếm quý ở độ sắc và cách dùng. Một lời nhận xét đúng sẽ dễ nghe hơn khi đi kèm một ví dụ và một lời đề nghị cụ thể.'],
 ['Lửa trên núi','Ánh lửa có thể nhìn thấy từ xa. Khi khởi xướng một việc, nói rõ đích đến rồi mời người khác tự chọn cách góp sức.'],
 ['Nước dưới khe','Dòng nhỏ đi qua được những lối hẹp. Nếu bế tắc trong cuộc họp đông người, thử trao đổi riêng từng bên trước.'],
 ['Đất thành trì','Thành có tường bảo vệ và có cửa để thông thương. Nêu điều bạn cần giữ vững và điều có thể thương lượng.'],
 ['Kim loại trong quá trình tinh luyện','Giá trị dần hiện ra qua từng lần gọt giũa. Hãy đưa bản nháp cho người tin cậy góp ý sớm.'],
 ['Cây dương liễu','Cành mềm uốn theo gió mà gốc vẫn vững. Thử thay cách nói nhưng giữ rõ điều bạn thực sự cần.'],
 ['Nước trong suối','Suối có nguồn mới chảy xa. Khi lịch trình thay đổi, hãy giữ một thói quen giúp mình lấy lại sự tập trung.'],
 ['Đất nung lợp mái','Mái nhà bền nhờ từng viên ngói gối lên nhau. Một phần việc có người dự phòng sẽ bớt phụ thuộc vào một cá nhân.'],
 ['Lửa sấm sét','Tia sáng đến nhanh. Ghi lại ngay ý tưởng lóe lên, rồi đọc lần nữa khi bình tâm trước khi quyết định.'],
 ['Cây tùng bách','Cây xanh qua mùa lạnh gợi sức bền. Chọn một lời hứa nhỏ mà bạn giữ được cả trong tuần bận rộn.'],
 ['Dòng nước dài','Một chặng đường dài cần nhiều điểm nghỉ. Chia mục tiêu lớn thành từng mốc có thể nhìn lại.'],
 ['Vàng trong cát','Đãi cát cần kiên nhẫn. Khi đứng giữa nhiều lựa chọn, đặt trước hai tiêu chí để nhận ra điều đáng giữ.'],
 ['Lửa dưới núi','Ánh lửa gần người gợi sự sum họp. Có khi một bữa cơm yên tĩnh mở được câu chuyện khó nói.'],
 ['Cây nơi đồng bằng','Cây non cần khoảng trống. Đừng lấp đầy thời gian của một dự án mới bằng những yêu cầu cũ.'],
 ['Đất trên vách','Vách ngăn tạo khoảng riêng cho từng người. Hãy nói rõ lúc nào mình cần yên tĩnh và lúc nào sẵn sàng chia sẻ.'],
 ['Vàng dát mỏng','Một chi tiết nhỏ có thể làm sáng cả bề mặt. Chọn một bước cuối thường bị bỏ qua và chăm chút nó.'],
 ['Ánh đèn','Ngọn đèn soi vừa đủ đoạn đường trước mắt. Khi chưa rõ toàn cảnh, tìm bước tiếp theo có thể kiểm chứng.'],
 ['Nước trên trời','Mưa trải rộng nhưng mỗi vùng cần một lượng khác nhau. Hỏi người nhận muốn được giúp thế nào trước khi bắt tay vào.'],
 ['Đất vùng rộng lớn','Khoảng đất rộng mở ra nhiều cách sắp đặt. Để một phần nguồn lực chưa phân bổ cho nhu cầu nảy sinh sau.'],
 ['Kim loại làm trang sức','Tay nghề lộ ra ở chỗ tinh tế. Hãy gọi tên một đóng góp nhỏ của người bên cạnh mà trước đây bạn xem là hiển nhiên.'],
 ['Gỗ cây dâu','Lá dâu nuôi tằm, tằm nhả tơ. Nhìn lại công việc phía sau một thành quả và chia công bằng cả phần ít ai thấy.'],
 ['Nước khe lớn','Dòng chảy mạnh cần lòng khe dẫn hướng. Chọn một việc ưu tiên trước khi nhận thêm việc mới.'],
 ['Đất pha cát','Đất có nhiều thành phần cần được hiểu trước khi gieo trồng. Làm thử ở quy mô nhỏ rồi mới mở rộng.'],
 ['Lửa trên trời','Ánh mặt trời chiếu rộng. Khi đứng ra dẫn dắt, dành một lượt nói cho người trầm lặng nhất trong nhóm.'],
 ['Gỗ cây lựu','Nhiều hạt cùng nằm trong một quả. Một mục tiêu chung vẫn có thể cho từng người cách góp phần riêng.'],
 ['Nước biển lớn','Biển đón nhiều dòng nước. Khi có quá nhiều thông tin, hãy quay lại câu hỏi ban đầu để chọn điều cần dùng.']
 ];
 function image(y){return nap[Math.floor((y-4)%60/2)]}
 function relation(a,b){
  const i=elements.indexOf(a),d=(elements.indexOf(b)-i+5)%5;
  const [first,last]=d>2?[b,a]:[a,b];
  return {d,first,last,bridge:elements[(elements.indexOf(first)+1)%5],
   text:d===0?'Cùng hành '+a:first+([1,4].includes(d)?' sinh ':' khắc ')+last};
 }
 const bridges={
  'Thủy':'Nước gợi sự lưu thông. Mỗi bên nói lại điều mình nghe được trước khi nêu ý kiến.',
  'Mộc':'Cây cần thời gian lớn. Chia việc thành hai bước và cho nhau một khoảng thử trước khi chốt.',
  'Hỏa':'Ánh lửa gợi sự ấm áp. Mở đầu bằng lời ghi nhận cụ thể, rồi mới nói điều muốn thay đổi.',
  'Thổ':'Đất là nền chung. Ghi ra điều hai bên đã thống nhất, lấy đó làm mốc khi ý kiến khác nhau.',
  'Kim':'Kim loại gợi khuôn phép. Chọn một tiêu chí rõ ràng để cả hai cùng kiểm tra kết quả.'
 };
 function bridge(r){
  return r.first+' sinh '+r.bridge+', '+r.bridge+' sinh '+r.last+'. Có thể mượn hình ảnh hành '+r.bridge+' làm cầu nối. '+bridges[r.bridge];
 }
 // Hướng theo thứ tự Sinh Khí, Thiên Y, Diên Niên, Phục Vị, Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại.
 const names=['','Khảm','Khôn','Chấn','Tốn','','Càn','Đoài','Cấn','Ly'];
 const dirs=['','Bắc','Tây Nam','Đông','Đông Nam','','Tây Bắc','Tây','Đông Bắc','Nam'];
 const map=['','43912867','87621493','91437682','19348276','','78269314','62873941','26784139','34196728'];
 const stars=['Sinh Khí','Thiên Y','Diên Niên','Phục Vị','Tuyệt Mệnh','Ngũ Quỷ','Lục Sát','Họa Hại'];
 function phi(y,female){
  const n=((female?y+4:2-y)%9+9)%9||9;
  return n===5?(female?8:2):n;
 }
 function office(y,female){
  const p=phi(y,female);
  return '<b>'+(female?'Nữ':'Nam')+' · '+names[p]+' · '+('1349'.includes(p)?'Đông':'Tây')+' tứ mệnh</b><div class="directions">'+[...map[p].slice(0,4)].map((k,i)=>'<span>'+stars[i]+'<strong>'+dirs[k]+'</strong></span>').join('')+'</div>';
 }
 function house(y){
  return '<details class="chapter"><summary>Phong thủy Bát Trạch · Bốn hướng theo tuổi '+y+'</summary><div class="inside"><p>Chọn dòng nam hoặc nữ theo bảng cung phi truyền thống. Sinh Khí gợi sự phát triển, Thiên Y gợi chăm sóc, Diên Niên gợi gắn bó, Phục Vị gợi sự tĩnh tâm.</p>'+office(y,false)+office(y,true)+fix('Khi phòng khó xoay hướng','Thử đổi vị trí ngồi hoặc hướng nhìn trước khi tính đến sửa nhà. Nếu xoay bàn gây chói mắt, vướng lối đi hoặc bí gió, hãy giữ cách bố trí thoải mái. Không cần mua đồ trấn trạch.')+'</div></details>';
 }
 function match(a,b){
  const i=map[phi(a,false)].indexOf(phi(b,true));
  return {name:stars[i],good:i<4};
 }
 function couple(a,b){
  const m=phi(a,false),f=phi(b,true),i=map[m].indexOf(f);
  const idea=['Cặp quẻ này gợi việc tạo cơ hội cho nhau. Chọn một dự định riêng của mỗi người và bàn xem người kia có thể hỗ trợ phần nào.','Chủ đề chính là sự chăm sóc. Cùng nói rõ khi mệt mình muốn được hỏi han hay muốn có không gian riêng.','Diên Niên gợi nghĩa bền lâu. Thống nhất một nếp sinh hoạt mà cả hai vẫn giữ được vào tuần bận nhất.','Cùng quẻ gợi sự thân thuộc. Thi thoảng đổi vai trong một việc quen để hiểu phần công sức ít thấy của người kia.','Tên quẻ gợi sự khác biệt lớn về ưu tiên. Mỗi người viết ba điều quan trọng nhất khi sống chung. Tìm một điểm cùng chọn rồi mới bàn phần khác biệt.','Khi nhiều chuyện cũ lẫn vào một cuộc tranh luận, chỉ chọn một việc để giải quyết. Hẹn giờ quay lại các việc còn lại.','Khi người thân hai bên có ý kiến trái nhau, hai người bàn riêng trước và cùng thống nhất một lời đáp.','Những hiểu lầm nhỏ thường bắt đầu từ một lời hẹn mơ hồ. Nói rõ ai làm việc gì, khi nào và báo nhau nếu có thay đổi.'][i];
  return lines('Cung phi · '+names[m]+' và '+names[f]+' gặp '+stars[i],'Theo Bát Trạch, nam '+a+' thuộc cung '+names[m]+', nữ '+b+' thuộc cung '+names[f]+'. '+(i<4?idea:'Đây là tên quy ước của một cặp quẻ. Không thể từ đó suy ra tuổi thọ, tai nạn hay chuyện chia ly.'))+(i>=4?fix(stars[i],idea):'');
 }
 return {image,relation,bridge,lead,lines,fix,couple,house,phi,map,match};
})();
