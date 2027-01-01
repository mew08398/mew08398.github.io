'use strict';
(()=>{
const $=id=>document.getElementById(id);
const sets={
 'hen-ho':[
 ['Chọn người phù hợp','Bạn thấy rất cuốn hút nhưng chưa biết hai người có cùng mong muốn.','Để ý sự nhất quán giữa lời hứa và hành động, cách họ đối xử với người khác và phản ứng khi bạn nói không. Đừng tạo tình huống thử lòng.','Mình đang tìm một mối quan hệ nghiêm túc, nhưng muốn đi từng bước. Còn bạn mong đợi điều gì?','Cùng chọn một việc bình thường như lên kế hoạch cuối tuần. Xem hai bên có biết hỏi ý và giữ lời không.','Nếu họ chỉ muốn hẹn hò thoải mái còn bạn muốn cam kết, tin vào điều họ nói. Bạn không cần tiếp tục với hy vọng sẽ thay đổi họ.'],
 ['Đọc cảm xúc','Sau buổi gặp, người ấy nhắn ít hơn. Bạn đang lo mình đã làm gì sai.','Tách điều quan sát được khỏi điều mình đang đoán. “Họ trả lời ngắn” là sự việc. “Họ hết thích mình” mới là giả thuyết.','Mình thấy mấy hôm nay chúng ta ít trò chuyện. Bạn thích nhắn thưa hơn hay đang cần chút thời gian riêng?','Nghe hết rồi hỏi lại điều bạn hiểu. Nếu họ thích gọi điện, hai người có thể chọn một giờ đều rảnh.','Nếu họ chưa muốn nói, cho họ khoảng riêng. Không tra giờ trực tuyến, nhờ bạn dò hỏi hay nhắn dồn.'],
 ['Bắt chuyện','Bạn vừa gặp một người ở buổi học chụp ảnh.','Dùng điều cả hai vừa trải qua để bắt chuyện. Chia sẻ một chút về mình rồi hỏi một câu mở.','Mình loay hoay mãi với ánh sáng mà thấy bạn chọn góc rất thú vị. Bạn hay chụp gì nhất?','Nếu họ kể thêm và hỏi lại, nối tiếp bằng một chi tiết trong câu trả lời. Muốn giữ liên lạc thì xin phép trao đổi số.','Nếu họ đeo tai nghe lại, quay đi hoặc chỉ đáp cho lịch sự, hãy kết thúc thân thiện. “Cảm ơn bạn, chúc bạn học vui nhé.”'],
 ['Tán tỉnh & hẹn gặp','Bạn muốn người kia nhận ra mình có cảm tình.','Khen điều cụ thể họ đã làm. Rủ một hoạt động đơn giản, ở nơi công cộng, có thời gian rõ và dễ từ chối.','Mình thích cách bạn kể chuyện. Chiều thứ Bảy bạn có muốn uống cà phê với mình khoảng một tiếng không?','Cùng chọn địa điểm và xác nhận giờ. Nhận lời uống cà phê chỉ là đồng ý đi cà phê. Hỏi trước khi có tiếp xúc thân mật.','Nếu họ nói bận mà không hẹn lại, có thể đáp “Khi nào muốn đi thì nhắn mình nhé” rồi để họ chủ động. Nếu họ từ chối, dừng lời mời.'],
 ['Trêu đùa','Bạn muốn cuộc trò chuyện vui hơn.','Đùa về tình huống chung hoặc chính mình. Tránh lấy ngoại hình, gia đình, tiền bạc, bí mật hay tổn thương của họ làm trò vui.','Hai đứa chọn quán mất nửa tiếng, chắc xứng đáng có hẳn một ban giám khảo món tráng miệng rồi!','Nếu người ấy cùng đùa, để họ góp phần vào câu chuyện. Một nụ cười gượng không có nghĩa là họ thích.','Thấy họ khựng lại thì dừng. “Mình vừa đùa quá lời. Xin lỗi bạn, mình sẽ không nhắc lại chuyện đó.” Đừng chữa bằng câu “nhạy cảm quá”.'],
 ['Tỏ tình','Bạn muốn chuyển từ tìm hiểu sang hẹn hò rõ ràng.','Chọn lúc riêng tư nhưng an toàn, cả hai tỉnh táo và không bị vội. Nói cảm xúc của mình, rồi chờ họ trả lời.','Mình thích bạn và muốn hẹn hò nghiêm túc. Bạn thấy thế nào? Bạn không cần trả lời ngay đâu.','Nếu cả hai đồng ý, hỏi xem “nghiêm túc” có nghĩa gì với từng người, kể cả mức riêng tư khi đăng ảnh.','Nếu họ chưa chắc, để họ chủ động nói tiếp. Nếu nghe lời từ chối, đáp “Cảm ơn bạn đã nói thật. Mình tôn trọng quyết định của bạn.”'],
 ['Sau buổi hẹn','Bạn thấy vui nhưng chưa chắc muốn gặp lần hai.','Tự hỏi mình có thoải mái nói khác ý không, có được lắng nghe không và có thật sự muốn biết thêm về họ không.','Cảm ơn bạn về buổi tối nay. Mình thích đoạn hai đứa nói về sách. Mình muốn gặp lại nếu bạn cũng vậy.','Nếu đôi bên muốn tiếp tục, thử một hoạt động khác để hiểu nhau hơn. Có thể là cùng đi triển lãm hoặc dạo phố.','Nếu không muốn tiếp tục và thấy an toàn, nói rõ “Mình cảm ơn bạn, nhưng mình không thấy phù hợp để hẹn hò tiếp. Chúc bạn mọi điều tốt đẹp.”']
 ],
 'ban-be':[
 ['Bạn mới','Một người mới rất nhiệt tình, muốn thân thiết ngay.','Xây lòng tin từng bước. Quan sát cách họ giữ một lời hẹn nhỏ, tôn trọng thời gian và nói về bạn bè vắng mặt.','Cuối tuần mình đi bộ ở công viên. Bạn muốn đi cùng một vòng không?','Lần sau để cả hai cùng đề xuất hoạt động. Chia sẻ chuyện riêng khi bạn thật sự sẵn sàng.','Nếu bị ép kể bí mật, cho vay hoặc chọn phe, có thể giữ quan hệ ở mức xã giao.'],
 ['Bạn lâu ngày','Hai người ít gặp từ khi đổi công việc.','Khoảng lặng không nhất thiết là hết thân. Mở lời bằng một ký ức ấm áp, không quy trách nhiệm.','Nay mình đi ngang quán cũ, nhớ buổi hai đứa ngồi tránh mưa. Dạo này bạn thế nào?','Rủ một cuộc gọi ngắn. Hỏi xem nhịp gặp nào thuận tiện cho cả hai ở giai đoạn này.','Nếu nhiều lần chỉ mình chủ động, thử giãn lịch và dành năng lượng cho những kết nối có qua có lại.'],
 ['Bạn hỏi vay','Bạn muốn giúp nhưng khoản được hỏi vượt khả năng.','Phân biệt tình cảm với khả năng tài chính. Không đưa ra lời hứa khi đang chịu áp lực.','Mình không thể cho vay khoản này. Nếu bạn muốn, mình có thể cùng bạn xem lại các khoản đến hạn.','Chỉ đề nghị sự giúp đỡ mình có thể thực hiện. Nếu đồng ý cho vay, thống nhất bằng văn bản số tiền và cách hoàn lại.','Nếu bị quy là không tốt chỉ vì từ chối, nhắc lại giới hạn một lần rồi kết thúc cuộc trao đổi.'],
 ['Lỡ kể bí mật','Bạn đã kể chuyện riêng của bạn mình cho người khác.','Nhận trách nhiệm cụ thể, chủ động hạn chế việc lan truyền và không yêu cầu người bị tổn thương phải tha thứ.','Mình đã kể chuyện của bạn khi chưa xin phép. Mình xin lỗi. Mình sẽ nói với người đã nghe để họ không kể tiếp.','Hỏi bạn muốn mình sửa điều gì, rồi thực hiện. Giữ kín cả nội dung cuộc nói chuyện này.','Nếu họ cần khoảng cách, tôn trọng. Đừng nhờ bạn chung đứng ra thuyết phục.']
 ],
 'doi-tac':[
 ['Chọn người làm cùng','Đối tác đưa ra nhiều lời hứa nhưng chưa có sản phẩm để xem.','Hỏi về vai trò thật của họ trong một dự án. Ưu tiên cách làm và kết quả có thể kiểm chứng hơn lời giới thiệu ấn tượng.','Anh chị có thể cho xem một sản phẩm được phép chia sẻ và kể lại cách xử lý một lần trễ tiến độ không?','Thử một hạng mục nhỏ có phí, mốc bàn giao và tiêu chí nghiệm thu rõ. Ghi lại phản hồi của cả hai.','Nếu liên tục né xác minh hoặc thúc chuyển tiền gấp, tạm dừng. Tự kiểm tra thông tin qua kênh độc lập.'],
 ['Chia trách nhiệm','Hai bên đều nghĩ người kia sẽ duyệt bản cuối.','Xác định một người quyết định cho từng phần, người thực hiện và hạn phản hồi.','Mình gửi bản nháp thứ Ba. Ai sẽ tổng hợp ý kiến và xác nhận trước chiều thứ Năm?','Tóm tắt ngay sau buổi họp. Ghi việc gì phải chờ duyệt trước khi triển khai.','Khi chưa rõ người chịu trách nhiệm, hoãn phần phụ thuộc vào quyết định đó và nêu tác động đến lịch.'],
 ['Đổi phạm vi','Khách yêu cầu thêm ba phiên bản ngoài dự kiến.','Nhắc lại thỏa thuận trước, sau đó đưa ra lựa chọn về thời gian, chi phí hoặc khối lượng.','Gói hiện tại gồm một bản. Mình có thể thay bản cũ hoặc báo thêm chi phí và thời gian cho ba bản mới. Anh chị chọn cách nào?','Cập nhật nội dung được chọn bằng văn bản và xác nhận trước khi làm thêm.','Nếu bị ép làm miễn phí nhiều lần, giữ đúng phần đã nhận, hạn chế việc mới và rà lại cách kết thúc thỏa thuận.'],
 ['Trễ hẹn','Một bên để lỡ mốc bàn giao lần thứ hai.','Nêu mốc đã thống nhất cùng ảnh hưởng cụ thể. Hỏi nguyên nhân và cách ngăn việc lặp lại.','Bản thứ Sáu chưa đến nên nhóm phải dời lịch thử. Hôm nay mình có thể chốt phần nào và ai báo tiến độ?','Chia nhỏ đầu việc, có mốc kiểm tra giữa kỳ. Kiểm tra sự thay đổi bằng lần giao tiếp theo.','Nếu tiếp tục mất liên lạc, lưu lại các xác nhận, rà điều khoản và chuẩn bị phương án thay thế.']
 ],
 'vo-chong':[
 ['Việc nhà','Một người luôn phải nhớ lịch học của con và việc mua sắm.','Liệt kê cả công lên kế hoạch, nhắc việc và kiểm tra. Chia trách nhiệm trọn việc thay vì chờ một người giao từng bước.','Tuần này mình nhận cả việc đi chợ và nấu tối thứ Hai, Tư, Sáu. Bạn nhận phần nào để cả hai có giờ nghỉ?','Thử một tuần, so thời gian nghỉ thực tế của hai người rồi điều chỉnh.','Nếu lịch quá dày, cùng bỏ bớt một việc chưa cần thiết. Tránh biến việc nhà thành cuộc thi kể công.'],
 ['Chuyện tiền','Một khoản mua lớn khiến người còn lại bất ngờ.','Xem lại khoản chung bị ảnh hưởng. Thống nhất một ngưỡng cần bàn trước và khoản riêng mỗi người tự quyết.','Mình lo vì tiền học tháng sau chưa để riêng. Tối nay mình cùng xem lại và chọn mức chi cần báo nhau nhé?','Hẹn 15 phút mỗi tuần để đối chiếu việc chung. Cả hai cần biết các khoản nợ và nghĩa vụ chung.','Nếu bị tước quyền tiếp cận tiền, ép vay hay đe dọa, tìm hỗ trợ riêng và ưu tiên an toàn.'],
 ['Hai bên gia đình','Hai người đều muốn về nhà mình vào dịp Tết.','Hỏi điều có ý nghĩa nhất với từng người, kể cả thời gian di chuyển và nhu cầu nghỉ ngơi.','Với mình, bữa cơm tất niên rất quan trọng. Bạn muốn giữ khoảnh khắc nào nhất ở nhà mình?','Thử đổi lượt theo năm, tách các buổi hoặc chọn ngày khác để cả hai được nghỉ. Cùng thông báo với hai nhà.','Nếu chưa thống nhất, đừng hứa trước với một bên. Chọn giờ nói lại khi đủ bình tĩnh.'],
 ['Sau tranh cãi','Cả hai đều đang ngắt lời nhau.','Nếu an toàn, xin tạm dừng có thời điểm quay lại. Khi nói tiếp, mỗi người tóm tắt ý bên kia trước khi phản hồi.','Mình vừa lớn tiếng và làm bạn tổn thương. Mình xin lỗi. Cho mình nghỉ 20 phút rồi mình quay lại nghe bạn nói nhé?','Giữ đúng giờ. Mỗi người đề nghị một hành động cụ thể cho lần tới và kiểm tra lại sau vài ngày.','Nếu có đập phá, đe dọa hay ngăn rời khỏi phòng, không cố hòa giải tại chỗ. Hãy ưu tiên thoát khỏi nguy hiểm.'],
 ['Gần gũi','Hai người có nhu cầu gần gũi khác nhau.','Hỏi vào lúc thoải mái, tránh xem sự đồng ý trước đây là mặc định cho hôm nay.','Tối nay bạn thích ngồi kể chuyện, ôm nhau một chút hay cần thời gian riêng?','Thống nhất điều cả hai đều muốn. Có thể đổi ý và dừng bất cứ lúc nào.','Chấp nhận lời từ chối, không nài nỉ hay giận dỗi để gây áp lực. Hẹn một lúc khác để lắng nghe nhu cầu của nhau nếu cả hai cùng muốn.']
 ]};
function chooser(root,labels,render){
 const group=document.createElement('div');group.className='pills';group.setAttribute('role','group');group.setAttribute('aria-label','Chọn tình huống');
 const body=document.createElement('div');body.className='paper';body.setAttribute('aria-live','polite');
 function select(i){[...group.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));render(body,i)}
 labels.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>select(i);group.append(b)});
 root.append(group,body);select(0);
}
for(const [id,rows] of Object.entries(sets)){
 chooser($(id).querySelector('.stage'),rows.map(r=>r[0]),(body,i)=>{
  const [,topic,think,say,yes,no]=rows[i];
  body.innerHTML='<h3>'+topic+'</h3><p>'+think+'</p><blockquote><b>Thử nói</b>“'+say+'”</blockquote><div class="pair"><div><b>Khi hai bên cùng muốn</b>'+yes+'</div><div><b>Khi có trở ngại</b>'+no+'</div></div>';
 });
}

