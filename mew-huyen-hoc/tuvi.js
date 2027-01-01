'use strict';
const TuVi=(()=>{
 const {lead,lines,fix,relation}=Dao;
 const palace=[
 ['Mệnh','Khí chất và cách chọn đường đi','Khi tự quyết một việc lớn, bạn dựa nhiều vào điều gì? Thử đối chiếu cách mình chọn với thành quả lâu dài ở Quan Lộc và nguồn lực ở Tài Bạch.'],
 ['Phụ Mẫu','Kết nối giữa các thế hệ','Khi lời khuyên của người lớn khác dự tính của mình, hãy hỏi về trải nghiệm khiến họ lo. Sau đó kể lại kế hoạch bằng những bước cụ thể.'],
 ['Phúc Đức','Nếp nhà và điểm tựa tinh thần','Trong những điều được truyền lại, chọn một nếp làm mình vững tâm và một điều cần thay đổi để hợp hoàn cảnh hôm nay.'],
 ['Điền Trạch','Không gian sống và sự ổn định','Nhìn lại một góc nhà dễ gây bất tiện khi nhiều người dùng chung. Ai dùng nó nhiều nhất, và điều gì giúp họ thoải mái hơn?'],
 ['Quan Lộc','Sở trường và công việc','Đối chiếu việc bạn thường được giao với việc bạn làm tốt nhất. Nếu hai việc này khác nhau, đề nghị nhận một phần việc nhỏ để thử sức.'],
 ['Nô Bộc','Bạn bè, đồng nghiệp và người đồng hành','Chọn một mối quan hệ bạn đang cho đi nhiều. Điều gì có thể nhờ lại một cách rõ ràng để việc tương trợ đi được hai chiều?'],
 ['Thiên Di','Cách ứng xử khi ra ngoài','So cách bạn hành xử ở chỗ thân quen với lúc bước vào một nhóm mới. Hoàn cảnh nào khiến bạn dễ nói ra điều mình thực sự nghĩ?'],
 ['Tật Ách','Chăm sóc bản thân','Đây là tên cung cổ, không thể dùng để xác định bệnh hay tuổi thọ. Hãy nhìn lại lịch nghỉ và điều gì đang làm bạn khó dành thời gian cho bản thân.'],
 ['Tài Bạch','Cách sử dụng nguồn lực','So hai khoản chi gần đây, một khoản giúp bạn bớt áp lực lâu dài và một khoản chỉ giải quyết việc trước mắt. Bạn muốn điều chỉnh gì trong lần tới?'],
 ['Tử Tức','Nuôi dưỡng và truyền lại kinh nghiệm','Khi đồng hành cùng trẻ hoặc người mới học, thử làm mẫu một lượt rồi trao quyền thử lại. Cung này không xác định khả năng sinh con, số con hoặc giới tính.'],
 ['Phu Thê','Gắn bó và đời sống lứa đôi','Mỗi người thử kể một lần mình cảm thấy được quan tâm. Nếu hai câu trả lời khác nhau, chọn một cử chỉ phù hợp với người nhận để thực hiện trong tuần.'],
 ['Huynh Đệ','Tình thân và việc chia sẻ','Khi nhà có việc, hãy hỏi ai có thời gian, ai ở gần và ai có kinh nghiệm. Chia theo khả năng thực tế thay vì mặc định theo thứ bậc.']
 ];
 // Tên, biểu tượng, mặt thuận, điểm cần cân bằng, đề nghị thực hành.
 const stars=[
 ['Tử Vi','vai trò chủ trì','đứng ra thu xếp khi nhiều người cùng chờ một quyết định','ôm cả phần việc lẫn quyền quyết','giao trọn một phần việc và thống nhất lúc xem lại'],
 ['Thiên Cơ','mưu trí và biến chuyển','nhìn ra nhiều phương án trước một nút thắt','đổi ý liên tục khi có thêm thông tin','chọn hai tiêu chí và một hạn chót để quyết định'],
 ['Thái Dương','sự soi sáng','nói rõ mục tiêu để mọi người cùng hiểu','dành hết thời gian giúp người khác','giữ một khoảng riêng và nói rõ khi nào bạn sẵn sàng giúp'],
 ['Vũ Khúc','kỷ luật và khả năng quản lý','biến việc mơ hồ thành con số hoặc mốc cụ thể','chỉ nhìn kết quả mà bỏ qua công sức','hỏi thêm điều gì đã làm người kia mất nhiều công nhất'],
 ['Thiên Đồng','sự hòa nhã','tạo cảm giác dễ gần khi bắt đầu câu chuyện khó','ngại lên tiếng vì sợ mất hòa khí','nói một điều bạn muốn thay đổi và đề nghị một bước nhỏ'],
 ['Liêm Trinh','khuôn phép và giới hạn','phân biệt điều có thể thỏa thuận với điều cần giữ','đặt chuẩn quá cao cho cả mình và người khác','giữ một nguyên tắc chính và cho phép linh hoạt về cách thực hiện'],
 ['Thiên Phủ','sự gìn giữ','tích lũy và phân bổ những gì đang có','giữ cách cũ quá lâu vì ngại xáo trộn','thử một thay đổi nhỏ có thể quay lại như cũ'],
 ['Thái Âm','chiều sâu và sự vun vén','nhận ra những nhu cầu ít được nói thành lời','tự đoán ý rồi lo xa','kiểm tra cảm nhận bằng một câu hỏi nhẹ nhàng'],
 ['Tham Lang','tính giao tế và lòng ham học','kết nối những người và trải nghiệm khác nhau','theo đuổi nhiều thú mới cùng lúc','hoàn tất một việc trước khi nhận thêm lời mời'],
 ['Cự Môn','lời nói và sự phản biện','đặt câu hỏi làm lộ ra chỗ chưa rõ','đẩy trao đổi thành tranh thắng thua','tóm tắt điểm đồng thuận trước khi nói phần mình còn băn khoăn'],
 ['Thiên Tướng','sự phụ tá và công bằng','làm cầu nối khi hai bên khác quan điểm','đứng giữa quá lâu và nhận trách nhiệm thay người khác','giúp hai bên nói trực tiếp và trả quyền quyết định cho người trong cuộc'],
 ['Thiên Lương','sự chở che','dùng kinh nghiệm để giúp người khác tránh vấp váp','khuyên quá sớm khi người kia chỉ cần được lắng nghe','hỏi họ muốn nghe góp ý hay cần bạn ngồi bên'],
 ['Thất Sát','tính quyết đoán','hành động dứt khoát trong tình thế khó','quyết vội khi áp lực tăng','dừng một nhịp và kiểm tra điều gì chưa thể sửa sau khi quyết'],
 ['Phá Quân','sự đổi mới','dám bỏ một cách làm đã hết tác dụng','thay cả những phần còn hoạt động tốt','giữ lại phần đang hiệu quả và thử riêng phần muốn thay']
 ];
 const mod=x=>(x%12+12)%12;
 const cuc=['','','Thủy nhị cục','Mộc tam cục','Kim tứ cục','Thổ ngũ cục','Hỏa lục cục'];
 function chart(l,h){
  const menh=mod(l.month+1-h),than=mod(l.month+1+h);
  const n=Number(['263546','654325','532463','346254','425632'][(l.year-4)%5][Math.floor(menh/2)]);
  const q=Math.ceil(l.day/n),add=q*n-l.day;
  const tu=mod(1+q+(add%2?-add:add)),phu=mod(4-tu);
  const boxes=Array.from({length:12},()=>[]);
  [0,-1,-3,-4,-5,-8].forEach((d,i)=>boxes[mod(tu+d)].push(i));
  [0,1,2,3,4,5,6,10].forEach((d,i)=>boxes[mod(phu+d)].push(i+6));
  return {menh,than,n,tu,phu,boxes,q,add};
 }
 function display(l,h){
  if(h==='')return lead('Chưa có giờ sinh','Giờ sinh quyết định vị trí cung Mệnh và cung an Thân. Phần dưới chỉ dùng ngày tháng năm đã biết. Nếu nhớ khoảng giờ, chọn lại để mở bản đồ 12 cung và 14 chính tinh.');
  const {menh,than,n,tu,phu,boxes,q,add}=chart(l,+h);
  const chi=Lich.chi,at=k=>palace[mod(k-menh)],list=k=>boxes[mod(k)].map(i=>stars[i][0]).join(' · ')||'Vô chính diệu';
  const r=relation(l.nap.split(' ').at(-1),cuc[n].split(' ')[0]);
  const angle=['Mệnh và Cục đồng hành. Khi cách làm quen thuộc hợp với hoàn cảnh, nên giữ nếp tốt và tìm một góc nhìn mới để tránh chủ quan.','Mệnh sinh Cục. Hình ảnh này gợi việc bạn thường phải bỏ công xây dựng môi trường mình muốn sống. Hãy chia bớt trách nhiệm để có sức đi đường dài.','Mệnh khắc Cục. Có thể tự hỏi điều gì trong môi trường hiện tại bạn đang cố thay đổi quá nhanh.','Cục khắc Mệnh. Hãy xem ràng buộc bên ngoài nào đang buộc bạn phải đổi cách làm.','Cục sinh Mệnh. Hình tượng này gợi sự nâng đỡ từ hoàn cảnh. Hãy nhận ra ai đang tạo thuận lợi cho mình và tìm cách đáp lại.'][r.d];
  function panel(k){
   const [name,theme,idea]=at(k),op=mod(k+6),borrow=!boxes[k].length;
   const ids=borrow?boxes[op]:boxes[k];
   const main=ids.map(i=>stars[i]);
   const parts=main.map(([s,key,gain,risk,act])=>lines(s+' · '+key,'Mặt thuận là '+gain+'. Khi thiên quá về một phía, điều cần để ý là '+risk+'.')+fix('Cân bằng '+s,'Thử '+act+'.')).join('');
   const link=k=>at(k)[0]+' ('+list(k)+')';
   return '<div data-panel="'+k+'" '+(k===menh?'':'hidden')+'><h3>'+name+' tại '+chi[k]+' · '+theme+'</h3><p>'+
   (borrow?'Cung này vô chính diệu, nghĩa là không có chính tinh tọa thủ. Xem thêm '+list(op)+' từ cung '+at(op)[0]+' đối diện. Cung trống không có nghĩa là thiếu may mắn.':'Chính tinh tọa thủ gồm '+list(k)+'. ')+(k===than?' Đây cũng là nơi an Thân, một chủ đề để quan sát qua lựa chọn và hành động về sau.':'')+'</p>'+
   (main.length===2?lines('Đọc hai sao cùng nhau','Đặt '+main[0][1]+' bên cạnh '+main[1][1]+'. Với chuyện '+theme.toLowerCase()+', thử vừa '+main[0][2]+', vừa '+main[1][2]+'.'):'')+parts+
   lines('Tam phương tứ chính','Hai cung tam hợp là '+link(k+4)+' và '+link(k+8)+'. Cung xung chiếu là '+link(op)+'. “Xung chiếu” chỉ vị trí đối diện trên sơ đồ.')+
   lines('Đối chiếu với đời sống',idea)+'</div>';
  }
  return '<section class="chart paper">'+lead('Mệnh tại '+chi[menh]+' · Thân cư '+at(than)[0],l.nap+' · '+cuc[n]+' · '+r.text+'. '+angle)+
   ([2,3].includes(r.d)?fix('Điều hòa Mệnh và Cục',Dao.bridge(r)):'')+
   '<h3>Lá số 12 cung</h3><p>Chạm một cung để xem chính tinh và cách luận. Dấu ✦ chỉ cung an Thân.</p><div class="wheel">'+[5,6,7,8,4,9,3,10,2,1,0,11].map(k=>'<button type="button" data-box="'+k+'" aria-pressed="'+(k===menh)+'"><small>'+chi[k]+(k===than?' ✦':'')+'</small><b>'+at(k)[0]+'</b><span>'+list(k)+'</span></button>').join('')+
   '<div class="heart"><b>'+l.yearName+'</b><span>'+cuc[n]+'</span><small>Giờ '+chi[+h]+'</small></div></div><div id="palaceText" tabindex="-1">'+boxes.map((_,k)=>panel(k)).join('')+'</div>'+
   '<details class="chapter"><summary>Cách an sao cho ngày sinh này</summary><div class="inside"><p>Từ Dần đếm thuận tới tháng '+l.month+(l.leap?' (tháng nhuận giữ nguyên số tháng)':'')+' được '+chi[mod(l.month+1)]+'. Từ đó đếm nghịch theo giờ để an Mệnh tại '+chi[menh]+', đếm thuận để an Thân tại '+chi[than]+'. Can '+l.yearName.split(' ')[0]+' phối cung Mệnh cho '+cuc[n]+'.</p><p>Ngày âm '+l.day+' cộng '+add+' rồi chia '+n+' được '+q+'. Tính Dần là 1, đếm đến '+q+(add?', sau đó '+(add%2?'lùi':'tiến')+' '+add+' cung':'')+'. Tử Vi ở '+chi[tu]+', Thiên Phủ ở '+chi[phu]+'. Từ hai vị trí này an hai vòng chính tinh.</p><p>Bản này xét 14 chính tinh, chưa xét phụ tinh, độ sáng, Tuần Triệt hay đại hạn. Xem nguồn ở cuối trang.</p></div></details></section>';
 }
 return {chart,display};
})();
