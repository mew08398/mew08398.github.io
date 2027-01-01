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
  const [symbol,message]=Dao.image(l.year);
  const birthDay=Lich.reduce(d);
  const months=Array.from({length:3},(_,i)=>{
    const dt=new Date(Date.UTC(+year,+now.slice(5,7)-1+i,1));
    const yr=dt.getUTCFullYear(),mo=dt.getUTCMonth()+1;
    const v=Lich.reduce(Lich.sum(iso.slice(5)+yr)),z=Lich.reduce(v+mo);
    return '<div><small>Tháng '+mo+'/'+yr+'</small><b>'+z+' · '+phases[z]+'</b><p>'+actions[z]+'</p></div>';
  }).join('');
  const anchor=Lich.reduce(num);
  const shadows=['','tự gánh việc để giữ quyền chủ động','nhường quá nhiều rồi thấy mình bị bỏ quên','chia sức cho nhiều ý tưởng','khó thay đổi kế hoạch đã chốt','hào hứng lúc đầu nhưng nhanh muốn đổi hướng','chăm lo cho người khác đến quên mình','phân tích mãi mà ngại thử','đo giá trị bản thân bằng kết quả','khó buông một việc đã hết vai trò'];
  const balance=['','Chọn một quyết định để cùng bàn, dù bạn đã có sẵn câu trả lời.','Nêu mong muốn của mình trước khi hỏi ý kiến người còn lại.','Ghi nhanh ý tưởng mới rồi trở về hoàn tất việc đang làm.','Xác định một phần lịch trình có thể thay đổi mà không ảnh hưởng đến mục tiêu.','Giữ một mốc hoàn thành tối thiểu trước khi chuyển sang trải nghiệm mới.','Hỏi xem ai có thể thay mình một buổi và nhận sự giúp đỡ đó.','Đặt hạn cho việc tìm hiểu và thử một bước có thể điều chỉnh.','Cuối tuần ghi cả một việc đáng tự hào dù chưa có con số đo lường.','Nói lời cảm ơn, bàn giao phần cần giữ và chọn thời điểm khép lại.'];
  const deep=TuVi.display(l,h)+Dao.lead(l.nap+' · '+symbol,message)+Dao.lines('Luận số '+num+' với ngày sinh '+d,'Số chủ đạo gợi nét '+title.toLowerCase()+'. Riêng ngày '+d+' rút gọn thành '+birthDay+', gợi cách hành động của '+traits[birthDay][0].toLowerCase()+'. '+(birthDay===anchor?'Hai con số cùng nhấn vào một chủ đề.':'Hãy thử vận dụng cả hai góc nhìn vào cùng một việc.')+' Điểm dễ nghiêng quá mức là '+shadows[anchor]+'.')+Dao.fix('Cân bằng thói quen',balance[anchor])+
   '<div class="forecast"><h3>Ba tháng từ hiện tại</h3><div class="months">'+months+'</div><p class="fine">Tháng cá nhân lấy số năm cá nhân cộng tháng dương rồi rút gọn. Đây là gợi ý tự nhìn lại, không dự đoán sự kiện.</p></div>'+Dao.house(l.year);
  return {deep,title,subtitle:'Âm lịch '+l.day+'/'+l.month+(l.leap?' nhuận':'')+' năm '+l.yearName+hour,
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
 function photo(i,tone){
  const colors=['Kim','Mộc','Thủy','Hỏa','Thổ'];
  const e=colors[tone], [color,obj,meaning]=space[e];
  const theme=face[i];
  const n=[[4,5,7,1,8],[7,2,5,3,6],[3,9,2,5,6]][i][tone];
  const question=theme[2];
  const heading=theme[0]+' · Hành '+e;
  const detail='Chủ đề '+theme[0].toLowerCase()+' gợi suy ngẫm về '+theme[1]+'.';
  const [title,character,love,money]=traits[n];
  const [challenge,exercise]=[
    ['Khi dự tính quá nhiều','Viết ra việc cần hoàn thành hôm nay và một điều có thể hoãn mà không ảnh hưởng tới ai.'],
    ['Khi mất tập trung','Chọn một cuộc nói chuyện để đặt điện thoại sang bên. Sau đó thử kể lại điều người kia thực sự cần.'],
    ['Khi khó mở lời','Kể một kỷ niệm cụ thể thay vì một lời khen chung chung. Hỏi điều người kia nhớ nhất về lần ấy.']
  ][i];
  const deep=Dao.lead('Cách đọc biểu tượng','Bạn chọn chủ đề '+theme[1]+'. Màu ảnh được liên tưởng với '+meaning+'. Hãy thử nhìn lại một tình huống gần đây liên quan đến chủ đề này. Ảnh không dùng để suy đoán nhân cách hay vận mệnh.')+Dao.fix(challenge,exercise);
  return {deep,title:heading,subtitle:detail,stats:[['Biểu tượng',title],['Tông ảnh',color]],parts:[
    'Hình tượng “'+title+'” gợi một câu hỏi. '+character.slice(character.indexOf('. ')+2),
    question+' '+actions[(n+tone-1)%9+1],love,rest[(tone+i)%5],money,'Bảng màu hành '+e+' tượng trưng cho '+meaning+'. Để thử tông '+color+', bạn có thể dùng '+obj+'.'],
    basis:('Bạn đã chọn chủ đề '+theme[0].toLowerCase()+'. ')+
    'Mew quy màu tổng thể của ảnh về một trong năm hành. Ánh sáng và phông nền có thể làm đổi kết quả. Đây là trò chơi liên tưởng, không phân tích sinh trắc học.'};
 }
  const examples=[
   [['Giữ lời nói thẳng nhưng mềm','Đổi câu “Bạn chẳng bao giờ nghe” thành “Khi câu chuyện bị ngắt, mình thấy hụt hẫng. Mình nói nốt được không?”'],['Lắng nghe mà vẫn giữ chính kiến','Sau khi nhắc lại điều đã nghe, thêm một câu về điều bạn thực sự mong muốn.'],['Chia sẻ khi cảm xúc đang mạnh','Viết riêng điều đã xảy ra và điều mình suy diễn. Chỉ đem phần đầu ra hỏi lại.']],
   [['Tìm ngoại lệ cho lập luận','Chọn một giả định bạn tin chắc nhất rồi tìm một ví dụ khiến bạn có thể đổi ý.'],['Chốt lựa chọn khi còn phân vân','Viết hai phương án và điều sẽ mất khi chọn từng phương án. Chọn bước đầu có thể đảo ngược.'],['Biến ý tưởng thành việc làm','Vẽ ba nhánh cho vấn đề, đánh dấu nhánh có thể kiểm tra ngay rồi đặt một cuộc hẹn để thử.']],
   [['Giữ nếp mà không cứng nhắc','Chọn một thói quen và một phiên bản ngắn hơn cho ngày quá bận.'],['Để ý nhịp nghỉ','Quan sát ba ngày liên tiếp xem lúc nào bạn thường nhận thêm việc dù lịch đã kín. Chủ động để trống một khoảng.'],['Thử điều mới có chừng mực','Khi đổi lịch sinh hoạt, thử từng điều một để nhận ra thay đổi nào thực sự phù hợp.']]
  ];
 const shapes=[['Ngang','Hơi cong','Cong lên'],['Ngang','Hơi dốc','Dốc xuống'],['Ôm sát','Vòng vừa','Vòng rộng']];
 function palmReport(lines){
  const [heart,head,life]=lines;
  const titles=[
   ['Thẳng thắn và thực tế','Rõ lời, linh hoạt trong cách nghĩ','Bộc trực và giàu ý tưởng'],
   ['Biết lắng nghe, thích sự rõ ràng','Hài hòa giữa lý trí và cảm xúc','Tinh tế và giàu liên tưởng'],
   ['Ấm áp và thực tế','Nhiệt thành, biết cân nhắc','Giàu cảm xúc và trí tưởng tượng']
  ];
  const story=[
   ['Bạn có thể thích nói thẳng điều mình cần và cùng nhau chốt cách làm. Một câu hỏi nhỏ trước khi góp ý sẽ giúp người nghe dễ mở lòng hơn.',
    'Bạn có thể nói rất rõ điều mình muốn, nhưng vẫn sẵn lòng đổi cách làm khi nghe một góc nhìn mới.',
    'Bạn có thể nảy ra cách giải quyết lạ và muốn chia sẻ ngay. Thử kể bằng một ví dụ để người nghe dễ hình dung.'],
   ['Bạn có thể là người nghe hết câu chuyện rồi giúp mọi người gỡ từng nút thắt. Đôi khi người kể chỉ muốn được lắng nghe.',
    'Khi có bất đồng, bạn có thể để ý cả cảm nhận của đôi bên lẫn điều cần giải quyết. Nhớ dành chỗ cho mong muốn của mình.',
    'Bạn có thể để ý những điều người khác chưa nói ra và nghĩ ra cách quan tâm bất ngờ. Một câu hỏi sẽ giúp bạn biết mình đoán có đúng hay không.'],
   ['Bạn có thể bày tỏ sự quan tâm bằng hành động cụ thể, từ nhớ một cuộc hẹn đến giúp ai đó hoàn thành việc khó.',
    'Bạn có thể hào hứng trước một lời mời và vẫn muốn cân nhắc vài phương án. Hãy hẹn lúc trả lời để người kia biết bạn quan tâm.',
    'Bạn có thể biến một cảm xúc thành câu chuyện, món quà hay ý tưởng mới. Hãy thử bắt đầu với điều khiến mình hào hứng nhất.']
  ];
  const rhythm=['Một nếp quen hằng ngày có thể giúp bạn giữ nhịp.','Bạn có thể thấy thoải mái khi xen kẽ lúc tập trung và lúc thảnh thơi.','Một trải nghiệm mới có thể mang lại cảm hứng cho bạn.'];
  const readings=[
   ['Bày tỏ trực tiếp','Lắng nghe và chia sẻ','Bộc lộ cảm xúc'],
   ['Sắp xếp từng bước','Cân nhắc nhiều góc nhìn','Liên tưởng và sáng tạo'],
   ['Duy trì nếp quen','Cân bằng việc và nghỉ','Đón nhận thay đổi']
  ];
  const themes=['Tình cảm','Cách suy nghĩ','Nhịp sống'];
  const sections=lines.map((n,i)=>{
   const [label,action]=examples[i][n];
   return '<div><b class="ink'+i+'">'+palm[i][0]+' · '+shapes[i][n].toLowerCase()+'</b><h4>'+themes[i]+'</h4><p>'+readings[i][n]+'. '+palm[i][3][n]+'.</p>'+
    '<details><summary>'+label+'</summary><p>'+action+'</p></details></div>';
  });
  const think=[4,7,5][head],feeling=heart+1;
  const tips=[
   traits[think][1].split('. ').slice(1).join('. '),actions[feeling],traits[feeling][2],
   rest[[2,0,3][life]],traits[think][3],
   ['Giữ một khoảng trống trên bàn để bắt đầu việc mới.','Thử tạo một góc yên tĩnh dành cho cuộc trò chuyện cuối ngày.','Đặt một vật gợi kỷ niệm đẹp ở nơi cả nhà thường gặp nhau.'][life]
  ];
  const more='<details class="chapter"><summary>Gợi ý thực hành theo 6 chủ đề</summary><div class="inside">'+tips.map((v,i)=>Dao.lines(subjects[i],v)).join('')+'</div></details>';
  return {more,title:titles[heart][head],summary:story[heart][head]+' '+rhythm[life],sections};
 }
 return {birth,photo,subjects,palm,face,palmReport,shapes};
})();