const gifts=[
 ['Đi bộ lại con đường cả hai từng thích, mỗi người chọn một điểm dừng.','Rủ nhau đi ăn sáng ở quán quen. Để người kia chọn giờ và món.','Cùng chọn một buổi xem phim hoặc lớp trải nghiệm ngắn, kiểm tra tổng chi phí cho hai người.'],
 ['Giúp làm một việc người ấy đã nhắc đến, sau khi hỏi xem họ có muốn được giúp không.','Tặng món đồ nhỏ họ từng bảo đang thiếu, như túi đựng cáp hoặc sổ tay đúng loại giấy họ thích.','Cùng chọn món dùng hằng ngày cần thay, chẳng hạn bình giữ nhiệt hoặc balô, giữ lại phiếu đổi.'],
 ['Viết ba mẩu giấy kể ba khoảnh khắc bạn nhớ nhất.','In một tấm ảnh cả hai đều thích và viết ngày cùng câu chuyện ở mặt sau.','Làm một cuốn sổ ảnh nhỏ theo từng chặng đã đi qua. Chỉ dùng ảnh được đồng ý.'],
 ['Gửi lời nhắn thoại kể một điều bạn quý ở họ mà chưa từng nói.','Chuẩn bị món ăn vặt họ thích cùng một câu đố nhỏ dẫn đến chỗ để quà.','Chuẩn bị một bữa tối theo chủ đề bộ phim yêu thích, báo trước khung giờ để họ chủ động.']
];
const occasions=[
 ['14/2','Một buổi hẹn cả hai mong chờ','Mình thích những ngày bình thường bên bạn. Tối nay mình dành một khoảng cho nhau nhé?'],
 ['8/3','Ghi nhận điều cô ấy tự hào','Mình rất quý cách bạn theo đuổi điều mình thích. Bạn muốn dành ngày này thế nào?'],
 ['20/10','Cảm ơn bằng một việc cụ thể','Mình nhớ những lần bạn dành thời gian lắng nghe mình. Hôm nay đến lượt mình nhé.'],
 ['','Dành chỗ cho sở thích riêng','Tuổi mới, mình mong bạn có thêm thời gian cho điều bạn yêu thích.'],
 ['','Nhớ lại một cột mốc chung','Nếu được chọn lại một ngày của hai đứa để sống thêm lần nữa, bạn chọn ngày nào?'],
 ['','Hỏi trước lịch thăm hai nhà','Năm nay mình muốn có một buổi thong thả cùng bạn giữa những ngày bận rộn.'],
 ['','Một niềm vui nhỏ không cần lý do','Mình vừa nhìn thấy một thứ làm mình nhớ đến bạn.']
];
const ids=['occasion','taste','budget'];
function gift(){
 const [a,b,c]=ids.map(k=>$(k).selectedIndex),[date,title,message]=occasions[a];
 const plan=a===5?'Xem <a href="/mew-huyen-hoc/#phong-tuc">phong tục Tết</a> và hỏi nếp nhà trước khi chọn lễ vật.':date?'Đánh dấu ngày '+date+' hằng năm. Hỏi trước một tuần xem người ấy muốn kỷ niệm thế nào.':'Nếu cần đặt chỗ, hãy hỏi lịch trước. Giữ bất ngờ ở chi tiết nhỏ.';
 $('gift').innerHTML='<h3>'+title+'</h3><p>'+gifts[b][c]+'</p><blockquote><b>Lời nhắn gợi ý</b>“'+message+'”</blockquote><p>'+plan+'</p>';
}
ids.forEach(id=>$(id).onchange=gift);gift();
const questions=[
 ['Hai người muốn sống ở đâu?','Nếu một người phải đổi nơi làm việc, mình sẽ cân nhắc thu nhập, thời gian và sự nghiệp của ai? Mỗi người nêu một điều chưa thể đánh đổi.'],
 ['Tiền bạc và nợ sẽ được quản lý ra sao?','Cùng liệt kê thu nhập, nợ, trách nhiệm hỗ trợ người thân và quỹ riêng. Nếu mất một nguồn thu trong ba tháng, khoản nào sẽ được giữ?'],
 ['Có muốn có con không?','Nếu có, ai sẽ chăm con lúc ốm và thay ca ban đêm? Nếu dự định khác nhau, đừng mặc định sau cưới người kia sẽ đổi ý.'],
 ['Hai gia đình có vai trò thế nào?','Bàn về ở chung, chăm sóc cha mẹ, thăm nhà dịp lễ và những việc hai người cần tự quyết.'],
 ['Việc nhà và thời gian nghỉ được chia thế nào?','Lập thử lịch một tuần, tính cả việc nhớ lịch hẹn, lên thực đơn và sắp xếp chi tiêu.'],
 ['Khi bất đồng, cả hai có thấy an toàn?','Nhớ lại một lần hai người nói khác ý. Có ai phải sợ hậu quả khi nói không? Nếu có, ưu tiên tìm hỗ trợ riêng trước khi tiến xa.'],
 ['Điều gì thuộc về riêng mỗi người?','Bàn về bạn bè, không gian riêng, việc đăng ảnh và sự đồng thuận khi gần gũi. Không buộc nhau giao mật khẩu để chứng minh tình yêu.'],
 ['Khi kế hoạch thay đổi, mình thích nghi thế nào?','Chọn một kịch bản như ốm dài ngày hay mất việc. Mỗi người nêu điều mình có thể làm và điều mình cần hỗ trợ.']
];
const checks=questions.map(([title,tip],i)=>{
 const line=document.createElement('div');line.className='check';
 line.innerHTML='<input type="checkbox" aria-label="Đã bàn về câu '+(i+1)+'"><details><summary>'+title+'</summary><p>'+tip+'</p></details>';
 $('marriage').append(line);const box=line.querySelector('input');box.onchange=progress;return box;
});
function progress(){
 const left=checks.findIndex(c=>!c.checked);
 $('next').textContent=left<0?'Đã đi qua cả tám chủ đề. Hãy chọn một việc chưa thống nhất và hẹn ngày nói tiếp. Đây không phải kết luận về độ phù hợp.':'Đã bàn '+checks.filter(c=>c.checked).length+'/8 chủ đề. Gợi ý tiếp theo · '+questions[left][0];
}
$('reset').onclick=()=>{checks.forEach(c=>c.checked=false);progress()};progress();
const paths=[
 ['Hỏi lại trước khi kết luận','“Khi bạn hủy hẹn sát giờ, mình đã phải đổi cả lịch. Lần tới bạn có thể báo sớm hơn không?”','Lắng nghe lý do và hẹn một thay đổi cụ thể. Quan sát lần sau có khác đi không.'],
 ['Đặt giới hạn mình thực hiện được','“Nếu bạn tiếp tục nói nặng lời, mình sẽ dừng cuộc gọi và chỉ nói tiếp khi cả hai bình tĩnh.”','Chọn hành động bạn kiểm soát được. Nếu giới hạn tiếp tục bị bỏ qua, giảm tiếp xúc và tìm người hỗ trợ.'],
 ['Giảm tiếp xúc và nối lại nguồn hỗ trợ','Nếu an toàn để nói, có thể dùng câu “Mình quyết định dừng ở đây. Xin tôn trọng việc mình không tiếp tục trao đổi.”','Kể với một người tin cậy. Chọn kênh liên lạc cần thiết, tách việc chung và ưu tiên nơi ở, tài chính cùng sự an toàn của mình. Không cần tranh luận để được phép rời đi.'],
 ['Ưu tiên an toàn ngay','Nếu an toàn để liên hệ người tin cậy, hãy nói “Mình đang lo cho sự an toàn của mình. Bạn có thể giúp mình đến nơi an toàn không?”','Tránh đối đầu. Lên kế hoạch riêng với người hỗ trợ, tính đến đường đi, người phụ thuộc, giấy tờ và thuốc thiết yếu nếu có thể chuẩn bị an toàn. Khi nguy hiểm trước mắt, liên hệ dịch vụ khẩn cấp tại nơi bạn sống.']
];
function limit(){const [title,say,act]=paths[$('limit').selectedIndex];$('decision').innerHTML='<h3>'+title+'</h3><p>'+act+'</p><blockquote>'+say+'</blockquote>'}
$('limit').onchange=limit;limit();
const links=[...document.querySelectorAll('.sections a')];
function active(){
 const li=links.filter(l=>$(l.hash.slice(1)).getBoundingClientRect().top<155).pop()||links[0];
 if(li.getAttribute('aria-current'))return;
 links.forEach(l=>l.removeAttribute('aria-current'));li.setAttribute('aria-current','location');
 const n=li.parentElement;n.scrollLeft=li.offsetLeft-n.clientWidth/2+li.offsetWidth/2;
}
addEventListener('scroll',active,{passive:true});active();
addEventListener('pagehide',()=>{
 $('reset').onclick();[...ids,'limit'].forEach(id=>$(id).selectedIndex=0);gift();limit();
});
})();

