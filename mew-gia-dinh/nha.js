'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const prompts=[
 $('question').textContent,'Điều gì hôm nay làm bạn cười mà chưa kịp kể cho cả nhà?','Nếu sáng mai được rảnh nửa tiếng, mình muốn làm gì cùng nhau?','Tuần này có việc gì bạn muốn được giúp một tay?','Có món nào khiến bạn nhớ căn bếp hồi nhỏ?','Lần gần nhất ai đó trong nhà làm bạn bất ngờ là khi nào?','Nếu con được làm thầy cô của cả nhà một buổi, con muốn dạy gì?','Có điều gì hôm nay hơi khó nói mà bạn muốn cả nhà chỉ lắng nghe?','Kỷ niệm nào của gia đình mình đáng được in thành ảnh?','Một việc nhỏ nào khiến bạn thấy hôm nay dễ chịu hơn?','Nếu cuối tuần không tốn tiền, mình sẽ đi chơi ở đâu?','Có điều gì mình từng làm cùng nhau mà lâu rồi chưa làm lại?','Ngày mai bạn muốn bắt đầu buổi sáng như thế nào?','Hôm nay có điều gì bạn đã rất cố gắng dù chưa làm xong?'
 ];
 const today=new Date(Date.now()+7*3600000);
 let index=Math.floor(+today/86400000)%prompts.length;
 const ask=()=>$('question').textContent=prompts[index];
 ask();$('shuffle').onclick=()=>{index=(index+1)%prompts.length;ask()};
 function group(id,options,render,active=0){
   const root=$(id);
   root.innerHTML=options.map((label,i)=>'<button type="button" aria-pressed="'+(i===active)+'">'+label+'</button>').join('');
   const choices=[...root.querySelectorAll('button')];
   choices.forEach((b,i)=>b.onclick=()=>{
     choices.forEach((c,k)=>c.setAttribute('aria-pressed',i===k));render(i);
   });
   render(active);
 }
 const steps=items=>'<ol>'+items.map(txt=>'<li>'+txt+'</li>').join('')+'</ol>';
 const quote=(heading,line)=>'<div class="quote"><b>'+heading+'</b><blockquote>“'+line+'”</blockquote></div>';
 const love=[
 ['Ít nói chuyện','Khi cả hai chỉ còn hỏi nhau việc nhà','Mình nhớ những lúc hai đứa ngồi kể chuyện linh tinh. Tối nay mình để điện thoại ở phòng bên và ngồi với nhau mười phút nhé?',
 ['Mỗi người chọn một chuyện vui và một chuyện khó trong ngày. Người kia nghe hết lượt.','Thử nói lại điều mình hiểu rồi hỏi xem còn thiếu gì. Đừng vội đưa lời khuyên.','Chốt một lần gặp tiếp theo, chẳng hạn cùng uống trà sau khi con ngủ.'],'Nếu hôm nay một người quá mệt, hãy hẹn giờ cụ thể vào hôm sau và chủ động có mặt.'],
 ['Chia việc nhà','Khi một người phải nhớ mọi thứ','Em thấy mình đang phải nhớ cả việc mua đồ lẫn lịch học của con. Anh nhận trọn phần chuẩn bị bữa tối thứ Ba được không?',
 ['Liệt kê cả việc ít thấy như lên thực đơn, đặt lịch khám và kiểm tra đồ sắp hết.','Mỗi người nhận trọn một việc từ lúc chuẩn bị đến lúc dọn xong. Thống nhất thế nào là hoàn thành.','Sau một tuần, xem lại ai thường xuyên thiếu thời gian nghỉ và đổi phần việc nếu cần.'],'Nếu lịch làm việc thay đổi, báo trước và đề xuất một việc đổi ngang thay vì để người kia tự xoay xở.'],
 ['Bất đồng chi tiêu','Khi hai người ưu tiên khác nhau','Anh muốn dành tiền về quê, còn em đang tính sửa bếp. Mình xem chung hai khoản đó rồi chọn thứ tự nhé?',
 ['Chọn giờ yên tĩnh. Mỗi người nói lý do một khoản chi có ý nghĩa với mình.','Ghi riêng khoản bắt buộc, việc chung có thể lùi và phần chi cá nhân mà cả hai đồng thuận.','Chọn một ngưỡng chi cần trao đổi trước. Hẹn ngày xem lại để điều chỉnh.'],'Nếu cuộc trò chuyện chuyển sang trách móc, hãy dừng và quay về một quyết định cụ thể.'],
 ['Sau tranh cãi','Khi muốn làm lành nhưng khó mở lời','Lúc nãy anh đã ngắt lời em. Anh xin lỗi. Nếu em sẵn sàng, anh muốn nghe nốt điều em đang nói.',
 ['Nếu còn nóng, cho nhau thời gian bình tĩnh và hẹn lúc quay lại.','Nhận trách nhiệm về một hành động cụ thể. Đừng nối lời xin lỗi với việc kể lỗi của người kia.','Thống nhất tín hiệu tạm dừng cho lần tới. Không ép người kia phải tha thứ ngay.'],'Nếu trước mặt con có lời to tiếng, hãy nói với con rằng đó là việc của người lớn và con không có lỗi.'],
 ['Gia đình hai bên','Khi ông bà và cha mẹ không cùng ý','Mình đều muốn ông bà vui, nhưng con cũng cần giờ nghỉ. Hai đứa thống nhất trước rồi cùng thưa với ông bà nhé?',
 ['Bàn riêng xem điều gì cần giữ ổn định cho con và phần nào có thể linh hoạt.','Ghi nhận ý tốt của ông bà và đưa đề nghị cụ thể, chẳng hạn đến chơi sớm hơn.','Thống nhất ai sẽ báo lịch và ai sẽ hỗ trợ khi phát sinh thay đổi.'],'Tránh để con làm người chuyển lời hoặc phải chọn đứng về phía ai.'],
 ['Hâm nóng tình cảm','Hẹn nhau ngay khi đang bận','Tối thứ Sáu mình cùng nấu lại món lần đầu đi ăn với nhau nhé? Nếu em muốn nghỉ thì mình đi dạo một vòng cũng được.',
 ['Mỗi người viết ra hai hoạt động ngắn mình thích. Chọn một việc cả hai cùng muốn.','Tạm gác chuyện hóa đơn và việc phải làm. Nhắc lại một chi tiết đẹp của lần đầu hai người gặp nhau.','Kết thúc bằng một lời cảm ơn cụ thể và hỏi người kia muốn lần sau như thế nào.'],'Tôn trọng câu trả lời của nhau, kể cả khi một người muốn có không gian riêng.']
 ];
 group('loveNav',love.map(r=>r[0]),i=>{
   const [,title,line,plan,extra]=love[i];
   $('love').innerHTML='<h3>'+title+'</h3><div class="cols">'+quote('Thử mở lời',line)+'<div>'+steps(plan)+'</div></div><p class="tip">'+extra+'</p>';
 });
 const kids=[
 ['2–5 tuổi',[
 ['Con ăn vạ khi phải về','Con còn muốn chơi. Mẹ biết con buồn. Mình vẫy chào cầu trượt rồi con chọn nắm tay hay để mẹ bế nhé?','Đưa con tới chỗ an toàn. Dùng ít lời, ở gần và giữ giới hạn về giờ về. Lần sau báo trước lượt chơi cuối.','Lúc con đã bình tĩnh, chơi trò tạm biệt với gấu bông để tập chuyển từ chơi sang dọn.'],
 ['Con đánh bạn để giành đồ','Bố sẽ giữ tay con lại để bạn không bị đau. Con có thể nói “Cho mình chơi sau nhé”.','Nhẹ nhàng ngăn hành động, kiểm tra xem bạn có cần giúp không. Gọi tên cảm xúc của con mà vẫn giữ nguyên quy tắc không đánh.','Tập chờ lượt bằng cách lăn bóng qua lại. Khen cụ thể lúc con đưa bóng cho người khác.'],
 ['Con chưa muốn đi ngủ','Con muốn chọn truyện trước hay chọn bộ đồ ngủ trước?','Cho hai lựa chọn nhỏ trong cùng một nếp tối. Cùng cất đồ, vệ sinh cá nhân rồi đọc một truyện ngắn.','Vẽ ba hình cho ba bước buổi tối và để con chỉ vào hình mỗi khi xong một bước.']
 ]],
 ['6–11 tuổi',[
 ['Con trì hoãn bài tập','Phần nào con thấy khó bắt đầu nhất? Mình làm thử một câu rồi con tự chọn câu tiếp theo nhé.','Hỏi con có cần ăn, nghỉ hay làm rõ đề bài trước. Chia bài thành phần nhỏ. Ngồi gần để giúp khi con hỏi, đừng làm thay.','Cuối buổi, hỏi cách nào giúp con bắt đầu dễ hơn. Ghi nhận việc con quay lại sau khi gặp câu khó.'],
 ['Con khó rời màn hình','Bố biết con đang chơi dở. Hết lượt này mình lưu lại rồi cùng ra ngoài như đã hẹn nhé.','Thỏa thuận điểm dừng trước khi bật thiết bị. Báo trước lúc sắp hết giờ và để con tự tắt. Người lớn cùng cất điện thoại.','Mời con chọn hoạt động kế tiếp từ hai phương án, chẳng hạn đánh cầu hoặc cùng nấu cơm.'],
 ['Con giấu điểm thấp','Cảm ơn con đã cho mẹ biết. Con lo nhất điều gì khi mang bài về?','Nghe lý do trước. Tách chuyện giấu điểm khỏi lỗi trong bài. Cùng tìm một câu sai và hỏi con muốn được hỗ trợ thế nào.','Thỏa thuận lần tới con có thể báo tin khó bằng một tờ giấy. Giữ lời hứa lắng nghe trước khi nhận xét.']
 ]],
 ['12–17 tuổi',[
 ['Con không muốn kể chuyện','Mẹ thấy dạo này con ít nói hơn. Con muốn mẹ ngồi nghe, cùng tìm cách hay để lúc khác?','Chọn lúc riêng tư như trên đường về. Hỏi một câu mở rồi để con có thời gian trả lời. Tôn trọng khi con chưa muốn kể.','Hẹn một hoạt động do con chọn. Nếu lo con gặp nguy hiểm, ưu tiên tìm người hỗ trợ phù hợp thay vì giữ bí mật bằng mọi giá.'],
 ['Con muốn đi chơi về muộn','Bố muốn nghe kế hoạch của con và biết con sẽ về nhà an toàn bằng cách nào.','Cùng thống nhất nơi đến, giờ về, cách liên lạc khi đổi lịch và người có thể đón. Cho con góp ý về giới hạn.','Nếu lỡ hẹn, ưu tiên đón con an toàn. Hôm sau cùng xem lại lý do và điều cần thay đổi cho lần tới.'],
 ['Con bị trêu chọc trên mạng','Con không đáng bị đối xử như vậy. Cảm ơn con đã nói với mẹ. Mình cùng chọn bước tiếp theo nhé.','Nghe con kể mà không quy lỗi. Không chia sẻ lại nội dung gây tổn thương. Cùng con dùng công cụ chặn và báo cáo của nền tảng.','Thống nhất người lớn tin cậy có thể hỗ trợ ở trường. Hỏi lại sau buổi học, kể cả khi con đã tắt ứng dụng.']
 ]]
 ];
 group('ageNav',kids.map(r=>r[0]),i=>{
   const [age,scenes]=kids[i];
   $('parent').innerHTML='<label for="scene">Tình huống · '+age+'</label><select id="scene">'+scenes.map(([name])=>'<option>'+name+'</option>').join('')+'</select><div id="sceneText" aria-live="polite"></div>';
   const draw=()=>{
    const [,line,now,later]=scenes[$('scene').selectedIndex];
    $('sceneText').innerHTML='<div class="cols">'+quote('Có thể nói với con',line)+'<div><b>Lúc này</b><p>'+now+'</p><b>Sau đó</b><p>'+later+'</p></div></div>';
   };
   $('scene').onchange=draw;draw();
 },1);
 const meals=[
 ['Cá hấp gừng, canh bí đỏ','Cơm, cá hấp, cải xanh luộc, canh bí đỏ và đu đủ.','Gạo|Cá phi lê|Gừng|Cải xanh|Bí đỏ|Đu đủ','Nấu cơm và canh trước. Hấp cá cùng gừng đến khi chín kỹ. Luộc cải sau cùng, kiểm tra kỹ xương cá trước khi chia phần.','Đậu phụ hấp nấm'],
 ['Gà xào rau củ, canh mồng tơi','Cơm, gà xào cà rốt và súp lơ, canh mồng tơi, cam.','Gạo|Thịt gà|Cà rốt|Súp lơ|Mồng tơi|Cam','Nấu cơm. Sơ chế rau trước, dùng thớt riêng cho gà. Xào chín kỹ thịt rồi thêm rau củ, nấu canh vừa chín tới.','Đậu phụ xào rau củ'],
 ['Đậu phụ sốt cà, canh nấm','Cơm, đậu phụ sốt cà chua, canh cải thảo nấu nấm và chuối.','Gạo|Đậu phụ|Cà chua|Cải thảo|Nấm|Chuối','Nấu cơm. Đun cà chua thành sốt, cho đậu vào đun nóng kỹ. Nấu nấm chín rồi cho cải thảo vào.','Trứng chín sốt cà'],
 ['Bún gà rau thơm','Bún, gà xé, cải thìa, hành, rau thơm và thanh long.','Bún|Thịt gà|Cải thìa|Hành|Rau thơm|Thanh long','Luộc gà chín kỹ, bỏ xương và xé nhỏ. Nấu cải trong nước dùng, chần bún. Chia bát, thêm gà và rau thơm đã rửa sạch.','Bún nấm và đậu phụ'],
 ['Thịt nạc rim, canh bầu','Cơm, thịt nạc rim gừng, rau muống luộc, canh bầu và xoài chín.','Gạo|Thịt nạc|Gừng|Rau muống|Bầu|Xoài','Nấu cơm. Rim thịt cùng gừng và ít nước, nêm nhạt và nấu chín kỹ. Luộc rau và nấu canh bầu trước khi dọn.','Nấm rim đậu phụ'],
 ['Gỏi cuốn cả nhà cùng làm','Bánh tráng, bún, tôm, rau thơm, dưa leo, cà rốt và dưa hấu.','Bánh tráng|Bún|Tôm|Rau thơm|Dưa leo|Cà rốt|Dưa hấu','Rửa sạch rau. Luộc tôm chín kỹ, bỏ vỏ, chần bún, làm mềm cà rốt. Bày từng đĩa cho cả nhà tự cuốn, chuẩn bị phần riêng dễ ăn cho trẻ.','Đậu phụ áp chảo thay tôm'],
 ['Cơm trứng cuộn, canh rau ngót','Cơm, trứng cuộn rau củ, canh rau ngót thịt bằm và lê.','Gạo|Trứng|Cà rốt|Hành|Rau ngót|Thịt nạc bằm|Lê','Nấu cơm và canh với thịt bằm chín kỹ. Băm nhỏ rau củ, xào mềm rồi cuộn cùng trứng, nấu đến khi trứng chín hoàn toàn.','Đậu phụ nấu rau ngót và nấm xào cà rốt']
 ];
 const bags=meals.map(()=>new Set());
 group('dayNav',['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'],i=>{
   const [dish,plate,food,cook,swap]=meals[i];
   $('meal').innerHTML='<div class="cols menu"><div><h3>'+dish+'</h3><p>'+plate+'</p><b>Thứ tự nấu</b><p>'+cook+'</p><b>Gợi ý đổi món</b><p>'+swap+'.</p></div><div class="basket"><b>Đi chợ hôm nay</b><small>Đánh dấu những thứ đã có</small>'+food.split('|').map(x=>'<label><input type="checkbox" '+(bags[i].has(x)?'checked':'')+'><span>'+x+'</span></label>').join('')+'</div></div>';
   $('meal').onchange=e=>{const f=e.target.nextElementSibling.textContent;bags[i][e.target.checked?'add':'delete'](f)};
 },(today.getUTCDay()+6)%7);
 const movement=[
 ['5–17 tuổi','60 phút/ngày','Tính trung bình trong tuần, vận động từ vừa đến mạnh, chủ yếu là vận động sức bền. Ít nhất 3 ngày mỗi tuần có hoạt động mạnh và hoạt động giúp cơ, xương khỏe hơn.','20 phút chơi cùng con',['3 phút đi bộ và làm động tác bắt chước nhau.','12 phút luân phiên nhảy theo nhạc, chơi đuổi bắt hoặc ném bóng ở nơi an toàn.','5 phút đi chậm và để con chọn trò cho buổi sau.'],'Có thể cộng thêm thời gian vận động ở trường và khi đi lại. Chọn trò vừa sức, có người lớn giám sát.'],
 ['18–64 tuổi','150–300 phút/tuần','Vận động sức bền cường độ vừa hoặc 75–150 phút cường độ mạnh, hoặc kết hợp tương đương. Tập sức mạnh các nhóm cơ chính ít nhất 2 ngày mỗi tuần.','20 phút sau giờ làm',['3 phút đi thong thả, thả lỏng hai vai.','12 phút đi nhanh vừa sức. Có thể chia thành các đoạn ngắn và nghỉ nếu cần.','5 phút giảm tốc, thả lỏng và kiểm tra cảm giác của cơ thể.'],'Ví dụ cho mục tiêu sức bền là đi nhanh mức vừa 30 phút mỗi ngày, 5 ngày mỗi tuần. Phần đi chậm khởi động không tính vào 30 phút đó.'],
 ['Từ 65 tuổi','150–300 phút/tuần','Mục tiêu sức bền như người lớn nếu sức khỏe cho phép. Tập sức mạnh ít nhất 2 ngày và kết hợp bài đa dạng chú trọng thăng bằng, sức mạnh ít nhất 3 ngày mỗi tuần.','10 phút đi cùng người thân',['2 phút đi chậm trên mặt phẳng, mang giày chắc chân.','6 phút đi ở tốc độ thoải mái, nghỉ tùy sức. Nếu cần, chọn lối có tay vịn và có người đồng hành.','2 phút giảm nhịp rồi ngồi nghỉ trên ghế vững.'],'Nếu có nguy cơ té ngã, hãy nhờ chuyên viên hướng dẫn bài thăng bằng phù hợp trước khi tự tập.']
 ];
 group('moveNav',movement.map(r=>r[0]),i=>{
   const [,goal,info,title,list,extra]=movement[i];
   $('move').innerHTML='<div class="cols"><div class="goal"><b>Mốc tham khảo của WHO</b><h3>'+goal+'</h3><p>'+info+'</p></div><div><h3>'+title+'</h3>'+steps(list)+'</div></div><p class="tip">'+extra+' Buổi mẫu chỉ là một phần của mục tiêu vận động.</p>';
 },1);
 const tasks=['Cất điện thoại và nghe nhau kể chuyện trong 10 phút.','Nói lời cảm ơn về một việc nhỏ hay bị bỏ qua.','Để con hoặc người thân chọn hoạt động chung.','Cùng chuẩn bị một bữa tối có rau và trái cây.','Đi dạo hoặc vận động nhẹ cùng nhau trong 10 phút.','Nhận trọn một việc nhà để người kia có thời gian nghỉ.','Chọn một việc cả nhà muốn tiếp tục vào tuần sau.'];
 const key='mew-family-week-v1';
 let done=0;
 const temporary=()=>{$('saveInfo').textContent='Dấu tích chỉ giữ trong lần mở trang này.'};
 try{const v=Number(localStorage.getItem(key));if(Number.isInteger(v)&&v>0&&v<128)done=v}catch{temporary()}
 $('tasks').innerHTML=tasks.map((task,i)=>'<label><input type="checkbox" value="'+i+'" '+(done&(1<<i)?'checked':'')+'><span><b>Ngày '+(i+1)+'</b> '+task+'</span></label>').join('');
 function meter(){
  const n=done.toString(2).split('1').length-1;
  $('count').textContent=n===7?'Đã hoàn thành 7/7!':n+'/7';$('progress').value=n;$('restart').disabled=!n;
 }
 function save(){try{if(done)localStorage.setItem(key,done);else localStorage.removeItem(key)}catch{temporary()}meter()}
 $('tasks').onchange=e=>{const b=e.target;done=b.checked?done|(1<<b.value):done&~(1<<b.value);save()};
 $('restart').onclick=()=>{if(!confirm('Xóa các dấu tích để bắt đầu lại 7 ngày?'))return;done=0;$('tasks').querySelectorAll('input').forEach(box=>box.checked=false);save()};
 meter();
})();
