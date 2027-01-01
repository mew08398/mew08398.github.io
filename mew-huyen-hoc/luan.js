'use strict';
const Mew=(()=>{
 const traits={
 1:['Người mở đường','Số 1 gợi tinh thần tự chủ. Khi cả nhóm chưa biết bắt đầu từ đâu, bạn có thích thử trước một phương án? Hãy để người khác góp ý trước khi đi quá xa.','Thử hỏi “Hôm nay bạn muốn mình lắng nghe hay cùng tìm cách giải quyết?” trước khi đưa ra lời khuyên.','Ghi riêng chi phí của ý tưởng mới. Trước khi mua dụng cụ, thử làm phiên bản nhỏ bằng những thứ đang có.'],
 2:['Người kết nối','Số 2 gợi sự tinh tế với cảm xúc. Bạn có thể nhận ra một khoảng lặng trước khi ai đó lên tiếng. Đừng quên nói rõ cả nhu cầu của mình.','Nếu thường nhường người khác chọn, lần tới hãy thử chủ động mời họ đến nơi bạn thích.','Khi có khoản chi chung, thống nhất trước cách chia và ngày đối chiếu để tránh hiểu lầm.'],
 3:['Người kể chuyện','Số 3 tượng trưng cho cách diễn đạt sinh động. Nếu bạn hay có nhiều ý tưởng cùng lúc, chọn một ý và kể lại trong ba câu.','Gửi một lời cảm ơn thật cụ thể về khoảnh khắc khiến bạn vui, thay vì chờ dịp đặc biệt.','Tách riêng các khoản vui chơi, quà tặng và sở thích. Cuối tuần nhìn lại xem trải nghiệm nào đáng giá nhất.'],
 4:['Người xây nền','Số 4 gợi sự bền bỉ và thích rõ ràng. Bạn có thấy dễ chịu hơn khi mọi thứ có lịch? Hãy để lại một khoảng trống cho điều bất ngờ.','Một thói quen nhỏ đều đặn, như đi bộ cùng nhau sau bữa tối, có thể là cách bày tỏ sự quan tâm của bạn.','Lập lịch cho các khoản định kỳ và đánh dấu sau mỗi lần thanh toán. Kiểm tra các dịch vụ đã lâu không dùng.'],
 5:['Người khám phá','Số 5 gợi tính tò mò. Hãy nghĩ đến một lần đổi cách làm đã giúp bạn học nhanh hơn. Điều gì trong cách cũ vẫn nên giữ lại?','Thử đổi địa điểm gặp mặt hoặc học cùng nhau một điều mới. Hỏi trước để cả hai đều thấy thoải mái.','Trước một chuyến đi, ghi riêng chi phí đi lại, chỗ ở và các khoản có thể phát sinh.'],
 6:['Người chăm sóc','Số 6 gắn với sự chu đáo và mái ấm. Nếu bạn thường nhận phần việc khó, hãy thử phân biệt giữa việc mình muốn làm và việc mình thấy phải làm.','Thay vì đoán người kia cần gì, hãy hỏi một việc cụ thể bạn có thể giúp và nói điều bạn cũng cần.','Tách khoản hỗ trợ người thân khỏi chi phí sinh hoạt của mình. Chọn giới hạn mà bạn thấy thoải mái.'],
 7:['Người tìm hiểu','Số 7 gợi chiều sâu và nhu cầu có thời gian riêng. Khi đã suy nghĩ rất lâu, một thử nghiệm nhỏ có thể cho bạn thêm dữ kiện.','Nếu cần yên tĩnh, hãy cho người kia biết khi nào hai người có thể tiếp tục trò chuyện.','Với khoản mua lớn, so sánh tổng chi phí sử dụng và điều kiện bảo hành bên cạnh giá ban đầu.'],
 8:['Người điều phối','Số 8 tượng trưng cho khả năng tổ chức nguồn lực. Nếu quen đo tiến độ bằng con số, bạn có thể thử ghi thêm điều mình đã học.','Dành một buổi trò chuyện không có danh sách việc cần giải quyết. Hỏi về điều khiến người kia tự hào gần đây.','Đặt tên cho từng mục tiêu chi tiêu, ghi số tiền đã dùng và so lại với kế hoạch vào cuối tháng.'],
 9:['Người sẻ chia','Số 9 gợi góc nhìn rộng và tinh thần đóng góp. Khi có nhiều điều đáng quan tâm, hãy chọn một việc mình thực sự có thời gian theo đuổi.','Nhắc lại một kỷ niệm mà bạn trân trọng. Nếu đang làm quen, thử hỏi về điều người kia muốn đóng góp cho cộng đồng.','Ghi rõ khoản dành để tặng, cho hoặc đóng góp. Tự hỏi số tiền ấy có phù hợp với các nghĩa vụ hiện tại không.'],
 11:['Người truyền cảm hứng','Số 11 gắn với trực giác trong thần số học. Thử viết cảm nhận đầu tiên bên cạnh một dữ kiện kiểm chứng được trước khi kết luận.','Một ánh mắt hay tin nhắn ngắn có nhiều cách hiểu. Hãy hỏi lại nhẹ nhàng thay vì tự suy diễn.','Khi thích một món đồ ngay từ cái nhìn đầu tiên, ghi lý do và xem lại vào hôm sau.'],
 22:['Người kiến tạo','Số 22 gợi hình ảnh người biến dự định lớn thành các bước nhỏ. Bạn muốn nhìn thấy kết quả đầu tiên nào trong bảy ngày?','Thống nhất một dự định chung có thể thực hiện trong tuần này và chia đều phần chuẩn bị.','Chia chi phí dự án thành các giai đoạn. Kiểm tra số thực chi trước khi bắt đầu giai đoạn tiếp theo.'],
 33:['Người dìu dắt','Số 33 gợi hình ảnh chia sẻ điều mình biết. Hãy thử hướng dẫn ai đó làm một việc rồi để họ tự chọn cách tiếp tục.','Thử dành một buổi chỉ để nghe câu chuyện của người kia, kể cả khi bạn đã nghĩ ra giải pháp.','Khi giúp đỡ ai đó, phân biệt rõ khoản tặng và khoản cho mượn trước khi quyết định.']
 };
 const phases=['','Khởi đầu','Đồng hành','Biểu đạt','Xây nền','Đổi mới','Chăm sóc','Chiêm nghiệm','Quản lý','Hoàn tất'];
 const actions=['','Chọn một dự định còn nằm trên giấy và làm bước đầu tiên trong 15 phút.','Tìm một người có kỹ năng bổ sung cho mình và rủ họ cùng thử một việc nhỏ.','Biến một điều vừa học thành một bài viết, một tấm ảnh hay một cuộc trò chuyện.','Chọn một công việc lặp lại và viết ra cách làm đơn giản hơn.','Thử một lịch trình mới trong một tuần rồi so lại với cách cũ.','Dọn một góc chung hoặc chủ động chia sẻ việc nhà với người thân.','Dành một buổi không vướng lịch hẹn để xem lại quyết định còn phân vân.','Rà lại thời gian và nguồn lực đang dành cho từng mục tiêu.','Hoàn tất một việc còn dang dở trước khi nhận thêm cam kết.'];
 const space={
 Kim:['trắng ngà và bạc','một chiếc khay sáng màu để gom các vật dụng thường dùng','sự gọn gàng'],
 Mộc:['xanh lá và xanh rêu','một chậu cây phù hợp với ánh sáng của phòng','sự phát triển'],
 Thủy:['xanh lam và xanh đêm','một bức tranh mặt nước ở góc nghỉ ngơi','sự linh hoạt'],
 Hỏa:['đỏ gạch và cam ấm','một chiếc gối hoặc một chi tiết trang trí màu ấm','sự nhiệt thành'],
 Thổ:['vàng đất và nâu nhạt','một món đồ gốm trên kệ sách','sự ổn định']
 };
 const animals=['sự nhanh trí khi xoay xở','sự bền bỉ khi bắt tay vào việc','lòng can đảm khi nhận thử thách','sự tinh tế trong giao tiếp','khát vọng làm điều có ý nghĩa','khả năng quan sát trước khi hành động','niềm vui khi được tự do khám phá','tinh thần hòa hợp với tập thể','sự linh hoạt khi thử cách làm mới','thói quen chú ý đến chi tiết','lòng tận tâm với những điều đã hứa','niềm vui trong những điều giản dị'];
 const rest=['Chọn một giờ để kết thúc công việc trong tối nay. Điều gì thường khiến bạn khó ngắt nhịp?','Thử đặt một khoảng nghỉ ngắn giữa hai việc đòi hỏi tập trung. Quan sát xem bạn thấy thế nào sau đó.','Nhìn lại lịch tuần này. Bạn có thể dành khoảng nào cho một hoạt động nhẹ nhàng mình thích?','Ghi lại giờ ngủ và giờ thức trong vài ngày để hiểu rõ hơn lịch sinh hoạt của mình.','Tạm rời màn hình trong giờ nghỉ và tận hưởng một khoảng yên tĩnh.'];
 const subjects=['Tính cách','Vận trình','Tình duyên','Sức khỏe','Tài chính','Phong thủy'];
 function birth(iso,h,now){
  const [y,m,d]=iso.split('-').map(Number);
  const l=Lich.lunar(y,m,d),year=now.slice(0,4),total=Lich.sum(iso),num=Lich.reduce(total,true),phase=Lich.reduce(Lich.sum(iso.slice(5)+year));
  const element=l.nap.split(' ').pop(),[color,obj,theme]=space[element];
  const [title,character,love,money]=traits[num];
  const hour=h===''?'':' · Giờ '+Lich.chi[+h];
  const hourHint=h===''?'':' Giờ '+Lich.chi[+h]+' gợi thêm hình ảnh '+['đêm tĩnh để nảy ra ý mới','kiên trì làm việc thầm lặng','bình minh của một khởi đầu','đón nắng sớm và mở lời','một buổi sáng có kế hoạch','tập trung trước giờ nghỉ','nắng trưa đầy sức sống','một khoảng chậm giữa ngày','sự linh hoạt lúc chuyển việc','thu xếp mọi thứ khi chiều về','quây quần sau một ngày dài','buông công việc để nghỉ ngơi'][+h]+'.';
  return {title,subtitle:'Âm lịch '+l.day+'/'+l.month+(l.leap?' nhuận':'')+' năm '+l.yearName+hour,
    stats:[['Số chủ đạo',num],['Năm cá nhân '+year,phase],['Nạp âm',l.nap]],
    parts:[character+' Tuổi '+l.yearName+' trong dân gian gắn với '+animals[l.animal]+'.'+hourHint,
    'Năm '+year+' · '+phases[phase]+'. '+actions[phase],love,rest[(num+phase)%rest.length],money,
    'Nạp âm '+l.nap+' thuộc hành '+element+', tượng trưng cho '+theme+'. Nếu thích tông '+color+', hãy thử đặt '+obj+'.'],
    basis:'Tổng các chữ số ngày sinh là '+total+', số chủ đạo là '+num+'. Năm cá nhân tính theo năm '+year+'. Can Chi ngày '+l.dayName+', tháng '+l.monthName+', năm '+l.yearName+'.'};
 }
 const palm=[
 ['Tâm đạo','đường ngang gần gốc các ngón tay','cách bày tỏ tình cảm',['Nói thẳng điều mình trân trọng','Lắng nghe một câu chuyện đến cuối','Chia sẻ một cảm xúc khó diễn tả']],
 ['Trí đạo','đường ngang qua khoảng giữa lòng bàn tay','cách tiếp cận vấn đề',['Viết ra ba dữ kiện quan trọng','So sánh hai góc nhìn','Vẽ một sơ đồ thay cho danh sách']],
 ['Sinh đạo','đường cong ôm gò ngón cái','nhịp sinh hoạt',['Tạo một thói quen đều đặn','Đan xen công việc và nghỉ ngơi','Dành chỗ cho một trải nghiệm mới']]
 ];
 const face=[
 ['Vầng trán','kế hoạch','Liệt kê điều bạn muốn tập trung trong tuần.'],
 ['Ánh mắt','sự chú ý','Điều gì gần đây đáng để bạn dành thêm thời gian quan sát?'],
 ['Nụ cười','giao tiếp','Gửi một lời hỏi thăm cụ thể tới người bạn đang nhớ.']
 ];
 function photo(isPalm,i,j,tone){
  const names=['Gần thẳng','Cong nhẹ','Cong rõ'];
  const colors=['Kim','Mộc','Thủy','Hỏa','Thổ'];
  const e=colors[tone], [color,obj,meaning]=space[e];
  const theme=(isPalm?palm:face)[i];
  const n=isPalm?[[1,2,3],[4,7,5],[8,6,9]][i][j]:[[4,5,7,1,8],[7,2,5,3,6],[3,9,2,5,6]][i][tone];
  const question=isPalm?theme[3][j]+'.':theme[2];
  const heading=isPalm?theme[0]+' · '+names[j]:theme[0]+' · Hành '+e;
  const detail=isPalm?'Đường '+theme[0].toLowerCase()+' là biểu tượng về '+theme[2]+'.':'Chủ đề '+theme[0].toLowerCase()+' gợi suy ngẫm về '+theme[1]+'.';
  const [title,character,love,money]=traits[n];
  return {title:heading,subtitle:detail,stats:[['Biểu tượng',title],['Tông ảnh',color]],parts:[
    'Hình tượng “'+title+'” gợi một câu hỏi. '+character.slice(character.indexOf('. ')+2),
    question+' '+actions[(n+tone-1)%9+1],love,rest[(tone+i+j)%5],money,'Bảng màu hành '+e+' tượng trưng cho '+meaning+'. Để thử tông '+color+', bạn có thể dùng '+obj+'.'],
    basis:(isPalm?'Dáng đường do bạn chọn hoặc xác định bằng độ lệch của điểm giữa so với đoạn nối hai đầu. ':'Bạn đã chọn chủ đề '+theme[0].toLowerCase()+'. ')+
    'Mew quy màu tổng thể của ảnh về một trong năm hành. Ánh sáng và phông nền có thể làm đổi kết quả. Đây là trò chơi liên tưởng, không phân tích sinh trắc học.'};
 }
 return {birth,photo,subjects,palm,face};
})();