// Góc cười vẫn đọc được đầy đủ khi tắt JavaScript.
(()=>{
 const controls=document.getElementById('vui-controls');
 if(!controls)return;
 const filters=[...controls.querySelectorAll('[data-filter]')];
 const cards=[...document.querySelectorAll('#vui-list [data-network]')];
 const more=document.getElementById('vui-more');
 const count=document.getElementById('vui-count');
 const preview=2;
 let selected=cards, expanded=false;
 function render(){
  const visible=expanded?selected:selected.slice(0,preview);
  for(const card of cards)card.hidden=!visible.includes(card);
  count.textContent='Đang hiện '+visible.length+' trong '+selected.length+' chuyện';
  more.hidden=selected.length<=preview;
  more.setAttribute('aria-expanded',String(expanded));
  more.textContent=expanded?'Thu gọn ↑':'Xem thêm '+(selected.length-preview)+' chuyện ↓';
 }
 for(const button of filters)button.addEventListener('click',()=>{
  for(const item of filters)item.setAttribute('aria-pressed',String(item===button));
  const filter=button.dataset.filter;
  selected=cards.filter(card=>filter==='all'||card.dataset.network===filter);
  expanded=false;
  render();
 });
 more.addEventListener('click',()=>{
  expanded=!expanded;
  render();
  const target=expanded?selected[preview]:selected[0];
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
 });
 controls.hidden=false;
 render();
})();
