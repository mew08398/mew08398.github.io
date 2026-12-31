// Mỗi bài có bốn nhánh minh họa và hai câu hỏi tự kiểm tra.
const guides={
 "tro-ly-ai": [
  "Giao việc cho AI",
  "Chốt mục tiêu",
  "Chọn nguồn tin",
  "Kiểm tra số liệu",
  "Sức chứa phòng",
  "Khi nhờ AI chọn địa điểm hội thảo, nên yêu cầu dừng ở đâu?",
  "Dừng ở bảng so sánh có nguồn. Bạn duyệt trước khi liên hệ hoặc đặt chỗ.",
  "Trang chỉ ghi “phòng nhỏ”. AI có thể điền 20 khách vào bảng không?",
  "Chưa đủ căn cứ. Ghi “chưa công bố” và hỏi địa điểm về sức chứa."
 ],
 "gemini-live": [
  "So sánh vé bay",
  "Cùng điều kiện",
  "Cộng hành lý",
  "Kiểm tra với hãng",
  "Chênh lệch giá",
  "Vé A giá 1.150.000 đ, thêm 280.000 đ hành lý. Vé B 1.350.000 đ đã gồm hành lý. Vé nào rẻ hơn?",
  "B rẻ hơn 80.000 đ nếu số ký, thuế và các điều kiện khác tương đương.",
  "Cần che gì trước khi chia sẻ màn hình đặt vé?",
  "Tên, mã đặt chỗ, thông báo riêng và dữ liệu thanh toán. Chỉ cần phần giá và điều kiện vé."
 ],
 "doc-bieu-do": [
  "Đọc biểu đồ",
  "Giữ nhãn và trục",
  "Chép lại số gốc",
  "Đối chiếu tỷ lệ",
  "Từ 80% lên 88%",
  "Từ 80% lên 88% là tăng bao nhiêu điểm phần trăm?",
  "Tăng 8 điểm phần trăm. Nếu so với 80% ban đầu, mức tăng tương đối là 10%.",
  "Khi biểu đồ có hai trục dọc, phải xác minh điều gì trước?",
  "Xem từng chuỗi gắn với trục và đơn vị nào, rồi so lại các mốc với dữ liệu gốc."
 ],
 "thu-nghiem-ai": [
  "Hiệu quả AI",
  "Chọn việc lặp lại",
  "Đo đủ thời gian",
  "So chất lượng",
  "Số phút tiết kiệm",
  "Làm tay mất 45 phút. Dùng AI mất 10 phút chuẩn bị, 8 phút soạn và 17 phút soát. Tiết kiệm bao lâu?",
  "10 phút. Tổng thời gian có AI là 35 phút.",
  "Một lượt nhanh hơn đã đủ để áp dụng cả nhóm chưa?",
  "Cần lặp lại với việc tương đương và so số lỗi, thời gian sửa, chất lượng sau duyệt."
 ],
 "flow-video": [
  "Video nhiều cảnh",
  "Chọn vật chủ đạo",
  "Chia thời lượng",
  "So từng cảnh",
  "Video 15 giây",
  "Làm sao giữ cho ba cảnh trông như quay cùng một quán?",
  "Dùng cùng ảnh tham chiếu, vật chủ đạo, ánh sáng và chi tiết nhận diện rồi so từng cảnh.",
  "Cảnh 1 dài 4 giây, cảnh 2 dài 6 giây. Video 15 giây còn mấy giây cho cảnh cuối?",
  "Còn 5 giây, từ giây 10 đến giây 15."
 ],
 "anh-san-pham": [
  "Ảnh sản phẩm",
  "Chọn ảnh gốc",
  "Đổi bối cảnh",
  "Đối chiếu nhãn",
  "Phụ kiện đi kèm",
  "Ảnh tạo ra đẹp nhưng nhãn đổi màu. Có nên dùng để bán hàng?",
  "Hãy sửa hoặc loại phương án đó. Đối chiếu màu, nhãn và chất liệu với hàng thật.",
  "Có thể thay đổi phần nào để thử nhiều phương án từ cùng một ảnh sản phẩm?",
  "Thử đổi nền, hướng sáng và bóng đổ. Giữ nguyên hàng thật, số lượng và phụ kiện đi kèm."
 ],
 "notebooklm": [
  "Ôn từ tài liệu",
  "Giới hạn nguồn",
  "Tự trả lời",
  "Tra lại đáp án",
  "Hai ngày làm việc",
  "“Hai ngày làm việc” có luôn bằng 48 giờ không?",
  "Không. Cần giữ nguyên đơn vị và đối chiếu lịch làm việc trong nguồn.",
  "Nếu hai tài liệu quy định khác nhau, nên học theo đáp án nào?",
  "Xem lại phiên bản, phạm vi và ngày hiệu lực của từng tài liệu. Đánh dấu chỗ chưa thể kết luận."
 ],
 "thuong-hieu": [
  "Giọng thương hiệu",
  "Lọc bài mẫu",
  "Rút quy tắc viết",
  "Đọc và duyệt",
  "Cách xưng hô",
  "Nên cho AI tài liệu gì để bắt đúng giọng của cửa hàng?",
  "Ba bài đã duyệt, cách xưng hô, từ nên dùng và từ cần tránh. Ẩn dữ liệu khách hàng.",
  "Đúng giọng văn đã đủ để đăng chưa?",
  "Còn phải soát giá, ưu đãi, tên sản phẩm và xin duyệt nội dung."
 ],
 "copilot-excel": [
  "Kế hoạch bán hàng",
  "Làm sạch bảng",
  "Tính từng dòng",
  "Soát công thức",
  "Tỷ lệ toàn nhóm",
  "A đạt 90/100, B đạt 100/200. Tỷ lệ chung là bao nhiêu?",
  "Lấy 190 chia 300, được 63,33%. Trung bình cộng 90% và 50% sẽ ra sai vì hai kế hoạch khác nhau.",
  "Khi chỉ tiêu bằng 0, nên tính tỷ lệ hoàn thành thế nào?",
  "Đánh dấu dòng cần kiểm tra, tránh chia cho 0 hoặc tự gán 100%."
 ],
 "bien-ban": [
  "Biên bản họp",
  "Lọc quyết định",
  "Tách đề xuất",
  "Rà người nhận",
  "Việc chưa chốt",
  "“Có thể nhờ Bình xem thiết kế” đã là phân công chính thức chưa?",
  "Đó là đề xuất. Chờ xác nhận trước khi đưa vào danh sách việc đã giao.",
  "Một dòng phân công có thể kiểm tra lại cần những gì?",
  "Việc, người phụ trách, hạn và câu trong ghi chú làm căn cứ. Ghi rõ phần còn thiếu."
 ],
 "bao-cao": [
  "Biến động doanh thu",
  "So cùng kỳ",
  "Tính từng mã",
  "Đối chiếu tổng",
  "Tăng ròng",
  "A tăng từ 40 lên 52, B giảm từ 30 còn 27 triệu. Cả nhóm thay đổi bao nhiêu?",
  "Tăng 9 triệu. Tổng mới 79 trừ tổng cũ 70, bằng 12 cộng âm 3.",
  "Dòng doanh thu giảm có phải là đơn hủy không?",
  "Chưa thể kết luận. Kiểm tra mã, thời điểm chốt và chứng từ điều chỉnh."
 ],
 "lich-trinh": [
  "Đi bộ Sài Gòn",
  "Chọn điểm gần",
  "Chia quỹ giờ",
  "Chừa dự phòng",
  "Lịch hai giờ",
  "Có 120 phút và muốn dự phòng 20 phút. Còn bao lâu để đi bộ và tham quan?",
  "100 phút, đã tính cả thời gian di chuyển giữa các điểm.",
  "Hai điểm ở gần nhau trên bản đồ, cần xác minh thêm gì?",
  "Kiểm tra lối vào, đường đi bộ thực tế, giờ mở cửa và giờ nhận khách cuối."
 ],
 "tin-nhan": [
  "Tư vấn khách",
  "Đọc yêu cầu",
  "Hỏi phần thiếu",
  "Soát cam kết",
  "Tin nhắn mẫu",
  "Khách hỏi giá nhưng chưa nói số lượng. Bước tiếp theo là gì?",
  "Hỏi số lượng và thông tin cần thiết để báo đúng giá, chưa cam kết giá hay mức giảm.",
  "Nên kiểm tra gì trong câu trả lời AI soạn?",
  "Giá, thời gian giao, điều kiện ưu đãi và mọi cam kết với khách."
 ],
 "video-ngan": [
  "Video 30 giây",
  "Chốt điểm nhấn",
  "Phác cảnh quay",
  "Cân thời lượng",
  "Kịch bản ngắn",
  "Trước khi chia cảnh, cần chọn gì cho video quán nhỏ?",
  "Một món hoặc một chi tiết mà khách cần nhớ và tư liệu có thể tự quay.",
  "Kiểm tra kịch bản trước lúc quay bằng cách nào?",
  "Cộng thời lượng từng cảnh, đọc thử lời thoại và đối chiếu hình ảnh có thể quay."
 ],
 "on-thi": [
  "Tự kiểm tra",
  "Chọn nguồn",
  "Ẩn lời giải",
  "Ôn lại câu sai",
  "Tình huống mới",
  "Khi nào nên mở đáp án?",
  "Sau khi tự trả lời. Ghi lại điều còn phân vân rồi đối chiếu tài liệu.",
  "Điều gì giúp phân biệt nhớ câu chữ với hiểu bài?",
  "Thử một tình huống mới và giải thích dựa trên đoạn tài liệu liên quan."
 ],
 "thu": [
  "Nhắc tiến độ",
  "Ghi việc còn thiếu",
  "Chốt hạn rõ ràng",
  "Soát trước gửi",
  "Cách diễn đạt",
  "Thay “gửi gấp giúp em” bằng yêu cầu nào rõ hơn?",
  "Nhờ anh gửi phần số liệu còn thiếu trước 15 giờ thứ Năm để nhóm kịp tổng hợp.",
  "Cần soát gì trước khi gửi email do AI hỗ trợ?",
  "Người nhận, tệp đính kèm, dữ kiện và hạn chót. Luôn duyệt bản nháp."
 ],
 "poster": [
  "Thiết kế poster",
  "Chốt dữ kiện",
  "Tách nền và chữ",
  "Kiểm tra trên máy",
  "Khổ dọc 3:4",
  "Làm sao giảm lỗi dấu tiếng Việt trên poster?",
  "Tạo nền chừa vùng trống rồi đặt chữ bằng lớp văn bản chỉnh sửa được.",
  "Trước khi bàn giao, nên xem bản xuất ở đâu?",
  "Trên thiết bị mà người đọc sẽ dùng. So dấu, logo, độ tương phản, thời gian và địa điểm."
 ],
 "phan-hoi": [
  "Ý kiến khách hàng",
  "Ẩn danh",
  "Gắn nhiều nhãn",
  "Đếm theo mã",
  "Lỗi giao hàng",
  "Một khách phản ánh cả giao chậm và hộp móp. Có mấy khách và mấy nhãn?",
  "Một khách, hai nhãn. Phải đếm theo mã duy nhất khi báo số khách.",
  "Mỗi nhận định của AI cần kèm điều gì?",
  "Mã phản hồi và trích đoạn đã ẩn danh để người đọc kiểm tra."
 ],
 "goi-noi-dung": [
  "Dịch vụ viết bài",
  "Chọn khách mẫu",
  "Chốt phạm vi",
  "Giao bản sửa được",
  "Lịch một tuần",
  "Gói viết ba bài có mặc nhiên gồm chụp ảnh và đăng bài không?",
  "Chỉ khi hai bên đã thống nhất. Nêu rõ phần bao gồm, phần tính riêng và hạn giao.",
  "Cần xác nhận gì với chủ tiệm trước khi viết?",
  "Món chính, phong cách, thông tin đã duyệt, quyền dùng ảnh và số vòng sửa."
 ],
 "goi-bao-cao": [
  "Dịch vụ Excel",
  "Dữ liệu giả lập",
  "Thử lỗi thường gặp",
  "Hướng dẫn sử dụng",
  "Kiểm thử đơn hủy",
  "Hai đơn 240.000 đ và 100.000 đ. Hủy đơn thứ hai thì tổng còn bao nhiêu?",
  "240.000 đ. Dùng ca này để kiểm tra cách xử lý trạng thái hủy.",
  "Trước khi báo giá tệp Excel, cần chốt thông số nào?",
  "Số trang tính, phiên bản Excel, yêu cầu đầu ra, giới hạn chỉnh sửa và hỗ trợ sau bàn giao."
 ],
 "goi-video": [
  "Dịch vụ video",
  "Quyền sử dụng",
  "Dựng bản nháp",
  "Duyệt và bàn giao",
  "Gói 20 giây",
  "Có nên dùng tư liệu khách gửi làm video mẫu công khai ngay không?",
  "Chỉ khi được phép dùng cho mục đích đó. Quyền dựng cho khách và quyền đăng mẫu có thể khác nhau.",
  "Cần chốt gì trước khi tính giá dựng một clip?",
  "Thời lượng, khổ hình, số vòng sửa, ảnh bìa, phụ đề, tệp dự án và chi phí phát sinh."
 ]
};
const waiting=(()=>{try{return new Set(JSON.parse(localStorage.getItem('mew-ai:review')||'[]').filter(v=>typeof v==='string'&&/:[01]$/.test(v)&&Object.hasOwn(guides,v.slice(0,-2))))}catch{return new Set()}})();
const makeState=(id,mode='map')=>({id,mode,branch:0,index:0,answer:false,review:false,finish:false});
const mainStudy=makeState('tro-ly-ai');
let lessonStudy;
const updateReview=()=>$$('.reviewLink').forEach(btn=>{
 btn.hidden=!waiting.size||(!btn.closest('.recap')&&mainStudy.finish);btn.textContent='Ôn lại ('+waiting.size+')';btn.title='Các thẻ bạn đánh dấu cần ôn trên trình duyệt này';
});
function selectStudy(s,id,mode){
 Object.assign(s,makeState(id,mode));
 if(s===mainStudy){$('#jump').value=id;$('#fullLesson').dataset.open=id}
}
function renderStudy(s,focus=''){
 const home=s===mainStudy;
 const box=home?$('#workbench'):$('#studyInside');
 const zone=home?$('#hoc-nhanh'):$('.detail');
 if(!zone||!box)return;
 const a=find(s.id),t=guides[s.id];
 zone.querySelectorAll('[data-switch]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.switch===s.mode));
 if(!home)zone.querySelector('.prose').hidden=s.mode!=='read';
 box.hidden=s.mode==='read';
 updateReview();
 if(box.hidden)return;
 if(s.mode==='map'){
 const labels=t.slice(1,5);
 const details=[...a.steps,a.example];
 const lines=['M50 50 C30 50,39 16,17 16','M50 50 C70 50,61 16,83 16','M50 50 C30 50,39 84,17 84','M50 50 C70 50,61 84,83 84'];
 box.innerHTML='<div class="network" role="group" aria-label="Sơ đồ tư duy, '+t[0]+'"><svg class="branches" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+lines.map((line,i)=>'<path class="branch'+i+'" d="'+line+'" stroke="var(--accent)" stroke-width="2.4" fill="none" vector-effect="non-scaling-stroke"/>').join('')+'</svg><div class="hub">'+img(a)+'<strong>'+t[0]+'</strong></div>'+labels.map((x,i)=>'<button class="leaf branch'+i+'" data-branch="'+i+'" aria-pressed="'+(s.branch===i)+'"><small>'+(i<3?'Bước '+(i+1):'Ví dụ')+'</small>'+x+'</button>').join('')+'</div><div class="explainer branch'+s.branch+'" aria-live="polite"><div><b>'+labels[s.branch]+'</b><p>'+details[s.branch]+'</p></div><button class="round" data-advance="yes" aria-label="'+(s.branch===3?'Thử thẻ ghi nhớ':'Xem nhánh tiếp theo')+'">'+icon(s.branch===3?'stack':'right')+'</button></div>';
 }else if(s.finish){
 box.innerHTML='<div class="recap"><img width="80" height="80" src="./assets/mew.webp?v=2" alt=""><h3 tabindex="-1">'+(s.review?'Đã xem hết lượt ôn':'Đã xem cả hai thẻ')+'</h3><p>'+(waiting.size?'Bạn còn '+waiting.size+' thẻ cần ôn trong kho.':'Bạn đã ghi nhớ các thẻ trong lượt này.')+'</p><div class="inline"><button class="btn primary" data-restart="yes">Học lại</button><button class="btn outline reviewLink" data-review="yes"></button></div></div>';
 updateReview();
 }else{
 const question=t[5+s.index*2],answer=t[6+s.index*2];
 box.innerHTML='<div class="memory"><div class="memoryTitle">'+img(a)+'<strong>'+t[0]+'</strong><span>'+(s.review?'Ôn lại · '+(s.pos+1)+' / '+s.keys.length:'Thẻ '+(s.index+1)+' / 2')+'</span></div><button class="turnCard" data-flip="yes" aria-live="polite"><span>'+(s.answer?'Đáp án':'Tự trả lời trước khi lật thẻ')+'</span><b>'+(s.answer?answer:question)+'</b><em>'+icon('flip')+(s.answer?'Xem lại câu hỏi':'Lật thẻ')+'</em></button><div class="rateCard">'+(s.answer?'<button class="btn outline" data-grade="later">Cần ôn lại</button><button class="btn primary" data-grade="know">'+icon('check')+'Đã nhớ</button>':'<span>Thử nói hoặc viết câu trả lời của bạn.</span>')+'</div></div>';
 }
 if(focus)box.querySelector(focus)?.focus({preventScroll:true});
}
function showReview(s){
 const [id,n]=s.keys[s.pos].split(':');
 s.id=id;s.index=Number(n);s.answer=false;
 $('#jump').value=id;$('#fullLesson').dataset.open=id;
}
function studyAction(b,d){
 if(d.review){
  if(!waiting.size){updateReview();return true;}
  if(panel.open)panel.close();
  Object.assign(mainStudy,makeState(mainStudy.id,'cards'),{review:true,keys:[...waiting],pos:0});
  showReview(mainStudy);renderStudy(mainStudy,'[data-flip]');$('#hoc-nhanh').scrollIntoView({block:'start'});return true;
 }
 if(!b.closest('#hoc-nhanh,.detail'))return false;
 const s=b.closest('#hoc-nhanh')?mainStudy:lessonStudy;
 if(!s)return false;
 let focus='';
 if(d.switch){
  if(s.mode===d.switch&&!s.review&&!s.finish)return true;
  selectStudy(s,s.id,d.switch);
 }else if(d.branch!==undefined){s.branch=Number(d.branch);focus='[data-branch="'+s.branch+'"]'}
 else if(d.advance){if(s.branch===3){selectStudy(s,s.id,'cards');focus='[data-flip]'}else{s.branch++;focus='[data-advance]'}}
 else if(d.flip){s.answer=!s.answer;focus='[data-flip]'}
 else if(d.grade){
  const key=s.id+':'+s.index;
  if(d.grade==='later')waiting.add(key);else waiting.delete(key);
  if(!writeList('review',waiting))notify('Chỉ lưu được trong phiên này');
  if(s.review){if(++s.pos<s.keys.length)showReview(s);else s.finish=true}
  else if(s.index===0){s.index=1;s.answer=false}else s.finish=true;
  focus=s.finish?'h3':'[data-flip]';
 }else if(d.restart){selectStudy(s,s.id,'cards');focus='[data-flip]'}
 else return false;
 renderStudy(s,focus);return true;
}
function studyTabs(){
 return '<div class="learnTabs mini" role="group" aria-label="Chọn cách đọc"><button data-switch="read">'+icon('book')+'Bài viết</button><button data-switch="map">'+icon('mind')+'Sơ đồ tư duy</button><button data-switch="cards">'+icon('stack')+'Thẻ ghi nhớ</button></div><div class="studyBoard" id="studyInside" hidden></div>';
}
function startStudy(){
 $('#jump').innerHTML=[[trends,'Xu hướng'],[lessons,'Thực hành'],[services,'Kiếm tiền']].map(([items,name])=>'<optgroup label="'+name+'">'+items.map(a=>'<option value="'+a.id+'">'+guides[a.id][0]+'</option>').join('')+'</optgroup>').join('');
 $('#jump').value=mainStudy.id;
 $('#jump').onchange=e=>{selectStudy(mainStudy,e.target.value,mainStudy.mode);renderStudy(mainStudy)};
 renderStudy(mainStudy);
}

